import { readFileSync, writeFileSync } from "node:fs"
import { Resvg } from "@resvg/resvg-js"
const read = (name) => readFileSync(new URL(name, import.meta.url))
const svg = (body) =>
	`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1024" height="1024" viewBox="0 0 1024 1024">${body}</svg>`
const render = (xml, width) =>
	new Resvg(xml, { fitTo: { mode: "width", value: width } }).render()

const image = read("Sky.png").toString("base64")
const sky = `<image id="sky" width="1024" height="1024" xlink:href="data:image/png;base64,${image}"/>`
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
