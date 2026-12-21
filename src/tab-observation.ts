import { OpenSkyError } from "./errors.js"
import { asRecord } from "./record.js"

export function tabObservation(
	result: Record<string, unknown>,
	ids: { target_id: string; tab_id: string },
	limit: number,
) {
	const snapshot = asRecord(result.snapshot) ?? {}
	if (
		result.status !== "ok" ||
		result.mode !== "snapshot" ||
		result.target_id !== ids.target_id ||
		result.tab_id !== ids.tab_id ||
		snapshot.format !== "semantic_v2" ||
		typeof snapshot.id !== "string" ||
		!snapshot.id ||
		!Array.isArray(result.refs)
	) {
		throw new OpenSkyError(
			"Expected an exact semantic tab snapshot",
			"invalid_snapshot",
		)
	}
	const seen = new Set<string>()
	const rows: { ref: string; actions: string[]; line: string }[] = []
	for (const entry of result.refs) {
		const { ref, actions, role, name, value } = asRecord(entry) ?? {}
		if (
			typeof ref !== "string" ||
			!ref.startsWith(snapshot.id + ":") ||
			!/^\d+$/.test(ref.slice(snapshot.id.length + 1)) ||
			seen.has(ref)
		) {
			throw new OpenSkyError(
				"Invalid or duplicate browser ref",
				"invalid_snapshot",
			)
		}
		seen.add(ref)
		if (!Array.isArray(actions)) continue
		const allowed = actions.filter(
			(action) => action === "click" || action === "type",
		)
		if (!allowed.length) continue
		const line = [ref, role, name, value, `[${allowed.join(" ")}]`]
			.filter((item) => typeof item === "string" && item)
			.join(" ")
			.replace(/\s+/g, " ")
		rows.push({ ref, actions: allowed, line })
	}
	const outline = typeof result.outline === "string" ? result.outline : ""
	const full =
		[...rows.map((row) => row.line), outline].filter(Boolean).join("\n") ||
		"Empty page"
	const marker = "\n[truncated]"
	const partial = snapshot.complete === false || full.length > limit
	const budget = partial ? limit - marker.length : limit
	let length = 0
	const visible = new Map<string, string[]>()
	for (const row of rows) {
		length += row.line.length
		if (length > budget) break
		visible.set(row.ref, row.actions)
		length++
	}

	return {
		state: full.slice(0, budget) + (partial ? marker : ""),
		refs: visible,
	}
}
