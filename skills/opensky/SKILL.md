---
name: opensky
description: Operate native app windows through OpenSky MCP or its persistent JavaScript REPL on upstream Cua Driver. Use for observing, clicking and typing in a desktop UI.
---

# OpenSky

If OpenSky MCP is connected, use its tools directly. Bind an app or exact
window ID, retain the returned handle and read the first state. Call
`click` with a current ID or selector, then `observe` before another click.
Check `isError` before reading `structuredContent`. Request `elements: true`
for local filtering. Release the handle when finished. Keep loops and
branching in the host's code mode. Skip the REPL setup below.

When the host provides a preloaded `cua` object, use it directly. For a shell
host, run `opensky doctor` once, then keep `opensky serve` alive in its own
terminal. Each `opensky eval` reuses that session and its variables.

## Bind once

```sh
opensky eval 'var app = await cua.getApp("App Name")'
```

Binding prints the initial outline. Read it before acting. If the window is
ambiguous, run `await cua.listWindows()` and bind the exact observed ID with
`var app = await cua.getApp({windowId: 123})`.

## Act and verify

For a truncated outline, use `await app.getAXState({query:"Search"})` to narrow it.
After any input, observe again before using another index or selector.
Use the current outline's index or a unique role and name. Combine known
actions and the next observation in one call. For example, when the observed
field accepts the intended text:

```sh
opensky eval 'await app.click(12); await app.typeText("query"); await app.getAXState()'
```

Use only controls observed on this target. In a JavaScript host:

```js
await app.click({ role: "button", name: "Search" })
await app.getAXState()
```

Use `app.pressKey("Return")` when the intended action requires it. Verify
the outcome in the new outline. Request `app.getScreenshot()` only for
visual details the outline omits. A screenshot invalidates numeric references.
Use `await app.getAXState({disableDiffing: true})` to refresh the full outline
before clicking again. Avoid repeated reads without a change.

Reobserve after errors before retrying input. Never replay uncertain actions,
switch windows to bypass a refusal or exceed the user's authorization.
Stop only servers you started with `opensky stop`.

See [CLI setup and output](references/cli.md) for setup and troubleshooting.
