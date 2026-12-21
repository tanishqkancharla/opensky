import { App } from "./App.js"
import { Tab, type TabTarget } from "./Tab.js"
import { Session, type SessionOptions } from "./Session.js"
import { asRecord } from "./record.js"
import { invalidParams, OpenSkyError } from "./errors.js"

export interface AgentOptions extends SessionOptions {
	maxChars?: number
	emit?: (text: string) => void
}

export interface AgentWindow {
	windowId: number
	pid: number
	app: string
	title: string
}

export class Agent {
	readonly #session: Session
	readonly #maxChars?: number
	readonly #emit?: (text: string) => void

	constructor(options: AgentOptions) {
		this.#session = new Session(options)
		this.#maxChars = options.maxChars
		this.#emit = options.emit
	}

	async listWindows(app?: string): Promise<AgentWindow[]> {
		const { structured } = await this.#session.call(
			"list_windows",
			app ? { app } : {},
		)
		const items = Array.isArray(structured)
			? structured
			: asRecord(structured)?.windows
		if (!Array.isArray(items))
			throw new OpenSkyError("Invalid window inventory", "invalid_snapshot")
		return items.flatMap((w) => {
			if (
				!w ||
				w.kind === "window_sharing_indicator" ||
				!Number.isSafeInteger(w.pid) ||
				!Number.isSafeInteger(w.window_id)
			)
				return []
			const name = String(w.app_name ?? w.app ?? "")
			if (app && name.toLowerCase() !== app.toLowerCase()) return []
			return [
				{
					windowId: w.window_id,
					pid: w.pid,
					app: name,
					title: String(w.title ?? ""),
				},
			]
		})
	}

	async getTab(target: TabTarget) {
		const tab = new Tab(this.#session, target, this.#maxChars, this.#emit)
		await tab.getAXState({ emit: true })
		return tab
	}

	async getApp(ref: string | { windowId: number }) {
		if (typeof ref === "string" && !ref.trim())
			throw invalidParams("Expected an app name")
		const matches =
			typeof ref === "string"
				? await this.listWindows(ref.trim())
				: (await this.listWindows()).filter((w) => w.windowId === ref.windowId)
		if (matches.length !== 1) {
			throw new OpenSkyError(
				(matches.length ? "Multiple windows." : "No matching window.") +
					" Use listWindows() and getApp({windowId}).",
				"window_unresolved",
			)
		}

		const app = new App(this.#session, matches[0], this.#maxChars)
		const text = await app.getAXState()
		this.#emit?.(text)
		return app
	}

	close() {
		return this.#session.close()
	}
}

export function createAgent(options: AgentOptions = {}) {
	return new Agent(options)
}
