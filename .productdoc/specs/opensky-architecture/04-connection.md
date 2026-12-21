# Trace the connection

The benchmark ran the agent inside a persistent JavaScript tool. A developer can reach the same window logic through the SDK or the CLI. The entry point determines who closes the session.

```mermaid [Runtime ownership]
flowchart TD
    A["SDK · createAgent"] -->|creates| O["OpenSky session"]
    C["CLI · serve"] -->|creates| O
    C -->|injects driver| G["Agent API"]
    A --> G
    G --> W["Native window"]
    G --> B["Existing browser tab"]
    W --> D["Session driver"]
    B --> D
    O -->|owns| D
    D --> M["Persistent MCP client"]
    D --> P["CLI subprocess per call"]
    %% ref node:A [[src/agent.ts#createAgent]]
    %% ref node:O [[src/opensky.ts#L134-L156]]
    %% ref node:C [[src/cli.ts#createContext]]
    %% ref node:G [[src/agent.ts#L119-L135]]
    %% ref node:W [[src/agent.ts#bindWindow]]
    %% ref node:B [[src/agent-tab.ts#bindTab]]
    %% ref node:D [[src/opensky.ts#L149-L181]]
    %% ref node:M [[src/mcp-driver.ts#StdioMcpDriverClient]]
    %% ref node:P [[src/driver.ts#CuaDriverClient.call]]
```

| Entry point | Default on macOS | Cleanup |
| --- | --- | --- |
| SDK or benchmark | Persistent MCP | `cua.close()` |
| Interactive CLI or server | Persistent MCP | Exit or `opensky stop` |
| Standalone eval | CLI subprocess | After the cell |
| Injected driver | Caller chooses | Caller owns transport |

MCP is the Model Context Protocol. Its client reuses a process across calls. Other platforms default to the CLI transport. Closing an agent stops new calls and drains active work. [[src/async-lifecycle.ts#AsyncLifecycle.close]]

## Browser boundary

`getTab({targetId, tabId})` requires a tab already bound in the same driver session. Browser actions use page references such as `p4:2`, which expire after input. The native diff engine only handles windows. [[src/agent-tab.ts#bindTab]]

The CLI also exposes the older facade as `legacyCua`. The Cedar interaction uses `createAgent` and the shared driver client. [[src/cli.ts#L292-L315]]

[Back to the overview](README.md)
