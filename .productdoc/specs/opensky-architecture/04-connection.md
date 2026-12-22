# Trace the connection

The benchmark ran the agent inside a persistent JavaScript tool. A developer can reach the same window logic through the SDK or the CLI. The entry point determines who closes the session.

```mermaid [Runtime ownership]
flowchart TD
    H["Pi · code mode"] --> S["OpenSky MCP server"]
    S --> A
    %% ref node:S [[src/mcp.ts#createOpenSkyServer]]
    C["CLI · serve"] --> A["createAgent"]
    A --> G["Agent"]
    G --> W["App · exact window"]
    G --> B["Tab · existing browser tab"]
    W --> D["Shared session"]
    B --> D
    D --> M["Persistent MCP client"]
    D --> P["CLI subprocess per call"]
    D --> I["Caller-supplied driver"]
    %% ref node:A [[src/Agent.ts#createAgent]]
    %% ref node:C [[src/cli.ts#createContext]]
    %% ref node:G [[src/Agent.ts#Agent]]
    %% ref node:W [[src/App.ts#App]]
    %% ref node:B [[src/Tab.ts#Tab]]
    %% ref node:D [[src/Session.ts#Session]]
    %% ref node:M [[src/mcp-driver.ts#StdioMcpDriverClient]]
    %% ref node:P [[src/driver.ts#CuaDriverClient.call]]
```

| Entry point | Default on macOS | Cleanup |
| --- | --- | --- |
| MCP server | Persistent MCP to Cua Driver | Client disconnect |
| SDK or REPL benchmark | Persistent MCP | `cua.close()` |
| Interactive CLI or server | Persistent MCP | Exit or `opensky stop` |
| Standalone eval | CLI subprocess | After the cell |
| Injected driver | Caller chooses | Caller owns transport |

OpenSky serves MCP tools to the harness. Separately, it can act as an MCP client of the upstream driver. Its client reuses a process across calls. Other platforms default to the CLI transport. Closing an agent stops new calls and drains active work. [[src/async-lifecycle.ts#AsyncLifecycle.close]]

## Browser boundary

`getTab({targetId, tabId})` requires a tab already bound in the same driver session. Browser actions use page references such as `p4:2`, which expire after input. The native diff engine only handles windows. [[src/Tab.ts#Tab]]

The CLI creates one agent for the lifetime of the REPL. Each cell routes the initial outline to its own output. [[src/cli.ts#createContext]]

[Back to the overview](README.md)
