# OpenSky architecture

An agent enters **Cedar** in a project field, clicks **Save**, and checks the result. OpenSky keeps the window and its controls in memory so the agent can work from a few lines of text. Upstream Cua Driver reads the screen and delivers the input.

```js [The final cell]
await app.click({
  role: "button", name: "Save"
})
await app.getAXState()
// [!note L4] Read the accessibility tree again to verify what happened.
```

```text [What the agent saw]
- 3
+ 10 button Submitted Cedar [disabled]
```

The old status disappeared and a new one confirmed the submission. The live macOS benchmark took three calls to the JavaScript tool for this task. Each call ran a block of code called a cell.

The same workflow is available through [[src/mcp.ts#createOpenSkyServer]].
The client holds a handle, calls `click` and `observe`, and reads the diff
from `structuredContent.state`. The following trace uses the REPL.

## Follow the interaction

- [Bind the window](01-bind.md) — See how a variable survives between calls and which window it controls.
- [Enter Cedar](02-enter.md) — Step through the messages and watch the saved view change.
- [Save and verify](03-save.md) — Follow a selector to a driver token and the result back to the model.
- [Trace the connection](04-connection.md) — Find the transport, session owner and browser path in the code.

The live trace comes from **8756dfb**. The code links follow the current branch. The examples use the native window API in [[src/Agent.ts#createAgent]]. The benchmark results live in [[docs/live-gui-benchmark.md]].
