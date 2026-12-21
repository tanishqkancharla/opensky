import assert from "node:assert/strict"
import { test } from "node:test"
import { lensMap, refract } from "../macos/glass.mjs"

test("glass bends pixels along the outline and leaves the rest of the tile alone", () => {
	const n = 512
	const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><circle cx="256" cy="256" r="150"/></svg>`
	const lens = lensMap(mask, n)
	const map = lens.offsets
	const at = (x: number, y: number) => 2 * (y * n + x)
	assert.equal(map[at(0, 0)], 0)
	assert.ok(Math.abs(map[at(256, 256)]) < 1)
	assert.ok(map[at(118, 256)] < -10)
	assert.ok(map[at(394, 256)] > 10)
	assert.ok(Math.abs(map[at(118, 256) + 1]) < 1)
	const pixels = Buffer.alloc(n * n * 4, 255)
	for (let y = 0; y < n; y++)
		for (let x = 0; x < n; x++) pixels[4 * (y * n + x)] = x % 256
	const result = refract(pixels, lens, n)
	assert.deepEqual(result.subarray(0, 4 * n), pixels.subarray(0, 4 * n))
	assert.ok(result[2 * at(118, 256)] < 108)
})
