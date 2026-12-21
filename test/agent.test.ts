import { fileURLToPath } from "node:url"
import { test } from "node:test"
import assert from "node:assert/strict"
import { createAgent, AsyncRepl } from "../src/index.js"

function harness() {
	const calls: [string, Record<string, unknown>][] = []
	const logs: string[] = []
	const windows = [{ app_name: "Notes", pid: 8, window_id: 21, title: "Draft" }]
	let version = 0
	const driver = {
		async call(tool: string, args: Record<string, unknown> = {}) {
			calls.push([tool, args])
			if (tool === "list_windows")
				return { structured: { windows }, raw: {}, text: "" }
			if (args.include_screenshot)
				return {
					structured: {},
					raw: { content: [{ type: "image", data: "YWJj" }] },
					text: "",
				}
			if (tool === "get_window_state") {
				version++
				return {
					structured: {
						pid: 8,
						window_id: args.window_id,
						elements: [
							{
								element_index: 4,
								role: "AXButton",
								label: "Save",
								element_token: "secret-" + version,
							},
							{
								element_index: 6,
								role: "AXTextField",
								label: "Title",
								value: version === 1 ? "Draft" : "Done",
							},
						],
					},
					raw: {},
					text: "",
				}
			}
			return { structured: {}, raw: {}, text: "" }
		},
	}
	const cua = createAgent({ driver, emit: (text) => logs.push(text) })
	return { cua, calls, logs, windows }
}

test("bind, act, see a diff in four upstream calls with no pixels or token output", async () => {
	const { cua, calls, logs } = harness()
	const app = await cua.getApp("Notes")
	assert.deepEqual(logs, ["4 button Save\n6 textfield Title = Draft"])
	await app.click(4)
	assert.equal(await app.getAXState(), "~ 6 textfield Title = Done")
	assert.deepEqual(
		calls.map(([name]) => name),
		["list_windows", "get_window_state", "click", "get_window_state"],
	)
	assert.equal(calls[1][1].include_screenshot, false)
	assert.deepEqual(calls[2][1], {
		pid: 8,
		window_id: 21,
		element_token: "secret-1",
	})
	await app.click({ role: "button", name: "Save" })
	assert.equal(calls.at(-1)![1].element_token, "secret-2")
	assert.equal(await app.getAXState(), "No change")
	assert.match(await app.getAXState({ disableDiffing: true }), /4 button Save/)
	await cua.close()
	await assert.rejects(app.click(4), /closed/)
	assert.equal(calls.length, 7)
})

test("ambiguous windows require explicit identity and screenshots invalidate old indices", async () => {
	const { cua, windows, calls } = harness()
	windows.push({ ...windows[0], window_id: 22 })
	await assert.rejects(cua.getApp("Notes"), /windowId/)
	const app = await cua.getApp({ windowId: 22 })
	assert.equal(Buffer.from(await app.getScreenshot()).toString(), "abc")
	await assert.rejects(app.click(4), /Stale/)
	assert.equal(calls.at(-1)![0], "get_window_state")
})

test("agent binding survives REPL cells without leaking session internals", async () => {
	const { cua, calls } = harness()
	const repl = new AsyncRepl({ context: { cua } })
	await repl.evaluate('let notes = await cua.getApp("Notes")')
	const result = await repl.evaluate(
		'await notes.typeText("Done"); await notes.pressKey("Return"); await notes.getAXState()',
	)
	assert.equal(result.value, "~ 6 textfield Title = Done")
	assert.deepEqual(
		calls.slice(2, 4).map(([tool]) => tool),
		["type_text", "press_key"],
	)
	assert.equal(calls[3][1].key, "return")
})

test("query narrows a fresh view and can't silently reuse an index after input", async () => {
	const { cua, calls } = harness()
	const app = await cua.getApp("Notes")
	await app.click(4)
	await assert.rejects(app.click(4), /Stale/)
	assert.equal(calls.length, 3)
	assert.match(await app.getAXState({ query: "Save" }), /button Save/)
	assert.equal(calls.at(-1)![1].query, "Save")
	assert.match(await app.getAXState(), /button Save/)
})

test("one edit to a large view stays small and needs one new read", async () => {
	let reads = 0
	const cua = createAgent({
		driver: {
			async call(tool) {
				const elements = Array.from({ length: 120 }, (_, i) => ({
					element_index: i,
					role: "AXButton",
					label: "Item " + i,
					value: i === 80 && reads > 0 ? "Updated" : "",
					element_token: "private-" + i,
				}))
				if (tool === "get_window_state") reads++
				return {
					structured: {
						windows: [{ pid: 1, window_id: 2, app_name: "Items" }],
						elements,
					},
					raw: {},
					text: "",
				}
			},
		},
	})
	const app = await cua.getApp("Items")
	const before = app.state
	const diff = await app.getAXState()
	assert.equal(diff, "~ 80 button Item 80 = Updated")
	assert.ok(diff.length * 50 < before.length)
	assert.equal(reads, 2)
})

test("the package exposes a single computer-use entry point", async () => {
	const api = await import("../src/index.js")
	for (const name of [
		"opensky",
		"cua",
		"createCua",
		"createOpenSky",
		"OpenSkyHost",
	])
		assert.ok(!(name in api), name)
})

test("close drains a borrowed driver without ending its session", async () => {
	let release!: () => void
	const pending = new Promise<void>((resolve) => {
		release = resolve
	})
	const calls: string[] = []
	const agent = createAgent({
		driver: {
			async call(tool) {
				calls.push(tool)
				await pending
				return { structured: [], text: "", raw: {} }
			},
		},
	})
	const read = agent.listWindows()
	const closing = agent.close()
	assert.equal(agent.close(), closing)
	await assert.rejects(agent.listWindows(), /closing/)
	release()
	await Promise.all([read, closing])
	assert.deepEqual(calls, ["list_windows"])
})

test("a missing executable leaves no session to end", async () => {
	const agent = createAgent({
		transport: "cli",
		driverOptions: { binaryPath: "/missing/opensky-fixture" },
	})
	await assert.rejects(agent.listWindows(), { code: "driver_unavailable" })
	await agent.close()
})

test(
	"owned MCP calls share one named session through shutdown",
	{ skip: process.platform === "win32" },
	async () => {
		const agent = createAgent({
			transport: "mcp",
			session: "test-owner",
			driverOptions: {
				binaryPath: fileURLToPath(
					new URL("./fixtures/mcp-driver-fixture.mjs", import.meta.url),
				),
				socket: "/tmp/opensky-inert-fixture.sock",
				env: { ...process.env, MCP_FIXTURE_MODE: "agent-session" },
			},
		})
		try {
			assert.deepEqual(await agent.listWindows(), [])
			assert.deepEqual(await agent.listWindows(), [])
		} finally {
			await Promise.all([agent.close(), agent.close()])
		}
	},
)
