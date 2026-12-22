# OpenSky target API

An agent should be able to bind a window in one turn, then act and see the
result in the next. Spend model context on the controls that matter and the
changes that follow. Keep session bookkeeping, window routing, element tokens
and image encoding in the runtime.

Use upstream [Cua Driver](https://github.com/trycua/cua/tree/main/libs/cua-driver)
for native input, browser actions, session management and permission decisions.
For a known procedure that fits in one [upstream script](https://github.com/trycua/cua/blob/cua-driver-rs-v0.82.1/libs/cua-driver/rust/Skills/cua-driver/WORKFLOW.md#script-a-flow),
use it directly. OpenSky is useful when the next decision depends on what the
agent just saw. A persistent session retains ordinary JavaScript bindings
between decisions.

When the harness already runs code, use [OpenSky MCP](mcp.md). One
connection retains handles and observations across calls. The harness
can filter structured controls and return just the relevant changes.

## First session

Install upstream Cua Driver following its platform instructions. For a source
checkout with Node 22.19 or newer, run these commands at the repository root.

```sh
npm ci
node dist/cli.js doctor
node dist/cli.js serve
```

The build runs during npm's prepare step. Doctor checks the binary, starts the
daemon if necessary and reports the next step. On macOS, [OpenSky.app](https://github.com/tanishqkancharla/opensky/tree/main/macos)
owns permission requests when selected. Set `OPENSKY_APP_PATH` to the built
bundle or install it in Applications. With the standalone driver the grants
belong to CuaDriver.app. Doctor checks them without requesting access. Use
`--driver /absolute/path/to/cua-driver` or `OPENSKY_DRIVER_BINARY` to override
discovery. Clear old environment overrides pointing to the fork.

Keep the server running. In another terminal, with an ordinary application
window already open, run the following from the same checkout.

```sh
node dist/cli.js eval 'await cua.listWindows()'
node dist/cli.js eval 'var app = await cua.getApp("Calculator")'
```

Substitute the observed app name. With multiple matching windows, use
`cua.getApp({windowId: 123})` with an ID from the inventory. Binding returns
the first outline automatically. Here is an illustrative excerpt.

```text
4 button 7
6 statictext Display = 0
```

If the calculator is ready for input and the observed button is 4, combine
the click and its verification in one cell.

```sh
node dist/cli.js eval 'await app.click(4); await app.getAXState()'
```

```text
~ 6 statictext Display = 7
```

Stop the server you started with `node dist/cli.js stop`. Without a server,
each eval creates a separate session. The CLI runs trusted JavaScript with
host capabilities. Keep its token private and only run code you trust.

## Implemented surface

The persistent CLI preloads `cua`. The SDK exports a synchronous factory and
opens its driver connection lazily.

```ts
import { createAgent } from "opensky-cua";

const cua = createAgent({ maxChars: 3000 });
try {
  const app = await cua.getApp("Calculator");
  console.log(app.state);
  await app.click({ role: "button", name: "7" });
  console.log(await app.getAXState());
} finally {
  await cua.close();
}
```

| Operation | Contract |
| --- | --- |
| `createAgent({ maxChars?, emit?, transport?, session?, driverOptions? })` | Default text budget of 6,000 JavaScript string units per outline, minimum 32. Optional text callback receives the binding observation. |
| `createAgent({ driver, maxChars?, emit? })` | Reuse a caller-owned driver implementing `call`. The caller owns transport cleanup. |
| `cua.listWindows()` | Return windowId, pid, app and title. No screenshots. |
| `cua.getApp(name \| {windowId})` | Require a single existing window. Pin its process and window IDs. Never launch or select an arbitrary match. |
| `app.state` | Last rendered text. Reading it costs no driver calls. |
| `app.getAXState({query?, disableDiffing?})` | Return the latest diff. A changed query starts a full bounded view. The driver filters by substring. |
| `app.click(index \| {role?, name?, nth?})` | Resolve a visible control in the last observation. Match role and name exactly ignoring case. An ambiguous match needs a zero-based nth or an index. |
| `app.typeText(text)`, `app.pressKey(key)` | Send input to the bound window. Key combinations use xdotool syntax, such as `super+s`. |
| `app.getScreenshot()` | Return image bytes on demand. A new outline is required before another indexed action. |
| `cua.getTab({targetId, tabId})` | Attach to an existing exact upstream browser binding in this driver session. |
| `cua.close()` | Reject new operations, drain pending calls and release owned resources. |

### Decisions and observations

- Use a variable declaration for binding. The CLI puts the initial text in
  logs. End later cells with the observation expression to print its value.
  An SDK without an emitter can read the initial text in `app.state`.
- A diff uses `+` for additions, `~` for edits and `-` for removals.
  `No change` means no visible difference in the rendered rows. It does
  not prove an action succeeded or failed.
- If a view ends in `[truncated]`, narrow it with
  `await app.getAXState({query: "Save"})`. Restore the unfiltered view
  with `await app.getAXState()`. A full refresh remains bounded.
- Combine known input, such as clicking a field, typing and pressing Return.
  Read again before the next indexed or semantic click. A failed action may
  have reached the app. Inspect state before attempting another action.
- Always await operations on the same target. The driver can refuse a token
  if the underlying window changed. OpenSky never retries a click against
  a different control.

### Existing browser sessions

A host that already has an upstream driver session can inject that same
client and pass the target and tab IDs it obtained through the driver's
[browser workflow](https://github.com/trycua/cua/blob/cua-driver-rs-v0.82.1/libs/cua-driver/rust/Skills/cua-driver/BROWSER.md).

```ts
const cua = createAgent({ driver });
const tab = await cua.getTab({ targetId, tabId });
console.log(tab.state);
```

Tab observations use upstream page references such as `p4:2`. Only use a
reference and action shown in the current view. Use `tab.click(ref)`,
`tab.typeText(ref, text)` or `tab.goto(url)`, then refresh with
`tab.getAXState({query: "Search"})` or `tab.getAXState()`. The default
click route is trusted. No automatic fallback, profile preparation, tab
creation or tab closure occurs. References expire after every action.

## Implementation and measurement

The MCP server, CLI and SDK reuse the session lifecycle and transport in OpenSky.
Persistent macOS sessions and the macOS SDK use stdio MCP by default.
One-shot CLI commands and other platforms default to CLI. Explicit MCP on
Windows or Linux requires a daemon socket. The agent owns the session it creates.
Use a unique session name or let OpenSky generate one.
Passing `{driver}` borrows a client. Closing the agent drains in-flight calls
and leaves that client open for its owner.

| Layer | Responsibility |
| --- | --- |
| [MCP server](../src/mcp.ts) | Expose structured tools and connection-local handles over stdio. |
| [Agent](../src/Agent.ts) | Find windows and bind an app or tab. |
| [Session](../src/Session.ts) | Choose the upstream client, drain pending calls and close owned resources. |
| [App](../src/App.ts) | Route input to one window and require fresh references after input. |
| [Native observations](../src/Observation.ts) | Render compact rows, retain unique IDs, refresh driver tokens and bound output. |
| [Tabs](../src/Tab.ts) | Validate semantic snapshots and scope browser refs. |
| [REPL](../src/async-repl.ts) | Retain variables and capture per-cell output. |
| [Driver](../src/driver.ts) and [MCP](../src/mcp-driver.ts) | Discover upstream schemas, dispatch and handle transport failures. |

Run `npm run test:agent` for the small feedback loop. The
[workflow tests](../test/agent.test.ts) enforce two driver calls to bind,
one to click and one to read, excluding connection setup and teardown.
The 120-control fixture requires a one-row edit to use less than 2% of the
original characters. Character counts are a repeatable proxy for context.

### Next experiments

1. Repeat the live matrix with randomized order and larger windows.
   Hold model, permissions, starting UI, driver version and task checker fixed.
   Track task success, model turns, tokenizer counts, images, driver calls and
   median and p95 elapsed time. Report cold startup separately.
2. Try upstream run_steps for deterministic action batches and native
   incremental reads for large windows. Keep the exact-token and output tests.
3. Add browser discovery and consent-aware binding, tab screenshots for
   multimodal hosts, and additional input methods as upstream permits.
   Test each public workflow before implementing it.

The [live macOS comparison](live-gui-benchmark.md) covers three text-based
GUI tasks on upstream 0.82.1 and repeated paired SDK measurements across
the refactor. Broader application coverage, browser tasks and other platforms
remain open.
