<img src="macos/OpenSky.png" width="108" alt="OpenSky app icon">

# OpenSky

OpenSky gives agents compact, stateful computer use through MCP, a JavaScript REPL or the SDK.
Bind a window once, act on numbered controls and read only what changed.
[Upstream Cua Driver](https://github.com/trycua/cua/tree/main/libs/cua-driver)
handles input and capture.

On macOS, [build OpenSky.app](macos/README.md) to manage permissions under
the OpenSky name. The standalone driver is also supported.

## MCP for code-mode clients

Install Cua Driver or build the macOS app above. From this checkout, use
Node.js 22.19+ and register OpenSky with Pi.

```sh
npm ci
node dist/cli.js doctor
pi mcp add opensky --exposure codemode -- node "$PWD/dist/cli.js" mcp
pi --tools +codemode
```

The client runs code. OpenSky keeps window handles and returns compact
changes over stdio. See the [MCP guide](docs/mcp.md) for other clients,
a Pi script and the nine tools.

## Run the REPL from this checkout

Install Cua Driver using its platform instructions. Use Node.js 20+ for the
SDK and Node.js 22.19+ for development. From the repository root, run

```sh
npm ci
node dist/cli.js doctor
node dist/cli.js serve
```

Doctor can start the driver. It checks macOS permissions without prompting.
If you used the old fork, clear any `OPENSKY_DRIVER_BINARY` or socket override
pointing to it. For standalone macOS setup, permissions belong to CuaDriver.app.

Leave the server running. In a second terminal, use the same checkout and
an already-open window. Replace Calculator with a name from the inventory.

```sh
node dist/cli.js eval 'await cua.listWindows()'
node dist/cli.js eval 'var app = await cua.getApp("Calculator")'
```

Binding prints the initial outline. If it shows a button named 7 and you
intend to press it, act and inspect the result in a single cell.

```sh
node dist/cli.js eval 'await app.click({role:"button", name:"7"}); await app.getAXState()'
node dist/cli.js stop
```

Use `node dist/cli.js skill install` to install the [agent skill](skills/opensky/SKILL.md)
in this project. Run `npm link` if you want the `opensky` command on your PATH.
Only run trusted JavaScript. The REPL has access to local files and desktop actions.

## SDK

```js
import { createAgent } from "opensky-cua";

const cua = createAgent({ maxChars: 3000 });
try {
  const app = await cua.getApp("Notes");
  console.log(app.state);
  console.log(await app.getAXState({ query: "Search" }));
} finally {
  await cua.close();
}
```

The [target API and onboarding guide](docs/target-api.md) covers window
selection, compact diffs, browser sessions, driver transport and measurement.
Use `createAgent()` in the SDK and `cua` in CLI cells. This branch removes
`createOpenSky`, `createCua`, the `./opensky` export and the old REPL globals.
For the retired SDK and fork-specific test suites, see [the last snapshot](https://github.com/tanishqkancharla/opensky/tree/56a5582).

## Development

```sh
npm run format:check
npm run test:agent
npm run build
npm test
```

The tests use local fixtures. The [live macOS benchmark](docs/live-gui-benchmark.md) compares OpenSky, raw Cua Driver and Codex Computer Use on the same tasks. See the [friction register](docs/harness-friction.md)
for known gaps. Older platform reports describe the retired fork.
