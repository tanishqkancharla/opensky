"""Run Pi's own model loop. Preserve its JSONL and normalize completed events."""
import json
import os
import subprocess
from pathlib import Path

PROFILE = Path.home() / ".pi/opensky-bench"
PI = Path(__file__).resolve().parents[2] / ".tmp/pi-check/node_modules/.bin/pi"


def parse(events, model):
    steps, calls = [], []
    parents, outer = set(), set()
    answer = ""
    total = dict(totalTokens=0, inputTokens=0, cachedInputTokens=0,
                 cacheWriteInputTokens=0, outputTokens=0)
    for event in events:
        if event["type"] == "message_end":
            msg = event["message"]
            if msg["role"] != "assistant":
                continue
            if msg["model"] != model or msg["stopReason"] in ("error", "aborted"):
                raise RuntimeError(f"Pi {msg['model']} stopped with {msg['stopReason']}")
            usage = msg["usage"]
            total["cachedInputTokens"] += usage["cacheRead"]
            total["cacheWriteInputTokens"] += usage["cacheWrite"]
            total["inputTokens"] += usage["input"] + usage["cacheRead"] + usage["cacheWrite"]
            total["outputTokens"] += usage["output"]
            total["totalTokens"] += usage["totalTokens"]
            assert total["inputTokens"] + total["outputTokens"] == total["totalTokens"]
            steps.append(total.copy())
            answer = "".join(b["text"] for b in msg["content"] if b["type"] == "text").strip()
        elif event["type"] == "tool_execution_end":
            # Pi emits inner MCP calls too. Their time is part of the script.
            if event.get("parentToolCallId"):
                assert event["toolName"].startswith("mcp__opensky__")
                parents.add(event["parentToolCallId"])
                continue
            assert event["toolName"] == "codemode"
            outer.add(event["toolCallId"])
            calls.append(dict(tool=event["toolName"], result=event["result"],
                              error=event["isError"], durationMs=event["durationMs"]))
    assert parents <= outer
    if not steps or not any(e["type"] == "agent_settled" and not e["aborted"] for e in events):
        raise RuntimeError("Incomplete Pi session")
    return steps, calls, answer


def execute_pi(server, env, model, prompt, out, err):
    config = PROFILE / "mcp.json"
    target = dict(command="node", args=[str(server)], exposure="codemode",
                  env=dict(env, ARM="mcp", TRACE=env["TRACE"] + ".inner"))
    with config.open("x") as file:
        json.dump({"mcpServers": {"opensky": target}}, file)
    try:
        args = [PI, "--mode", "json", "--no-session", "--provider", "openai-codex",
                "--model", model, "--thinking", "low", "--tools", "codemode", "-p", prompt]
        subprocess.run(args, cwd="/tmp/opensky-live-821-work", stdout=out, stderr=err,
                       env=dict(os.environ, PI_CODING_AGENT_DIR=str(PROFILE)),
                       timeout=120, check=True)
    finally:
        config.unlink()
    events = [json.loads(line) for line in Path(out.name).open()]
    steps, calls, answer = parse(events, model)
    return "completed", answer, [{"total": step} for step in steps], len(calls)
