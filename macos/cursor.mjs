// One steady silhouette for every action in Cua Driver's v2 theme profile.
import { execFileSync } from "node:child_process"
import { mkdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const work = resolve(process.argv[2])
mkdirSync(join(work, "a"), { recursive: true })
mkdirSync(join(work, "cua"), { recursive: true })
const write = (file, value) =>
	writeFileSync(join(work, file), JSON.stringify(value))
const fixed = (k) => ({ a: 0, k })
const transform = {
	p: fixed([0, 0]),
	a: fixed([0, 0]),
	s: fixed([100, 100]),
	r: fixed(0),
	o: fixed(100),
}

// 42 pt / 128 units. The rounded leading corner sits on the click point.
const pointer = {
	ty: "sh",
	ks: fixed({
		c: true,
		v: [
			[45, 46],
			[51, 40],
			[85, 45],
			[87, 53],
			[75, 62],
			[72, 66],
			[69, 77],
			[61, 78],
		],
		i: [
			[0, 0],
			[-5, -1],
			[0, 0],
			[4, -3],
			[0, 0],
			[0, -2],
			[0, 0],
			[2, 4],
		],
		o: [
			[-2, -4],
			[0, 0],
			[5, 1],
			[0, 0],
			[-2, 1],
			[0, 0],
			[-1, 5],
			[0, 0],
		],
	}),
}
const layers = []
function layer(nm, shape, color, opacity, width) {
	const paint = { c: fixed(color), o: fixed(opacity) }
	const style = width
		? { ty: "st", ...paint, w: fixed(width), lc: 2, lj: 2, ml: 4 }
		: { ty: "fl", ...paint, r: 1 }
	layers.unshift({
		ty: 4,
		ind: layers.length + 1,
		nm,
		ip: 0,
		op: 1,
		st: 0,
		sr: 1,
		ks: transform,
		shapes: [
			shape,
			style,
			{ ty: "tr", ...transform, sk: fixed(0), sa: fixed(0) },
		],
	})
}
const ink = [0.05, 0.08, 0.14, 1]
for (let d = 120; d >= 48; d -= 8) {
	layer(
		"Mist",
		{ ty: "el", p: fixed([64, 60]), s: fixed([d, d]), d: 1 },
		[0.41, 0.7, 1, 1],
		1.1,
	)
}
layer("Shadow", pointer, ink, 12, 10)
layer("Keyline", pointer, ink, 43, 6.5)
layer("Slate", pointer, [0.27, 0.32, 0.4, 1], 92)
layer("Edge", pointer, [0.97, 0.99, 1, 1], 88, 3.6)

const actions = {}
const animations = []
for (const action of "idle observe click drag scroll text key navigate app transfer record system".split(
	" ",
)) {
	const id = "action_" + action
	animations.push({ id, name: id })
	actions[action] = { animation: id, still_frame: 0 }
	write("a/" + id + ".json", {
		v: "5.12.2",
		fr: 30,
		ip: 0,
		op: 1,
		w: 128,
		h: 128,
		nm: id,
		ddd: 0,
		assets: [],
		layers,
	})
}
write("manifest.json", { version: "2", generator: "OpenSky", animations })
write("cua/theme.json", {
	schema: "cua.cursor-theme/2",
	id: "dev.opensky.pointer",
	name: "OpenSky",
	version: "1.0.0",
	author: "OpenSky",
	license: "MIT",
	compatibility: { profile: "cua-driver-actions-v2", semantics: 2 },
	canvas: { width: 128, height: 128, fps: 30 },
	hotspot: { x: 46, y: 41 },
	actions,
})
execFileSync(
	"zip",
	[
		"-qX",
		"cursor.lottie",
		"manifest.json",
		"cua/theme.json",
		...animations.map(({ id }) => "a/" + id + ".json"),
	],
	{ cwd: work },
)
