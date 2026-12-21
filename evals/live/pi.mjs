// Use Pi's sandbox and MCP client with the benchmark's shared inference host.
import { mkdtempSync, writeFileSync, unlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

export async function codeMode(env) {
	const agentDir = mkdtempSync(join(tmpdir(), "skybench-pi-"))
	process.env.PI_CODING_AGENT_DIR = agentDir
	const {
		createAgentSession,
		DefaultResourceLoader,
		SessionManager,
		createCodemodeExtension,
		createMcpExtension,
	} =
		await import("../../.tmp/pi-check/node_modules/@earendil-works/pi-coding-agent/dist/index.js")
	const opensky = {
		command: process.execPath,
		args: [fileURLToPath(new URL("./server.mjs", import.meta.url))],
		env: { ...env, ARM: "mcp", TRACE: env.TRACE + ".inner" },
		exposure: "codemode",
	}
	writeFileSync(
		join(agentDir, "mcp.json"),
		JSON.stringify({ mcpServers: { opensky } }),
	)
	const resourceLoader = new DefaultResourceLoader({
		cwd: agentDir,
		agentDir,
		noSkills: true,
		noPromptTemplates: true,
		extensionFactories: [
			createCodemodeExtension({ models: false }),
			createMcpExtension(),
		],
	})
	await resourceLoader.reload()
	const { session } = await createAgentSession({
		cwd: agentDir,
		agentDir,
		resourceLoader,
		sessionManager: SessionManager.inMemory(),
		tools: ["codemode"],
	})
	await session.bindExtensions({})
	const tool = session.agent.state.tools.find((t) => t.name === "codemode")
	const description =
		tool.description.split("When a script")[0] +
		"Only SkyBench. Use await tools.mcp__opensky__bind({app:'SkyBench'}) for {handle,state} in result.structuredContent. Check isError. Use tools.mcp__opensky__click({handle,on:index or {role,name}}), type_text({handle,text}), press_key({handle,key}), observe({handle}) with that same prefix. After input return the observed structuredContent.state diff. Refresh before another click."
	return {
		schema: { name: tool.name, description, inputSchema: tool.parameters },
		async execute(id, args) {
			// Pi associates each invocation with its issuing assistant tool call.
			session.agent.state.messages.push({
				role: "assistant",
				api: "openai-responses",
				provider: "openai",
				model: "gpt-6.1-sol",
				timestamp: Date.now(),
				stopReason: "toolUse",
				content: [{ type: "toolCall", id, name: tool.name, arguments: args }],
			})
			const { content, isError } = await tool.execute(id, args)
			return { content, isError }
		},
		close() {
			session.dispose()
			unlinkSync(join(agentDir, "mcp.json"))
		},
	}
}
