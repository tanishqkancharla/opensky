"""Create an auditable summary without recording account IDs or model transcripts."""
import json
import sys
from pathlib import Path
from standalone import parse
from statistics import mean

def records(path):
    return [json.loads(line) for line in path.read_text().splitlines()]

def collect(directory):
    for row in records(directory / "results.jsonl"):
        name = row["task"] + "-" + row["arm"]
        events = records(directory / (name + ".jsonl"))
        if row["arm"] == "standalone":
            steps, calls, answer = parse(events, row["model"])
            assert answer == row["answer"]
            errors = sum(bool(c["error"]) for c in calls)
        else:
            steps = [e["params"]["tokenUsage"]["total"] for e in events
                     if e.get("method") == "thread/tokenUsage/updated"]
            items = [e["params"]["item"] for e in events if e.get("method") == "item/completed"]
            calls = [i for i in items if i["type"] == "mcpToolCall"]
            assert all(i["type"] in ("userMessage", "agentMessage", "mcpToolCall", "reasoning") for i in items), name
            assert all(i["server"] == "desktop" for i in calls), name
            # The host can return an upstream isError as an ordinary text block.
            # Align the serial fixture calls and count each failure only once.
            trace = records(directory / (name + ".trace"))
            sent = [event["call"] for event in trace if "call" in event]
            replies = {event["done"]: event for event in trace if "done" in event}
            assert len(sent) == len(calls) == len(replies) and set(sent) == set(replies), name
            errors = sum(bool(replies[key].get("error") or call.get("error") or
                              (call.get("result") or {}).get("isError"))
                         for key, call in zip(sent, calls))
        assert steps and steps[-1] == row["usage"] and row["rc"] == "completed", name
        assert all(a["totalTokens"] < b["totalTokens"] for a,b in zip(steps,steps[1:])), name
        assert len(calls) == row["calls"], name
        durations = [c["durationMs"] for c in calls]
        # Verify that a tool result actually showed the expected status.
        expected = {"choice":"Mango", "route":"Madrid Afternoon", "form":"Cedar"}[row["task"]]
        visible = any("Submitted " + expected in json.dumps(c.get("result")) for c in calls)
        assert row["success"] == (row["actual"] == expected)
        extra = {"model": row["model"]} if "model" in row else {}
        if "batch_hint" in row:
            extra["batch_hint"] = row["batch_hint"]
            extra["server_hint_seen"] = any(
                e.get("type") == "tool_execution_end" and e["toolName"] == "codemode"
                and "Combine known actions and the next observe" in json.dumps(e["result"]["content"])
                for e in events
            )
        if row["arm"] in ("pi", "standalone"):
            inner = records(directory / (name + ".trace.inner"))
            nested = [e for e in inner if "call" in e]
            done = {e["done"]: e for e in inner if "done" in e}
            assert nested and len(nested) == len(done)
            assert all(e["call"] in done for e in nested)
            extra["mcp_tools"] = [e["name"] for e in nested]
            extra["mcp_errors"] = sum(bool(e.get("error")) for e in done.values())
        yield {
            **extra,
            "task": row["task"], "arm": row["arm"], "success": row["success"],
            "status_seen": visible, "answer": row["answer"], "receipt": row["actual"],
            "seconds": row["wall_s"], "tool_seconds": round(sum(durations)/1000,3),
            "model_steps": len(steps), "tools": [c["tool"] for c in calls],
            "call_ms": durations,
            "result_chars": [sum(len(block.get("text", "")) for block in
                                 (c.get("result") or {}).get("content", [])) for c in calls],
            "tool_errors": errors,
            "usage": row["usage"], "step_tokens": [s["totalTokens"] - (steps[i-1]["totalTokens"] if i else 0)
                                                  for i,s in enumerate(steps)],
        }

if __name__ == "__main__":
    rows = list(collect(Path(sys.argv[1])))
    for arm in ("sky", "raw", "native", "pi", "standalone"):
        runs = [r for r in rows if r["arm"] == arm]
        if not runs:
            continue
        print(arm, len(runs), "runs", sum(r["success"] and r["status_seen"] and r["answer"] == r["receipt"] for r in runs), "passed")
        for metric in ("seconds", "tool_seconds", "model_steps"):
            print(metric, round(mean(r[metric] for r in runs),3))
        for metric in ("totalTokens", "cachedInputTokens", "outputTokens"):
            print(metric, round(mean(r["usage"][metric] for r in runs),1))
        print("uncached input + output", round(mean(
            r["usage"]["totalTokens"] - r["usage"]["cachedInputTokens"] for r in runs),1))
        print("result characters", round(mean(sum(r["result_chars"]) for r in runs),1))
        print("calls", round(mean(len(r["tools"]) for r in runs),2))
    if len(sys.argv)>2:
        Path(sys.argv[2]).write_text(json.dumps(rows, indent=2)+"\n")
