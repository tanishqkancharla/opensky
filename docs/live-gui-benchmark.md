# Live macOS computer-use comparison

OpenSky used **42.6% fewer total tokens than raw Cua Driver** and **39.1%
fewer than Codex Computer Use** across three matched tasks on December 21,
2026. All nine trials passed. OpenSky and raw Cua Driver used the same number
of model steps overall. Raw Cua Driver spent less time inside tools.

This is a small live experiment with one measured trial per interface per task.
It gives a concrete design signal about context size. Differences in end-to-end
speed, particularly the 1.59 seconds between OpenSky and raw Cua Driver, need
more repetitions before drawing conclusions about typical performance.

## Results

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

## What explains the difference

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

## Protocol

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

## Run history and evidence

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
