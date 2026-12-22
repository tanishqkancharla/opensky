"""Print the matched trial table, using the complete repeated selection block."""
import json
import sys
from pathlib import Path
from statistics import mean

def load(name):
    return json.loads(Path(__file__).with_name(name + '.json').read_text())

def matched():
    selection = load("selection-repeat")
    first = load("verified")
    rows = selection + [r for r in first if r["task"] != "choice"]
    assert len(rows) == 9 and len({(r["task"], r["arm"]) for r in rows}) == 9
    return rows

if __name__ == "__main__":
    rows = matched() if len(sys.argv) == 1 else json.loads(Path(sys.argv[1]).read_text())
    names = {"sky": "OpenSky REPL", "raw": "Cua Driver", "native": "Codex Computer Use"}
    if any(r["arm"] == "pi" for r in rows):
        names["pi"] = "Pi code mode + OpenSky MCP"
    if any(r["arm"] == "standalone" for r in rows):
        names["standalone"] = "Standalone Pi + OpenSky MCP"
    expected = {(task, arm) for task in ("choice", "form", "route") for arm in names}
    assert len(rows) == len(expected) and {(r["task"], r["arm"]) for r in rows} == expected
    def verified(r):
        return r["success"] and r["status_seen"] and r["answer"] == r["receipt"]
    print("| Interface | Passed | Total tokens | Cached input | Output | Model steps | Tool calls | Tool time | Wall time |")
    print("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    for arm, name in names.items():
        subset = [r for r in rows if r["arm"] == arm]
        passed = sum(verified(r) for r in subset)
        def avg(fn):
            return mean(fn(r) for r in subset)
        tokens = [avg(lambda r: r["usage"][key]) for key in ("totalTokens","cachedInputTokens","outputTokens")]
        print(f"| {name} | {passed}/3 | {tokens[0]:,.0f} | {tokens[1]:,.0f} | {tokens[2]:,.0f} | "
              f"{avg(lambda r: r['model_steps']):.2f} | {avg(lambda r: len(r['tools'])):.2f} | "
              f"{avg(lambda r: r['tool_seconds']):.2f} s | {avg(lambda r: r['seconds']):.2f} s |")
    print()
    print("| Task | Interface | Tokens | Model steps | Calls | Tool time | Wall time | Verified |")
    print("| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |")
    for r in rows:
        ok = "Yes" if verified(r) else "No"
        print(f"| {r['task']} | {names[r['arm']]} | {r['usage']['totalTokens']:,} | {r['model_steps']} | "
              f"{len(r['tools'])} | {r['tool_seconds']:.2f} s | {r['seconds']:.2f} s | {ok} |")
