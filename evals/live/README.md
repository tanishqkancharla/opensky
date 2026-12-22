# SkyBench on macOS

This small benchmark measures agent behavior on live, disposable AppKit windows.
It needs a GUI login, an authorized Cua Driver, the bundled Codex Computer Use
plugin, an authenticated Codex CLI with access to the selected model, Node,
Python 3 and Swift. It consumes model usage. Keep the desktop unlocked. The controller checks for the macOS lock flag before each trial. Close any existing SkyBench windows
before running. No task needs your own documents or browser profile.

## Prepare

From the repository root run `npm ci`. Place the verified upstream
CuaDriver.app bundle at `.tmp/live/CuaDriver.app` (a symlink is fine).
The recorded run used [0.82.1 for Apple Silicon](https://github.com/trycua/cua/releases/tag/cua-driver-rs-v0.82.1).
The GitHub archive `cua-driver-rs-0.82.1-darwin-arm64.tar.gz` had SHA-256
`cee062a47806f6b38ede6dba5847e2f6060712675478a26e67ef3a2c9abc0a8e`.

```sh
mkdir -p .tmp/live/SkyBench.app/Contents/MacOS /tmp/opensky-live-821-work
cp evals/live/Info.plist .tmp/live/SkyBench.app/Contents/
swiftc evals/live/SkyBench.swift -o .tmp/live/SkyBench.app/Contents/MacOS/SkyBench
cd .tmp/live
codesign --verify --deep --strict "$(realpath CuaDriver.app)"
driver="$PWD/CuaDriver.app/Contents/MacOS/cua-driver"
socket=/tmp/opensky-live-821.sock
"$driver" --version
open -gn "$(realpath CuaDriver.app)" --args serve --socket "$socket" \
  --pid-file /tmp/opensky-live-821.pid --no-overlay --no-automation-prompts
"$driver" --socket "$socket" call check_permissions '{}'
```

Wait for startup if necessary. Check the reported executable and both grants.
Use a dedicated socket, leave standard permission mode enabled and keep the
working directory empty of unrelated files. The script expects the bundled
plugin at `~/.codex/plugins/cache/openai-bundled/unified-computer-use/*/.mcp.json`.

## Run and inspect

```sh
python3 -u ../../evals/live/run.py scored
python3 ../../evals/live/summary.py scored scored-summary.json
"$driver" --socket "$socket" stop
```

Each run directory must be new. To debug one arm append a name such as
`form-sky` to the run command. Keep diagnostic runs separate from measured
trials. The controller closes each fixture process in a finally block.
Raw events and traces can contain private host metadata. Keep them local.
The summary exports aggregate usage, model step counts, tool timing and
synthetic task outcomes without session IDs.

## Design

- Each trial has one user prompt, a new ephemeral Codex app-server thread,
  one scoped desktop MCP server and a freshly launched test window.
- SkyBench writes the selected value to a separate receipt when its AppKit
  handler runs. The grader requires an exact value and independently checks
  for the submitted status in returned tool content.
- OpenSky runs its built agent in the persistent AsyncRepl. Raw Cua Driver
  uses its original MCP tools, including run_script and run_steps. Native
  uses the installed unified Computer Use plugin's JS tool. A shared proxy
  limits exposed tools and JS calls to the fixture workflow. This is a task
  guard for trusted local experiments, not a general-purpose sandbox.
- The controller handles matching per-call desktop requests and low-risk
  SkyBench app requests. It never requests permanent permission. Native
  service review and completion calls stay in the measured time.
- Wall time includes starting the agent server, model inference, MCP
  initialization, interaction, response and agent shutdown. App launch,
  grading and shared driver startup are excluded. Tool time sums app-server
  durations and includes any tool-side approvals.
- Agent turns are individual inference steps counted from increasing
  thread/tokenUsage/updated totals. A commentary step or final answer counts.
  The entire trial is one user turn. Token totals include cached input.
  Each attempt has a 120-second watchdog. An incomplete attempt needs
  separate review and must not be silently dropped.

## Recorded comparison

The [live report](../../docs/live-gui-benchmark.md) describes the interrupted
diagnostic block, the complete matrix and the matched selection rerun.
`python3 evals/live/compare.py` from the project root reproduces its two tables
from the checked-in summaries. For a fresh campaign, use a new directory and
run all nine arms. Only use compare.py's block substitution when reproducing
the specific recorded comparison.

## Compare two builds

For a new complete matrix, pass its summary to the table generator with
`python3 evals/live/compare.py evals/live/refactor.json`. Keep the proxy
traces alongside the agent events until grading finishes. The summary checks
both for tool errors, including those that the host turns into plain text.

To separate SDK time from model latency, build the earlier revision in a
temporary directory. Run from the repository root after preparing SkyBench
and starting the dedicated daemon as above. Use a fresh baseline directory.

```sh
mkdir .tmp/before-56c0549
git archive 56c0549 src tsconfig.json | tar -xf - -C .tmp/before-56c0549
node_modules/.bin/tsc -p .tmp/before-56c0549
npm run build
cd .tmp/live
node ../../evals/live/paired.mjs ../before-56c0549/dist/index.js ../../dist/index.js > pairs.jsonl
node ../../evals/live/paired.mjs ../before-56c0549/dist/index.js ../../dist/index.js route 10 after > repeat.jsonl
CuaDriver.app/Contents/MacOS/cua-driver --socket /tmp/opensky-live-821.sock stop
```

The default runs four rounds of all tasks, alternating which SDK goes first.
Optional trailing arguments select one task, round count and first build.
The script imports both SDKs once and gives every run its own app and agent.
It checks the window PID before input, verifies the receipt and submitted
status, and compares every returned string in each pair. Only compare complete
pairs from a successful run. `work_ms` includes agent creation, binding
(`bind_ms`), actions and the final observation. `close_ms` measures shutdown
separately. Launch, model inference and grading are excluded.

## Pi code mode with OpenSky MCP

Use the same preparation above. Install Pi separately so it stays out of
the OpenSky runtime. From the repository root, with the dedicated driver
running, run the two blocks serially.

```sh
npm install --prefix .tmp/pi-check @earendil-works/pi-coding-agent@1.10.0
cd .tmp/live
python3 -u ../../evals/live/run.py baselines
python3 -u ../../evals/live/run.py pi-block choice-pi form-pi route-pi
python3 ../../evals/live/summary.py baselines base.json
python3 ../../evals/live/summary.py pi-block pi.json
python3 -c 'import json; print(json.dumps(json.load(open("base.json")) + json.load(open("pi.json")), indent=2))' > matrix.json
python3 ../../evals/live/compare.py "$PWD/matrix.json"
CuaDriver.app/Contents/MacOS/cua-driver --socket /tmp/opensky-live-821.sock stop
```

The fourth arm embeds Pi's code-mode tool, sandbox and MCP extension in
the same Codex app-server loop. The adapter passes each model-issued call
to Pi with its tool ID and arguments. Pi talks to the built OpenSky CLI
over stdio through a second fixture guard. Only SkyBench bindings are
allowed. The guard resolves the name to the verified window ID and
excludes screenshots and navigation. Pi has an isolated configuration
per trial. It does not run a separate model or use your Pi login.

The model sees Pi's code-mode instructions and a brief OpenSky usage hint,
similar to the REPL's usage hint. This measures an embedded runtime,
excluding standalone Pi's system prompt, tool discovery defaults and
inference loop. Compare calls at the model boundary. Each Pi call can
contain multiple MCP requests, recorded separately in `mcp_tools`.
Keep the `.trace.inner` files until grading. A pass requires the AppKit
receipt, the expected Submitted text in a tool result, and the exact
final answer.

## Standalone Pi with a ChatGPT subscription

This variant runs Pi's CLI as the agent, including its own prompt, model
requests, code mode and MCP client. Install Pi as above. From the repo
root, create a separate profile and sign in through the browser.

```sh
export PI_CODING_AGENT_DIR="$HOME/.pi/opensky-bench"
pi_bin="$PWD/.tmp/pi-check/node_modules/.bin/pi"
"$pi_bin" auth login openai-codex
"$pi_bin" auth check --provider openai-codex
"$pi_bin" --list-models
```

For a remote VM, use `"$pi_bin" auth login openai-codex --no-browser`
and follow the device-code prompt. Keep the same profile when checking
the login or signing out with `"$pi_bin" auth logout openai-codex`.

Use the same model ID as the Codex baselines. Verify availability before
running. The benchmark creates a temporary mcp.json in this profile and
refuses to overwrite an existing file. Leave the profile free of other
extensions. Start the shared test daemon as above, then run

```sh
cd .tmp/live
python3 -u ../../evals/live/run.py standalone-base
python3 -u ../../evals/live/run.py standalone-pi choice-standalone form-standalone route-standalone
python3 ../../evals/live/summary.py standalone-base standalone-base.json
python3 ../../evals/live/summary.py standalone-pi standalone-pi.json
python3 -c 'import json; print(json.dumps(json.load(open("standalone-base.json")) + json.load(open("standalone-pi.json")), indent=2))' > standalone.json
python3 ../../evals/live/compare.py "$PWD/standalone.json"
CuaDriver.app/Contents/MacOS/cua-driver --socket /tmp/opensky-live-821.sock stop
```

Pi JSON mode emits cumulative updates within each response. Count only
completed assistant messages and sum their usage once, including cache
reads and writes. Each completed code-mode call contributes one tool
duration. Nested MCP calls are reported separately. Pi and Codex provide
different system instructions, cache behavior and timing boundaries.
Use the embedded run to compare the interfaces under a shared host.

### Server instructions and historical prompt experiment

The default server now supplies batching guidance. Leave
`SKYBENCH_BATCH_HINT` unset for ordinary measurements. The `batch_hint`
field refers only to additional text in the **user prompt**. For the
original comparison without any server guidance, build the server from
`12740da` before running the two blocks below.


Before stopping the daemon, repeat the standalone block with a short
instruction to group known actions and observe, check errors and return
only the changed state. Keep the measurements separate from default runs.

```sh
SKYBENCH_BATCH_HINT=1 python3 -u ../../evals/live/run.py pi-hint choice-standalone form-standalone route-standalone
python3 ../../evals/live/summary.py pi-hint standalone-hint.json
```

Pi emits nested tool completions with a parent ID. The grader checks
that these requests belong to OpenSky and that their parent completed.
Only the outer code-mode call contributes tool time. Run
`python3 -m unittest discover -s evals/live` from the repo root to test
event accounting.
