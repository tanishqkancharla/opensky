// Build-time adaptation of https://aave.com/design/building-glass-for-the-web
import { Resvg } from "@resvg/resvg-js"

// Smooth the silhouette in floating point so the gradient doesn't pick up
// 8-bit banding. Transpose each pass to reuse the same kernel on both axes.
function blurPass(input, size, sigma) {
	const weights = Float64Array.from(
		{ length: Math.ceil(3 * sigma) + 1 },
		(_, i) => Math.exp(-0.5 * (i / sigma) ** 2),
	)
	const total = 2 * weights.reduce((a, b) => a + b) - 1
	const output = new Float32Array(input.length)
	for (let y = 0; y < size; y++) {
		const row = y * size
		for (let x = 0; x < size; x++) {
			const i = row + x
			let value = input[i]
			for (let k = 1; k < weights.length; k++) {
				value +=
					weights[k] *
					(input[row + Math.max(0, x - k)] +
						input[row + Math.min(size - 1, x + k)])
			}
			output[x * size + y] = value / total
		}
	}
	return output
}

// Two signed offsets per pixel, equivalent to the red and green channels
// of a displacement texture. The steepest slope is at the rolled rim.
export function lensMap(svg, size) {
	const { pixels } = new Resvg(svg, {
		fitTo: { mode: "width", value: size },
	}).render()
	const mask = Float32Array.from(
		{ length: size * size },
		(_, i) => pixels[i * 4 + 3] / 255,
	)
	const sigma = size * 0.047
	const surface = blurPass(blurPass(mask, size, sigma), size, sigma)
	const offsets = new Float32Array(2 * mask.length)
	const depth = size * 0.116
	const gain = (depth * sigma * Math.sqrt(2 * Math.PI)) / 2
	for (let i = size + 1; i < mask.length - size - 1; i++) {
		if (!mask[i]) continue
		offsets[i * 2] = (surface[i - 1] - surface[i + 1]) * gain
		offsets[i * 2 + 1] = (surface[i - size] - surface[i + size]) * gain
	}
	return { offsets, surface }
}

function sample(pixels, size, x, y, channel) {
	x = Math.max(0, Math.min(size - 1.001, x))
	y = Math.max(0, Math.min(size - 1.001, y))
	const ix = Math.floor(x),
		iy = Math.floor(y)
	const a = x - ix,
		b = y - iy
	const i = (iy * size + ix) * 4 + channel,
		j = i + size * 4
	return (
		(1 - b) * ((1 - a) * pixels[i] + a * pixels[i + 4]) +
		b * ((1 - a) * pixels[j] + a * pixels[j + 4])
	)
}

// Like feDisplacementMap, look up the source at the displaced coordinate.
// Separate the three wavelengths by a little over one pixel at the rim.
export function refract(pixels, { offsets }, size) {
	const output = Buffer.from(pixels)
	for (let i = 0; i < size * size; i++) {
		const dx = offsets[2 * i],
			dy = offsets[2 * i + 1]
		if (!dx && !dy) continue
		const x = i % size,
			y = Math.floor(i / size)
		for (let c = 0; c < 3; c++) {
			const scale = 1 + (c - 1) * 0.016
			output[i * 4 + c] = Math.round(
				sample(pixels, size, x + dx * scale, y + dy * scale, c),
			)
		}
	}
	return output
}

// Surface height selects a thin band just inside the rim. The direction
// of the displacement supplies its normal for a diagonal key and backlight.
export function specular(pixels, { offsets, surface }) {
	for (let i = 0; i < surface.length; i++) {
		const dx = offsets[2 * i],
			dy = offsets[2 * i + 1]
		const length = Math.hypot(dx, dy)
		if (length === 0) continue
		const dot = (0.6 * dx + 0.8 * dy) / length
		const edge = Math.exp(-(((surface[i] - 0.588) / 0.033) ** 2))
		const sheen = Math.exp(-(((surface[i] - 0.65) / 0.15) ** 2))
		const intensity = dot < 0 ? 0.32 : 1
		const light = intensity * (0.65 * edge + 0.32 * sheen) * Math.abs(dot) ** 5
		for (let c = 0; c < 3; c++) {
			const j = i * 4 + c
			pixels[j] = Math.round(pixels[j] + (255 - pixels[j]) * light)
		}
	}
}
