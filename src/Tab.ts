import { asRecord } from "./record.js"
import { invalidParams, OpenSkyError } from "./errors.js"
import type { Driver } from "./Session.js"
import { tabObservation } from "./tab-observation.js"

export interface TabTarget {
	targetId: string
	tabId: string
}

/** Attach to existing driver credentials. No preparation, launch, focus or close. */
export class Tab {
	readonly #driver: Driver
	readonly #ids: { target_id: string; tab_id: string }
	readonly #limit: number
	readonly #emit?: (text: string) => void
	#state = ""
	#refs = new Map<string, string[]>()
	#busy = false

	constructor(
		driver: Driver,
		target: TabTarget,
		limit = 6000,
		emit?: (text: string) => void,
	) {
		this.#driver = driver
		this.#emit = emit
		this.#limit = limit
		this.#ids = { target_id: target.targetId, tab_id: target.tabId }
		if (!this.#ids.target_id?.trim() || !this.#ids.tab_id?.trim())
			throw invalidParams("Expected exact targetId and tabId")
		if (!Number.isSafeInteger(limit) || limit < 32)
			throw invalidParams("maxChars must be an integer of at least 32")
	}

	get state() {
		return this.#state
	}

	async #call(tool: string, args: Record<string, unknown>) {
		if (this.#busy) throw invalidParams("Await the pending tab operation first")
		this.#busy = true
		this.#refs.clear()
		this.#state = ""
		try {
			const { structured } = await this.#driver.call(tool, {
				...this.#ids,
				...args,
			})
			const result = asRecord(structured) ?? {}
			if (result.effect === "refused" || result.status === "refused") {
				const reason = asRecord(result.error ?? result.refusal)?.code
				throw new OpenSkyError(
					`${tool} refused`,
					typeof reason === "string" ? reason : "browser_refused",
				)
			}
			if (result.effect === "partial" || result.effect === "suspected_noop") {
				throw new OpenSkyError(
					`${tool} returned ${result.effect}. Observe again before retrying.`,
					result.effect,
				)
			}
			if (
				(result.status !== undefined && result.status !== "ok") ||
				(result.target_id !== undefined &&
					result.target_id !== this.#ids.target_id) ||
				(result.tab_id !== undefined && result.tab_id !== this.#ids.tab_id)
			) {
				throw new OpenSkyError(
					"Cannot confirm exact browser target. Observe again before retrying.",
					"browser_target_mismatch",
				)
			}
			return result
		} finally {
			this.#busy = false
		}
	}

	#requireAction(ref: string, action: string) {
		const actions = this.#refs.get(ref)
		if (!actions)
			throw new OpenSkyError(
				"Stale or unseen browser ref. Read the tab again.",
				"stale_element",
			)
		if (!actions.includes(action))
			throw invalidParams(`Ref does not support ${action}`)
	}

	async getAXState({
		emit = false,
		query,
	}: { emit?: boolean; query?: string } = {}) {
		const result = await this.#call("get_browser_state", {
			snapshot_format: "semantic_v2",
			include_screenshot: false,
			...(query ? { query } : {}),
		})

		const view = tabObservation(result, this.#ids, this.#limit)
		this.#state = view.state
		this.#refs = view.refs
		if (emit) this.#emit?.(this.#state)
		return this.#state
	}

	async click(
		ref: string,
		{ inputRoute = "trusted" }: { inputRoute?: "trusted" | "dom_event" } = {},
	) {
		this.#requireAction(ref, "click")
		await this.#call("browser_click", { ref, input_route: inputRoute })
	}

	async typeText(ref: string, text: string) {
		this.#requireAction(ref, "type")
		await this.#call("browser_type", { ref, text, mode: "insert_text" })
	}

	async goto(url: string) {
		if (
			!URL.canParse(url) ||
			!["http:", "https:"].includes(new URL(url).protocol)
		) {
			throw invalidParams("Use an absolute http or https URL")
		}
		await this.#call("browser_navigate", { url })
	}
}
