# Live macOS computer-use comparison

## Standalone Pi with OpenSky MCP

Standalone Pi used **11,840 total tokens per task**, 78.7% fewer than the
OpenSky REPL. The REPL finished 2.79 seconds faster per task. All
[12 trials](../evals/live/standalone.json) passed the AppKit receipt,
visible status and exact answer checks. These are means for selection,
form entry and a two-step route.

| Interface | Passed | Total tokens | Cached input | Output | Model steps | Tool calls | Tool time | Wall time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenSky REPL | 3/3 | 55,673 | 47,176 | 175 | 4.67 | 2.67 | 0.65 s | 12.24 s |
| Cua Driver | 3/3 | 110,077 | 93,733 | 225 | 5.33 | 3.33 | 0.62 s | 12.84 s |
| Codex Computer Use | 3/3 | 97,726 | 88,848 | 223 | 6.00 | 4.00 | 12.35 s | 25.09 s |
| Standalone Pi + OpenSky MCP | 3/3 | 11,840 | 9,231 | 170 | 6.00 | 5.00 | 0.89 s | 15.02 s |

Pi 1.10.0 ran its own CLI, model loop and code-mode sandbox through the
openai-codex provider. The other three arms used Codex app-server.
All requested gpt-6.1-sol with low reasoning effort. The upstream driver
was 0.82.1. The baselines ran first, followed by Pi. System prompts,
tool discovery, cache hits and timing boundaries differ between hosts.
These are whole-agent measurements. They cannot isolate the effect of MCP.
Total tokens include cache reads. Pi averaged 2,608 tokens excluding
cached input, compared with 8,497 for the REPL.

Pi started each task by looking up the OpenSky API. It made 15 code-mode
calls containing 14 MCP requests. The form used seven calls, one for API
discovery and six for individual requests. On the route it combined each
click with a read. The native baseline recovered from an unsupported
indexed typing request on the form.

### Separate batching experiment

A [second Pi block](../evals/live/standalone-hint.json) added a brief
prompt to combine known actions with a read, stop on errors, refresh
before another click and return only the changed state. All three passed.
Mean total tokens fell 28.8% to 8,425, model steps fell from 6.00 to 4.67
and wall time fell from 15.02 to 14.33 seconds. Output tokens rose from
170 to 242. The hint changed both grouping and output selection. One
run per task and fixed block order limit conclusions about speed.

An earlier selection attempt submitted Mango but the parser rejected
nested Pi events before recording wall time. That attempt included a
refused unfiltered inventory request. We restarted the entire Pi block
after fixing the parser. Nested calls now contribute only to the MCP
trace, avoiding duplicate timing. See the [reproduction instructions](../evals/live/README.md#standalone-pi-with-a-chatgpt-subscription).

## Embedded Pi code mode and OpenSky MCP

All [12 fresh trials](../evals/live/codemode.json) passed on the same
three AppKit tasks. Pi code mode used the fewest total tokens and raw
Cua Driver finished fastest. Each row shows means per task.

| Interface | Passed | Total tokens | Cached input | Output | Model steps | Tool calls | Tool time | Wall time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenSky REPL | 3/3 | 59,766 | 50,453 | 191 | 5.00 | 3.00 | 0.64 s | 12.02 s |
| Cua Driver | 3/3 | 97,142 | 81,703 | 212 | 4.67 | 2.67 | 0.61 s | 10.56 s |
| Codex Computer Use | 3/3 | 91,516 | 79,671 | 209 | 5.67 | 3.67 | 8.46 s | 20.16 s |
| Pi code mode + OpenSky MCP | 3/3 | 57,265 | 55,729 | 269 | 4.67 | 2.67 | 0.74 s | 12.18 s |

Pi 1.10.0 ran the JavaScript sandbox and MCP client. With no standalone
Pi provider configured, the benchmark used Codex app-server 0.167.0-alpha.3.2
for inference on all four arms (gpt-6.1-sol, low effort). This keeps
the host and usage counters shared. It excludes standalone Pi's own
prompt and agent loop. OpenSky was built from d5fcf2a with Cua Driver
0.82.1. The [runner](../evals/live/README.md#pi-code-mode-with-opensky-mcp)
limits actions to SkyBench. Each pass requires a correct AppKit receipt,
visible Submitted text and the exact final answer.

Pi issued 14 MCP requests inside eight code-mode calls. It returned a
fresh view after typing before clicking Save. The REPL tried Save on a
stale view and needed one extra model step to recover. Codex Computer Use
recovered from unsupported indexed typing. Those retries count.

The form alone accounts for Pi's 4.2% overall token advantage over the
REPL. On selection and route, the two took equal steps and the REPL
used slightly fewer tokens. Their mean wall times differed by 0.16 s.
Pi used 41.1% fewer total tokens than raw Cua Driver and 37.4% fewer
than Codex Computer Use.

The nine baseline trials rotated order within task. Pi ran last as
a separate block. Its cache was especially warm, averaging 1,536
uncached input plus output tokens versus 9,314 for the REPL. One trial
per cell and uncontrolled caching limit conclusions about costs and
speed. Tool time includes approvals and excludes model inference.

## After the runtime refactor

The [new nine-trial matrix](../evals/live/refactor.json) used the same model,
CLI, native plugin, upstream daemon version, task order and verifier as the
original December 21 comparison below. The SDK was built from `56a5582`.
All nine trials produced the correct receipt, showed the expected Submitted
status and returned the right final answer. Each interface had one agent
trial per task. The table shows means per task.

| Interface | Passed | Total tokens | Cached input | Output | Model steps | Tool calls | Tool time | Wall time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenSky | 3/3 | 55,680 | 46,410 | 178 | 4.67 | 2.67 | 0.66 s | 10.28 s |
| Cua Driver | 3/3 | 106,271 | 89,580 | 239 | 5.33 | 3.33 | 0.66 s | 15.34 s |
| Codex Computer Use | 3/3 | 97,704 | 82,863 | 218 | 6.00 | 4.00 | 9.18 s | 20.33 s |

OpenSky used **47.6% fewer total tokens than raw Cua Driver** and **43.0%
fewer than Codex Computer Use**. The native form run recovered from one
unsupported indexed typing call on macOS. Raw Cua Driver made an initial
script call without returning the state on all three tasks.

Compared with the original OpenSky runs, total tokens changed by just 13
across all three tasks, from 167,054 to 167,041. Both runs took 14 model
steps and eight tool calls, returning 946 characters. The cache was colder.
Mean total tokens minus cached input rose from 1,674 to 9,270. Cache hits
were uncontrolled, so total tokens and uncached usage tell different stories.

Mean OpenSky wall time fell from 12.35 to 10.28 seconds (16.7%). Only 0.09
seconds of that difference appeared inside tool calls. The rest includes
model and host timing. A separate paired test helps isolate SDK performance.

### Paired SDK measurements

We ran identical actions on fresh AppKit windows using the SDK from
`56c0549` and the refactored SDK, alternating which ran first. Each build
used the same upstream 0.82.1 daemon and started a separate MCP connection
per trial. All [12 pairs](../evals/live/paired-results.jsonl) produced
byte-for-byte identical observations and verified receipts. The table
measures mean time from agent creation through the last read, excluding
model inference, fixture launch, grading and shutdown.

| Task | Pairs | Before | After | Change |
| --- | ---: | ---: | ---: | ---: |
| Choice | 4 | 375.75 ms | 376.50 ms | +0.75 ms |
| Form | 4 | 762.75 ms | 752.25 ms | −10.50 ms |
| Route | 4 | 603.75 ms | 616.00 ms | +12.25 ms |
| All tasks | 12 | 580.75 ms | 581.58 ms | +0.83 ms |

Route showed the largest increase. We ran [10 more pairs](../evals/live/route-repeat.jsonl),
starting with the newer build and alternating order. All 20 runs verified
and every pair returned identical text. Route averaged 605.4 ms before and
612.5 ms after (+7.1 ms). Binding accounted for 6.5 ms of that gap. The
paired differences ranged from −18 to +57 ms with a median of +5.5 ms.
The first pair alone accounted for 57 of the 71 extra milliseconds across
the repeat. These results leave a small possible bind slowdown unresolved.
They do not establish a runtime speedup or identify a code change to revert.

[Reproduction instructions](../evals/live/README.md#compare-two-builds)
cover the paired measurements and regenerating the full agent table.

## Original agent comparison

OpenSky used **42.6% fewer total tokens than raw Cua Driver** and **39.1%
fewer than Codex Computer Use** across three matched tasks on December 21,
2026. All nine trials passed. OpenSky and raw Cua Driver used the same number
of model steps overall. Raw Cua Driver spent less time inside tools.

This is a small live experiment with one measured trial per interface per task.
It gives a concrete design signal about context size. Differences in end-to-end
speed, particularly the 1.59 seconds between OpenSky and raw Cua Driver, need
more repetitions before drawing conclusions about typical performance.

### Results

The first table gives arithmetic means per task. Tokens include cached input,
all agent instructions and tool descriptions seen by the model. Cached input
is a subset of the total. The second table shows the matched tasks in
execution order within each block.

| Interface | Passed | Total tokens | Cached input | Output | Model steps | Tool calls | Tool time | Wall time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenSky | 3/3 | 55,685 | 54,010 | 177 | 4.67 | 2.67 | 0.74 s | 12.35 s |
| Cua Driver | 3/3 | 97,095 | 81,607 | 213 | 4.67 | 2.67 | 0.60 s | 13.93 s |
| Codex Computer Use | 3/3 | 91,499 | 83,545 | 205 | 5.67 | 3.67 | 11.78 s | 24.87 s |

| Task | Interface | Tokens | Model steps | Calls | Tool time | Wall time | Verified |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| choice | OpenSky | 47,512 | 4 | 2 | 0.53 s | 11.32 s | Yes |
| choice | Cua Driver | 83,262 | 4 | 2 | 0.45 s | 13.62 s | Yes |
| choice | Codex Computer Use | 79,178 | 5 | 3 | 9.39 s | 21.87 s | Yes |
| form | Cua Driver | 81,785 | 4 | 2 | 0.55 s | 13.47 s | Yes |
| form | Codex Computer Use | 97,578 | 6 | 4 | 12.00 s | 25.76 s | Yes |
| form | OpenSky | 59,727 | 5 | 3 | 0.88 s | 12.55 s | Yes |
| route | Codex Computer Use | 97,740 | 6 | 4 | 13.96 s | 26.98 s | Yes |
| route | OpenSky | 59,815 | 5 | 3 | 0.82 s | 13.17 s | Yes |
| route | Cua Driver | 126,239 | 6 | 4 | 0.80 s | 14.71 s | Yes |

### What explains the difference

- **Context grew more slowly with OpenSky.** The first model step used about
  11,600 tokens for every interface. On the selection task, the fourth step
  processed 12,045 tokens for OpenSky, 25,997 for raw Cua Driver and 18,226
  for Codex Computer Use. The timing of those jumps coincided with tool
  discovery and first-use documentation. The harness did not separately
  tokenize each component.
- **The responses were smaller.** Mean returned text per task was 315
  characters for OpenSky, 4,341 for Cua Driver and 20,810 for Codex Computer
  Use, counting MCP text blocks including native first-use documentation.
  OpenSky's tool description was a short, fixture-specific guide. Native
  returned general instructions and safety guidance. These are different
  onboarding costs. Character counts exclude structured payloads.
- **Batching matters.** The raw form agent used two run_script calls and
  completed in four model steps. OpenSky used five, refreshing after typing
  before clicking Save. On the two-stage task OpenSky needed five steps
  and raw Cua Driver needed six. The latter initially called getState
  without returning its value, then used a separate read and two run_steps
  batches. OpenSky should preserve compact observations while enabling
  a safe sequence of semantic actions with fresh resolution inside a cell.
- **Host overhead was material.** The bundled native JS tool spent
  4.69–6.94 seconds on each initial binding. It also made a completion
  summary call per task. The native form agent recovered from trying a
  Linux-only indexed typing operation on macOS. Native tool duration includes
  service checks and review latency. This setup cannot isolate OS input speed.
- **Cache warmth varied.** Mean total tokens less cached input were 1,674
  for OpenSky, 15,488 for raw Cua Driver and 7,954 for Codex Computer Use.
  The runs used a shared subscription and ephemeral threads. Cache hits were
  not controlled. These numbers are neither a price estimate nor a cold-start
  comparison.

### Protocol

SkyBench is a real AppKit window with a separate receipt written by each
submission handler. The tasks were to choose Mango, enter Cedar into Project
and save it, and select Madrid followed by Afternoon on a second screen.
For each trial the app was relaunched, the process and window matched, and a
new Codex app-server thread received the same task text across arms. The
grader required the exact receipt and a tool result containing the expected
Submitted status. All nine final responses also named the correct value.

The model was gpt-6.1-sol with low reasoning effort in Codex CLI
0.167.0-alpha.3.2. OpenSky and raw Cua Driver shared the same verified
[upstream 0.82.1 prerelease](https://github.com/trycua/cua/releases/tag/cua-driver-rs-v0.82.1)
daemon in standard mode. The third arm used the installed unified Computer
Use plugin 26.1103.60933 through its own native JS service. The raw arm used
seven unmodified driver tool definitions, including run_script and run_steps.
The proxy restricted access to fixture operations. OpenSky ran its built SDK
and persistent AsyncRepl through a benchmark JS tool. No other GUI apps,
browser tasks or screenshot-based tasks were evaluated.

One user turn started each trial. Model steps count increasing app-server
token usage events, including commentary and the final answer. Calls count
desktop MCP requests including native completion summaries. Wall time starts
before launching the Codex process and ends after shutdown. The shared driver
startup, fixture launch and grading are excluded. Tool time sums durations
reported by Codex. The native client retained its own review behavior.

### Run history and evidence

1. The initial noninteractive CLI pilot could not handle approval requests.
   App-server calibration then succeeded on all three selection attempts.
2. The [diagnostic round](../evals/live/diagnostic.json) exposed a guard
   rejection of exact process/window binding. The form still succeeded. On
   the route task the fixture removed its own status control, so the native
   agent could not verify the correct receipt. That round was stopped during
   the next attempt and excluded in full. The repaired fixture retained the
   control and passed a direct live two-screen check.
3. The [complete matrix](../evals/live/verified.json) passed all nine tasks.
   During selection the guard rejected a valid shorthand run_steps request.
   Raw Cua Driver recovered, using 149,428 tokens, seven steps and 19.21 s.
   OpenSky used 47,590 tokens, four steps and 12.35 s. Native used 79,191
   tokens, five steps and 20.93 s. The guard was corrected to recognize
   inherited batch targets and the live route trial exercised that syntax.
4. The headline comparison replaces the **entire selection block** with
   [three fresh trials](../evals/live/selection-repeat.json) and retains the
   unaffected form and route blocks. No guard rejections occurred in those
   nine trials. This rule avoids selecting the fastest trial for each arm.

See the [runner instructions](../evals/live/README.md) to reproduce the
experiment. Run `python3 evals/live/compare.py` to regenerate both tables.
Raw transcripts remain local because they contain host and session metadata.
