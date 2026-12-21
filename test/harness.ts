import { copyFile, chmod, mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after } from "node:test"

export async function makeDriverHarness() {
	const dir = await mkdtemp(join(tmpdir(), "opensky-"))
	after(() => rm(dir, { recursive: true, force: true }))
	const driverPath = join(dir, "cua-driver")
	await copyFile(
		new URL("./fixtures/cua-driver.mjs", import.meta.url),
		driverPath,
	)
	await chmod(driverPath, 0o755)
	const env = {
		...process.env,
		CUA_MOCK_STATE: join(dir, "display"),
		OPENSKY_HOME: join(dir, "home"),
		OPENSKY_AUTOSTART: "0",
	}
	return { dir, driverPath, env }
}
