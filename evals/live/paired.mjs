// Run from .tmp/live with paths to two built SDK entry points.
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { once } from "node:events"
import { mkdtemp, readFile } from "node:fs/promises"
import { resolve } from "node:path"
import { setTimeout as sleep } from "node:timers/promises"
import { pathToFileURL } from "node:url"

const builds = process.argv.slice(2, 4)
const [taskFilter, count = "4", first = "before"] = process.argv.slice(4)
const rounds = Number(count)
assert.ok(Number.isSafeInteger(rounds) && rounds > 0)
assert.ok(["before", "after"].includes(first))
assert.equal(builds.length, 2, "Pass the before and after dist/index.js paths")
const output = await mkdtemp(resolve("paired-"))
const driverOptions = {
	binaryPath: resolve("CuaDriver.app/Contents/MacOS/cua-driver"),
	socket: "/tmp/opensky-live-821.sock",
	autoStart: false,
}
const tasks = {
	choice: ["Mango"],
	form: ["Project", "Save"],
	route: ["Madrid", "Afternoon"],
}
const expected = { choice: "Mango", form: "Cedar", route: "Madrid Afternoon" }

async function trial(createAgent, task, receipt) {
	const fixture = spawn("SkyBench.app/Contents/MacOS/SkyBench", [task, receipt])
	const exited = once(fixture, "exit")
	const views = []
	let agent
	try {
		await sleep(650)
		const start = performance.now()
		agent = createAgent({ transport: "mcp", driverOptions })
		const app = await agent.getApp("SkyBench")
		assert.equal(app.window.pid, fixture.pid)
		views.push(app.state)
		const bound = performance.now()
		for (const name of tasks[task]) {
			const field = name === "Project"
			await app.click({ role: field ? "textfield" : "button", name })
			if (field) await app.typeText("Cedar")
			views.push(await app.getAXState())
		}
		const done = performance.now()
		assert.ok(views.at(-1).includes("Submitted " + expected[task]))
		assert.equal(await readFile(receipt, "utf8"), expected[task])
		const closing = performance.now()
		await agent.close()
		agent = undefined
		return {
			views,
			bind_ms: Math.round(bound - start),
			work_ms: Math.round(done - start),
			close_ms: Math.round(performance.now() - closing),
		}
	} finally {
		fixture.kill()
		await exited
		await agent?.close()
	}
}

const agents = await Promise.all(
	builds.map(
		async (file) => (await import(pathToFileURL(resolve(file)))).createAgent,
	),
)
const selected = taskFilter ? [taskFilter] : Object.keys(tasks)
for (const task of selected) assert.ok(Object.hasOwn(tasks, task))
for (let round = 1; round <= rounds; round++) {
	for (const task of selected) {
		let baseline
		const beforeFirst = (round % 2 === 1) === (first === "before")
		for (const index of beforeFirst ? [0, 1] : [1, 0]) {
			const build = index ? "after" : "before"
			const { views, ...timing } = await trial(
				agents[index],
				task,
				resolve(output, round + "-" + task + "-" + build),
			)
			if (baseline) assert.deepEqual(views, baseline)
			baseline = views
			console.log(
				JSON.stringify({
					round,
					task,
					build,
					...timing,
					chars: views.map((v) => v.length),
				}),
			)
		}
	}
}
