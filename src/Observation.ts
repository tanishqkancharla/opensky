import { OpenSkyError, invalidParams } from "./errors.js"

export interface AgentSelector {
	role?: string
	name?: string
	/** Zero-based match in the latest tree, in driver order. */
	nth?: number
}

interface Row {
	id: number
	sourceIndex: number
	value: string
	key: string
	role: string
	name: string
	token?: string
	line: string
}

function text(value: unknown): string {
	return ["string", "number", "boolean"].includes(typeof value)
		? String(value).replace(/\s+/g, " ").trim()
		: ""
}

function roleName(value: unknown): string {
	return text(value).toLowerCase().replace(/^ax/, "")
}

function parseRow(item: Record<string, unknown>) {
	const role = roleName(item.role) || "element"
	const name =
		text(item.label) || text(item.description) || text(item.placeholder)
	const value = text(item.value)
	const flags = [
		item.enabled === false && "disabled",
		item.focused === true && "focused",
		item.selected === true && "selected",
		typeof item.checked === "boolean" &&
			(item.checked ? "checked" : "unchecked"),
		typeof item.expanded === "boolean" &&
			(item.expanded ? "expanded" : "collapsed"),
	].filter(Boolean)
	const summary = [
		role,
		name,
		value && value !== name && `= ${value}`,
		flags.length && `[${flags.join(" ")}]`,
	]
		.filter(Boolean)
		.join(" ")
	const key = JSON.stringify([
		role,
		name,
		item.native_object_id,
		item.identifier,
		item.parent_index,
	])
	const token =
		typeof item.element_token === "string" ? item.element_token : undefined
	return { role, name, key, token, summary, value }
}

// Only unique identities can inherit an index. Tokens always come from the latest read.
function uniqueKeys<T extends { key: string }>(rows: Iterable<T>) {
	const unique = new Map<string, T | null>()
	for (const row of rows) unique.set(row.key, unique.has(row.key) ? null : row)
	return unique
}

/** One instance per exact window. No driver tokens appear in model-facing text. */
export class AgentObservation {
	private rows = new Map<number, Row>()
	private readonly ambiguous = new Set<number>()
	private nextId = 0
	private fresh = true
	private readonly maxChars: number

	constructor(options: { maxChars?: number } = {}) {
		this.maxChars = options.maxChars ?? 6000
		if (!Number.isSafeInteger(this.maxChars) || this.maxChars < 32) {
			throw invalidParams("maxChars must be an integer of at least 32")
		}
	}

	get elements() {
		return Array.from(this.rows.values(), ({ id, role, name, value }) => ({
			id,
			role,
			name,
			...(value ? { value } : {}),
		}))
	}

	invalidate(): void {
		this.rows.clear()
		this.fresh = true
	}

	update(
		snapshot: unknown,
		options: { disableDiffing?: boolean } = {},
	): string {
		const previous = this.rows
		const full = this.fresh || options.disableDiffing === true
		this.rows = new Map()
		this.fresh = true
		const { incoming, partial } = parseSnapshot(snapshot)
		const rows = this.#assignIds(incoming, previous, full)
		const body = renderRows(previous, rows, full)
		return this.#save(rows, body, partial)
	}

	#assignIds(
		incoming: ReturnType<typeof parseSnapshot>["incoming"],
		previous: Map<number, Row>,
		full: boolean,
	) {
		const before = uniqueKeys(previous.values())
		const after = uniqueKeys(incoming)
		// Match visually identical duplicate rows only for rendering. Never
		// silently rebind their old numeric handles to a different control.
		const byIndex = new Map(
			[...previous.values()].map((row) => [row.sourceIndex, row]),
		)
		this.ambiguous.clear()
		const initial = this.nextId === 0
		const rows = new Map<number, Row>()
		for (const item of incoming) {
			const sameSlot = byIndex.get(item.index)
			const duplicate =
				!full &&
				after.get(item.key) === null &&
				before.get(item.key) === null &&
				sameSlot?.key === item.key &&
				sameSlot.line === sameSlot.id + " " + item.summary
			const old = duplicate
				? sameSlot
				: after.get(item.key) && before.get(item.key)
			const id = old?.id ?? (initial ? item.index : this.nextId++)
			this.nextId = Math.max(this.nextId, id + 1)
			if (duplicate) this.ambiguous.add(id)
			rows.set(id, {
				...item,
				sourceIndex: item.index,
				id,
				line: `${id} ${item.summary}`,
			})
		}

		return rows
	}

	#save(rows: Map<number, Row>, body: string, partial: boolean) {
		const marker = "\n[truncated]"

		if (body.length + (partial ? marker.length : 0) > this.maxChars) {
			// Rebuild a full bounded baseline. Never leave stale references live for
			// changes or removals the model did not see.
			let prefix = ""
			for (const row of rows.values()) {
				const next = prefix ? prefix + "\n" + row.line : row.line
				if (next.length > this.maxChars - marker.length) {
					if (!prefix) prefix = next.slice(0, this.maxChars - marker.length)
					break
				}
				prefix = next
				this.rows.set(row.id, row)
			}
			return prefix + marker
		}
		this.rows = rows
		this.fresh = false
		return body + (partial ? marker : "")
	}

	resolve(target: number | AgentSelector): string {
		let row: Row | undefined
		if (typeof target === "number") {
			row = this.rows.get(target)
			if (!row || this.ambiguous.has(target))
				throw new OpenSkyError(
					`Stale index ${target}. Refresh the window state.`,
					"stale_element",
				)
		} else {
			const role = roleName(target?.role)
			const name = text(target?.name).toLowerCase()
			const nth = target?.nth
			if (!role && !name)
				throw invalidParams("Selector requires a role or name")
			if (nth !== undefined && (!Number.isSafeInteger(nth) || nth < 0))
				throw invalidParams("Invalid nth")
			const matches = [...this.rows.values()].filter(
				(item) =>
					(!role || item.role === role) &&
					(!name || item.name.toLowerCase() === name),
			)
			if (matches.length > 1 && nth === undefined) {
				throw new OpenSkyError(
					"Ambiguous selector. Specify nth or a numeric index.",
					"ambiguous_element",
				)
			}
			row = matches[nth ?? 0]
			if (!row)
				throw new OpenSkyError(
					"No match in the current observation",
					"element_not_found",
				)
		}
		if (!row.token)
			throw new OpenSkyError("Missing driver element token", "invalid_snapshot")
		return row.token
	}
}

function parseSnapshot(snapshot: unknown) {
	if (
		!snapshot ||
		typeof snapshot !== "object" ||
		!("elements" in snapshot) ||
		!Array.isArray(snapshot.elements)
	) {
		throw new OpenSkyError(
			"Expected get_window_state elements",
			"invalid_snapshot",
		)
	}
	const indices = new Set<number>()
	const incoming = snapshot.elements.map((item) => {
		const index = item?.element_index
		if (!Number.isSafeInteger(index) || index < 0 || indices.has(index)) {
			throw new OpenSkyError(
				"Invalid or duplicate element index",
				"invalid_snapshot",
			)
		}
		indices.add(index)
		return { index, ...parseRow(item) }
	})
	return {
		incoming,
		partial: "truncated" in snapshot && snapshot.truncated === true,
	}
}

function renderRows(
	previous: Map<number, Row>,
	rows: Map<number, Row>,
	full: boolean,
) {
	const lines: string[] = []
	if (!full) {
		for (const id of previous.keys()) if (!rows.has(id)) lines.push(`- ${id}`)
	}
	for (const { id, line } of rows.values()) {
		const old = previous.get(id)
		if (full) lines.push(line)
		else if (!old) lines.push(`+ ${line}`)
		else if (old.line !== line) lines.push(`~ ${line}`)
	}
	return lines.join("\n") || (full ? "Empty tree" : "No change")
}
