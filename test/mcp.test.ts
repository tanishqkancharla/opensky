import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"
import { makeDriverHarness } from "./harness.ts"

test("opensky mcp exposes structured desktop calls over stdio without an evaluator", async (t) => {
	const { driverPath, env } = await makeDriverHarness()
	const client = new Client({ name: "test", version: "1" })
	const transport = new StdioClientTransport({
		command: process.execPath,
		args: [
			"--import",
			"tsx",
			fileURLToPath(new URL("../src/cli.ts", import.meta.url)),
			"mcp",
			"--transport",
			"cli",
			"--driver",
			driverPath,
		],
		env: {
			PATH: process.env.PATH!,
			CUA_MOCK_STATE: env.CUA_MOCK_STATE,
			OPENSKY_AUTOSTART: "0",
		},
	})
	await client.connect(transport)
	t.after(() => client.close())
	const instructions = client.getInstructions() ?? ""
	assert.match(
		instructions,
		/Combine known actions and the next observe in one code-mode call/,
	)
	assert.match(
		instructions,
		/Check isError after each call and stop on failure/,
	)
	assert.match(instructions, /Refresh before another click/)
	assert.match(
		instructions,
		/Return only structuredContent\.state from bind and observe/,
	)
	const { tools } = await client.listTools()
	assert.deepEqual(tools.map((t) => t.name).sort(), [
		"bind",
		"click",
		"list_windows",
		"navigate",
		"observe",
		"press_key",
		"release",
		"screenshot",
		"type_text",
	])
	const call = (name: string, args = {}) =>
		client.callTool({ name, arguments: args })
	const list = await call("list_windows", { app: "TextEdit" })
	assert.equal(list.structuredContent!.windows.length, 2)
	assert.ok((await call("bind", { app: "TextEdit" })).isError)
	assert.ok((await call("bind", { app: "Calculator", windowId: 1000 })).isError)
	const bound = await call("bind", { app: "Calculator", elements: true })
	const { handle, elements, state } = bound.structuredContent!
	assert.match(state, /13 button 7/)
	assert.equal(elements.find((e) => e.name === "7").id, 13)
	assert.doesNotMatch(JSON.stringify(bound), /calculator:7|element_token/)
	assert.ok((await call("click", { handle, on: 13, code: "foo" })).isError)
	const click = await call("click", {
		handle,
		on: { role: "button", name: "7" },
	})
	assert.deepEqual(click.structuredContent, { ok: true })
	const stale = await call("click", { handle, on: 13 })
	assert.ok(stale.isError)
	assert.equal(stale.structuredContent?.code, "stale_element")
	const view = await call("observe", { handle })
	assert.equal(view.structuredContent?.state, "~ 102 statictext Display = 7")
	assert.equal(view.structuredContent?.elements, undefined)
	assert.match(
		(await call("observe", { handle, full: true })).structuredContent!.state,
		/Calculator/,
	)
	await call("release", { handle })
	assert.ok((await call("observe", { handle })).isError)
	await client.close()
	assert.equal(await readFile(env.CUA_MOCK_STATE + ".ended", "utf8"), "closed")
})

test("tab refs, screenshots and handles are scoped to a single connection", async (t) => {
	const { createOpenSkyServer } = await import("../src/mcp.js")
	const calls: string[] = []
	async function connect() {
		const [left, right] = InMemoryTransport.createLinkedPair()
		const server = createOpenSkyServer({
			driver: {
				async call(tool, args = {}) {
					calls.push(tool)
					const structured =
						tool === "list_windows"
							? [{ window_id: 1, pid: 4, app_name: "Notes" }]
							: tool === "get_browser_state"
								? {
										status: "ok",
										mode: "snapshot",
										target_id: "t",
										tab_id: "a",
										snapshot: { id: "s", format: "semantic_v2" },
										refs: [
											{
												ref: "s:1",
												name: "Find",
												role: "textbox",
												actions: ["type"],
											},
										],
									}
								: {
										elements: [
											{
												role: "AXButton",
												label: "Save",
												element_index: 1,
												element_token: "private",
											},
										],
									}
					return {
						structured,
						raw: args.include_screenshot
							? { content: [{ type: "image", data: "iVBORw0KGgo=" }] }
							: {},
						text: "",
					}
				},
			},
		})
		const client = new Client({ name: "test", version: "1" })
		await Promise.all([server.connect(left), client.connect(right)])
		t.after(() => client.close())
		return (name: string, args = {}) =>
			client.callTool({ name, arguments: args })
	}
	const a = await connect(),
		b = await connect()
	const { handle } = (await a("bind", { tab: { targetId: "t", tabId: "a" } }))
		.structuredContent!
	assert.ok((await b("observe", { handle })).isError)
	assert.ok((await a("type_text", { handle, text: "abc" })).isError)
	assert.deepEqual(
		(await a("type_text", { handle, text: "abc", ref: "s:1" }))
			.structuredContent,
		{ ok: true },
	)
	assert.ok((await a("type_text", { handle, text: "abc", ref: "s:1" })).isError)
	assert.deepEqual(calls, ["get_browser_state", "browser_type"])
	const app = (await a("bind", { windowId: 1 })).structuredContent!
	const image = await a("screenshot", { handle: app.handle })
	assert.deepEqual(image.content, [
		{ type: "image", mimeType: "image/png", data: "iVBORw0KGgo=" },
	])
	assert.ok((await a("click", { handle: app.handle, on: 1 })).isError)
})
