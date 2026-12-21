import { readFileSync, writeFileSync } from "node:fs"
import { Resvg } from "@resvg/resvg-js"
import { PNG } from "pngjs"
import { lensMap, refract, specular } from "./glass.mjs"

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
const source = render(svg(sky), 1024)
writeFileSync(new URL("Sky.png", import.meta.url), source.asPng())
const shape = read("Cursor.svg").toString()
const map = lensMap(shape, 1024)
const data = refract(source.pixels, map, 1024)
specular(data, map)
const lens = PNG.sync
	.write({ width: 1024, height: 1024, data })
	.toString("base64")
const cursor = `
<defs>
  ${shape}
  <clipPath id="lens"><use xlink:href="#pointer"/></clipPath>
  <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="22"/>
  </filter>
  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="8"/>
  </filter>
  <filter id="polish" x="-40%" y="-70%" width="180%" height="240%">
    <feGaussianBlur stdDeviation="3"/>
  </filter>
  <linearGradient id="base" x1=".14" y1=".23" x2=".6" y2=".96">
    <stop stop-color="#0276f9"/>
    <stop offset=".52" stop-color="#0355d8"/>
    <stop offset=".76" stop-color="#37ccff"/>
    <stop offset=".88" stop-color="#0578ed"/>
    <stop offset="1" stop-color="#87f6ff"/>
  </linearGradient>
  <radialGradient id="dome" cx=".27" cy=".16" r=".82">
    <stop stop-color="white" stop-opacity=".26"/>
    <stop offset=".6" stop-color="#e5fbff" stop-opacity=".04"/>
    <stop offset=".83" stop-color="#0143cb" stop-opacity=".20"/>
    <stop offset="1" stop-color="#16ceff" stop-opacity=".21"/>
  </radialGradient>
  <linearGradient id="glass" x1="0" y1="0" x2=".65" y2="1">
    <stop stop-color="white" stop-opacity=".44"/>
    <stop offset=".42" stop-color="#dcfaff" stop-opacity=".28"/>
    <stop offset=".78" stop-color="#84dfff" stop-opacity=".17"/>
    <stop offset="1" stop-color="white" stop-opacity=".42"/>
  </linearGradient>
  <linearGradient id="rim" x1=".2" y1="0" x2=".7" y2=".97">
    <stop stop-color="#daefff" stop-opacity=".78"/>
    <stop offset=".3" stop-color="#bdefff" stop-opacity=".72"/>
    <stop offset=".54" stop-color="#5ce2ff" stop-opacity=".38"/>
    <stop offset=".79" stop-color="white"/>
    <stop offset="1" stop-color="#87ffff"/>
  </linearGradient>
</defs>
<g transform="translate(0 -9)">
<use xlink:href="#pointer" y="51" fill="#00105e" opacity=".55" filter="url(#shadow)"/>
<use xlink:href="#pointer" y="27" fill="#001469" opacity=".52" filter="url(#glow)"/>
<use xlink:href="#pointer" y="19" fill="url(#base)" stroke="#81dfff" stroke-width="3"/>
<use xlink:href="#pointer" y="9" fill="url(#base)" filter="url(#glow)"/>
<g clip-path="url(#lens)">
  <image width="1024" height="1024" xlink:href="data:image/png;base64,${lens}"/>
  <use xlink:href="#pointer" fill="url(#glass)"/>
  <use xlink:href="#pointer" fill="url(#dome)"/>
  <path d="M296 374 Q296 277 414 296 Q318 306 296 374" fill="white" opacity=".22" filter="url(#polish)"/>
  <path d="M424 299 Q524 327 617 375 Q502 333 424 299" fill="white" opacity=".36" filter="url(#polish)"/>
  <path d="M713 430 Q792 467 761 524 Q774 480 713 430" fill="white" opacity=".84" filter="url(#polish)"/>
  <path d="M427 718 Q480 798 548 743 Q479 820 427 718" fill="#bcffff" filter="url(#glow)"/>
  <use xlink:href="#pointer" fill="none" stroke="url(#rim)" stroke-width="23" filter="url(#glow)"/>
  <use xlink:href="#pointer" y="-16" fill="none" stroke="#7affff" stroke-width="15" filter="url(#glow)" opacity=".76"/>
</g>
<use xlink:href="#pointer" fill="none" stroke="url(#rim)" stroke-width="5"/>
</g>`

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
