# Save and verify

The agent can still refer to **Save** even though the last diff showed only **Project**. OpenSky kept the full set of displayed controls behind the diff. [[src/agent-observation.ts#AgentObservation.resolve]]

```js [Cell 3]
await app.click({
  role: "button", name: "Save"
})
await app.getAXState()
```

```mermaid [Can this click run?]
flowchart TD
    A["Click Save"] --> B{"Fresh view?"}
    B -->|No| S["Stale view · read again"]
    B -->|Yes| C{"One matching button?"}
    C -->|No| E["Stop before input"]
    C -->|Yes| D["Send window IDs and element token"]
    D --> R["Read the updated window"]
    R --> V["Check Submitted Cedar"]
    %% ref node:A [[src/agent.ts#L102-L107]]
    %% ref node:B [[src/agent.ts#L47-L54]]
    %% ref node:S [[test/agent.test.ts#L67-L75]]
    %% ref node:C [[src/agent-observation.ts#AgentObservation.resolve]]
    %% ref node:E [[test/agent-observation.test.ts]]
    %% ref node:D [[src/agent.ts#L102-L107]]
    %% ref node:R [[src/agent.ts#L70-L86]]
    %% ref node:V [[evals/live/summary.py]]
```

1. A selector searches the current view. If two buttons match, use an observed number or a zero-based `nth`. If the view was truncated, narrow the next read with `getAXState({query: "Save"})`.
2. The driver delivers the click. SkyBench writes a receipt and changes its status. The benchmark independently checks the receipt and looks for the confirmation in the returned text. [[evals/live/SkyBench.swift]]

```text [Returned diff]
- 3
+ 10 button Submitted Cedar [disabled]
```

**Why three cells?** The agent chose where to pause. It could have continued in the same cell after awaiting the refresh. Skipping that refresh would make a second click fail, even with a named selector. Automatic semantic batching remains a proposal.

[Next · Trace the connection](04-connection.md)
