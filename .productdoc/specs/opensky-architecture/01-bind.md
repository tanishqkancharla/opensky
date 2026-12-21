# Bind the window

The agent sends one line to a JavaScript session that stays alive between calls. The session keeps the variable `app`. The object behind it keeps the process ID, window ID and latest view.

```js [Cell 1]
var app = await cua.getApp("SkyBench")
```

```mermaid [Who holds what]
flowchart TD
    T["Benchmark JS tool"] --> R["AsyncRepl · variables"]
    R --> A["createAgent · cua"]
    A --> W["Bound app · exact window"]
    W --> V["AgentObservation · rows and tokens"]
    W --> D["OpenSky driver client · session"]
    D --> U["Upstream Cua Driver"]
    %% ref node:T [[evals/live/server.mjs]]
    %% ref node:R [[src/async-repl.ts#AsyncRepl.evaluate]]
    %% ref node:A [[src/agent.ts#createAgent]]
    %% ref node:W [[src/agent.ts#bindWindow]]
    %% ref node:V [[src/agent-observation.ts#AgentObservation]]
    %% ref node:D [[src/opensky.ts#L139-L156]]
    %% ref node:U [[src/mcp-driver.ts#L196-L226]]
```

1. `list_windows` finds exactly one matching window. If several match, the agent must use `cua.listWindows()` and bind an explicit `{windowId}`. [[src/agent.ts#windows]]
2. `get_window_state` requests structured accessibility elements with screenshots off. OpenSky emits the first outline automatically in the REPL. [[src/agent.ts#L134-L150]]

```text [First four rows]
0 window SkyBench
1 textfield Project
2 button Save
3 button Pending [disabled]
```

[Next · Enter Cedar](02-enter.md)
