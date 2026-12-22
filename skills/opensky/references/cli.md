# CLI setup and output

Use this reference for shell-based agents. A host that already provides `cua`
does not need a CLI, imports, or installation.

## Setup

Install [upstream Cua Driver](https://github.com/trycua/cua/tree/main/libs/cua-driver)
and build OpenSky from the checkout with Node.js 22.19 or later.

```sh
npm ci
npm link
opensky doctor
opensky skill install -g
```

`doctor` checks the selected binary and starts the daemon if needed. It
does not download software or request permissions. Use `opensky doctor --json`
for details. On macOS, when using OpenSky.app, review permissions for
OpenSky in its menu bar settings. With standalone CuaDriver.app, use
`cua-driver permissions status`. Leave permission decisions to the user.

## Sessions

| Command | Behavior |
| --- | --- |
| `opensky mcp` | Serve structured tools over stdio for one MCP client |
| `opensky` / `opensky repl` | Interactive async REPL |
| `opensky serve` | Persistent local session; leave running in its own process |
| `opensky eval '<code>'` / `opensky -e '<code>'` | Reuse a live server, otherwise create a fresh runtime |
| `opensky run script.js` | Standalone async script; never reuse a server |
| `opensky stop` | Stop the server and clean up its owned browser sessions |
| `opensky skill install` | Copy this entire skill, including references, to project agent directories |
| `opensky skill install -g` | Copy to user agent directories instead |

Default skill destinations are `.agents/skills`, `.cursor/skills`,
`.claude/skills`, and `.codex/skills`. `skill add` aliases `skill install`.
`skill uninstall` removes installed copies in the selected scope.

```sh
# Keep running in a separate process for multi-turn work:
opensky serve
# Then, in subsequent calls:
opensky eval 'var app = await cua.getApp("App Name")'
opensky eval 'await app.getAXState()'
```

`await`, the last expression, explicit `return`, and `console.log` work.
Top-level variables/functions/classes persist in the session. Even declarations
written with `const` are mutable session bindings; reassignment/redeclaration
can emit an advisory warning. Nested scopes retain normal JavaScript semantics.

A second `serve` using the same home is rejected without changing the original
server. Eval waits for the submitted cell’s result; interrupting or losing the
connection does not cancel an already dispatched action. Observe before retrying
an action with an unknown result.

Use `cua` for GUI work. The REPL also provides `state`, `sleep(ms)`,
`readFile` and `pathToFileURL`.

## Output

Binding with `cua.getApp` prints an initial outline. End later cells with
`await app.getAXState()` to print the updated state.
`--json` returns a single `{ok, value?, logs, error?}` document. Console logs
are included only in `logs`. Values that JSON cannot represent, such as BigInt
and cyclic objects, use an inspected string in both local and persistent eval.

`await app.getScreenshot()` returns image bytes. Pass the bytes to a host
image viewer when available. Read `await app.getAXState()` again before clicking.

## Configuration

- `--home <dir>` / `OPENSKY_HOME`: session state, default `~/.opensky`. A missing
  path argument is rejected. Use the
  same home for server and clients; separate homes give independent sessions.
- `--no-serve`: use a fresh runtime even if a server exists.
- `--driver <path>` / `OPENSKY_DRIVER_BINARY`: select an upstream Cua Driver binary.
- `OPENSKY_APP_PATH` selects the OpenSky host app on macOS.
- `OPENSKY_DRIVER_APP_PATH`: select a macOS app bundle.
- `--socket <path>` / `OPENSKY_DRIVER_SOCKET`: connect to a selected daemon.
- `--transport cli|mcp`: persistent macOS sessions default to MCP. Other sessions use CLI.
  An explicit transport refuses to reuse an existing REPL server.

The server listens on localhost and authenticates with `repl.json` (mode 0600).
The CLI reads its token automatically. This is a trusted local REPL, not a
sandbox for hostile JavaScript. Stop only a server you own; it may contain
another caller's bindings and browser sessions.
