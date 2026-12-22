# OpenSky documentation

OpenSky retains window identity and fresh accessibility references in memory.
The agent sees a compact outline, then changes after each action. Upstream
Cua Driver handles desktop access and permission checks.

| Start here | Use it for |
| --- | --- |
| [macOS app](../macos/README.md) | Build OpenSky.app and review permissions |
| [MCP](mcp.md) | Connect Pi or another client, keep a handle and filter controls in code |
| [CLI and SDK](target-api.md) | Keep JavaScript bindings across turns or embed an agent |
| [Agent skill](../skills/opensky/SKILL.md) | Teach a shell-based agent the interaction loop |
| [Architecture walkthrough](../.productdoc/specs/opensky-architecture/README.md) | Follow a form submission from an agent to the driver and back |
| [Live results](live-gui-benchmark.md) | Compare GUI runs and understand the limits of the measurements |
| [SkyBench](../evals/live/README.md) | Reproduce the native macOS tasks and grade the outcomes |

## Engineering notes

The [principles](harness-principles.md) capture design decisions. The
[friction ledger](harness-friction.md) preserves failures and evidence.
Use the UP entries at the end for the upstream runtime.

## Historical reports

The other platform reports, integration guides and JSON receipts in this
directory describe earlier experiments with the retired SDK and driver
fork. Their version pins, commands and support claims apply to those
snapshots. Use the guides above for new installations.
