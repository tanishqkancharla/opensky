# OpenSky MCP

Use this interface when the client already runs code. The harness owns loops,
branching and what reaches the model. OpenSky keeps window identity, the last
observation and driver tokens in memory for one stdio connection. It accepts
structured calls only. There is no second JavaScript runtime to manage.

## Connect

Install upstream Cua Driver or [build OpenSky.app](../macos/README.md).
From the checkout, run `npm ci` and `node dist/cli.js doctor`. Review the
permissions before attaching a trusted client. It can read windows and send
input with the driver's permissions.

For [Pi code mode](https://docs.pi.dev/latest/codemode), register the server
from the checkout and start a new session.

```sh
pi mcp add opensky --exposure codemode -- node "$PWD/dist/cli.js" mcp
pi mcp list
pi --tools +codemode
```

Pi also supports [project-local registration](https://docs.pi.dev/latest/mcp)
with `pi mcp add --local`. If Pi needs a model provider, run
`pi auth login openai-codex` and finish ChatGPT sign-in in your browser.
For a remote host, use `pi auth login openai-codex --no-browser` and
enter the device code in your own browser. Verify with `pi auth check --provider openai-codex`. Model sign-in and
desktop permission grants are independent.

Other MCP clients can launch OpenSky directly.
Replace the absolute path with your checkout location.

```json
{
  "mcpServers": {
    "opensky": {
      "command": "node",
      "args": ["/absolute/path/to/opensky/dist/cli.js", "mcp"]
    }
  }
}
```

With a linked CLI, the command is `opensky mcp`. No `opensky serve` process
is needed. Flags `--driver`, `--socket` and `--transport` configure the upstream
driver connection. The client always talks to OpenSky over stdio.

## Batching in code mode

OpenSky sends batching guidance during MCP initialization. Reconnect after
updating the server. Keep the handle in the client, combine known actions
with the next observation, and return just the state text to the model.
For instance, click a field, type and observe in one script. If the next
click depends on that observation, inspect the new controls first. Await
each operation and stop on `isError`. Earlier actions can already have
taken effect. A batch is a sequence of ordinary tool calls.

## One interaction

With Calculator open, this Pi script finds the 7 button locally, clicks it
once and returns only the display diff to the model.

```js
function read(result) {
  if (result.isError) throw Error(result.content[0].text)
  return result.structuredContent
}

const { handle, elements } = read(
  await tools.mcp__opensky__bind({ app: "Calculator", elements: true })
)
try {
  const matches = elements.filter(e => e.role === "button" && e.name === "7")
  if (matches.length !== 1) throw Error("Expected one 7 button")
  read(await tools.mcp__opensky__click({ handle, on: matches[0].id }))
  return read(await tools.mcp__opensky__observe({ handle })).state
} finally {
  await tools.mcp__opensky__release({ handle })
}
```

For longer tasks, keep the handle in the harness and release it when done.
After a reconnect, bind again. Await inputs in order. An acknowledgement
means the call succeeded. Verify the effect with `observe` before deciding
what to do next, especially after an error or timeout.

## Tools

| Tool | Arguments | Behavior |
| --- | --- | --- |
| list_windows | optional exact app | windows with IDs |
| bind | one of app, windowId, tab {targetId, tabId} | handle, state and native window metadata when available |
| observe | handle, optional query or full | refreshed state, a diff by default on native windows |
| click | handle, on | native control ID, selector {role, name, nth?} or tab ref string as the target |
| type_text | handle, text, ref for tabs only | input at native focus or the tab ref |
| press_key | handle, key | key or chord in a native window |
| navigate | handle, url | HTTP(S) navigation in a bound tab |
| screenshot | handle | native window as an MCP image block |
| release | handle | forget the binding and leave the window open |

Native `bind` and `observe` accept `elements: true` to include structured rows
from the current view, even when the text is a diff. Use `full: true` on
observe for a complete outline. Refresh after input or capture before using
control IDs again. Browser tabs require existing target and tab IDs.

Read `structuredContent` in code or `content` for compact text and images.
Inputs and release return `{ok: true}`. Check `isError` first. OpenSky errors
include a code and message. Invalid tool arguments may have only text.
