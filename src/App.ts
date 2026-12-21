import type { AgentWindow } from "./Agent.js"
import type { Driver } from "./Session.js"
import { AgentObservation, type AgentSelector } from "./Observation.js"
import { asRecord } from "./record.js"
import { invalidParams, OpenSkyError } from "./errors.js"
import { parseXdotoolKey, toMacDriverKey } from "./keys.js"
import { detectTarget } from "./platform.js"

export class App {
	readonly #driver: Driver
	readonly #target: { pid: number; window_id: number }
	readonly #observation: AgentObservation
	#state = ""
	#query?: string
	#actionable = false
	#busy = false

	constructor(
		driver: Driver,
		readonly window: AgentWindow,
		maxChars?: number,
	) {
		this.#driver = driver
		this.#target = { pid: window.pid, window_id: window.windowId }
		this.#observation = new AgentObservation({ maxChars })
	}

	get elements() {
		return this.#actionable ? this.#observation.elements : []
	}

	get state() {
		return this.#state
	}

	async #exclusive<T>(operation: () => Promise<T>): Promise<T> {
		if (this.#busy)
			throw invalidParams("Await the pending window operation first")
		this.#busy = true
		this.#actionable = false
		try {
			return await operation()
		} finally {
			this.#busy = false
		}
	}

	async #read(screenshot: boolean, filter?: string) {
		const result = await this.#driver.call("get_window_state", {
			...this.#target,
			include_screenshot: screenshot,
			include_accessibility_tree: !screenshot,
			...(!screenshot && { tree_format: "elements" }),
			...(filter && { query: filter }),
		})
		const data = asRecord(result.structured)
		if (
			(data?.pid !== undefined && data.pid !== this.#target.pid) ||
			(data?.window_id !== undefined &&
				data.window_id !== this.#target.window_id)
		) {
			throw new OpenSkyError("Window changed. Bind again.", "target_changed")
		}
		return result
	}

	getAXState(opts: { disableDiffing?: boolean; query?: string } = {}) {
		return this.#exclusive(async () => {
			const filter = opts.query?.trim() || undefined
			try {
				const result = await this.#read(false, filter)
				this.#state = this.#observation.update(result.structured, {
					disableDiffing: opts.disableDiffing || this.#query !== filter,
				})
				this.#query = filter
				this.#actionable = true
				return this.#state
			} catch (error) {
				this.#observation.invalidate()
				throw error
			}
		})
	}

	getScreenshot(): Promise<Uint8Array> {
		return this.#exclusive(async () => {
			this.#observation.invalidate()
			const content = asRecord((await this.#read(true)).raw)?.content
			const image =
				Array.isArray(content) && content.find((item) => item?.type === "image")
			if (!image?.data)
				throw new OpenSkyError(
					"No screenshot returned",
					"screenshot_unavailable",
				)
			return Buffer.from(image.data, "base64")
		})
	}

	async click(on: number | AgentSelector) {
		if (!this.#actionable)
			throw new OpenSkyError(
				"Stale view. Call getAXState() first.",
				"stale_element",
			)
		const element_token = this.#observation.resolve(on)
		await this.#exclusive(() =>
			this.#driver.call("click", { ...this.#target, element_token }),
		)
	}

	async typeText(text: string) {
		await this.#exclusive(() =>
			this.#driver.call("type_text", { ...this.#target, text }),
		)
	}

	async pressKey(key: string) {
		const platform = detectTarget()
		const parsed = parseXdotoolKey(key, platform)
		const keys = platform === "mac" ? toMacDriverKey(parsed) : parsed
		await this.#exclusive(() =>
			this.#driver.call("press_key", { ...this.#target, ...keys }),
		)
	}
}
