# Enter Cedar

One model call runs three awaited operations. The click needs a reference to the field. Typing goes to the current focus in the bound window, so it can follow the click immediately.

```js [Cell 2]
await app.click({
  role: "textfield", name: "Project"
})
await app.typeText("Cedar")
await app.getAXState()
```

```services [From click to diff]
service Repl "JavaScript session" [[src/async-repl.ts#AsyncRepl.evaluate]]
  state app = SkyBench
service Window "Bound app" [[src/App.ts#App]]
  state actionable = true
service View "Saved view" [[src/Observation.ts#AgentObservation.update]]
  state field = empty
service Driver "Driver session" [[src/mcp-driver.ts#StdioMcpDriverClient.call]]
service Form "SkyBench" [[evals/live/SkyBench.swift]]
  state project = empty
start "Enter the project name"
  > Step through the second cell. The app can change while OpenSky still holds the previous view.
step "Resolve the Project field"
  Repl -> Window: click Project
  Window -> View: match role and name
  View -> Window: current token for row 1
    > The token identifies an element in this snapshot. The model sees only a short row number.
step "Focus the field"
  Window.actionable = false
  Window -> Driver: click with window IDs and token
  Driver -> Form: focus Project
    > Dispatch makes the old view unavailable for another click.
step "Type into the focused control"
  Repl -> Window: typeText Cedar
  Window -> Driver: type_text
  Driver -> Form: enter Cedar
  Form.project = Cedar
step "Read the same window"
  Repl -> Window: getAXState
  Window -> Driver: get_window_state
  Driver -> Window: structured elements
  Window -> View: compare and replace rows
  View.field = Cedar
  Window.actionable = true
step "Return one changed row"
  View -> Window: ~ 1 textfield Project = Cedar
  Window -> Repl: ~ 1 textfield Project = Cedar
    > Save is available again. The refreshed view holds its current token, even though its label stayed the same.
```

```text [Entire response]
~ 1 textfield Project = Cedar
```

OpenSky computes this diff locally. Reading `app.state` returns the last rendered text without contacting the driver. Only `getAXState()` refreshes the controls. [[src/App.ts#App.getAXState]]

[Next · Save and verify](03-save.md)
