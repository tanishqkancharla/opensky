#!/usr/bin/env node
// Inert upstream CLI fixture. Each call starts a new process.
import { readFileSync, writeFileSync, existsSync } from "node:fs"

const [command, tool, json] = process.argv.slice(2)
const display = process.env.CUA_MOCK_STATE
const windows = [
	{ app_name: "Calculator", pid: 800, window_id: 1000, title: "Calculator" },
	{ app_name: "TextEdit", pid: 900, window_id: 2000, title: "" },
	{ app_name: "TextEdit", pid: 900, window_id: 2001, title: "Untitled" },
]

function call(args) {
	const matches = windows.filter((w) => !args.app || args.app === w.app_name)
	if (tool === "list_windows") return { windows: matches }
	if (tool === "end_session") {
 writeFileSync(display+".ended","closed")
 return { session: args.session, active: false }
 }
	const win = matches.find(
		(w) => w.pid === args.pid && w.window_id === args.window_id,
	)
	if (!win) throw Error("Unknown window")
	if (
		tool === "click" &&
		win.pid === 800 &&
		args.element_token === "calculator:7"
	) {
		writeFileSync(display, "7")
		return { effect: "confirmed" }
	}
	if (tool !== "get_window_state") throw Error("Unexpected input")
	if (win.pid === 800)
		return {
			...win,
			elements: [
				{ element_index: 0, role: "AXWindow", label: "Calculator" },
				{
					element_index: 13,
					role: "AXButton",
					label: "7",
					element_token: "calculator:7",
				},
				{
					element_index: 102,
					role: "AXStaticText",
					label: "Display",
					value: existsSync(display) ? readFileSync(display, "utf8") : "0",
				},
			],
		}
	return {
		...win,
		elements: win.title
			? [{ element_index: 2, role: "AXTextArea", label: "text" }]
			: [],
	}
}

switch (command) {
	case "--version":
		console.log("cua-driver 0.82.1")
		break
	case "status":
		console.log("running")
		break
	case "describe":
		console.log(
			'input_schema: {"properties":{"element_token":{},"tree_format":{}}}',
		)
		break
	case "call":
		console.log(
			JSON.stringify({
				structuredContent: call(JSON.parse(json)),
				content: [],
			}),
		)
		break
	default:
		throw Error("Unexpected command")
}
