import { randomBytes } from "node:crypto"
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js"
import { z } from "zod"
import { createAgent, type AgentOptions } from "./Agent.js"
import { App } from "./App.js"
import { Tab } from "./Tab.js"
import { invalidParams, OpenSkyError } from "./errors.js"

const name = z.string().trim().min(1)
const target = { handle: name }
const elements = z
	.boolean()
	.optional()
	.describe("Include current native controls as structured data")
const selector = z.strictObject({
	role: name.optional(),
	name: name.optional(),
	nth: z.int().nonnegative().optional(),
})

function result(data: Record<string, unknown>, text: string): CallToolResult {
	return { structuredContent: data, content: [{ type: "text", text }] }
}
const done = () => result({ ok: true }, "OK")

async function run(
	operation: () => Promise<CallToolResult>,
): Promise<CallToolResult> {
	try {
		return await operation()
	} catch (error) {
		const code = error instanceof OpenSkyError ? error.code : "driver_error"
		const message =
			error instanceof Error ? error.message : "Desktop operation failed"
		return { ...result({ code, message }, message), isError: true }
	}
}

function view(handle: string, item: App | Tab, includeElements?: boolean) {
	const data = {
		handle,
		state: item.state,
		...(item instanceof App
			? {
					window: item.window,
					...(includeElements ? { elements: item.elements } : {}),
				}
			: {}),
	}
	return result(data, `${handle}\n${item.state}`)
}

// One instance per connection. Only the host harness evaluates code.
export function createOpenSkyServer(
	options: Omit<AgentOptions, "emit"> = {},
	version = "dev",
) {
	const agent = createAgent(options)
	const server = new McpServer(
		{ name: "opensky", version },
		{
			instructions: [
				"Control desktop windows and existing tabs. Bind once and keep the handle for this connection.",
				"Combine known actions and the next observe in one code-mode call.",
				"Await calls in order. Check isError after each call and stop on failure.",
				"References expire after input. Refresh before another click. Never retry uncertain input without observing.",
				"Return only structuredContent.state from bind and observe. Use structuredContent.windows for list_windows.",
			].join(" "),
		},
	)
	const targets = new Map<string, App | Tab>()
	function get(handle: string) {
		const item = targets.get(handle)
		if (!item)
			throw new OpenSkyError("Unknown handle. Bind again.", "unknown_handle")
		return item
	}
	server.server.onclose = () => {
		targets.clear()
		void agent
			.close()
			.catch((error) => console.error("OpenSky cleanup failed", error))
	}

	server.registerTool(
		"list_windows",
		{
			description: "List windows, optionally filtered by exact app name.",
			inputSchema: z.strictObject({ app: name.optional() }),
			annotations: { readOnlyHint: true },
		},
		({ app }) =>
			run(async () => {
				const windows = await agent.listWindows(app)
				return result(
					{ windows },
					windows
						.map((w) => `${w.windowId} ${w.app} ${w.title}`.trim())
						.join("\n") || "No windows",
				)
			}),
	)

	server.registerTool(
		"bind",
		{
			description:
				"Give exactly one of app, windowId, or existing tab credentials. Returns a handle and the first outline.",
			inputSchema: z.strictObject({
				app: name.optional(),
				windowId: z.int().nonnegative().optional(),
				tab: z.strictObject({ targetId: name, tabId: name }).optional(),
				elements,
			}),
		},
		({ app, windowId, tab, elements }) =>
			run(async () => {
				if ([app, windowId, tab].filter((v) => v !== undefined).length !== 1)
					throw invalidParams("Choose one app, windowId or tab")
				const item = tab
					? await agent.getTab(tab)
					: await agent.getApp(app ?? { windowId: windowId! })
				const handle = randomBytes(6).toString("base64url")
				targets.set(handle, item)
				return view(handle, item, elements)
			}),
	)

	server.registerTool(
		"observe",
		{
			description:
				"Refresh references. Native windows return a diff unless full is true. Query narrows the view.",
			inputSchema: z.strictObject({
				...target,
				query: name.optional(),
				full: z.boolean().optional(),
				elements,
			}),
		},
		({ handle, query, full, elements }) =>
			run(async () => {
				const item = get(handle)
				if (item instanceof App)
					await item.getAXState({ query, disableDiffing: full })
				else await item.getAXState({ query })
				return view(handle, item, elements)
			}),
	)

	server.registerTool(
		"click",
		{
			description:
				"Click a current window index or exact selector, or a tab ref string. Observe before another click.",
			inputSchema: z.strictObject({
				...target,
				on: z.union([z.int().nonnegative(), selector, name]),
			}),
		},
		({ handle, on }) =>
			run(async () => {
				const item = get(handle)
				if (item instanceof App && typeof on !== "string") await item.click(on)
				else if (item instanceof Tab && typeof on === "string")
					await item.click(on)
				else
					throw invalidParams(
						"Use a number or selector for a window, a string ref for a tab",
					)
				return done()
			}),
	)

	server.registerTool(
		"type_text",
		{
			description:
				"Type at the focused window control. For a tab supply a current ref.",
			inputSchema: z.strictObject({
				...target,
				text: z.string(),
				ref: name.optional(),
			}),
		},
		({ handle, text, ref }) =>
			run(async () => {
				const item = get(handle)
				if (item instanceof App && ref === undefined) await item.typeText(text)
				else if (item instanceof Tab && ref) await item.typeText(ref, text)
				else throw invalidParams("Only tabs require a ref")
				return done()
			}),
	)

	server.registerTool(
		"press_key",
		{
			description: "Send a key or chord to a bound native window.",
			inputSchema: z.strictObject({ ...target, key: name }),
		},
		({ handle, key }) =>
			run(async () => {
				const item = get(handle)
				if (!(item instanceof App))
					throw invalidParams("Expected a native window")
				await item.pressKey(key)
				return done()
			}),
	)

	server.registerTool(
		"navigate",
		{
			description:
				"Navigate a bound tab to an absolute HTTP(S) URL. Observe afterward.",
			inputSchema: z.strictObject({ ...target, url: name }),
		},
		({ handle, url }) =>
			run(async () => {
				const item = get(handle)
				if (!(item instanceof Tab)) throw invalidParams("Expected a tab")
				await item.goto(url)
				return done()
			}),
	)

	server.registerTool(
		"screenshot",
		{
			description:
				"Capture a bound window as an image. Observe again before clicking.",
			inputSchema: z.strictObject(target),
		},
		({ handle }) =>
			run(async () => {
				const item = get(handle)
				if (!(item instanceof App))
					throw invalidParams("Expected a native window")
				const bytes = Buffer.from(await item.getScreenshot())
				const mimeType =
					bytes[0] === 0x89
						? "image/png"
						: bytes[0] === 0xff
							? "image/jpeg"
							: bytes.toString("ascii", 8, 12) === "WEBP"
								? "image/webp"
								: null
				if (!mimeType)
					throw new OpenSkyError(
						"Unsupported screenshot format",
						"invalid_image",
					)
				return {
					content: [
						{ type: "image", mimeType, data: bytes.toString("base64") },
					],
				}
			}),
	)

	server.registerTool(
		"release",
		{
			description: "Forget a handle without closing the window or tab.",
			inputSchema: z.strictObject(target),
		},
		({ handle }) =>
			run(async () => {
				targets.delete(handle)
				return done()
			}),
	)
	return server
}

export async function serveMcp(options: AgentOptions, version: string) {
	const server = createOpenSkyServer(options, version)
	const transport = new StdioServerTransport()
	const stop = () => {
		void server.close()
	}
	process.stdin.once("end", stop)
	process.once("SIGTERM", stop)
	process.once("SIGINT", stop)
	await server.connect(transport)
}
