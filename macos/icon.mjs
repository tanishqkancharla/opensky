import { readFileSync, writeFileSync } from "node:fs"
import { Resvg } from "@resvg/resvg-js"
const read = (name) => readFileSync(new URL(name, import.meta.url))
const svg = (body) =>
	`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1024" height="1024" viewBox="0 0 1024 1024">${body}</svg>`
const render = (xml, width) =>
	new Resvg(xml, { fitTo: { mode: "width", value: width } }).render()

// Interleave the three low bits of each coordinate into an 8×8 Bayer matrix.
function bayer(x, y) {
	let rank = 0
	for (let bit = 0; bit < 3; bit++) {
		const a = (x >> bit) & 1,
			b = (y >> bit) & 1
		rank = 4 * rank + 2 * (a ^ b) + b
	}
	return (rank + 0.5) / 64
}

// Sample the cloud shapes once. Red separates white clouds from saturated sky.
function clouds(size) {
	const grid = 1024 / size
	const image = read("Clouds.png").toString("base64")
	const pixels = render(
		svg(
			`<image width="1024" height="1024" xlink:href="data:image/png;base64,${image}"/>`,
		),
		grid,
	).pixels
	let path = ""
	for (let y = 0; y < grid; y++)
		for (let x = 0; x < grid; x++) {
			const red = pixels[4 * (y * grid + x)] / 255
			const tone = Math.max(0, (red - 0.045) / 0.925)
			if (tone > bayer(x, y))
				path += `M${x * size} ${y * size}h${size}v${size}h-${size}Z`
		}
	return path
}

const sky = `<defs>
<linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#003acb"/><stop offset=".65" stop-color="#006aff"/><stop offset="1" stop-color="#1294ff"/>
</linearGradient>
<g id="sky"><rect width="1024" height="1024" fill="url(#blue)"/><path d="${clouds(8)}" fill="#f8fbff"/></g>
</defs><use xlink:href="#sky"/>`
writeFileSync(
	new URL("Sky.png", import.meta.url),
	render(svg(sky), 1024).asPng(),
)

const cursor = read("Cursor.svg").toString()

// The macOS template has a centered 824-point surface on a 1024-point canvas.
const icon = svg(`<defs><clipPath id="tile">
<path d="M512 100H366 C266 100 216 100 161 155 C100 216 100 266 100 366
V658 C100 758 100 808 161 869 C216 924 266 924 366 924
H658 C758 924 808 924 863 869 C924 808 924 758 924 658
V366 C924 266 924 216 863 155 C808 100 758 100 658 100Z"/>
</clipPath></defs>
<g clip-path="url(#tile)"><g transform="translate(100 100) scale(0.8046875)">${sky}${cursor}</g></g>`)
writeFileSync(
	new URL("OpenSky.png", import.meta.url),
	render(icon, 1024).asPng(),
)
