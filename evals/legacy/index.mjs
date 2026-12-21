import { tsImport } from "tsx/esm/api"
export const { createOpenSky, createCua, DesktopActionQueue, CuaDriverClient } =
	await tsImport("./index.ts", import.meta.url)
