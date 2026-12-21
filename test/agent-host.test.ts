import { test } from "node:test"
import assert from "node:assert/strict"
import { CuaDriverClient } from "../src/driver.js"
import { StdioMcpDriverClient } from "../src/mcp-driver.js"
import { homedir } from "node:os"
import { join } from "node:path"

test(
	"the macOS host pairs the bundled helper with a private socket",
	{ skip: process.platform !== "darwin" },
	async () => {
		const env = { OPENSKY_APP_PATH: "/Applications/OpenSky.app" }
		const client = new CuaDriverClient({ env })
		assert.equal(client.host, env.OPENSKY_APP_PATH)
		assert.equal(
			client.socket,
			join(homedir(), "Library/Application Support/OpenSky/driver.sock"),
		)
		assert.equal(
			new CuaDriverClient({ env, binaryPath: "/custom" }).host,
			undefined,
		)
		assert.equal(
			new CuaDriverClient({ env, socket: "/custom.sock" }).host,
			undefined,
		)
		assert.equal(
			new CuaDriverClient({ env: { ...env, CUA_DRIVER_PATH: "/custom" } }).host,
			undefined,
		)
		await assert.rejects(
			new CuaDriverClient({
				env: { OPENSKY_APP_PATH: "/missing/OpenSky.app" },
			}).ensureHelper(),
			/missing.*OpenSky/,
		)
	},
)
test(
	"both transports use the host's socket",
	{ skip: process.platform !== "darwin" },
	async (t) => {
		const { mkdtemp, mkdir, copyFile, rm } = await import("node:fs/promises")
		const app = await mkdtemp(
			join((await import("node:os")).tmpdir(), "OpenSky-"),
		)
		t.after(() => rm(app, { recursive: true, force: true }))
		const dir = join(app, "Contents/Helpers/CuaDriver.app/Contents/MacOS")
		await mkdir(dir, { recursive: true })
		const binary = join(dir, "cua-driver")
		await copyFile(
			new URL("./fixtures/mcp-driver-fixture.mjs", import.meta.url),
			binary,
		)
		const socket = join(
			homedir(),
			"Library/Application Support/OpenSky/driver.sock",
		)
		const env = {
			PATH: process.env.PATH,
			OPENSKY_APP_PATH: app,
			EXPECT_STATUS_ARGS: JSON.stringify(["--socket", socket, "status"]),
			EXPECT_MCP_ARGS: JSON.stringify([
				"--socket",
				socket,
				"mcp",
				"--legacy-mcp",
			]),
		}
		const driver = new CuaDriverClient({ env, autoStart: false })
		assert.equal(await driver.ensureHelper(), binary)
		assert.ok((await driver.status()).running)
		const mcp = new StdioMcpDriverClient({ env, autoStart: false })
		try {
			await mcp.call("echo")
		} finally {
			await mcp.closeTransport()
		}
	},
)
