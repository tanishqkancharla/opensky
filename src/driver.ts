import { spawn } from "node:child_process"
import { constants, existsSync } from "node:fs"
import { access, realpath } from "node:fs/promises"
import { homedir } from "node:os"
import { basename, delimiter, dirname, join } from "node:path"

import { asRecord, isRecord } from "./record.js"
import { driverError } from "./errors.js"
import { detectTarget, type OpenSkyTarget } from "./platform.js"

export { asRecord }
export interface DriverResult {
	structured: unknown
	text: string
	raw: unknown
}

export interface DriverClient {
	/** Wrappers must preserve this metadata; it is correlation, not authority. */
	readonly sessionOwnership?:
		| { kind: "cli-explicit" }
		| { kind: "mcp-proxy"; instanceId: string }
	call(tool: string, args?: Record<string, unknown>): Promise<DriverResult>
	/** Read the installed registry without input or daemon startup. */
	listTools?(): Promise<string[]>
	status(): Promise<{ running: boolean; text: string }>
	ensureDaemon(): Promise<void>
}

export interface CuaDriverOptions {
	binaryPath?: string
	appPath?: string
	/** Operation deadline; omitted or null waits for completion. Lifecycle checks stay bounded. */
	timeoutMs?: number | null
	autoStart?: boolean
	/** Retained for source compatibility. OpenSky never downloads upstream Cua Driver. */
	autoInstall?: boolean
	startTimeoutMs?: number
	session?: string
	socket?: string
	/** Complete child-process environment; spread process.env to override individual values. */
	env?: NodeJS.ProcessEnv
	/** Start a dedicated daemon with the existing-profile capability grant. */
	allowExistingBrowserProfiles?: boolean
}

const INSTALL_HELP =
	"Install Cua Driver from https://github.com/trycua/cua/tree/main/libs/cua-driver, then run `opensky doctor`."
const PERMISSION_HELP =
	"In System Settings, enable Accessibility and Screen Recording for the desktop helper that appeared (Cua Driver), then run `opensky doctor` again."

/** Node timers above this range overflow and otherwise fire almost immediately. */
export function operationTimeoutMs(
	value: number | null | undefined,
): number | null {
	if (value == null) return null
	if (!Number.isInteger(value) || value <= 0 || value > 2_147_483_647) {
		throw new TypeError(
			"timeoutMs must be null or a positive integer no greater than 2147483647",
		)
	}
	return value
}

export class CuaDriverClient implements DriverClient {
	readonly sessionOwnership = { kind: "cli-explicit" } as const
	private daemonReady = false
	private supportsScreenshotFormat = false
	private tokenOnlyArguments = false
	private compactWindowStateViews = false
	private verifiedBinary?: { path: string; promise: Promise<string> }

	private readonly callTimeoutMs: number | null

	readonly host?: string
	readonly socket?: string

	constructor(private readonly options: CuaDriverOptions = {}) {
		const env = options.env ?? process.env
		this.socket =
			options.socket ?? env.OPENSKY_DRIVER_SOCKET ?? env.CUA_DRIVER_SOCKET
		if (
			detectTarget() === "mac" &&
			!this.socket &&
			!this.binaryOverride() &&
			!this.configuredAppPath()
		) {
			this.host =
				env.OPENSKY_APP_PATH ||
				[
					"/Applications/OpenSky.app",
					join(homedir(), "Applications/OpenSky.app"),
				].find((path) =>
					existsSync(
						join(
							path,
							"Contents/Helpers/CuaDriver.app/Contents/MacOS/cua-driver",
						),
					),
				)
			if (this.host)
				this.socket = join(
					homedir(),
					"Library/Application Support/OpenSky/driver.sock",
				)
		}
		this.callTimeoutMs = operationTimeoutMs(options.timeoutMs)
	}

	async call(
		tool: string,
		args: Record<string, unknown> = {},
	): Promise<DriverResult> {
		await this.ensureDaemon()
		const payload = this.prepareArguments(args, tool)
		if (this.options.session && payload.session === undefined) {
			payload.session = this.options.session
		}

		let result = await this.execDriver(
			this.callArgs(tool, payload),
			this.callTimeoutMs,
		)
		let parsed = parseDriverOutput(result.stdout)

		// Long-lived REPLs and one-shot CLI calls may reuse a session that the
		// daemon has expired. Native Computer Use hides this lifecycle detail, so
		// revive an explicitly named session once and replay the rejected call.
		// The rejected call did not run, making this retry safe even for actions.
		if (
			tool !== "start_session" &&
			this.options.session &&
			payload.session === this.options.session &&
			isPreDispatchSessionEnded(parsed.result)
		) {
			const revived = await this.execDriver(
				this.callArgs("start_session", { session: this.options.session }),
				this.callTimeoutMs,
			)
			const revivedParsed = parseDriverOutput(revived.stdout)
			const revivalRefusal = refusalFromResult(revivedParsed.result)
			if (revived.code !== 0 || revivedParsed.isError || revivalRefusal) {
				throw driverError(
					revivalRefusal?.message ||
						revivedParsed.message ||
						revived.stderr.trim() ||
						"desktop helper session could not be revived.",
					revivalRefusal?.code,
					revivedParsed.result.structured,
				)
			}
			result = await this.execDriver(
				this.callArgs(tool, payload),
				this.callTimeoutMs,
			)
			parsed = parseDriverOutput(result.stdout)
		}

		if (result.code !== 0 && !result.stdout.trim()) {
			throw driverError(
				(
					result.stderr ||
					result.stdout ||
					`${tool} failed with exit ${result.code}`
				).trim(),
			)
		}

		if (parsed.isError || result.code !== 0) {
			const refusal = refusalFromResult(parsed.result)
			throw driverError(
				refusal?.message ||
					parsed.message ||
					result.stderr.trim() ||
					`${tool} failed.`,
				refusal?.code ||
					firstNonemptyString(asRecord(parsed.result.structured)?.code),
				parsed.result.structured,
			)
		}
		const refusal = refusalFromResult(parsed.result)
		if (refusal)
			throw driverError(refusal.message, refusal.code, parsed.result.structured)
		return parsed.result
	}

	/** Preserve SDK observation shape and normalize aliases only when the verified helper declares the contracts. */
	prepareArguments(
		args: Record<string, unknown>,
		tool?: string,
	): Record<string, unknown> {
		const payload = { ...args }
		// OpenSky consumes the complete structured native observation and applies
		// its own projection/diff. New drivers advertise their compact default;
		// preserve the SDK response contract without guessing by version number.
		if (
			tool === "get_window_state" &&
			this.compactWindowStateViews &&
			payload.full_output === undefined &&
			payload.tree_format === undefined &&
			payload.since === undefined
		) {
			payload.full_output = true
		}
		if (!this.tokenOnlyArguments) return payload
		if (
			payload.element_index !== undefined &&
			typeof payload.element_token !== "string"
		) {
			throw driverError(
				"This Driver requires a fresh element_token; observe again before acting on an index.",
				"invalid_element_target",
			)
		}
		if (typeof payload.element_token === "string") {
			delete payload.element_index
			delete payload.snapshot_id
		}
		if (tool === "get_window_state") {
			if (
				!this.supportsScreenshotFormat &&
				payload.screenshot_format !== undefined &&
				payload.screenshot_format !== "png"
			) {
				throw driverError(
					"This Driver publishes native window screenshots as PNG only.",
					"unsupported_screenshot_format",
				)
			}
			if (payload.screenshot_scale !== undefined) {
				throw driverError(
					"This Driver does not accept a native window screenshot scale override.",
					"unsupported_screenshot_scale",
				)
			}
			if (!this.supportsScreenshotFormat) delete payload.screenshot_format
		}
		// The newer driver owns observation timing through its launch settings.
		delete payload.window_change_timeout_ms
		return payload
	}

	async status(): Promise<{ running: boolean; text: string }> {
		const binary = await this.resolveBinary()
		if (!binary) {
			return { running: false, text: "desktop helper not found" }
		}
		await this.verifyBinary(binary)
		const result = await this.exec(binary, this.withSocket(["status"]), 4_000)
		return {
			running: result.code === 0,
			text: (result.stdout || result.stderr).trim() || `exit ${result.code}`,
		}
	}

	async ensureHelper(): Promise<string> {
		const existing = await this.resolveBinary()
		if (existing) return this.verifyBinary(existing)
		if (this.host)
			throw driverError(
				`Missing bundled driver in ${this.host}. Rebuild OpenSky.app.`,
				"driver_unavailable",
			)
		const override = this.binaryOverride()
		if (override) {
			throw driverError(
				`Cua Driver is not installed or executable at the configured path ${JSON.stringify(override)}. ${INSTALL_HELP}`,
				"driver_unavailable",
			)
		}
		throw driverError(
			`Cua Driver is not installed. ${INSTALL_HELP}`,
			"driver_unavailable",
		)
	}

	/** Check offline product metadata before any daemon start, MCP or GUI call. */
	private verifyBinary(binary: string): Promise<string> {
		if (this.verifiedBinary?.path === binary) return this.verifiedBinary.promise
		const promise = (async () => {
			const version = await this.exec(binary, ["--version"], 4_000)
			if (
				version.code !== 0 ||
				!/^cua-driver\s+\d+\.\d+\.\d+\S*$/.test(version.stdout.trim())
			) {
				throw driverError(
					`The helper at ${JSON.stringify(binary)} is not Cua Driver. ${INSTALL_HELP}`,
				)
			}
			// Both probes are local, cached with the binary and independent of a daemon.
			const [click, window] = await Promise.all([
				this.describeInputs(binary, "click"),
				this.describeInputs(binary, "get_window_state"),
			])
			this.compactWindowStateViews = "full_output" in window
			this.supportsScreenshotFormat = "screenshot_format" in window
			this.tokenOnlyArguments =
				"element_token" in click && !("element_index" in click)
			return binary
		})()
		this.verifiedBinary = { path: binary, promise }
		void promise.catch(() => {
			if (this.verifiedBinary?.promise === promise)
				this.verifiedBinary = undefined
		})
		return promise
	}

	private async describeInputs(
		binary: string,
		tool: string,
	): Promise<Record<string, unknown>> {
		const result = await this.exec(binary, ["describe", tool], 4_000)
		const schema = /^input_schema:\s*(\{[\s\S]*\})\s*$/m.exec(
			result.stdout,
		)?.[1]
		if (result.code === 0 && schema) {
			try {
				const properties = asRecord(JSON.parse(schema)?.properties)
				if (properties) return properties
			} catch {
				/* report an unusable driver contract below */
			}
		}
		throw driverError(
			`Cannot read Cua Driver's input schema for ${tool}. ${INSTALL_HELP}`,
			"unsupported_driver_observation_contract",
		)
	}

	async listTools(): Promise<string[]> {
		const result = await this.execDriver(["list-tools"], 4_000)
		if (result.code !== 0)
			throw driverError(
				"Cannot inspect installed driver registry: " + result.stderr.trim(),
				"driver_capability_unavailable",
			)
		const names = result.stdout
			.split(/\r?\n/)
			.filter(Boolean)
			.map((line) => line.split(":", 1)[0])
		if (
			!names.length ||
			names.some((name) => !/^[a-z][a-z0-9_]*$/.test(name))
		) {
			throw driverError(
				"Installed driver returned an invalid tool registry",
				"driver_capability_unavailable",
			)
		}
		return names
	}

	async grantPermissions(): Promise<{
		stdout: string
		stderr: string
		code: number
	}> {
		if (this.host) return this.exec("/usr/bin/open", [this.host], 4000)
		const binary = await this.ensureHelper()
		return this.exec(binary, this.withSocket(["permissions", "grant"]), 120_000)
	}

	async permissionStatus(): Promise<Record<string, unknown> | null> {
		const binary = await this.resolveBinary()
		if (!binary) return null
		await this.verifyBinary(binary)
		// permissions status always addresses the default app, never an explicit socket.
		if (this.socket) {
			return asRecord((await this.call("check_permissions")).structured) ?? null
		}
		const result = await this.exec(
			binary,
			["permissions", "status", "--json"],
			4_000,
		)
		try {
			return JSON.parse(result.stdout) as Record<string, unknown>
		} catch {
			return result.stdout || result.stderr
				? {
						status: (result.stdout || result.stderr).trim(),
						exitCode: result.code,
					}
				: null
		}
	}

	async ensureDaemon(): Promise<void> {
		if (this.daemonReady) return
		await this.ensureHelper()
		const status = await this.status()
		if (status.running) {
			this.daemonReady = true
			return
		}
		if (this.options.autoStart === false) {
			throw driverError("Cua Driver is not running. Run `opensky doctor`.")
		}

		const binary = await this.requireBinary()
		const serveArgs = [
			"serve",
			"--no-overlay",
			...(this.options.allowExistingBrowserProfiles
				? ["--grant", "existing-profile"]
				: []),
		]
		const target = detectTarget()
		if (this.host) {
			const result = await this.exec("/usr/bin/open", ["-g", this.host], 4000)
			if (result.code !== 0)
				throw driverError("Could not open OpenSky.app. " + result.stderr)
		} else if (target === "mac") {
			const appPath = await appBundleForDriver(binary)
			// Reuse an in-flight helper launch. `open -n` creates competing daemon
			// instances when multiple first-run commands arrive together.
			const opened = appPath
				? await this.exec(
						"/usr/bin/open",
						[
							"-g",
							appPath,
							...[
								"PATH",
								"CUA_DRIVER_WINDOW_CHANGE_TIMEOUT_MS",
								"CUA_DRIVER_WINDOW_CHANGE_POLL_MS",
							].flatMap((name) =>
								this.driverEnv()[name] === undefined
									? []
									: ["--env", `${name}=${this.driverEnv()[name]}`],
							),
							"--args",
							...this.withSocket(serveArgs),
						],
						3_000,
					)
				: undefined
			if (!opened || opened.code !== 0) {
				await this.spawnDetached(binary, this.withSocket(serveArgs))
			}
		} else if (target === "win") {
			await this.exec(binary, this.withSocket(["autostart", "kick"]), 15_000)
			const afterKick = await this.status()
			if (!afterKick.running) {
				await this.spawnDetached(binary, this.withSocket(serveArgs))
			}
		} else {
			await this.spawnDetached(binary, this.withSocket(serveArgs))
		}

		const deadline = Date.now() + (this.options.startTimeoutMs ?? 10_000)
		while (Date.now() < deadline) {
			const next = await this.status()
			if (next.running) {
				this.daemonReady = true
				return
			}
			await sleep(200)
		}
		if (this.host)
			throw driverError(
				"Open OpenSky.app to finish setup, then run opensky doctor.",
			)
		throw driverError(`Timed out waiting for Cua Driver. ${PERMISSION_HELP}`)
	}

	async requireBinary(): Promise<string> {
		return this.ensureHelper()
	}

	async resolveBinary(): Promise<string | null> {
		const override = this.binaryOverride()
		if (override) {
			return (await isExecutable(override)) ? override : null
		}
		const appPath = this.configuredAppPath()
		if (appPath) {
			const binary = join(appPath, "Contents", "MacOS", "cua-driver")
			return (await isExecutable(binary)) ? binary : null
		}
		const candidates = [
			...pathCandidates(
				detectTarget() === "win" ? "cua-driver.exe" : "cua-driver",
				this.driverEnv().PATH,
			),
			...defaultHelperPaths(this.configuredAppPath()),
		].filter((value): value is string => Boolean(value))

		for (const candidate of candidates) {
			if (await isExecutable(candidate)) return candidate
		}
		return null
	}

	private binaryOverride(): string | undefined {
		const env = this.options.env ?? process.env
		// OpenSky configuration wins over upstream Cua settings. Every selected binary
		// must pass the product identity check before it can be used.
		return (
			this.options.binaryPath ||
			env.OPENSKY_DRIVER_BINARY ||
			env.OPENSKY_DRIVER ||
			env.CUA_DRIVER_BINARY ||
			env.CUA_DRIVER_PATH
		)
	}

	private configuredAppPath(): string | undefined {
		if (this.host) return join(this.host, "Contents/Helpers/CuaDriver.app")
		const env = this.options.env ?? process.env
		return (
			this.options.appPath ||
			env.OPENSKY_DRIVER_APP_PATH ||
			env.CUA_DRIVER_APP_PATH
		)
	}

	private driverEnv(): NodeJS.ProcessEnv {
		const env = { ...(this.options.env ?? process.env) }
		const localBin = join(homedir(), ".local", "bin")
		// An environment without PATH must still find Mac system inspection tools.
		// LaunchServices does not inherit `open`'s environment unless passed via
		// --env; preserve an explicitly supplied PATH, including a restricted one.
		const current =
			env.PATH ??
			(detectTarget() === "mac" ? "/usr/bin:/bin:/usr/sbin:/sbin" : "")
		if (!current.split(delimiter).includes(localBin)) {
			env.PATH = current ? `${localBin}${delimiter}${current}` : localBin
		}
		if (this.tokenOnlyArguments && detectTarget() === "mac") {
			// Trusted host launch configuration, never a tool-controlled override.
			env.CUA_DRIVER_WINDOW_CHANGE_TIMEOUT_MS ??= "250"
			env.CUA_DRIVER_WINDOW_CHANGE_POLL_MS ??= "50"
		}
		return env
	}

	private callArgs(tool: string, args: Record<string, unknown>): string[] {
		return this.withSocket(["call", tool, JSON.stringify(args)])
	}

	private withSocket(args: string[]): string[] {
		return this.socket ? ["--socket", this.socket, ...args] : args
	}

	private async execDriver(args: string[], timeoutMs: number | null) {
		const binary = await this.requireBinary()
		return this.exec(binary, args, timeoutMs)
	}

	private exec(
		command: string,
		args: string[],
		timeoutMs: number | null,
	): Promise<{ stdout: string; stderr: string; code: number }> {
		const env = this.driverEnv()
		return new Promise((resolve, reject) => {
			const child = spawn(command, args, {
				env,
				stdio: ["ignore", "pipe", "pipe"],
			})
			let stdout = ""
			let stderr = ""
			child.stdout.setEncoding("utf8")
			child.stderr.setEncoding("utf8")
			child.stdout.on("data", (chunk: string) => {
				stdout += chunk
			})
			child.stderr.on("data", (chunk: string) => {
				stderr += chunk
			})
			const timer =
				timeoutMs === null
					? undefined
					: setTimeout(() => {
							child.kill("SIGKILL")
							reject(
								driverError(
									`desktop helper timed out after ${timeoutMs}ms; delivery is unknown. Stopping the client does not cancel the daemon action; the request was not replayed.`,
									"driver_transport_timeout",
									{ delivery: "unknown" },
								),
							)
						}, timeoutMs)
			child.on("error", (error) => {
				clearTimeout(timer)
				reject(error)
			})
			child.on("close", (code) => {
				clearTimeout(timer)
				resolve({ stdout, stderr, code: code ?? 1 })
			})
		})
	}

	private async spawnDetached(binary: string, args: string[]): Promise<void> {
		const child = spawn(binary, args, {
			detached: true,
			stdio: "ignore",
			env: this.driverEnv(),
		})
		child.unref()
	}
}

/** Only this exact admission refusal proves that the rejected operation did not run. */
export function isPreDispatchSessionEnded(result: DriverResult): boolean {
	const structured = asRecord(result.structured)
	const refusal = asRecord(structured?.refusal)
	return (
		structured?.status === "refused" &&
		refusal?.code === "session_ended" &&
		structured.effect === undefined &&
		structured.delivery === undefined &&
		refusal.detail === undefined
	)
}

export function parseDriverOutput(stdout: string): {
	isError: boolean
	message: string
	result: DriverResult
} {
	const trimmed = stdout.trim()
	if (!trimmed) {
		return {
			isError: false,
			message: "",
			result: { structured: null, text: "", raw: null },
		}
	}

	let parsed: unknown
	try {
		parsed = JSON.parse(trimmed)
	} catch {
		return {
			isError: false,
			message: "",
			result: { structured: trimmed, text: trimmed, raw: trimmed },
		}
	}

	if (
		isRecord(parsed) &&
		(Array.isArray(parsed.content) ||
			"structuredContent" in parsed ||
			typeof parsed.isError === "boolean")
	) {
		const structured =
			parsed.structuredContent ?? extractJsonFromContent(parsed.content)
		const text = contentToText(parsed.content) || stringifyUnknown(structured)
		const isError = parsed.isError === true
		return {
			isError,
			message: isError ? text || "desktop helper returned an error" : "",
			result: { structured: structured ?? null, text, raw: parsed },
		}
	}

	return {
		isError: false,
		message: "",
		result: {
			structured: parsed,
			text: stringifyUnknown(parsed),
			raw: parsed,
		},
	}
}

function refusalFromResult(
	result: DriverResult,
): { code?: string; message: string } | null {
	const diagnostic = isRecord(result.raw)
		? contentToText(result.raw.content)
		: undefined
	return parseDriverRefusal(result.structured, diagnostic)
}

/** Normalize refusals; diagnostic text alone can never classify an outcome. */
export function parseDriverRefusal(
	structured: unknown,
	diagnosticText?: string,
): { code?: string; message: string } | null {
	if (!isRecord(structured)) return null
	const explicitRefusal = isRecord(structured.refusal)
		? structured.refusal
		: undefined
	if (
		structured.effect !== "refused" &&
		structured.status !== "refused" &&
		!firstNonemptyString(explicitRefusal?.code, explicitRefusal?.message)
	)
		return null

	const nested = explicitRefusal ?? structured
	const reason = isRecord(nested.reason) ? nested.reason : undefined
	const projectedError = isRecord(structured.error)
		? structured.error
		: undefined
	const code = firstNonemptyString(
		nested.code,
		reason?.code,
		projectedError?.code,
	)
	const exactMessage = firstNonemptyString(
		reason?.message,
		reason?.detail,
		nested.reason,
		nested.message,
		structured.reason,
		structured.message,
		projectedError?.hint,
		projectedError?.message,
		structured.summary,
	)
	const escalation = isRecord(structured.escalation)
		? structured.escalation
		: undefined
	// These are the closed public ActionResult enums, not an inferred refusal
	// code or permission to switch routes. Many exact causes share one reason.
	const target = escalation?.target
	const escalationReason = escalation?.reason
	const validEscalation =
		typeof target === "string" &&
		["pixel", "foreground", "page", "session"].includes(target) &&
		typeof escalationReason === "string" &&
		[
			"route_unavailable",
			"delivery_failed",
			"effect_unconfirmed",
			"suspected_noop",
			"permission_required",
		].includes(escalationReason)
	const fallback = validEscalation
		? `The desktop helper refused the request. Driver escalation: target=${target}, reason=${escalationReason}.`
		: "The desktop helper refused the request."
	const detail = isRecord(nested.detail) ? nested.detail : undefined
	const delivery = isRecord(structured.delivery)
		? structured.delivery
		: undefined
	const unknownDelivery =
		delivery?.mode === "unknown" ||
		structured.delivery === "unknown" ||
		detail?.delivery === "unknown"
	const message = boundedDiagnostic(
		firstNonemptyString(exactMessage, diagnosticText, code) ?? fallback,
	)
	return {
		code: code && code.length <= 256 ? code : undefined,
		message:
			message +
			(unknownDelivery
				? " Action delivery is unknown; do not retry automatically."
				: ""),
	}
}

function firstNonemptyString(...values: unknown[]): string | undefined {
	return values.find(
		(value): value is string =>
			typeof value === "string" && value.trim().length > 0,
	)
}

function boundedDiagnostic(value: string, limit = 4_000): string {
	if (value.length <= limit) return value
	// Keep both ends: a final delivery warning must not disappear behind a long
	// platform error. This is a display bound, not evidence that a retry is safe.
	const marker = " …[truncated]… "
	const prefix = Math.floor((limit - marker.length) * 0.75)
	return (
		value.slice(0, prefix) +
		marker +
		value.slice(-(limit - marker.length - prefix))
	)
}

export function asArray<T = unknown>(value: unknown): T[] {
	return Array.isArray(value) ? (value as T[]) : []
}

function extractJsonFromContent(content: unknown): unknown {
	const text = contentToText(content)
	if (!text) return undefined
	try {
		return JSON.parse(text)
	} catch {
		return undefined
	}
}

function contentToText(content: unknown): string {
	if (!Array.isArray(content)) return ""
	return content
		.flatMap((item) =>
			isRecord(item) && item.type === "text" && typeof item.text === "string"
				? [item.text]
				: [],
		)
		.join("\n")
		.trim()
}

function stringifyUnknown(value: unknown): string {
	if (typeof value === "string") return value
	if (value == null) return ""
	try {
		return JSON.stringify(value, null, 2)
	} catch {
		return String(value)
	}
}

async function isExecutable(path: string): Promise<boolean> {
	try {
		await access(path, constants.X_OK)
		return true
	} catch {
		return false
	}
}

/** Resolve symlinks and accept only an executable directly in an app's MacOS directory. */
export async function appBundleForDriver(
	binary: string,
): Promise<string | undefined> {
	try {
		const executable = await realpath(binary)
		const macOS = dirname(executable)
		const contents = dirname(macOS)
		const app = dirname(contents)
		return basename(macOS) === "MacOS" &&
			basename(contents) === "Contents" &&
			basename(app).endsWith(".app")
			? app
			: undefined
	} catch {
		return undefined
	}
}

function defaultHelperPaths(appPath?: string): string[] {
	const home = homedir()
	const app = appPath ?? "/Applications/CuaDriver.app"
	return [
		join(home, ".local", "bin", "cua-driver"),
		join(home, ".local", "bin", "cua-driver.exe"),
		"/usr/local/bin/cua-driver",
		"/opt/homebrew/bin/cua-driver",
		join(app, "Contents/MacOS/cua-driver"),
	]
}

function pathCandidates(
	binaryName: string,
	pathValue = process.env.PATH,
): string[] {
	if (!pathValue) return []
	return pathValue
		.split(delimiter)
		.filter(Boolean)
		.map((entry) => join(entry, binaryName))
}

function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms))
}

export function platformTarget(): OpenSkyTarget {
	return detectTarget()
}
