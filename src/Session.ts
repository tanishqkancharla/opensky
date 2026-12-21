import { randomUUID } from "node:crypto"
import { AsyncLifecycle } from "./async-lifecycle.js"
import {
	asRecord,
	CuaDriverClient,
	type CuaDriverOptions,
	type DriverClient,
} from "./driver.js"
import { invalidParams, OpenSkyError } from "./errors.js"
import { StdioMcpDriverClient } from "./mcp-driver.js"
import { detectTarget } from "./platform.js"

export type Driver = Pick<DriverClient, "call">

export interface SessionOptions {
	driver?: Driver
	driverOptions?: Omit<CuaDriverOptions, "session">
	transport?: "cli" | "mcp"
	session?: string
}

export class Session implements Driver {
	readonly #driver: Driver
	readonly #lifecycle = new AsyncLifecycle("Agent", () => this.#finish())
	readonly #session?: string
	#used = false

	constructor({ driver, driverOptions, transport, session }: SessionOptions) {
		if (driver) {
			if (driverOptions || transport || session !== undefined)
				throw invalidParams("Injected drivers own their transport and session")
			this.#driver = driver
			return
		}
		this.#session = session?.trim() || "opensky-" + randomUUID()
		const options = {
			allowExistingBrowserProfiles: false,
			...driverOptions,
			session: this.#session,
		}
		const mode = transport ?? (detectTarget() === "mac" ? "mcp" : "cli")
		this.#driver =
			mode === "mcp"
				? new StdioMcpDriverClient(options)
				: new CuaDriverClient(options)
	}

	async call(tool: string, args?: Record<string, unknown>) {
		return this.#lifecycle.run(tool, async () => {
			try {
				const result = await this.#driver.call(tool, args)
				this.#used = true
				return result
			} catch (error) {
				// A failed call may still have reached the daemon.
				if (
					!(
						error instanceof OpenSkyError && error.code === "driver_unavailable"
					)
				)
					this.#used = true
				throw error
			}
		})
	}

	close() {
		return this.#lifecycle.close()
	}

	async #finish() {
		if (!this.#session || !this.#used) return
		try {
			const result = await this.#driver.call("end_session", {
				session: this.#session,
			})
			const receipt = asRecord(result.structured)
			if (receipt?.session !== this.#session || receipt.active !== false) {
				throw new OpenSkyError(
					"Driver did not confirm session closure",
					"session_end_unconfirmed",
				)
			}
		} finally {
			if (this.#driver instanceof StdioMcpDriverClient) {
				const receipt = await this.#driver.closeTransport()
				if (!receipt.verified)
					throw new OpenSkyError(
						"Driver transport did not close cleanly",
						"transport_close_unconfirmed",
					)
			}
		}
	}
}
