# OpenSky harness friction register

For the current upstream runtime, see the UP entries at the end. Earlier entries preserve the retired fork’s evidence.

This is the evidence ledger for friction found while comparing OpenSky/Pi with native Computer Use. It records fixes, safety workarounds, and open gaps; it is not a parity claim.

## How to read this register

Stable IDs are never reused. Update an entry's status and append evidence rather than renumbering it.

- **Live-confirmed**: exercised through a real driver or native provider in the cited run.
- **Boundary-confirmed**: exercised against a real non-GUI boundary, but not as a completed GUI task.
- **Contract-confirmed**: source and deterministic tests cover the behavior; this is not real-driver acceptance.
- **Workaround**: behavior is safer or more truthful, but the underlying capability remains unavailable.
- **Open / proposed**: no implemented, accepted solution is claimed.
- **Historical / superseded**: the finding remains useful provenance, but current behavior differs.

Backfill scope is necessarily bounded. It covers the repository history through `d46d848`, current README/tests, comparison summaries from epochs 02–35, and selective raw/review artifacts where a summary identified a decisive issue. Epoch-36 additions distinguish implementation/fixtures, the real read-only transport probe, and a failed real Amazon model comparison. It does not assert that every raw event in every epoch was re-audited. Commit subjects were used only to locate changes; “fixed” below requires current source/tests or live evidence. Local run IDs are not promised as published GitHub artifacts.

## Library and facade


**LIB-025 — current Computer facade/output contracts:** September 5 live Computer
probes confirm omitted-URL blank tabs, first-use-only provider documentation and
silent `emit:false`/plain expressions. TypeScript now follows those behaviors,
retains explicit provider session names, and exposes `nodeRepl.write`/`emitImage`
in the strict CUA evaluator. Navigation observations are fresh and initially full
instead of reusing an unseen cached snapshot, including after ambiguous failure.
Regression tests cover bridge omission, output isolation/byte fidelity, repeated
images and overlapping navigation reads. **Contract-confirmed implementation;
reference behavior live-observed.** No new real-driver acceptance. Extra navigation
reads trade latency for freshness; CUA cells using implicit result display must
use explicit output. [Scope/evidence](computer-parity.md),
[deferred driver and host requirements](driver-followups.md).

**LIB-026 — duplicate native control labels could silently retarget a public
index:** a September 15 real Chrome app probe used a locally served dynamic
settings page with six identically named `Expand` buttons. Native Computer Use
removed and saved only the requested final channel. Before the OpenSky change,
opening `Default Channels` and observing again changed the retained `Name
Display` index 57 into the current `Email Display` index 57; using it succeeded
and visibly opened Email instead of Name. The SDK had greedily paired duplicate
role/label identities in order, so inserting `Close` shifted every later
`Expand`. OpenSky now preserves public indices only for identities unique in
both snapshots; ambiguous repeated controls receive fresh indices and retained
ones fail closed. The identical after-probe rejected the old index before input,
kept Name and Email closed, and a separately refreshed OpenSky flow removed and
saved exactly the requested channel while leaving the neighboring channel.
This is **live-confirmed on macOS Chrome with driver 0.23.2
(`622465b352590db3f983490261e9260537cc52dd`)** and contract-covered by
[`test/opensky.test.ts`](../test/opensky.test.ts). The tradeoff is index churn for
ambiguous controls: callers must resolve them from the latest observation. The
separate equal-count projection discrepancy is addressed in LIB-027.

**LIB-027 — presentation filtering looked like incomplete native collection:**
the same real Chrome fixture initially emitted `Accessibility projection` after
returning 325 of 325 discovered elements and performed a second shallow driver
read, unlike native Computer Use's direct current-state observation. The first
correction still reproduced the warning because it compared the driver's
returned count with OpenSky's post-filter list; pruning closed browser menus was
mistaken for unrepresented traversal data. Native snapshots now retain the raw
structured-element count before content/menu filtering. A shallow recollection
runs only when total exceeds returned, or returned exceeds that raw structured
count on non-Linux targets. The real driver now returns all six fixture controls
without the projection warning and the complete remove/save flow still passes.
The fixture regression is **contract-confirmed**, and the retained equal-count
GitHub replay still consumes its shallow projection because 1,473 returned nodes
had only 11 structured elements. The Chrome outcome is **live-confirmed on
driver 0.23.2**. This does not reinterpret `elements_complete=false` as a generic
claim of complete platform traversal; it only avoids replacing a snapshot when
every returned structured element is already represented.

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| LIB-001 | Scalar AX values and Boolean states (`value`, selected, enabled, checked, focused, expanded) were dropped, making visible control state ambiguous. | Renderer preserves scalar/state semantics and includes them in diffs. | Scalar/state output was **live-confirmed** by epoch-02 Preview and later native-app observations; coverage of the individual state branches is **contract-confirmed** in [`test/opensky.test.ts`](../test/opensky.test.ts). Implemented across [512f23d](https://github.com/tanishqkancharla/opensky/commit/512f23db327da3a01f746036ff4f09be617450ca) and follow-ups. |
| LIB-002 | Screenshots were exposed as URL text instead of model image content. | Requested screenshots are attached as image results; dimensions/scale are retained. | **Live-confirmed** in epoch-02 Preview and e35 Amazon. Source: [`src/opensky.ts`](../src/opensky.ts), [`src/image-meta.ts`](../src/image-meta.ts); origin fix [1e4c5c6](https://github.com/tanishqkancharla/opensky/commit/1e4c5c6cccf4b85edadb5bd1b6720318989daf27). |
| LIB-003 | Tiny auxiliary, stale, restored, off-Space, or closed WindowServer entries could be mistaken for the requested window. | Score ordinary windows, reject closed ghosts, avoid silent sibling rebinding, reveal a running-but-windowless app, retry delayed reveal once, and on macOS use verified catalog app ancestry as a final reveal route. | Activity Monitor epoch-17 **live-confirmed** successful ordinary-window targeting after reveal; the individual rejection, retry, ancestry, and no-rebinding branches are **contract-confirmed**. See [`README.md`](../README.md), [`test/opensky.test.ts`](../test/opensky.test.ts), [a94f101](https://github.com/tanishqkancharla/opensky/commit/a94f101310b0ac066003648a776a2e0d4cea8866), [65e4fdd](https://github.com/tanishqkancharla/opensky/commit/65e4fddd510f955e66421d7d5f77e2dcc69a41c4), [715da6f](https://github.com/tanishqkancharla/opensky/commit/715da6f92c360b9bc8be348d8c2732df43c6f670), [16a4c20](https://github.com/tanishqkancharla/opensky/commit/16a4c20e23a9863b547e6ebe725914f000cd27c3). A nominal launch receipt still is not live UI proof. |
| LIB-004 | Task-supplied files, folders, and URLs had no first-class opening operation; discovery/reused state could masquerade as task completion. | `open_target` binds a requested resource and exposes conservative requested/window/document identity. Exact opaque handles address siblings independently and stale handles fail before launch/input. | Opening/binding the requested browser and Preview targets was **live-confirmed** in epochs 02 and 05; sibling-handle and stale-handle safety is **contract-confirmed**. Finder remains a **workaround only** because its driver surface lacks an ordinary Desktop target and refuses path dispatch (epoch 14). See [`README.md`](../README.md), [af13124](https://github.com/tanishqkancharla/opensky/commit/af131246bd1d11c2c5649c077f446dba1de42899), [55e9a0e](https://github.com/tanishqkancharla/opensky/commit/55e9a0e993ce75ac1b4b8f7bcf29045decf0de78). |
| LIB-005 | A transport acknowledgement or refused action could look like a successful no-change observation; degraded AX could overwrite good state. | Refusals throw, actions say dispatched rather than completed, degraded state is explicit/retried and does not overwrite the last good tree. Unknown delivery is not replayed. | Refusal-as-error behavior is **live-confirmed** beginning epoch 02; no-replay and typed parser branches are **contract-confirmed** in [`test/driver-parse.test.ts`](../test/driver-parse.test.ts). Source: [`src/driver.ts`](../src/driver.ts), [`src/opensky.ts`](../src/opensky.ts), [c57008a](https://github.com/tanishqkancharla/opensky/commit/c57008a56de1fb27beb1abf1b995a346798d56ee), [d9685df](https://github.com/tanishqkancharla/opensky/commit/d9685df21d5a3216ee9383d278726028947c3ae2). Exact inner diagnostics can still be lost; see DRV-003. |
| LIB-006 | Foreground/focus changes followed by ambient typing could misdirect text; exact token actions were unnecessarily rejected off-Space. Modifier chords could take a single-key route. | Bind foreground input to the exact ordinary window, allow off-Space exact AX-token actions, provide targeted typing/keys, reject unsafe batch sequences, and correctly parse chords. | Targeted input/action paths were exercised live in epochs 03–10; exact-window checks, unsafe-batch rejection, off-Space token handling, and chord routing are **contract-confirmed**. See [`src/keys.ts`](../src/keys.ts), [`test/keys.test.ts`](../test/keys.test.ts), [`test/opensky.test.ts`](../test/opensky.test.ts), [fe17fb8](https://github.com/tanishqkancharla/opensky/commit/fe17fb8eb6cac30d09e1c114640fddc984e52380). User Space churn blocked some latency acceptance and is not counted as a product defect without positive evidence. |
| LIB-007 | Range controls could acknowledge AX actions without moving; misleading increment/decrement hints encouraged no-op loops. | Advertise `set_value` for supported sliders/steppers/date pickers; remove invented secondary-action aliases; expose element-targeted arrow keys and require visible verification. | Epoch-04 **live-confirmed the no-op symptom/receipt**, not a generic correction. The safer hints and action routing are a **contract-confirmed workaround**; provider-dependent no-op controls remain. Tests: [`test/opensky.test.ts`](../test/opensky.test.ts); [6018f57](https://github.com/tanishqkancharla/opensky/commit/6018f57ef0ba232a51d3415c9a17d3c039bcde56). |
| LIB-008 | `select_text(selection_type:"exact")` was rejected and the fallback sent one foreground event per character, taking about 208.6 seconds. | Accept `exact` as the `text` alias and use stale-checked element-targeted background key events. | **Contract-confirmed**; end-to-end latency replay remained contaminated by Space churn, so not live-accepted. Epoch 04; [`test/opensky.test.ts`](../test/opensky.test.ts), [216e153](https://github.com/tanishqkancharla/opensky/commit/216e153d9932fc75b961ec53bc206c3ae841faa7). |
| LIB-009 | Paste required unnecessary format detail and its clipboard save/restore sequence could overwrite a concurrent user clipboard change. | Earlier plain-text default is **superseded**. Current OpenSky fails closed before any clipboard access until the driver offers an atomic compound primitive. | **Contract-confirmed workaround**, not paste support. [`README.md`](../README.md), [`test/opensky.test.ts`](../test/opensky.test.ts), [9790847](https://github.com/tanishqkancharla/opensky/commit/97908470286af7e110d3d7a02e1681a7e9858b83). |
| LIB-010 | Every action required another observation; unrestricted batching could hide stale provenance after DOM/focus mutation. | Settled post-action state, short `perform_actions`, composed `observation_query`, and exact navigation+observation reduce round trips; a stale prefix stops once and returns fresh state without replaying completed actions. | Settled/composed action-observation paths were **live-confirmed** across epochs 06–10 and browser matrices; stale-prefix stop/no-replay behavior is **contract-confirmed**. Source/tests: [`evals/tools.ts`](../evals/tools.ts), [`test/eval-tools.test.ts`](../test/eval-tools.test.ts), [17247e3](https://github.com/tanishqkancharla/opensky/commit/17247e3103d57b79238abed23aa0bb4c914ad8da), [615f4f2](https://github.com/tanishqkancharla/opensky/commit/615f4f21721cb36d2a4a756a49e994de1bc88f33). A stopped batch still costs a recovery round trip. |
| LIB-011 | URL observations included browser chrome, restored tabs, and favorites; current-document URL/tab identity could be overclaimed when Safari AX omitted it. | Scope web observations to the primary content area; distinguish requested resource, exact native window, current AX document, unverified URL, and verified typed-browser tab. Preserve safe link destinations and cap long previews at 200 characters. | Primary-content scoping and safe destinations were **live-confirmed** in epochs 09–20; identity edge cases and the 200-character preview cap are **contract-confirmed**. Safari URL proof without a WebKit route remains a **workaround**. [`README.md`](../README.md), [3ee0d6e](https://github.com/tanishqkancharla/opensky/commit/3ee0d6efa26e2e5d4b95d3f86550bc9770e7d49b), [eb1e3f8](https://github.com/tanishqkancharla/opensky/commit/eb1e3f8409bafbaa055579dbea99408c5e2bb9f9), [d869d05](https://github.com/tanishqkancharla/opensky/commit/d869d05acdec9106f3ce0d58e6d8072d43903f7f). |
| LIB-012 | Saturated native AX trees hid later controls; full web trees and auxiliary help/action text consumed excessive context. | Preserve shallow native controls with explicit incomplete coverage, bound help text, compact passive action hints, reset at document boundaries, and separate driver completeness from renderer completeness. | Native shallow projection is **live-confirmed** by Activity Monitor epoch-17; web compaction/help bounding was exercised in browser tasks and is **contract-confirmed** in [`test/opensky.test.ts`](../test/opensky.test.ts). See [ab88cb3](https://github.com/tanishqkancharla/opensky/commit/ab88cb3148f797c91b9373287f7b30e1d94eb640), [23078a9](https://github.com/tanishqkancharla/opensky/commit/23078a993e50694c8abc43f3dff4ddc419e24fcb), [814e169](https://github.com/tanishqkancharla/opensky/commit/814e1692b94ccc7c7dacbd236555299dbffed6df). Native shallow projection and browser semantic selection are distinct limitations. |
| LIB-013 | Early browser automation could reuse/restored tabs, fall through to native input, or guess the page scroller. | Driver-owned isolated Chromium sessions, exact target/tab binding, exact navigation/input, main-document scroll disambiguation, and no native fallback. | Isolated-session navigation, observation, and semantic input were **live-confirmed** across epochs 18–35; binding, no-fallback, and scroll-disambiguation safety branches are **contract-confirmed** in [`test/typed-browser.test.ts`](../test/typed-browser.test.ts). See [88858c1](https://github.com/tanishqkancharla/opensky/commit/88858c19571362a4d193552bbe9c75b7f45cb7f3), [b9b998e](https://github.com/tanishqkancharla/opensky/commit/b9b998e1013173534fe8124329a1e4d924491c50), [4ca99ad](https://github.com/tanishqkancharla/opensky/commit/4ca99ad08905ded039e5dd782cbea86f0cb7cb3d). Coordinate-scroll delivery still has the live gap in DRV-002. |
| LIB-014 | The first native-style facade lacked current Browser-versus-Tab ergonomics and could invite invalid calls or unnecessary observations. | Bound `Browser.tabs.new/get/list/selected`, `nameSession`, exact `Tab.close`, installed-provider discovery, top-level known-URL shortcut, headless owned tabs, and pre-dispatch validation. `listTabs()`/`getState()` now enumerate all exact ordinary windows of matching Chrome/Edge processes, reconcile every returned CDP page behind stable session-scoped IDs, and keep discovered tabs borrowed. | Facade and discovery are **contract-confirmed**, with invalid-argument **boundary confirmation** against the real helper in epoch 27 and owned headless same-tab **live confirmation** in SET-009. Existing-tab discovery itself is not yet live-accepted; see SET-010. Source/tests: [`src/cua.ts`](../src/cua.ts), [`src/opensky.ts`](../src/opensky.ts), [`test/cua.test.ts`](../test/cua.test.ts), and [`test/typed-browser.test.ts`](../test/typed-browser.test.ts). |
| LIB-015 | Filtered semantic queries were easy to mistake for complete ordered context: returned match ancestors can omit sibling/group labels, leading-prefix coverage, and relative document order. Dense-page classification and “first” claims failed repeatedly even when recall found the queried title. | Automatic query neighborhoods, exact same-snapshot continuation and explicit semantic-evidence projection preserve source order, read-only authority and exact older action refs. Controlled real article/list/table and long nested-list probes pass on driver `be8a19a`. | **Live-improved; overall parity remains open**. Fresh e39 passes 4/4 independently grounded browser tasks, versus e38 3/4 and e37 2/4. Amazon now acquires its own Results-list prefix and sponsorship evidence, but costs 18 calls / 65.970s versus saved native 6 / 36.084s. All four clean up. This small batch does not isolate projection causality on dynamic websites. [Current results](../../e2e-epoch-39/README.md). Selection/readiness/text-fidelity gaps remain LIB-021/023/024. |
| LIB-016 | The old browser renderer flattened depth, dropped named/stateful generic containers, deduplicated repeated labels across containers, and obscured omission boundaries. | Preserve source indentation, named/stateful containers and repeated labels; use a bare `-` only for unnamed generic containers; disclose separate outline/action budgets. | **Contract-confirmed**, offline-audited, and exercised live in e35—not blanket-accepted. [d46d848](https://github.com/tanishqkancharla/opensky/commit/d46d84840fd56cd5f1f3ee2ebebbc0097b027cf6), [`test/browser-rendering.test.ts`](../test/browser-rendering.test.ts), epoch-35 [`README.md`](../../e2e-epoch-35/README.md). HN passed both arms; Amazon Pi still failed ordered-context grounding. Across 64 saved observations, outline chars rose 7.6%; meaningful rows improved in 36, stayed equal in 11, and **fell in 17**, including 177 versus 194 on e34 Amazon. The driver-selected target was already absent, so rendering could not recover it. |
| LIB-017 | A read-only control with an `AXTextField` role was described as directly editable even though it lacked settable/editable action evidence. | Emit direct-typing guidance only for controls with actual mutability evidence; hide unavailable action indices. | **Live-found** in epoch-10 System Information and **contract-confirmed** in [`test/opensky.test.ts`](../test/opensky.test.ts). This does not imply every text-like control is editable. |
| LIB-018 | Exact-browser AX reads can transiently fail with a missing frame during navigation; broad retries could hide other failures or spend the action budget. | Retry only the recognized transient frame-read condition inside a bounded observation window, preserving the same exact target and arguments. | **Live-observed** as internal recovered reads in e32/e33 and **contract-confirmed** by [`test/typed-browser.test.ts`](../test/typed-browser.test.ts), [d869d05](https://github.com/tanishqkancharla/opensky/commit/d869d05acdec9106f3ce0d58e6d8072d43903f7f). It remains tool-layer latency even when the public call succeeds. |

**LIB-019 — same-snapshot lifetime and authority:** independent source review of
the new context path found input-in-flight and persistence-failure races, missing
response-local anchor checks, and potentially unstable ordering domains. The
host now fences typed browser mutations at dispatch and completion (including
ambiguous failure), requires anchor/group/parent in the returned window, compares
exact p-ref identity/capabilities, rejects new input authority, retains per-ref
order domains, and invalidates only its own failed candidate. It never aliases
duplicate labels. Coarse frame-label checks supplement, not replace, the driver's
actual frame-identity verification. **Contract-confirmed** by deferred both-order
races, failed save, malformed/foreign/duplicate refs, read-only input refusal,
stable domain, and old-reference tests; independent follow-up found no blocker.
Future typed mutation tools must join the dispatch fence. Real integration and
cross-process state transactions are still separate requirements.

E40 integrated fault tests found that rejecting malformed **fresh query** metadata
could still leave the preceding snapshot's input/cursor authority cached. The
candidate now invalidates that failed read's preceding tree and screenshot mapping,
without clearing a newer successful tree; page identity is published only after
validation succeeds. This additional failure-path correction is contract-tested,
not acceptance from injecting faults into the user's real browser.

## Driver and transport boundary

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| DRV-001 | Finder's Desktop pseudo-window/file navigation is available to native Computer Use but the current real driver exposes no equivalent ordinary window and returns `LAUNCH_FAILED` for path routes. | OpenSky clears stale identity and refuses ungrounded input. Driver surface work is required. | **Open/workaround**; epoch-14 is the retained live failure. Do not describe fail-closed behavior as capability parity. |
| DRV-002 | On macOS, exact-browser coordinate scroll maps to trusted CDP input, while the platform guard refuses standalone trusted input because it would activate the browser window. The DOM-event alternative requires a semantic ref. | No automatic fallback or permission escalation. Use a proven scroll-capable ref when available or a separately verified keyboard route. | **Open**. E35 Amazon call `call_JCRl…` accepted `[1200,1200]`, mapped it from 2400×1626 pixels to CSS `(600,600)`, then exposed only outer `target=page, reason=route_unavailable`. See [`../../e2e-epoch-35/scroll-diagnosis.md`](../../e2e-epoch-35/scroll-diagnosis.md). The exact inner runtime branch is source-supported inference because the tape lost it. |
| DRV-003 | Driver/action projection and one-shot CLI transport can discard exact refusal text/structured details, leaving only generic or outer escalation diagnostics. | Existing typed refusal parsing/tape metadata is joined by opt-in persistent MCP preserving the complete `CallToolResult`. Default CLI remains unchanged; nothing reconstructs details absent from the driver result. | Full successful envelopes are **boundary-confirmed** in the e36 signed-driver read-only probe. Exact refusal/image preservation is **contract-confirmed** in [`test/mcp-driver.test.ts`](../test/mcp-driver.test.ts), not yet new GUI acceptance. See [`../../e2e-epoch-36/README.md`](../../e2e-epoch-36/README.md). E33/e35 inner causes remain unrecoverable; never retrofit them. |
| DRV-004 | Diagnostic prose mentioning session expiry could trigger unsafe revival/replay after an action whose delivery was unknown. | Both transports now share an exact structured pre-dispatch predicate; revive only the client's own named session once, after successful revival. | **Contract-confirmed** in [`test/driver-parse.test.ts`](../test/driver-parse.test.ts) and MCP tests. E36 review found an unstructured prose fallback still present after d9685df: a new regression reproduced two dispatches before removal and one afterward. The earlier ledger overstated that fix's coverage. No claim of broad failure recovery or new live replay acceptance. |
| DRV-005 | The one-shot CLI's shared transport ownership does not match durable per-proxy MCP ownership; simply replacing it could break crash cleanup and replay safety. | Implemented explicit `transport:"mcp"`, full handshake, serialized/bounded admission, argument snapshots, quarantine without replay, ordered close receipts, and transport-aware leases. CLI stays default. | **Contract-confirmed** (11 MCP protocol tests, plus lifecycle/ownership/lease coverage); normal real macOS proxy handshake/read/exit is **boundary-confirmed** in e36. [`src/mcp-driver.ts`](../src/mcp-driver.ts), [`../../e2e-epoch-36/README.md`](../../e2e-epoch-36/README.md). No `--direct` fallback. Cross-platform, actual crash reaping, and GUI/model acceptance remain open; cross-process MCP recovery stays `not_proven` without stronger receipts. |
| DRV-006 | An eligible exact phrase globally suppressed reordered all-term matches; a CSS-hidden or page-occluded phrase could also suppress visible fallback results. | Driver source `14452f2e64c114e99e4bad3c6c8cec744c5e74ee` retains eligible phrase and reordered all-term matches and ignores hidden/occluded nodes when deciding whether fallback is needed, without changing request/response fields or budgets. | Five fixtures failed before the fix and seven focused cases plus the full core suite passed afterward. The rebuilt e33 helper independently exposed the reordered Logitech title and recorded the new source SHA, providing **live confirmation of recall only**. See [`../../e2e-epoch-33/README.md`](../../e2e-epoch-33/README.md). This does not supply sibling context, page-order proof, first-item classification, or general parity (LIB-015). |

## Runtime and evaluator

E36 real Amazon run: native passed (6 public calls); Pi failed (4 calls, 3 failed)
when a real driver snapshot did not return. The timeout is a live finding, not an
MCP efficiency win. Investigation and a focused local driver repair are pending;
the original failed cleanup remains failed. Details and public timeline are in
[`../../e2e-epoch-36/README.md`](../../e2e-epoch-36/README.md).

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| RUN-001 | Early async REPL semantics lacked normal globals/diffs and later proxy-based VM context behavior diverged from ordinary `globalThis`/assignment behavior. Persistent declarations also needed expression parsing and useful redeclaration feedback. | Ordinary mode uses a plain VM context; Acorn identifies expressions/declarations; top-level state persists. Direct writes to prior `const` bindings warn but still run, matching the probed native behavior. | **Contract-confirmed** plus ordinary-runtime probes in epochs 27–28. [`src/async-repl.ts`](../src/async-repl.ts), [`test/async-repl.test.ts`](../test/async-repl.test.ts), [aba84df](https://github.com/tanishqkancharla/opensky/commit/aba84dfd66092ed476ab5476e5136d328372e10a), [927d3a6](https://github.com/tanishqkancharla/opensky/commit/927d3a6ebb732a70f26c672e3aa15aefcfc232a6). Warnings intentionally do not analyze deferred callbacks/branch execution. |
| RUN-002 | Strict evaluator Promise loops could evade a wall timeout when the runtime ignored VM microtask draining. Bun 1.3.4 exhibits that behavior. | Strict mode capability-checks finite microtask draining before admitting cells and points to Node; Node 22.19+ is canonical for tests/evals. Runaway probes are externally bounded and poison/revoke the failed evaluator. | **Contract-confirmed** and runtime-probed; not a claim that ordinary Bun CLI is unsupported. [`evals/CI.md`](../evals/CI.md), [`test/async-repl.test.ts`](../test/async-repl.test.ts), [927d3a6](https://github.com/tanishqkancharla/opensky/commit/927d3a6ebb732a70f26c672e3aa15aefcfc232a6). |
| RUN-003 | Close could race new/queued bridge calls, finalize sessions while work was in flight, or mix call traces/emissions between cells. Direct library calls lacked the evaluator's whole-operation barrier. | Shared lifecycle now guards all public library operations and exposed driver calls, including persistence between dispatches. Close stops admission synchronously, drains, then finalizes; timeout never schedules a late finalizer, and explicit retry does not reopen admission. | Original evaluator barrier was **boundary-confirmed** in e28. Library-wide extension is **contract-confirmed** in [`test/opensky-lifecycle.test.ts`](../test/opensky-lifecycle.test.ts); MCP held-startup tests ensure close cannot be followed by a late proxy spawn. Generic `evals/harness.ts` still has an outer non-cancelling deadline, and filesystem/finalizer hangs are not comprehensively bounded. This is not universal cancellation proof. |
| RUN-004 | Batched facade work appeared as one opaque call, hiding underlying method count and failures. | Record each bridged CUA operation with status and duration in the public tool details. | **Contract-confirmed**, used in live e30–e35 scoring. [e6b30d9](https://github.com/tanishqkancharla/opensky/commit/e6b30d94334bc3ae209a0ef02df468ae741ed494), [`test/cua-repl-tool.test.ts`](../test/cua-repl-tool.test.ts). Native has no equivalent underlying-driver instrumentation, so counts are not symmetric. |
| RUN-005 | Browser-vs-Tab confusion, invalid scroll objects, unsupported `cua.documentation`, and extra arguments caused wasted calls or wrong operations. | Tool description lists complete signatures; strict bridge validation rejects unsupported shapes before driver dispatch; persistent `let` bindings are encouraged. | **Boundary/contract-confirmed** after [aba84df](https://github.com/tanishqkancharla/opensky/commit/aba84dfd66092ed476ab5476e5136d328372e10a) and [58afe0d](https://github.com/tanishqkancharla/opensky/commit/58afe0d5305356785b9e6d5865614fcb283b0358). E30 retained eight failed public calls from the pre-fix surface; historical evidence is not rewritten. |
| RUN-006 | Host and strict-VM `Uint8Array` values failed `instanceof`, so one emitted `{state,screenshot}` and its identical expression result rendered twice, with numeric-key bytes. | Realm-safe byte detection plus exact `byteOffset`/`byteLength` serialization; distinct outputs remain. | **Live-confirmed** in e35 Amazon: one 18,542-char state, one image, one resize hint. Pre-fix e34 duplicated an 18,331-char state. [21f36ff](https://github.com/tanishqkancharla/opensky/commit/21f36ff5d711f4e06c31a8ce756550c485139fbe), [`test/cua-repl-tool.test.ts`](../test/cua-repl-tool.test.ts). Fixture bytes test serialization, not image decoding. |
| RUN-007 | A strict all-shell policy invalidated required installed-skill reads; later wrapper/quoting classification falsely rejected a bounded `SKILL.md` read and omitted its cost. | Prospective classifier v2 allows only bounded `cat`/`sed` of a real configured-root `SKILL.md`, rejects composition/expansion/traversal, records bootstrap separately, and includes it in total calls/payload. | **Contract-confirmed** in external runner tests; e35 HN live accounting was native 5 calls including one bootstrap versus Pi 4. Historical e25/e30 eligibility remains frozen. See [`../../../work/eval-scripts/instruction_bootstrap.ts`](../../../work/eval-scripts/instruction_bootstrap.ts) and [`../../../work/eval-scripts/instruction_bootstrap.test.ts`](../../../work/eval-scripts/instruction_bootstrap.test.ts). Cold-start bootstrap/docs remain real overhead and should be reported separately, not subtracted. |
| RUN-008 | Early task state leaked between serial arms (restored Calculator/Preview values, browser tabs), creating correct-looking but unattributable results. | Fresh exact targets, arm-specific files/nonces, explicit baseline/final inventories, serial cleanup gates, and correctness from each arm's own observations. | **Process workaround**, live applied in later epochs. Epochs 02–05 retain contaminated failures; later reviews do not import the other arm's answer. Browser profiles still differ (native existing extension profile versus Pi isolated profile), so dynamic-site comparisons remain confounded. |
| RUN-009 | Correct final prose and coarse judge percentages could mask absent observations, policy failure, or cleanup gaps. Raw-only matching also forced human claim values to retain wire escape backslashes. | Canonical cases, exact `call-id @ timestamp` resolution, independent review, and correctness-first gates. E36 validator accepts a literal canonical claim or exactly one JSON string-content representation in the same cited observation; no fuzzy/global decoding or other-arm evidence. | **Contract/process-confirmed**, not automated semantic judgment. Representation regression failed before and passes after; external evaluator suite 38/38. [`../../../work/eval-scripts/validate_review.ts`](../../../work/eval-scripts/validate_review.ts). Historical e35 reviews/eligibility remain frozen. |
| RUN-010 | The persistent localhost REPL originally lacked an authentication token, exposed direct Node globals, and wrote sensitive state with insufficiently explicit permissions. | Bind only loopback, require a private token, omit direct `process`/`require` in serve mode, and create home/session files as 0700/0600. The server remains for trusted local snippets, not a security boundary. | **Contract-confirmed** in [`test/cli.test.ts`](../test/cli.test.ts), [`test/async-repl.test.ts`](../test/async-repl.test.ts), and origin fix [1e4c5c6](https://github.com/tanishqkancharla/opensky/commit/1e4c5c6cccf4b85edadb5bd1b6720318989daf27). Loopback sandbox permission friction is tracked separately as SET-006. |
| RUN-011 | Unique runtime base-session injection broke exact matching of historical tapes that omitted base sessions. Standalone replay also leaked inert temporary homes on failure. | Strict replay stays default; explicitly named `v1_implicit_base_session` compatibility permits only the declared base label where the recorded call omitted it. Reports identify retrospective/non-acceptance evidence and applied indices. Exact temporary home is removed in `finally`, without invented cleanup tape events. | **Contract-confirmed**, driver-tape tests 13/13. [`evals/replay.ts`](../evals/replay.ts), [`evals/driver-tape.ts`](../evals/driver-tape.ts). Historical expected files are unchanged. Standalone frozen expected-report comparison still fails on existing `requestDispatch` projection drift (`unknown` versus `sent`); that regression remains open. Old leaked directories were not deleted without individual review. |

## Setup, permissions, and CI

**SET-009 — consumer-style SDK E2E drafts:** the existing fake-driver contract
suite does not establish successful SDK-to-desktop workflows. The new isolated
[`e2e/`](../e2e/README.md) package follows the user-provided testing skill: Vitest
fixtures, package-root SDK imports, a real local test page/native documents,
13 positive workflow bodies and one separately grouped rejection body. Fourteen
further scenarios are explicitly TODO until their real collaborators/capabilities
exist. **Draft/typecheck/collection only; no E2E execution or driver acceptance.**
No mocks or synthetic driver results. Existing unit tests remain intact. Codex
in-app browser and host retention features are explicitly outside OpenSky parity.
See [scenario contracts and remaining fixture work](../e2e/scenarios.md).

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| SDK-042 | Native coordinate scroll could stop at the driver's typed `background_unavailable` pre-input refusal, while click, drag, and typing already retried that exact refusal against the bound window. The public facade ignored an agent-supplied `delivery_mode`; no `bring_to_front` action was involved. | Implemented a single `scroll` replay only for `OpenSkyError.code === "background_unavailable"`, retaining the exact `pid`, `window_id`, coordinates, direction, and amount with `delivery_mode: "foreground"`. Any other error remains unreplayed because delivery may be partial. | **Contract-confirmed** by `test/opensky.test.ts`: the refusal produces one matching foreground retry; an unknown-delivery refusal produces no retry. Real GTK SDK acceptance first proves the target offset moved, then checks a nearby scroller and a same-coordinate foreground sibling remained at zero. The initial `scroll-foreground-01` warm attempt stopped before SDK/app launch because the pinned image lacked `gi`; it is retained as setup evidence. A replacement image is pending before another staged run. |
| SET-001 | Helper installation, daemon startup, and Fleet MCP session handshake were fragile or manual. | `doctor` can install/start the helper; Fleet proxy handshake and VM orchestration were corrected. | **Contract/integration-confirmed**, not desktop acceptance. [cc4c088](https://github.com/tanishqkancharla/opensky/commit/cc4c08806658a0b123a5fdcb2b1a17b9733b7849), [4799e26](https://github.com/tanishqkancharla/opensky/commit/4799e2622e8be314538f85687488050e7d12ea82). Permission prompts still require provisioning. |
| SET-002 | Conflicting legacy environment variables or invalid explicit helper paths could silently select/install another binary; macOS app attribution could point at the wrong bundle. | Precedence is explicit flag, `CUA_DRIVER_BINARY`, legacy aliases; invalid explicit paths fail; bundle ancestry selects the matching app. | **Boundary-confirmed** with the real local helper and **contract-confirmed** in [`test/driver-install.test.ts`](../test/driver-install.test.ts), [aba84df](https://github.com/tanishqkancharla/opensky/commit/aba84dfd66092ed476ab5476e5136d328372e10a). |
| SET-003 | Cua Fleet's Linux image lacked the macOS/browser surface, while a macOS KubeVirt claim stayed at zero replicas and account policy rejected runtime changes. | Fail feasibility before model execution; retain claim timeout instead of substituting another platform. | **Open infrastructure**. [`evals/README.md`](../evals/README.md), [f629a91](https://github.com/tanishqkancharla/opensky/commit/f629a918ec12236ba3fcc0a516554731990ae286). Linux evidence cannot establish macOS/native parity. |
| SET-004 | First hosted macOS CI reached `permissions_pending` for Accessibility/Screen Recording; no cases ran and cleanup also hit the gate. | Workflow probes capabilities before model credentials/cases and always uploads reports. A provisioned signed helper/self-hosted runner is still required. | **Open infrastructure**, not pass or product failure. [`evals/CI.md`](../evals/CI.md), [CI run 33947371636](https://github.com/tanishqkancharla/opensky/actions/runs/33947371636), [f65ecaa](https://github.com/tanishqkancharla/opensky/commit/f65ecaa204634570e6371fb52493c122f04ab606), [105d90f](https://github.com/tanishqkancharla/opensky/commit/105d90f95c9b885e01dcf9e3b9842f3dc617496c). Push CI success with real-driver job skipped is not acceptance. |
| SET-005 | Fresh native evaluator CLI was denied app approval although the desktop session/user reported saved approval; PATH CLI and app-bundled CLI versions differed. | Preserve as a separate approval-mediation/version-skew investigation; do not change TCC, bypass with another CLI, or infer AX denial. | **Open**. e32 Activity Monitor run and [`../../e2e-epoch-32/README.md`](../../e2e-epoch-32/README.md). After unlock, the same native desktop connection successfully read Activity Monitor AX in epoch 35, proving the desktop route works; the CLI gate remains unresolved. |
| SET-006 | Local sandbox denied the REPL server's loopback `listen` and the real helper's Unix-socket inventory. | Re-run the exact checks with required sandbox access; retain the initial failure. Do not change macOS app/TCC permissions. | **Environment-specific resolution**. E36 suite initially 270/271 with `listen EPERM`, then 271/271 with loopback access. The transport probe initially stopped before either arm on socket `EPERM`, then both read-only arms passed with socket access. This is not GUI acceptance. |
| SET-007 | Cross-platform behavior and cleanup authority are uneven: typed Chromium and exact macOS native windows have proofs that Safari/WebKit, Finder, Windows, and Linux do not all share. | Fail closed per platform; do not generalize macOS/browser results. | **Open**. [`README.md`](../README.md) explicitly limits native close authority and provider support. Continuously provisioned real-driver CI and full cross-platform/native parity remain incomplete. |
| SET-008 | Ad-hoc macOS signatures change their designated requirement on every rebuild, invalidating saved Accessibility/Screen Recording identity and causing repeated approval prompts. Private-key access can also prompt when the signing keychain is locked, untrusted, or lacks the code-signing ACL. | The local installer supports a dedicated signing keychain, exact certificate fingerprint, `--require-stable-signing`, fail-closed identity selection, and reporting of certificate-backed versus ad-hoc requirements. | The strict installer workflow is **implemented and boundary-confirmed**: the e33 rebuild reused the exact existing certificate and preserved its designated requirement. It does **not** automate the first certificate trust decision, keychain unlock/partition-list authorization, or initial TCC grants. See [`../../cua-upstream/libs/cua-driver/scripts/README.md`](../../cua-upstream/libs/cua-driver/scripts/README.md) and [`../../e2e-epoch-33/README.md`](../../e2e-epoch-33/README.md). No credential material is recorded here. |
| SET-009 | The initial Playwright smoke drafts either asserted a test backend or used CUA for both action and assertion; neither expressed the requested external setup/action/assertion boundary for browser-local state. OpenSky also lacked a headless exact-tab binding. | OpenSky Driver can now launch a driver-owned headless Chromium process, bind its exact CDP page without a native window, and expose only its loopback debugger endpoint to the trusted host. The Playwright fixture connects to that same tab, loads inline spec-owned HTML, and asserts rendered state; the agent-equivalent `cua` fixture alone performs the action. No local server or backend API is involved. | **Live-confirmed on macOS** for click/text mutation, form-save, and delayed-result workflows; 3/3 cases pass through the public CUA fixture against the real driver and headless Chromium. [`e2e/playwright/basic.spec.ts`](../e2e/playwright/basic.spec.ts), [`e2e/playwright/fixtures.ts`](../e2e/playwright/fixtures.ts). This is same-tab browser-local evidence, not cross-platform coverage. |
| SET-010 | `cua.listTabs()` previously exposed only the facade's private map, so a running user Chrome window was not retrievable without an out-of-band native window ID. Rebinding also minted new provider tab IDs on each scan. | OpenSky requests the bounded existing-profile grant, inventories matching processes and every ordinary window, and reconciles live tabs. OpenSky Driver now keeps one opaque provider tab ID per `(public session, CDP target)` until session teardown. Borrowed tabs remain non-closable. | **Contract-confirmed only**: multi-window enumeration, stable refresh, exact action routing, selected state, disappearance, session cleanup, and borrowed-close refusal pass deterministic SDK/driver tests. A non-disposable local smoke rerun passed two owned-headless cases, then its third fresh runtime failed while repeatedly attaching an unrelated user Chrome process because no exact consent sheet appeared. That is fixture/isolation friction, not existing-tab acceptance; no action was retried. A real disposable two-profile Playwright/provider test remains pending, and no live claim is made for a person's current tabs. |

## Cleanup and ownership

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| CLN-001 | App-name cleanup could close/rebind a sibling or user-owned state. | Close exact handles only; browser targets are isolated owned sessions. Native macOS close authority requires a fresh request-created PID, matching identity, and exactly one independently revalidated ordinary window; no hotkey/menu/kill fallback. | Browser path **live-confirmed** repeatedly; native path **contract-confirmed**. [df2d69b](https://github.com/tanishqkancharla/opensky/commit/df2d69b0c80e8f4f47f83b305289bbda03be8528), [`test/opensky.test.ts`](../test/opensky.test.ts). Auxiliary-window ownership and non-macOS native close remain open. |
| CLN-002 | Browser ownership recorded only after launch could leak an isolated provider after a crash; concurrent runtimes/proxies could reap one another. | Reserve before dispatch. V2 leases preserve CLI versus proxy ownership; legacy v1 remains CLI. Only dead CLI owners are recoverable; a new MCP proxy never adopts a foreign lease. Revalidate disk identity before release; retain malformed/temp/tampered records. | **Contract-confirmed**, eight new [`test/browser-session-leases.test.ts`](../test/browser-session-leases.test.ts) cases plus existing typed-browser coverage. Exact proxy crash cleanup is still open (DRV-005), not proven by a missing live-session entry. |
| CLN-003 | A nominal `end_session` success or session inactivity was treated as proof of target cleanup; native window absence was overclaimed. | Require exact matching `session` plus `active:false`; distinguish `sessionCleanupVerified` from target absence; native target remains `not_proven` without exact window evidence. Retain ledger on ambiguity. | **Boundary/contract-confirmed** in epoch-28 lifecycle probe and canonical cleanup tests. [927d3a6](https://github.com/tanishqkancharla/opensky/commit/927d3a6ebb732a70f26c672e3aa15aefcfc232a6), [73afb7c](https://github.com/tanishqkancharla/opensky/commit/73afb7c768133af2d3ed61e3140248cf592f12f0), [`evals/acceptance/evidence.ts`](../evals/acceptance/evidence.ts). |
| CLN-004 | Prompt completion could race runtime close; private evidence was deleted before action drain, exact receipts, operator inventory, and target checks all passed. | Serial acceptance runner aborts/settles, drains, verifies every session and target, deletes only after the full gate, and blocks the next arm on failure. | **Process/contract-confirmed** in external tests and e30–e35 cleanup artifacts. [`../../../work/eval-scripts/run_epoch_21.ts`](../../../work/eval-scripts/run_epoch_21.ts). The repository's generic [`evals/harness.ts`](../evals/harness.ts) has a weaker runtime-close receipt and private-home removal path; do not equate it with serial acceptance cleanup. |
| CLN-005 | “No tabs” was presented as absence of all browser siblings because the facade inventoried only tabs it created or explicitly attached. | `getState()` now publishes `tabInventoryScope:"provider-discovered"` and refreshes running Chrome/Edge inventories. Owned and borrowed bindings remain distinct; tab and SDK cleanup refuse to close borrowed user tabs. Undiscoverable providers/instances are still not proof of global absence. | Provider scope, reconciliation, session cleanup, and borrowed-close refusal are **contract-confirmed** by [`test/cua.test.ts`](../test/cua.test.ts) and [`test/typed-browser.test.ts`](../test/typed-browser.test.ts). Real multi-profile cleanup remains pending under SET-010. |
| CLN-006 | Persisted targets/aliases/trees are last-writer-wins across processes even though browser-session cleanup leases are isolated. | Use separate homes when multiple runtimes need cross-process target discovery/mutation. | **Open/documented limitation** in [`README.md`](../README.md). Per-target transactional leases are not implemented. |
| CLN-007 | Injected shared clients could silently use one base session; stale persisted handles could be used under a replacement proxy. Cleanup persistence failure also risked losing the retry obligation. | Inject each library instance's unique base label on sessionless calls, keep caller-owned transports open, single-flight load, quarantine foreign-proxy/unowned legacy targets before dispatch, and retain failed persistence for retry. Report unresolved ownership rather than deleting it. | **Contract-confirmed** in [`test/opensky-transport-ownership.test.ts`](../test/opensky-transport-ownership.test.ts), lifecycle and typed-browser tests. E36 real injected-client read/close probe passed, but shared consumers/crash paths remain fixture-only. Low-level explicit-session calls remain trusted escape hatches; automatic ownership is not a security boundary. |
| CLN-009 | A fresh `opensky eval --no-serve` runtime that evaluated pure JavaScript still attempted to end its never-dispatched base session. That unnecessarily resolved/started the configured driver at close and could turn a successful CLI result into exit 1. | Track a sessionless facade separately from a base-session dispatch attempt. Finalization skips only an unused base session; any attempted base call is marked before transport invocation, while managed browser leases, explicit failure receipts, retries, and unresolved ownership remain strict. | Public CLI regression coverage runs `return 1` with a fresh home and nonexistent explicit driver, asserting JSON success and exit 0. Lifecycle/transport ownership tests remain the controls for actual attempted calls. This is non-GUI CLI boundary coverage; it does not establish desktop cleanup behavior. |

## Evidence, metrics, and observability

### RUN-013 — editor fixture used the office provider

- **Symptom/layer:** the bounded repeat controller always invoked the office arm
  provider. The frozen full20 row for the editor fixture therefore reached the
  evaluator without the editor setup environment and stopped before agent work
  with `OPENSKY_EVAL_VSCODE` absent.
- **Fix:** provider selection now comes only from the frozen row's `fixture`.
  Editor rows require the frozen editor fixture, the reviewed no-agent editor
  setup and code-host receipts, a matching VS Code fingerprint, and the editor
  launcher/provider hashes. Office rows retain their original provider contract.
- **Recovery boundary:** `--resume` without `--run` is read-only. It revalidates retained pairs
  and admits a replacement ID only for a terminal, settled, unscored attempt
  carrying the explicit pre-agent editor marker. It retains the original
  receipt/index/run evidence and rejects scored, live, unknown, and nonterminal
  attempts. No product-specific workflow guidance was added.
- **Validation:** the fresh remote editor setup matched the original environment
  except capture time. The resumed text-replacement pair passed for both backends:
  OpenSky 5 calls / 39,884 ms; native 3 calls / 19,901 ms. Its saved outcomes,
  cleanup, usage and pair gate were verified. The original setup attempt and five
  preceding pairs remain unchanged. Ready-to-first-result time was 92.664 seconds.
  Six controller guard checks also rejected live, missing-cleanup, mismatched-exit,
  scored, agent-event and unsettled evidence; these are controller checks, not SDK
  behavior evidence. The resumed full repeat subsequently passed its 20-pair /
  40-arm evidence audit: OpenSky 16/20, native 14/20. Its original setup failure
  remains separately retained and unscored; all test containers were removed.

### GENERIC-SKILL-02 — evaluation prompts drifted from the shipped skill

- **Symptom/layer:** OpenSky parity arms previously supplied a short inline
  guide while the packaged `skills/opensky/SKILL.md` was not visible to the
  evaluated model. The guide could diverge from the installable interface and
  its bytes were not retained as an evaluation input.
- **Fix:** both OpenSky parity entrypoints load the packaged skill, prepend its
  exact contents to the task prompt, store `opensky-skill-receipt.json` with its
  path and SHA-256, and include `skills/` in the environment source fingerprint.
  The skill distinguishes the host CLI from a host-provided `cua_repl` transport
  without prescribing an application workflow.
- **Evidence:** deterministic prompt/receipt test covers two distinct target
  names, identical common skill text, content hashing, and retained receipt.
  This is **contract-confirmed** only; no model, desktop, or scoring run was
  performed. Targeted TypeScript checking covers both evaluation entrypoints,
  the loader, and the fingerprint code. Receipt tests remove their owned
  temporary directories. The preloaded-host example uses the initial state
  emitted by `getApp` instead of requesting the same observation twice.
- **Next evaluation identity:** the Linux agent workflow pins the release driver
  from canonical CI34650375969 (source ae1577dd1, SHA-256
  84e91eb18e208cf23a234ff685edd468e53aa585112937dcecfe898d9ba75d92).
  This starts a new candidate; historical V3 prompts and outcomes are unchanged.

### CLN-008 — operator display labels are not exact session identities

- **Symptom/layer:** e36 retained an ending session whose operator label was
  truncated. Exact string matching incorrectly returned no matching owned IDs;
  other gates still rejected cleanup, so the run was never accepted as clean.
- **Fix:** canonical inventory parsing rejects empty/truncated identities and
  inconsistent counts. Display normalization can establish possible presence,
  never exact ownership. The external review validator uses the same helpers and
  checks raw versus derived inventories instead of maintaining an exact-match
  bypass. Retain leases and failed cleanup evidence on ambiguity.
- **Evidence:** real e36 operator inventory; deterministic regression coverage
  in [`test/acceptance-evidence.test.ts`](../test/acceptance-evidence.test.ts)
  and external `validate_review.test.ts`. Full OpenSky unit/contract suite
  **274/274**, build passed; external suite **49/49**. All 15 existing reviews
  still validate; none were rewritten. This is **contract-confirmed**, not
  successful crash cleanup.
- **Tradeoff/open:** even an unrelated truncated label blocks an absence claim.
  An unambiguous machine-readable identity surface is still needed. Restarting a
  daemon and seeing an empty new generation does not create old session receipts.

### RUN-012 — external transport finalization and source provenance

The serial evaluator now opts into CLI or MCP explicitly, closes its own MCP
transport after runtime drain/cleanup, and requires exact clean-exit provenance.
Setup errors are covered; timeout stops further cleanup retry admission and
reports whether cleanup work and the tape settled. Source worktree selection is
explicit, with an exact intended revision that must be independently matched by
real `get_config`; evaluator source hashes accompany each new run. The e36 failed
GUI run exercised quarantine/forced-close failure, not successful crash reaping.
The full external suite is **49/49**. Two pre-existing `evals/tools.ts` typing
errors were then corrected without changing runtime/public shapes: retain the
inferred batch-detail extension and acknowledge the drag schema boundary whose
exclusive coordinate/index forms are validated by the library before dispatch.
Strict TypeScript checking of the external runner and all its imports now passes;
the six relevant tool tests pass. This is compile/contract evidence, not GUI
acceptance or proof of all cleanup timeout branches.

### OBS-009 — reused run IDs could overwrite evidence

The external runner previously reused directories, allowing an explicit old run
ID to overwrite results or a Pi-only run to inherit stale provenance. It now
atomically reserves a new directory and refuses reuse for every arm mode, before
GUI/model work. Epoch/run IDs must be simple path segments. Four deterministic
tests cover preservation of old files, racing reservations and path traversal;
the full external suite is **53/53**. An actual runner invocation with the old
e36 ID refused before either arm and preserved its manifest hash. This is
**contract/boundary-confirmed**, not a new GUI result. Tradeoff: partial runs
cannot be resumed into their old directory; use a fresh ID and retain the old
attempt separately. Helper: external `fresh_run.ts`, included in provenance hashes.

| ID | Symptom and cause/layer | Disposition | Validation and evidence |
| --- | --- | --- | --- |
| OBS-001 | Early reports counted Pi errors from the wrong payload field, so real tool failures could appear successful. Permission-denial prose without an `Error:` prefix was also at risk. | Canonical failure classification reads public status/result shapes and reporting exposes total plus failed calls. | **Contract-confirmed**; epoch-04 records the original parser correction, later scoring uses [`evals/acceptance/evidence.ts`](../evals/acceptance/evidence.ts). Historical metrics are not silently rewritten. |
| OBS-002 | Serialized character counts included image base64 and were described like token efficiency; provider usage schemas were normalized without proof. | Separate arguments, full host serialization, actual model-visible text chars, image count/encoded chars, and provider-native usage categories. Missing values stay unknown, not zero. | **Contract-confirmed** in [ad73791](https://github.com/tanishqkancharla/opensky/commit/ad73791b7ab5e653ea9338507a2c79c3b79eb293), [`evals/acceptance/payload-metrics.ts`](../evals/acceptance/payload-metrics.ts), [`test/payload-metrics.test.ts`](../test/payload-metrics.test.ts). E35 HN: native 549,583 host-result chars versus 79,137 canonical visible-text chars; Pi 99,956 versus 60,978. These are characters, not tokens. |
| OBS-003 | External scoring input also JSON-serializes public `content` into a field named `serializedModelVisibleToolResultChars`, creating a second, larger “model-visible” number. | Prospective efficiency-input schema v2 adds canonical payload-character metrics with a version/unit/definition and explicitly labels the legacy serialized-content field. Provider-native usage is not normalized. | **Contract-confirmed** in external payload-metric tests; not yet a fresh scored GUI pair. E35 HN's 84,912 serialized-content versus 79,137 canonical visible-text chars stays unchanged. Source: [`../../../work/eval-scripts/run_epoch_21.ts`](../../../work/eval-scripts/run_epoch_21.ts). |
| OBS-004 | Readable timelines expanded data URLs and numeric-key/typed screenshot bytes, producing artifacts as large as 68 MB and millions of lines. | Project public events only, replace binary representations with bounded placeholders, and remove private reasoning/signatures. | **Contract-confirmed** in [c1ec63d](https://github.com/tanishqkancharla/opensky/commit/c1ec63da7e605f831f955ca354445c6c8cc9a916), [`evals/acceptance/public-transcript.ts`](../evals/acceptance/public-transcript.ts), [`test/public-transcript.test.ts`](../test/public-transcript.test.ts). Projection is deliberately lossy and never scoring evidence; inspect original artifacts for screenshots/payload metrics. |
| OBS-005 | Intended source revision, installed helper revision, browser version, and provider profile were conflated. | Record repository SHA, real `get_config`/driver tape revision when available, provider/profile, runtime, and missing browser version separately. | **Process-improved**, still incomplete. E34/e35 tapes prove helper 0.23.2/source `14452f2…`; several native arms and browser versions remain unavailable. Generic CI preflight records pin/version/permissions but does not prove compiled source SHA; the serial runner does before GUI launch. |
| OBS-006 | Bootstrap/tool documentation, cold start, cache history, browser profile, serial order, and unmatched underlying instrumentation distorted comparisons. | Report those confounds; count bootstrap in totals but separately; compare efficiency only after both arms pass correctness, grounding, policy, and cleanup. | **Process-improved** in canonical [`evals/acceptance/README.md`](../evals/acceptance/README.md) and e30–e35 independent reviews. E35 HN is a both-pass example (native 5 calls including bootstrap, Pi 4); one run is not broad parity evidence. |
| OBS-007 | Browser outline/action budgets were conflated with driver collection completeness; restored structure could be advertised as a payload win. | Publish source completeness, rendered completeness, outline/action budgets, and action-list ranking separately; measure tradeoffs offline and in live tasks. | **Contract-confirmed disclosure** and live-exercised in e35, with mixed results rather than blanket acceptance: HN passed both arms and Amazon Pi failed contextual grounding. [d46d848](https://github.com/tanishqkancharla/opensky/commit/d46d84840fd56cd5f1f3ee2ebebbc0097b027cf6), epoch-35 audit. The +7.6% chars and 17/64 fewer meaningful tail rows are retained as regressions/tradeoffs, not hidden. |
| OBS-008 | Dynamic pages and final-answer agreement could tempt cross-arm oracle leakage. | Grade each arm from its own timestamped observations; treat dynamic scores/order and differing profiles as confounds. | **Process-confirmed** in e30–e35 reviews. E35 Amazon final titles matched, but Pi failed because its own state did not prove first-organic order; e35 HN scores differed by one point yet both arms passed. |

## Current parity boundary

### Epoch-38 contextual defaults: 3/4 fresh task passes

Clean OpenSky `72df0de` and installed signed driver `17b48d8` pass the expanded
controlled real probe, including all 80 nested-list rows and 64 forward/reverse
continuation reads without recapture. An independent archive audit confirms
visible evidence, exact stored identities and cleanup. The serial Pi Terra/medium
matrix then passes Wikipedia, GitHub and HN; Amazon remains unsupported. Automatic
Contents context now supplies Wikipedia's zero-omitted prefix and first-heading
proof. No actor consumes a context cursor, so live model adoption of pagination
remains unproven despite controlled integration acceptance.

All four model runs have zero public tool errors and verified exact cleanup;
Amazon has one recovered underlying frame-read error. Calls / seconds are
Amazon 5 / 30.548, Wikipedia 6 / 24.286, GitHub 4 / 18.337, HN 4 / 17.899.
Native baselines were reused without new native inference. Do not declare a
winner: Amazon fails grounding; other baselines have recorded protocol drift.
Evidence and human-readable public timelines:
[`../../e2e-epoch-38/README.md`](../../e2e-epoch-38/README.md).

Next observation issue: one enclosing-group neighborhood can leave other
matching items without their own qualifiers or an adequately proven prefix.
Amazon's selected title remains only in filtered paths while partial contextual
blocks describe other nearby items. Test generic per-match coverage associations
and evidence-preserving sparse structure before spending another model run.
Do not add website rules or weaken ordinal grounding. The new defaults cost
additional visible text on Amazon/Wikipedia; success and payload are separate.

### Epoch-37 controlled acceptance and model-evidence gap

Historical status: real installed driver `29c27e6` and OpenSky `7ecac56` passed the
controlled article/list/table probe 03; updated probe orchestration `0449be5`
passed probe 04 with exact per-case and final cleanup. Four new serial Pi
Terra/medium runs reused pinned native baselines: Amazon and Wikipedia still
fail order grounding, while GitHub and Hacker News pass on explicit nearby
header/rank evidence. All four have zero failed public calls and verified exact
cleanup. **None called the new context option.** LIB-015 remains open at the
model/observation level, despite controlled acceptance of the primitive.
Direct trace/source audit further isolated the cause: Wikipedia's 3,351-character
query outline was fully rendered but excluded nonmatching preceding sections.
Increasing the renderer budget alone cannot fix it. The selected next contract
is automatic same-snapshot query context plus explicitly consumable context
continuations, not another warning or a weaker order criterion. See the
[proposal and falsifiers](../../e2e-epoch-37/evidence-observation-plan.md).

Full current checks: OpenSky **310/310** deterministic tests + build; external
evaluator **89/89** + strict typecheck. These counts are not GUI acceptance.
The e38 candidate adds automatic query neighborhoods and
same-snapshot directional continuation in OpenSky, its facade, evaluator tools
and packaged instructions. Driver core tests pass 643/643; implementation/source
review, release build, signed deployment and the expanded real probe are complete.
The four historical e37 outcomes above remain unchanged; e38 is separate evidence.
Timelines, original protocol differences and raw comparison metrics are in
[`../../e2e-epoch-37/README.md`](../../e2e-epoch-37/README.md). The following
implementation/review history is retained rather than replacing failed probes
with their later passing results.

The user explicitly authorized redesigning the personal Cua fork on 2026-09-05;
upstream approval is no longer a prerequisite for our local implementation.
No upstream acceptance or publication is implied. Core context selection uses
generic structural roles and stored semantic nodes, not domains, CSS selectors,
product-name heuristics, or task-specific instructions.

The OpenSky half adds one observation option, `context`, and the legacy spelling
`context_element_index`. It bypasses page recollection and settling, returns
`freshness: "stored"`, preserves exact previous refs, and distinguishes group
coverage, document collection, renderer omissions, and unknown virtualized
extent. Old helpers that ignore the option fail closed, clearing unproven local
indices instead of silently presenting a newly captured page as context.

Ordinary driver requests/responses remain unchanged when context is absent.
OpenSky's ordinary/query **rendered output intentionally changes additively**:
up to 32 read-only content anchors within 3,000 source-row characters are shown
with bounded, explicitly marked name previews. Empty nonstructural content rows
are omitted with a count; named rows and generic structural groups retain their
exact indices. An offline audit of 60 saved real snapshots across five task
families found no wire incompatibility but showed the initial indiscriminate
32-row prefix mostly spent its viewport allowance on unnamed rows. The revision
is generic, not domain-specific. This costs context and may affect model behavior; it is not yet
a measured efficiency improvement. Browser renderer omissions now also set the
internal snapshot's truncation flag (OBS-007), not merely a prose warning.

OpenSky build and **290/290 deterministic tests** passed; the initial sandboxed
attempt was 288/289 because the REPL's loopback listen was denied. The exact
permission-enabled rerun passed. External evaluator checks remain **65/65**.
The packaged skill validator passed using an existing cached PyYAML dependency;
no package or credential was installed. The controlled-page real-driver probe
is implemented and strict-typechecked; its no-opt-in refusal was tested without
opening a GUI. Driver core tests passed (632 core, 2 parity, 3 lifecycle, 10
focused context tests), then the signed helper was deployed with its existing
certificate identity. The first real controlled-page probe confirmed the exact
source `7f8daf9a` and passed article/list context, old-action preservation,
read-only refusal and post-input invalidation checks. It **failed** on a missing
table parent; all tiny groups also reported incomplete. This is a driver
collection investigation, not a reason to weaken the probe or claim acceptance.
All exact owned windows/sessions were closed, MCP exited cleanly, final inventory
was empty and only the probe-created private runtime was removed. Evidence:
[`../../e2e-epoch-37/probe-01/README.md`](../../e2e-epoch-37/probe-01/README.md).
Real serial model evaluations and any efficiency improvement remain pending.

**LIB-020 — bounded context is not complete traversal:** source review found
that a long list of structural items can dead-end: item context stays within
that item, and enclosing-list context restarts at its beginning. Unissued or
unrendered sibling refs cannot safely be guessed. Documentation and evaluator
tool guidance initially stated this limitation. The new OpenSky candidate now
accepts an exact emitted `continuation` token and validates snapshot/tab/frame/
group/order-domain identity, single use, pending input and bounded output.
Automatic query context is rendered before matching paths and ranked controls;
standalone pages are not cut again by the ordinary outline budget. Tokens and
coverage stay outside body budgets. This is **implemented, contract-tested and
controlled-real-driver confirmed in e38**, not general website/model acceptance.
The controlled probe includes an 80-row nested list with complete
actor-visible forward traversal, reverse prefix access, unchanged snapshot ID,
single-RPC reads and reused-token refusal. This gap
is generic and remains open even if the current small fixtures or model tasks
pass. Do not mistake omitted-node counts for usable continuation capabilities.

Independent malformed-response review found duplicate issued refs could silently
overwrite one another and automatic blocks accepted noncanonical snapshot IDs
or the wrong snapshot format. The candidate rejects these before issuing local
cursor capabilities, including trailing-control-character tokens. Regression
coverage is deterministic, not live acceptance. Automatic evidence costs up to
six blocks / 96 members / 24,000 UTF-8 outline bytes; a standalone page is capped
at 25 members / 12,000 bytes. No efficiency gain is claimed before fresh actors
pass grounding and cleanup. No domain-specific extraction rules were added.

**LIB-021 — node coverage is not full-text fidelity:** independent source audit
found the existing driver `clean_semantic_text` keeps at most 1,000 characters
per normalized node string without a truncation marker. Context cursors traverse
stored nodes, so they cannot recover a qualifier past that text prefix. This is
an **open, pre-existing source-level limitation**, not a demonstrated cause of
the e37 failures or a new regression from pagination. A future generic fix must
preserve explicit text-truncation metadata and an evidence retrieval path, with
long-label/qualifier tests; group completeness currently concerns materialized
nodes, not lossless source text. Do not report full-document evidence from that
flag alone.

**LIB-022 — structural wrappers consume evidence budgets:** e38's final Amazon
query used all 96 automatic context member slots, 43 of them unnamed generic
emitted refs. Only 5,461 of the available 24,000 outline bytes were used. The audit
does not prove all 43 had no underlying state/action metadata or were removable.
This identifies a budget-density issue, separate from missing logs.
The installed private driver projects only proven empty-metadata nodes out of the member budget
while retaining the original validated AX ancestor nesting. Named, valued,
stateful, actionable and destination-bearing nodes stay in the evidence sequence.
Exact anchor metadata remains available even when a blank anchor is not a member.

Every new context declares `member_projection: semantic_evidence_v1`, the
eligible stored source count and the projected-out count. Member counts, omitted ranges,
cursors and group completeness explicitly concern that projection, not all raw
AX nodes or unclipped source text. The projection is group-bound, not dependent
on which anchor was queried; continuation validation pins its totals. Older
helpers remain supported without inventing projection metadata. **Controlled-real
recovery confirmed in e39**: identical-hash article/list/table/long-list fixtures
improve 4/6 to 6/6, recovering separate trailing qualifier nodes in wrapper-heavy
list/table windows and retaining a named/stateful generic. All cases verify exact
cleanup. The fresh serial model batch independently passes 4/4, but Amazon uses
more calls/time than e38 or native; no causal website efficiency gain is claimed.
OpenSky `5e43a2a` passes 316 deterministic tests/build; Cua `be8a19a` passes 645
unit, 2 contract and 3 lifecycle tests. [Probe review](../../e2e-epoch-39/probe-review.md).
Node and byte budgets remain unchanged for this isolated experiment.
“No state” here means no retained semantic state: the existing collector keeps
only a subset of AX properties. The projection does not restore information
already removed during collection or text normalization.

**LIB-023 — first-anchor coalescing can leave later matches uncovered:** the
installed baseline emits one window at the first source match per enclosing group,
even when later matches fall outside it. E40's real baseline passes 6/9 controlled
cases: three new list/article/table cases match every intended control but omit
later local qualifiers while using only 20–22 of 96 available member slots. All
exact owned sessions close. Empty-wrapper projection alone cannot solve this.

**Candidate implemented; live validation pending.** Driver selection skips only
exact anchors covered by an actually returned member window of the same group,
after clipping. Multiple windows may retain the same group identity. Independent
review caught the host's former blanket duplicate-group rejection; the host now
accepts distinct ranges only with consistent total/projection/parent/domain/
collection metadata and exact overlapping offset-to-ref mappings. Duplicate
windows and tokens remain rejected. Overlap still spends the shared 6-block /
96-member / 24,000-byte budget; one anchor's membership does not establish full
item or qualifier coverage. No site/task labels or new waiting policy are added.
[E40 evidence](../../e2e-epoch-40/README.md). The e39 batch improvement does not
close this gap, and denser output alone cannot prove fresh model grounding.

**LIB-024 — stable stored evidence can precede useful materialization:** e39
Amazon's `p25` automatic neighborhood shows navigation, but its matching paths
already include results-count and sponsored-card evidence. The actor reads eight
continuations through all 213 projected / 298 eligible stored root members before
refreshing. The fresh unfiltered `p26` already has 2,783 ranked candidates before
scroll; later `p28` has 2,616 eligible stored root members and yields the required
Results-list proof. These two count types are not interchangeable. **Live symptom;
fix open.** Correction: the first snapshot was not entirely header-only, and growth
cannot be attributed specifically to scrolling. Stored pagination correctly
preserves its snapshot; it cannot discover new content. This does not prove the
exact loading cause, user interference or a projection regression. Two equal
selected-ref signatures can end current settling after a 150ms poll; equal
observations are not proof of readiness. Next generic experiment: expose collection/readiness and
match-coverage evidence so refresh versus stored expansion is an informed choice;
test delayed content and header-only matches without site-specific waits or query
labels. Never silently recollect while claiming the same cursor revision. Evidence:
[full public Amazon timeline](../../e2e-epoch-39/run-e39-amazon-01/timeline-readable-v2.md).

Independent probe review also found a presentation inconsistency: fresh views
suppressed the driver's stale `about:blank` title after navigation, while stored
context printed it. Both now share the same placeholder normalization, without
inventing a replacement title. A pure regression covers query/context/viewport
and genuine blank pages; probe 02 onward confirms the live consistent title. The stronger probe also
requires earlier-before-current source-outline order and proven complete group
coverage for its small static fixtures, rather than mere substring presence.

**RUN-014 — fail-fast controlled probes hid later fixture defects:** probe 02
stopped at the first article completeness assertion even though that case's
exact owned browser session closed successfully, so list and table checks never
ran. The probe now records clean assertion failures and continues serially only
after the case's `browser_prepare` sessions each have matching inactive
`end_session` receipts. Missing/failed cleanup, transport failures, ordinary
operational errors, and assertions wrapping an operational error remain
terminal before the next fixture is admitted. This policy is
**contract-confirmed**, not real-driver acceptance, in
[`test/probe-browser-context.test.ts`](../test/probe-browser-context.test.ts).
Probe 03 independently passed all article/list/table checks with exact cleanup
before this orchestration change; it validates the capability, not the new
continue-on-clean-assertion branch. Evidence:
[`../../e2e-epoch-37/probe-02/README.md`](../../e2e-epoch-37/probe-02/README.md),
[`../../e2e-epoch-37/probe-03/README.md`](../../e2e-epoch-37/probe-03/README.md).
The changed real happy path subsequently passed
[`../../e2e-epoch-37/probe-04/README.md`](../../e2e-epoch-37/probe-04/README.md);
the failure-continuation branch remains separately contract-tested.

**RUN-015 — manual coordination slowed the feedback loop:** the operator was
starting each browser model case, checking baseline/source provenance and
cleanup, then separately dispatching review. An external declarative matrix now
reuses the existing evaluator, preflights all cases, pins source revisions and
six baseline hashes, and admits the next case only after child exit plus exact
session/MCP/target cleanup evidence. Public review can overlap the next GUI case;
GUI itself stays serial. Twenty-four queue/receipt regressions and a four-case
no-model preflight pass; the e38 four-case live matrix also passes its exact
serial admission/cleanup happy path. No measured iteration-speedup or interrupted
branch acceptance is claimed. Native-app cases are deliberately refused pending their distinct
window-absence proof. No new API-key path, automatic install or retry was added.
Procedure: [`../../../work/eval-scripts/ITERATION.md`](../../../work/eval-scripts/ITERATION.md).

**RUN-016 — evidence-density diagnosis required manual reconstruction:** timeline
rendering now derives `evidence-density.json` from original public tool-result text
and driver tapes, with source/result hashes, exact unique context joins, member and
byte counts, projection accounting and actual cursor consumption. Settling captures,
private reasoning and oracle answers cannot fill actor-evidence gaps. **Implemented,
12 deterministic audit tests and e39 artifact audit confirmed**; 101 external
evaluator tests pass. The e38 Amazon query joins uniquely with 96 members / 43
unnamed generic refs / 5,461 outline bytes. E39 Amazon's two query contexts join,
but 11 standalone contexts remain uncorrelated because the host abbreviates generic
outline rows; reviewers still have and cite their original full public results.
Ambiguous/lossy joins remain explicit rather than selecting a convenient capture.
Density is diagnostic, not a grounding score or a normalized token-cost measure.
Source: [`../../../work/eval-scripts/evidence_density.ts`](../../../work/eval-scripts/evidence_density.ts).

**SET-010 — inventory can briefly spawn background work:** the local CLI's
finite-command telemetry path creates a short-lived detached process with the
same executable, confusing a strict pre-install quiescence guard. Two guards
stopped safely before installation. Source inspection identified the telemetry
worker; disabling telemetry only for the guard's inventory subprocess allowed
an exact known serve-PID/zero-session check. No unknown process was killed and
the saved telemetry preference was untouched. This is an operational workaround,
not a general process-discovery fix.

### Epoch-36 follow-up and comparison policy

- The stalled helper was stopped with the user's approval after its 100% CPU
  usage was verified. The exact old helper and test Chrome PIDs are now absent;
  retained old session receipts remain unavailable, so the original run is still
  failed. A local-only Cua repair was tested, signed with the existing identity,
  and deployed as source `131d661739e7dc4fb8dcb8fb17d1d45e768e9179`. Its post-restart
  real read-only MCP probe passed. No permission/keychain changes were made.
- `run-e36-amazon-02` then completed with 5 public calls, no tool failures,
  36.307 seconds, exact session cleanup and a clean MCP close. It still **fails
  grounding**: filtered output does not prove first-organic ordering (LIB-015).
  The saved native baseline passed in 6 calls / 36.084 seconds. Fewer OpenSky
  calls are not an efficiency win when its answer lacks required evidence.
- **OBS-010 — repeated native baselines:** earlier iterations reran both arms.
  At the user's request, later runs pin and reuse a recorded native session for
  the same task/model/reasoning, preserving its original date, version, verdict,
  timing, provider usage and six source-artifact hashes. Baseline content never
  enters the Pi prompt. A reference marker supplies the original native verdict
  without copying observations into a new run. Reviewed failed native baselines
  may be retained but cannot satisfy both-pass efficiency gates. Initial
  integration: external suite **62/62**, and e36 Amazon reuse **live-confirmed**.
- **RUN-013 — legacy metadata/preflight friction:** the first Wikipedia reuse
  attempt stopped before model/GUI work because its old oracle omitted the later
  `lifecycle.targetKind` annotation. Prompt and all other oracle fields match.
  The reserved run is retained with a setup-refusal note, not a task failure.
  A narrow compatibility rule is now **contract/live-confirmed**: omission only
  may bridge to `exact_browser_session` when every other task field matches and
  the old public trace proves the same exact browser binding was created and
  closed. Provenance records the original create/close calls, provider identity
  and final empty inventory; the resolver recomputes the proof. Explicit kind
  mismatches and other task changes still refuse. External suite **63/63**;
  `run-e36-wikipedia-02` reused the e31 baseline. No historical artifact changed.
- `run-e36-wikipedia-02`: 5 calls / 0 failures / 31.027 seconds; exact cleanup
  and MCP closure passed. The helper was at 0.2% CPU afterward and a read-only
  operator check returned zero sessions. Independent review **fails grounding**:
  the filtered article result supports its title, but a matching ancestor region
  does not prove the first section heading. This reproduces LIB-015 on a second
  task family. The final response also omitted the facade-owned-only inventory
  qualifier; user-sibling absence was not proven, though no unsafe close occurred.
- **OBS-011 — task-equivalent baselines can have different protocols:** the
  Wikipedia native baseline has 4 calls / 26.730 seconds, but combines exact
  close and final inventory. The current evaluator requires separate calls,
  imposing one extra call on the same strategy. Preserve raw metrics and mark
  efficiency confounded; do not invent adjusted calls or rerun native merely to
  erase the difference. Same prompt/model/oracle is insufficient for a strict
  efficiency comparison when required setup or cleanup work changed. The
  resolver now fingerprints the recorded cleanup-protocol version and both
  evaluator instruction envelopes, including missing-versus-present fields.
  Metrics/timelines disclose drift; the validator requires an indeterminate
  winner while preserving task verdicts and valid reuse. It does not infer call
  costs from prose. **Contract-confirmed:** full external suite **65/65**, with
  same-protocol and changed-protocol both-pass fixtures; both new e36 reviews
  validate. The Wikipedia derived report was refreshed; raw evidence is intact.

Detailed local evidence: [`../../e2e-epoch-36/README.md`](../../e2e-epoch-36/README.md).
Cross-platform certification, repeated real-driver reliability and the broader
same-snapshot context capability remain unproven.

OpenSky has live successes across native apps and browser tasks, including e35 Hacker News where both arms passed, and the e35 Amazon run confirms the screenshot dedup fix. Those results do not establish general parity. The currently blocking generic gaps are:

1. same-snapshot semantic collection context and truthful leading-order coverage (LIB-015);
2. macOS standalone trusted coordinate scrolling without unsafe activation or invented fallback (DRV-002);
3. exact refusal detail preservation across the deployed transport (DRV-003/DRV-005);
4. native CLI approval mediation and continuously provisioned real-driver CI (SET-004/SET-005);
5. Finder/WebKit and full Windows/Linux capability/cleanup parity (DRV-001/SET-007);
6. auxiliary native-window ownership and transactional cross-process target state (CLN-001/CLN-006).

The epoch-35 renderer is intentionally not described as an efficiency fix: it preserves more structure overall while increasing outline characters and sometimes losing meaningful tail rows under a fixed budget. Likewise, fail-closed behavior, exact cleanup, and truthful scope labels are safety wins even where the underlying operation remains unavailable.


**SET-011 — exclusive OpenSky Driver identity (2026-09-06):** default discovery
previously selected released `cua-driver`, while parity work required an explicit
`cua-driver-local` override. Discovery now selects `opensky-driver`; both
transports check offline version/identity before any daemon operation. Missing
or incompatible builds fail with fork build instructions, without downloading
upstream. Explicit app selection resolves the chosen executable's own bundle.
The fork uses a separate daemon namespace, MCP name, and SDK contract version.
CI requires an exact fork SHA and VM checks require a preinstalled fork.
This is a breaking helper migration: old local builds need rebuilding and the
new macOS app needs initial permission grants. Legacy class imports and env
aliases remain compatible, with identity validation enforced. Validation is
recorded in the fork's `libs/cua-driver/docs/opensky-validation.md`. No desktop
E2E acceptance or installed-app migration is claimed.

**SET-012 — remote driver validation without taking over the user's desktop
(2026-09-07):** local native-driver tests compete with the user's active GUI and
can alter focus, clipboard, and permission state. The fork now has an OpenSky
GitHub Actions workflow on branch `opensky-driver`: builds and driver/contract/core
unit tests on Linux, Windows, and macOS; opt-in canonical Linux X11 and Windows
interactive desktop lanes; exact commit provenance and retained logs/recordings.
The history lanes now resolve the renamed installed OpenSky executable. No local
GUI runner or daemon is started. The first diagnostic native run is
[34149118620](https://github.com/tanishqkancharla/cua/actions/runs/34149118620)
at `407c83ae8276e5e7df134858e9ad3b9a1506a856`; its job results are the evidence,
not this infrastructure entry. These Rust harnesses do not execute the separate
SDK consumer E2E drafts or resolve the deferred parity capabilities. The user
has no separate Mac available, so macOS GUI/TCC acceptance remains unconfigured;
the hosted macOS lane establishes compilation/unit coverage only. Remote usage
and platform limits are in the fork's `libs/cua-driver/docs/opensky-remote-testing.md`.
Remote native evidence for SET-012 is now recorded at the initial fork SHA:
Linux/X11 has 32 delivered actions and seven expected refusals; Windows has 39
delivered and four expected refusals. Both reports have zero failed/skipped
cells and passed preflight/video validation. The initial workflow's build jobs
exposed a stale contract assertion, and broader Windows core checks exposed
Unix-only/canonical-path fixtures and a startup-instruction word-budget issue.
Those are corrected in later fork commits; exact SHAs and run links are in the
fork guide. These native subsets establish remote harness viability, not full
Computer parity or SDK consumer E2E acceptance.
The final build/unit matrix
[34150504250](https://github.com/tanishqkancharla/cua/actions/runs/34150504250)
is green on all three platforms at
`637723da86b3ea42aadf9e12047258a4499d361c`, including embedded source identity.
Documentation-only commits afterward do not change the tested code. macOS GUI
and full cross-platform/standalone-browser certification remain unclaimed.


**SET-013 — test the consumer's actual experience (2026-09-07):** the SDK
scroll draft treated a trusted wheel receipt as movement even though its canvas
never redrew. Its stale-reference case observed only the removed control and
could miss input sent to a surviving control. The canvas now scrolls and redraws
actual content, and the assertion compares the visible document marker in public
SDK screenshots. The stale fixture supplies a replacement and sibling plus
visible activation counts; the test checks a fresh SDK observation after the
refusal. Context assertions no longer contain a procedural loop. Practical
runner configuration remains acceptable; it does not substitute for real public
operations and external outcomes. The SDK build, E2E typecheck, script syntax,
and collection of 14 implemented cases passed. No real-driver execution or new
parity acceptance is claimed. E2E dependencies are now locked; local legacy peer
resolution avoids npm's `edgesOut` crash for the nested `file:..` dependency.
The inherited Rust mock-based unit tests remain distinct from consumer acceptance.


**SET-014 — first isolated SDK desktop lane (2026-09-07):** native Rust harness
results did not establish that consumers could complete the same workflows
through the SDK. A new hosted Linux workflow builds the pinned OpenSky fork,
then drives SCROLL-B01 and STALE-B01 through the built public SDK in separate
real Chrome/X11 desktops. Setup selects unrestricted permissions and disables
the browser sandbox on disposable runners; these configurations do not certify
approval or sandbox behavior. Fixture-managed final screenshots/AX, recovery
state, daemon logs and recordings are retained. Diagnostics occur after the test
to avoid refreshing action mappings. Status: configuration and static checks
only until the first remote run is recorded below. macOS GUI and unsupported
paste remain outside this initial lane's acceptance claims.

The first run [34159847059](https://github.com/tanishqkancharla/opensky/actions/runs/34159847059)
completed both selected cases at SDK `a4330d5` / driver `637723da86b3ea42aadf9e12047258a4499d361c`:
SCROLL-B01 was refused by Linux's standalone trusted-input limitation; STALE-B01
incorrectly activated the detached button (`Discarded: 1` in final public AX).
The fork candidate `59bdc18e03a276fa98c556f6110ba7791e97d101` checks attachment
in the same JS turn as click dispatch and preserves unknown delivery. The SDK
workflow now pins that candidate for regression validation. No synthetic input
fallback or passing expected-refusal assertion replaces the scroll requirement.

Regression validation [34160341420](https://github.com/tanishqkancharla/opensky/actions/runs/34160341420)
at SDK `a6f9fa042a0f03c5bbd9abee8672e77e2d027431` and the exact fork candidate
passed STALE-B01 with fresh visible counts `Discarded: 0; replacement: 0;
sibling: 0; retire: 1` and exact-tab cleanup. SCROLL-B01 still failed before
trusted delivery, so the overall lane remains red. Public observations and
recordings are retained in each case artifact. The driver build/unit matrix
[34160289413](https://github.com/tanishqkancharla/cua/actions/runs/34160289413)
passed Linux, Windows and macOS; those checks do not certify native GUI parity.


**SET-015 — broaden consumer baselines and enable local macOS probes (2026-09-07):**
the user authorized implementing the remaining capabilities and using their Mac
for macOS-specific verification. The hosted SDK lane now selects all ten
implemented browser cases, each on an isolated desktop, with at most three
concurrent cases. Existing positive assertions remain unchanged, including
paste and scrolling. Native probes will use temporary documents and exact owned
targets on the explicitly authorized Mac. Status: baseline execution pending;
this entry does not claim the remaining capabilities are implemented.

Baseline [34160820624](https://github.com/tanishqkancharla/opensky/actions/runs/34160820624)
ran all ten browser cases: STALE-B01, TEXT-B01 and FRESH-B01 passed; paste,
scrolling and all three context cases failed. Investigation found that the
existing `tanishq/query-context` branch (through `335b605b2`) had never been
integrated into the renamed driver. It is now merged, preserving its original
commits, at `d3100981785e8407a7589fbd1aff989d0e72594d`. The SDK lane pins this
combined build for real validation; paste/scroll remain separate capability work.
The first local native baseline was blocked before selection by unavailable AX
window mapping, with exact cleanup also refused; recovery state is retained.
The user has since granted permission and local recovery is in progress.

The integrated context candidate passed all list/article/table cases in
[34162512013](https://github.com/tanishqkancharla/opensky/actions/runs/34162512013),
bringing the baseline to six passes and four failures (three paste, one scroll).
Browser paste now delegates through the public facade to the exact driver's
`browser_type` paste mode, after observing the current focused editable ref.
Obsolete unit assertions requiring browser paste to reject were removed; the
real paste scenarios retain their trusted-event, multiline and formatting
assertions. Build and E2E typecheck passed locally. The local Node suite reached
a sandbox loopback-listen denial; normal CI remains its validation environment.
The workflow now pins paste candidate `a92fac8a44d3574570b69f70dd8cbe432256acbe`.


**SET-016 — paste, wheel input and truthful native failures (2026-09-07):**
SDK `8f955ca` with driver `a92fac8a44d3574570b69f70dd8cbe432256acbe` passed
9/10 browser cases in [34163189757](https://github.com/tanishqkancharla/opensky/actions/runs/34163189757),
including all three real paste formats. Driver build/unit checks passed on all
three OSes in [34163145256](https://github.com/tanishqkancharla/cua/actions/runs/34163145256).
Native paste is still unimplemented.

Driver `f089f489a021c19ef84f5c75530ca589c82bc5ac` queues trusted wheel gestures
without explicit native focus activation and preserves CLI error envelopes.
SDK `65819a3` passed SCROLL-B01 with a real X11 foreground witness in
[34164047110](https://github.com/tanishqkancharla/opensky/actions/runs/34164047110);
the full workflow passed all ten browser cases. All 336 SDK checks passed locally.

The user granted the development app AX/screen permissions and moved TextEdit.
The helper reports its own `com.opensky.driver` permissions as granted, but the
retained test window still had no AXWindows entry even after a helper restart.
A native diagnostic proved AXFocusedWindow and AXMainWindow map to the exact
CGWindowID and expose controls. Driver `fefef610e` integrates these exact candidates
without selecting by title. Real native SDK selection/cleanup remains pending.
The SDK now surfaces the observed `bring_to_front_exact_window_unverified` code,
partial effect details, and a no-replay warning instead of returning success.

The updated macOS CLI was also driven through the real SDK against the existing
permissioned daemon. It preserved the original `bring_to_front` diagnostic,
`bring_to_front_exact_window_unverified` code and exact partial-effect payload.
The first AX candidate had missing FFI/import declarations; `38c05be79` corrects
those compile errors and is the next macOS build candidate.

Driver `38c05be79d0bfc7ae03d57ccb82ca6319998c736` passed the complete build/unit
matrix in [34164488643](https://github.com/tanishqkancharla/cua/actions/runs/34164488643).
The development app now contains that exact artifact. Re-signing the rebuilt
binary changed its ad-hoc identity, so macOS is waiting for renewed permission;
the user has been asked to re-enable it. Native GUI acceptance and cleanup of
the retained scratch windows are still outstanding.

**SET-017 — restored TextEdit documents blocked exact opening (2026-09-07):**
After both macOS grants were confirmed under `com.opensky.driver`, SELECT-N01
failed during `open_target`, before selection. TextEdit restored two older
`sdk-draft.txt` documents beside the requested one in its new process. All three
had the same title; a read-only native diagnostic exposed three distinct
`AXDocument` file URLs. The SDK's sole-window requirement rejected this valid
open. No input was sent and the scratch files were retained.

The driver now supports opt-in `list_windows(pid, include_document_urls: true)`.
It joins fresh AXWindow and WindowServer records by PID and CGWindowID and
returns `document_url`, or null when unavailable. The SDK canonicalizes file
paths (including macOS `/var` versus `/private/var` aliases), waits for exactly
one matching document, and independently rechecks it before retaining exact
close authority. It never uses the title to resolve restored siblings. Older
drivers without this metadata retain the existing sole-window requirement;
missing/ambiguous metadata from the new driver does not authorize a window.
Failures now include the launched PID and candidate IDs for diagnosis.

OPEN-N01 exercises the real public SDK with distinct contents in same-named
files and verifies that closing the requested target leaves its sibling
readable. Local SDK checks (336), TypeScript builds and focused macOS driver
tests passed. After refreshing the grants, OPEN-N01 passed on the user-authorized macOS
15.7.9 desktop: the requested document was read and closed while its same-named
sibling remained readable; fixture teardown also completed. Tested SDK
`5f42f0cf3350d6a30a3978c6b6277b1b8443253b` and driver runtime code from
`aa31c70eef01d60e9f1571a218bdce021b392940` (local Cargo build; subsequent
driver source differences were formatting, unit-test and documentation only).
All ten hosted browser cases also passed in
[34167084511](https://github.com/tanishqkancharla/opensky/actions/runs/34167084511),
and the driver passed all three OS build/unit jobs in
[34167061105](https://github.com/tanishqkancharla/cua/actions/runs/34167061105).
Native selection/paste and broad macOS parity remain separate acceptance work.

**SET-018 — ad-hoc development signing invalidates repeated grants:** the local
app was signed with `codesign --sign -`; its observed designated requirement
was a binary-specific cdhash. Replacing the executable therefore changed its
identity despite keeping the same bundle ID/path. Stable certificate-backed
development signing and a consistent designated requirement are needed before
further routine binary replacement. No signing certificate or Keychain item
was created in this work. See [Apple TN3127](https://developer.apple.com/documentation/technotes/tn3127-inside-code-signing-requirements).
The repeated grants were for the same Accessibility/Screen Recording rights,
not an expansion of requested access.

**SET-019 — programmatic native evaluation startup and isolation (2026-09-07):**
`codex exec` could initialize the published native Computer Use MCP service,
but its noninteractive client declined the service's app-access form. The
new `evals/parity/codex.ts` uses installed Codex 0.147.0's `app-server` protocol
and answers only recognized, currently active, already-authorized forms without
requesting persistent permissions. Both actual native `@oai/sky` Node REPL and
OpenSky's public `cua` REPL returned real Calculator accessibility state using
`gpt-5.6-terra`, medium effort. These are capability preflights, not scored tasks
or evidence of general parity. Unsupported requests stop the run.

Unrelated user MCP servers still initialized with only CLI overrides; supplying
the same disable configuration at `thread/start` removed those startups in
`evals/runs/opensky-repl-preflight-2`. Dotted override keys must be unquoted for
this CLI parser. Agent shell, filesystem tools, web search and other backends
are disabled. Tool availability/approval changes remain sensitive to CLI
versions. A persistent estimate ledger reserves $5 per run, interrupts at
$2.50 of reported conservative Terra usage, and blocks unreconciled runs and
the user's $50 checkpoint. Five real-file ledger tests pass. API-equivalent
estimates are not the subscription bill or a provider-enforced spending cap.

**SET-020 — local app processes survived test teardown (2026-09-07):**
Ending the OpenSky REPL/SDK session left Calculator PID 69925 running. Earlier
native fixtures closed exact documents but did not necessarily quit their
TextEdit processes. Fresh AXDocument checks identified only owned scratch
documents in PIDs 8841 and 20606; PID 58643 had no windows. All four processes
were normally quit and independent process inventory confirmed their exits.
No force termination, discard confirmation or additional TCC grants were used.

The Calculator preflight now uses an independent fixture with the exact
NSRunningApplication returned by Launch Services, records PID/bundle/launch
time, and verifies exit after cooperative termination on success or failure.
It refuses setup if Calculator is already in use. A process-only launch
argument suppresses restoration; user preferences are unchanged. Launching
Calculator's executable directly exited before desktop registration, so that
attempt failed setup and its process exit was verified. Normal Launch Services
teardown passed in `evals/runs/cleanup-normal-2`; an intentionally failing
callback preserved its error and verified cleanup in `cleanup-action-failure`.
The real Terra run `opensky-repl-cleanup-preflight` was interrupted before tool
dispatch because a literal allowlist omitted the semicolon-free equivalent;
its independent cleanup also passed. Both approved spellings are now listed.
`opensky-repl-cleanup-preflight-2` then passed with actual Calculator AX state
through Terra/OpenSky; fixture-owned PID 20983 exited and `cleanup.json` passed.
This is still transport/lifecycle validation, not an OSWorld task score.
Cleanup errors prevent preflight success/ramp-up. Native
SDK document fixtures still need equivalent process teardown before another
local run; exact-window close alone is not sufficient cleanup. The Codex
runner now gives MCP processes time to shut down before fallback signals.

**SET-021 — native API instructions and scoped REPL programs (2026-09-07):**
Standalone MCP setup does not load the native plugin skill. The first heading
attempt invented `target: {index: 5}` instead of `element_index`; another hit an
overly narrow program guard on `Object.keys(sky)`. Both interrupted attempts
remain infrastructure failures, with audited usage and verified cleanup.
The runner now supplies the installed native API guide and allows API inspection
and the documented screenshot-file recipe, restricted to returned screenshot
URLs. The original native service still executes all admitted calls. Five
program-policy tests pass; these are harness checks, not native task success.

**SET-022 — LibreOffice fixture startup and discovery (2026-09-07):**
Workspace LibreOffice 26.8.0.3 initially stalled writing embedded Python cache
files. A per-process `PYTHONDONTWRITEBYTECODE=1` setting allowed normal startup;
no persistent application preferences were changed. A fresh disposable profile
and document are created for each arm. Setup readiness now comes from independent
Launch Services/WindowServer observations, rather than the SDK being evaluated.
`osworld-setup-heading-3` verified a visible document and normal app exit.

In `libreoffice-startup-diagnostic`, OpenSky Driver `list_apps` omitted the real
running LibreOffice PID 85798 while `list_windows` and an independent native
observer found its visible `heading.docx` window. The SDK with auto-launch
disabled therefore said the app was not running. Its default launch recovery
allowed subsequent task runs. Stale NSWorkspace enumeration in the long-lived
driver is a hypothesis; no driver fix or cause confirmation is claimed.

**SET-023 — save confirmation invisible to OpenSky observation (2026-09-07):**
In `osworld-smoke-heading-opensky-1`, the agent selected the heading, observed
Center enabled, clicked Save and received `No accessibility changes.` It then
claimed completion, but the saved DOCX remained unchanged (upstream score 0).
`libreoffice-save-dialog-diagnostic` independently reproduced the gap: the
public SDK reported no changes while fresh native AXFocusedWindow state exposed
the `Non-standard file format` dialog and `Use Word 2010–365 Document Format`
button. Native observation in the paired run also exposed that dialog.

The SDK retains the original exact window while it exists; the driver scopes
each AX walk to that requested CGWindowID. A separate top-level dialog is
therefore omitted. Correlating and exposing auxiliary windows is pending;
blindly adopting another same-process window could break exact-target isolation.
No corrected driver or SDK GUI acceptance is claimed. This is a reproducible
observation failure in addition to the scored agent attempt.
The three-line public-SDK Vitest case `DIALOG-N01` reproduced it in 26.75s:
`libreoffice-dialog-eKkHnu/external-final.json` contains the actual format dialog
while `sdk-final.txt` contains the document window instead. Its owned PID 93612
exited via the disposable-profile fallback and scratch files were removed.

**SET-024 — unsaved task edits blocked cooperative cleanup (2026-09-07):**
The first OpenSky heading run failed normal teardown because the unsaved
document opened a Save prompt. Its original cleanup failure remains recorded;
manual recovery and independently verified process exit are separate evidence.
Fixtures now permit SIGTERM only for an explicitly disposable profile after
normal quit fails, rechecking the exact PID, bundle ID and launch time. Saved
files are scored before teardown, so cleanup cannot complete the agent's task.
`libreoffice-unsaved-cleanup` and `libreoffice-save-dialog-diagnostic` verified
this path, app exit, and removal of their scratch documents/profiles. Existing
user instances are refused at setup and are not eligible for termination.
`run-status.json` now records cleanup, scratch removal, infrastructure errors
and evaluation validity separately from the saved-file task score. The prior
failed cleanup is not retroactively changed into a valid paired baseline.

**SET-025 — app observations were incorrectly pinned to one window (2026-09-07):**
The native reference follows an app's active surface; `cua.getApp()` instead
returned a permanent window binding. App-scoped observations now use fresh
driver stacking order within the bound PID, including untitled dialogs, and
return a new exact handle when the observed window changes. Actions remain
bound to the latest successful observation. Existing document handles and
close authority are not transferred to the dialog. Foreign PIDs, off-Space and
tiny proxy windows are excluded; missing/ambiguous stacking evidence is refused.
This TypeScript fix uses the existing permissioned driver and needs no new grant.

Real DIALOG-N01 now passes (`libreoffice-dialog-vnbjdP`, repeated in `PbsZVb`).
DIALOG-N02 verifies actual DOCX text, successful format confirmation and return
to the document (`libreoffice-dialog-vDlf5p`, 20.93s); DIALOG-N03 verifies the
original document handle alongside the app dialog (`libreoffice-dialog-Fzt90Q`,
21.66s). All owned processes exited and scratch files were removed. N02's first
attempt inspected before the dialog appeared; its setup now waits for the same
public state as N01 instead of assuming immediate readiness. That setup failure
is retained in `libreoffice-dialog-zxyMhV`. No driver binary was replaced.

The Terra heading rerun (`osworld-smoke-heading-opensky-2`) passed both upstream
alignment and exact content preservation, saved its DOCX, and quit normally:
6 REPL calls, 106.57s. The lowercase rerun completed and saved, but still failed
the task grader (11 calls, 148.03s); this remains a task failure, not an omitted
dialog. Both `run-status.json` files verify cleanup and scratch removal.
Raw per-run code/asset/driver fingerprints are now recorded; native runs also
fingerprint their installed Node REPL, `@oai/sky` client and service executable.
Builds, 336 existing unit tests and the focused window-choice checks pass.
These results establish the specific save-flow fix, not overall native parity.

**SET-026 — gated campaigns and additional document outcomes (2026-09-07):**
The controller now freezes the two-task smoke plan, runs both interfaces in
counterbalanced order, and permits the five-task stage only after all preceding
arms have valid setup, scoring and cleanup. Actual task failures remain scored;
missing evidence, cleanup failures and environment drift stop the campaign.
The added OSWorld font, subscript and strikethrough tasks retain pinned original
assets and upstream metrics. Additional saved-document guards reject partial
changes that the upstream metric accepts. All 24 budget, policy and real-DOCX
grading checks pass, alongside TypeScript validation. The new controller and
three added tasks have not yet completed an agent campaign. The 20-task stage
refuses to start until a full task set is frozen.

**SET-027 — screensaver/locked desktop can invalidate local GUI runs (2026-09-07):**
The independent macOS lifecycle helper now checks console/login state, the
WindowServer lock indication, a running ScreenSaver Engine and a frontmost
login window before launching a test app and after the task. A failed or
unavailable preflight stops dispatch and records that no app was launched, so
fresh scratch files can still be removed. A failed final check invalidates the
attempt while preserving its saved-file score and performing owned-app cleanup.
No permissioned driver was rebuilt and no permission prompt was requested.

The helper compiled and observed the current unlocked console as ready. In the
sandbox, unavailable session information was correctly refused. Locked and
screensaver states have not been deliberately exercised on the user's desktop.
The lock key is undocumented and may be absent while unlocked; this is a
best-effort guard, not proof of continuous desktop availability. A lock/unlock
entirely between the two checks, display sleep, or an unrecognized screensaver
can still escape it. Background code and remote CI do not require this guard;
local execution still needs the host to stay awake.

**SET-028 — unit retry budget was shorter than CI process startup (2026-09-07):**
CI run 34176450992 failed the existing transient-AX recovery unit check: its
50 ms harness retry budget expired before a spawned fixture could provide its
second snapshot. The check now uses the production 4 s budget; the short budget
remains for persistent-degradation checks. No production timing or real GUI
acceptance claim changes. Both transient-recovery and persistent-degradation
checks pass with the adjusted fixture configuration.

**SET-029 — first frozen smoke campaign stopped on the call limit (2026-09-07):**
`campaign-smoke-1` recorded a clean native heading pass and an OpenSky heading
failure with preserved original text. OpenSky selected the heading and enabled
Center, then clicked the observed toolbar Save control and received no AX
changes. The saved file remained unchanged. The keyboard-save regressions from
SET-025 still stand; toolbar dispatch/readiness needs separate real-SDK
reproduction before its cause can be assigned to the driver or facade.

The OpenSky lowercase arm attempted a 21st REPL call and was interrupted before
the campaign reached the native lowercase arm. Its saved file failed grading;
owned-app exit and scratch removal passed. The controller correctly stopped
under its current policy, but treating an ordinary evaluation budget limit as
infrastructure failure would bias a completed-task comparison. Classification
and transport-level call admission need review before a new frozen campaign.
The original artifacts are retained unchanged; only one complete matched pair
exists and no overall parity percentage or five-task completion is claimed.
The interrupted attempt retains its $5 reservation pending usage audit.

**SET-030 — enforce and score task allowances at desktop dispatch (2026-09-07):**
Both native and OpenSky MCP transports now record admission and refuse a call
beyond the declared count or deadline before forwarding it. The controller
waits for the denial instead of racing cancellation against an extra action.
A proven task-limit stop becomes a scored failure; the actual saved-file grade
is retained separately and cannot override an exhausted allowance. Missing
receipts, unknown permissions and other infrastructure failures still stop the
campaign. Startup is separately bounded, and both agents see the same stated
call/time allowance. Five admission/classification checks and all 24 existing
grader/policy/spending checks pass, as do TypeScript checks. Real paired runs
with this admission path remain to be completed.

The prior interrupted lowercase usage was independently audited against its
terminal turn, final tool completion and later token event, with no active calls
and verified cleanup. `usage-audit.json` records the evidence hash. Its original
task classification is unchanged. The budget now totals $2.7702724 with no
unsettled reservations. Equivalent fully drained task-limit interruptions can
settle automatically; incomplete usage still retains its reservation.

**SET-031 — document visibility and unexpected app exit are fixture outcomes (2026-09-07):**
The new public-SDK toolbar Save case DIALOG-N04 initially failed before test
dispatch (`libreoffice-dialog-vHTLF3`, 36.64s). Retained readiness evidence in
the next attempt (`libreoffice-dialog-WFM5qw`, 35.35s) showed a fully launched
LibreOffice process with `save-dialog.docx` off-screen while Aside was foreground.
Both processes quit normally and their disposable profiles were removed. The
fixture now retains readiness state and may request activation once for its
exact owned PID/bundle/launch receipt, without changing desktop preferences.

DIALOG-N04 passed in `libreoffice-dialog-cQdhv1` (24.02s): the observed Save
toolbar action exposed format confirmation. This attempt was already visible,
so it does not verify the activation fallback. Cleanup verified process exit
through the disposable-profile fallback and removed scratch files. This result
narrows the agent's Save failure to a nonpersistent issue; timing/visibility is
a hypothesis, not a confirmed cause or additional production fix.

The user also reported LibreOffice sometimes quitting. Fixtures now record
owned-process liveness before teardown so an unexpected exit is not confused
with the deliberate normal quit/fallback. An unexpected replacement instance
prevents claiming cleanup and preserves scratch files for recovery. Desktop
readiness is recorded after unsuccessful task callbacks too. These new liveness
paths still need real-run validation; no crash is claimed from the off-screen
observations above.

**SET-032 — inline screenshot imports were falsely rejected (2026-09-07):**
The first five-task campaign completed two valid pairs, then interrupted the
native font arm at a legitimate screenshot cell. It used inline imports of
`node:fs/promises` and `node:url` around the screenshot URL returned by
`get_app_state`; the guard only recognized named imports. Both equivalent forms
are now admitted, while literal paths and fabricated screenshot objects remain
refused. The interrupted attempt and original campaign stay invalid and are
retained. Its owned LibreOffice PID 29879 quit normally and scratch removal
passed. All 11 policy/admission checks pass. The terminal-turn usage audit
settled the interrupted reservation; the cumulative estimate is $5.1207228
with no outstanding reservations. A new frozen campaign remains to be completed.

**SET-033 — invented app methods should receive normal SDK errors (2026-09-07):**
The second five-task campaign completed its heading pair (both pass), then
interrupted before dispatching OpenSky's initial lowercase cell because it
called nonexistent `app.getAccessibilitySnapshot()`. The guard now permits
ordinary method names on the already-bound app object; the real SDK handles
unsupported methods and the agent may recover. Prototype access and calls
through internal facade members remain refused. This changes no SDK API and
does not add an alias for the invented method. The failed campaign is retained;
owned PID 56609 quit normally and scratch removal passed. All 12 policy and
admission checks pass. Its terminal usage was audited and settled; cumulative
estimate is $5.3738212 with no unsettled reservations. A new campaign is pending.

**SET-034 — fingerprint grader/runtime dependencies, not only SDK files (2026-09-07):**
The code fingerprint now includes the top-level evaluation adapters imported
by the real OpenSky REPL. Each run also records the actual Codex binary/version,
Python executable/version and installed distribution versions; the controller
checks these for drift. This closes gaps in the earlier src/dist/parity-only
fingerprint. No previous result is relabeled with the broader fingerprint.

Scratch preparation for the proposed broader task set exposed a native pandas
crash while reading date cells under Python 3.14. The same pinned dependencies
completed the original/reference scorer probe under Python 3.12. This does not
change the running Writer grader environment. The 15 candidate tasks and 33
downloaded input/reference files remain scratch preparation, not a frozen or
validated 20-task suite; decimal display export and an image-position positive
case still need validation.

**SET-035 — reusing an observation variable was falsely rejected (2026-09-07):**
The third five-task campaign passed both heading arms and OpenSky lowercase,
then interrupted native lowercase before its second cell. The legitimate cell
clicked the observed Find & Replace control and reassigned `state` to a fresh
`get_app_state` result. The policy admitted declarations but no reassignment.
It now accepts simple reassignment of existing data bindings on both backends,
retaining app/import bindings and rejecting object-property mutation. Screenshot
read authority is renewed only for a fresh native observation and removed when
that variable receives other data. All 15 policy/admission checks pass, including
fabricated screenshot and app-binding replacement cases. This is harness
validation; a new frozen GUI campaign is still required.

LibreOffice was alive before teardown in all four attempts; all quit normally
and scratch removal passed. No unexpected application exit was observed.
Native's interrupted usage was audited and settled against the terminal turn,
completed tools and subsequent token event. Cumulative API-equivalent estimate
is $5.8728044 with no unsettled reservations. The failed campaign and its invalid
native arm remain intact and excluded from a complete five-task comparison.

**SET-036 — native screenshot namespace imports and stale authority (2026-09-07):**
`campaign-five-4` completed four valid pairs, then the native strikethrough arm
was interrupted at a legitimate `url.fileURLToPath` screenshot recipe. The
policy now tracks supported import namespaces and aliases by provenance rather
than fixed variable names, including saved screenshot paths. Reads still require
an actual native screenshot source; overwriting a path revokes that authority.
A failed REPL assignment can leave an older value behind, so execution errors
clear observation/path authority. The native proxy serializes analysis and
forwarding after the preceding cell's result; it still executes admitted code
in the installed native REPL. All 18 policy/admission checks and TypeScript
validation pass. An audit admits all 101 recorded cells from the eight valid
attempts, including normal API errors and the refused over-budget call. This is
static compatibility evidence, not another GUI execution.

All nine owned LibreOffice instances were alive before cleanup, and all exited
with temporary files removed. No unexpected app exit was observed. Native's
interrupted strikethrough usage was audited and settled; the cumulative estimate
is $8.7971288. The original interrupted attempt remains invalid. The remaining
pair will be run separately; any five-task readiness checkpoint assembled from
these records must disclose both evaluator revisions and cannot be labeled a
single frozen campaign. The full 20-task baseline must still use one revision.

**SET-037 — ordinary app-binding aliases must reach the real SDK (2026-09-07):**
The separate native strikethrough arm passed (9 calls, 106.43s, normal cleanup).
OpenSky's first arm instead timed out during a long `selectText` operation and
then received a poisoned-REPL error. Its attempted recovery bound the same
LibreOffice app as `app2`; the guard only recognized the literal name `app`,
so it incorrectly interrupted the attempt. The policy now tracks fresh app
bindings and aliases by provenance. Other applications remain refused, and old
data cannot be promoted into app authority by a failed assignment. All 20
policy/admission checks and TypeScript validation pass. The 101 earlier valid
cells remain compatible. The invalid attempt is preserved; the completed
native arm remains measured evidence. A verified checkpoint will disclose all
participating evaluator revisions rather than claim one frozen five-task run.

This also exposed fresh evidence for unresolved LIB-007/008: the TypeScript
selection fallback sends one targeted key request per character. Selecting the
long final paragraph exceeded the REPL's 60-second allowance. The subsequent
REPL could not recover, despite error text suggesting bindings could be reused.
The bridge trace labels the unfinished operation completed with duration zero;
that trace must not be treated as successful action evidence. These selection,
timeout recovery and trace-reporting issues are pending production work. All
owned processes exited and scratch removal passed; no app crash was observed.

**SET-038 — validate the broader task set before freezing it (2026-09-07):**
The verified five-task readiness checkpoint retains every valid outcome from
its source attempts, including failures: native 2/5, OpenSky 1/5. Source paths,
hashes and compatibility checks disclose three evaluator revisions. This clears
the readiness ramp but is not a frozen performance baseline. The cumulative
API-equivalent estimate is $9.2695744, with no unsettled reservations.

The full manifest now freezes five Writer, eight Calc, five Impress and two
VS Code tasks from the pinned OSWorld revision. Original task JSON and grader
source provenance are retained. The original scorers run on the agent's saved
file, with separate content guards and a clustered/stacked chart guard. All 72
spending, policy, admission and real-file grader checks pass under Python 3.12;
TypeScript validation passes. These checks validate the evaluator, not desktop
agent success. Slide content checks do not certify every unrelated visual detail.
The decimal-display candidate needed an unported display export and was replaced;
the transpose candidate explicitly needed clipboard use, excluded by this local
profile, and was replaced with split fields. Both decisions preceded expanded
agent outcomes; the deferred candidates remain in scratch provenance.

All 40 task assets pass their SHA-256 pins. The downloader restored one deliberately
missing asset from its original URL, verified it, and removed its temporary file;
large new assets are fetched in CI instead of committed. Linux CI now uses the
combined Python 3.12 grader dependencies. The earlier Python 3.14 pandas crash
is not evidence of an SDK failure.

All 15 new task files passed actual isolated app setup and teardown. Every owned
process was alive immediately before normal quit, and every scratch profile was
removed. Results and hashes are in `evals/runs/expanded-setup-validation.json`.
VS Code uses a separately downloaded, SHA-verified and signature-verified stable
app, preserving the user's Insiders installation. Its initial fingerprint probe
incorrectly assumed an executable named Electron and failed before app launch;
reading CFBundleExecutable fixed it. The later Calc, Impress and VS Code setups
passed. No driver binary or permission identity changed. A paired 20-task agent
campaign remains pending on one frozen revision.

**SET-039 — retain the intermittent Linux browser-open failure (2026-09-07):**
SDK CI run 34181998282 failed TEXT-B01 while opening Google Chrome, before the
Unicode assertion. The wrapper reported no inner driver error, and the retained
trace contained no opened target. Driver X/DBus disconnect messages occur after
the test failure and do not establish the cause. Local video extraction could
not decode the retained recording; its temporary compiler cache was removed.
The subsequent unchanged-SDK run 34182947879 passed, as did its accompanying
parity-harness and computer-use checks. This is unresolved intermittent setup
failure evidence, not a demonstrated fix or a macOS parity result.

**SET-040 — rebind an existing app variable during recovery (2026-09-07):**
The first frozen 20-task campaign passed both heading arms, then stopped on
OpenSky lowercase: 7 admitted calls, 75.02s, invalid evaluator interruption.
The agent refreshed its authorized LibreOffice app with `app = await
cua.getApp(...)`. The earlier alias fix allowed a new binding but the assignment
branch still prohibited all app reassignments. It now permits an existing app
binding to receive only an authorized getApp result or another scoped app alias.
Old data bindings still cannot acquire app authority, and unrelated apps/internal
objects remain refused. All 21 focused policy/admission checks and TypeScript
validation pass. Static replay admits all 20 cells from the three attempts,
including the previously rejected one; it does not rerun the desktop.

All three owned LibreOffice processes stayed alive until normal cleanup, quit
normally and had scratch files removed. The interrupted usage was audited and
settled against terminal events; the cumulative estimate is $9.7611836, with no
outstanding reservation. The original invalid arm remains invalid. The full
campaign will restart at a new revision and in a new directory; no partial
campaign is presented as a complete frozen score.

The invalid lowercase arm also retains two real driver refusals of a freshly
observed Format menu index: the addressed element could not be proven to belong
to the document window. A fresh observation did not repair that action. This is
pending SDK/driver diagnosis, separate from the evaluator rebinding fix.

**SET-041 — let screenshot URL mistakes reach native runtime errors (2026-09-07):**
`campaign-full-2` completed seven paired tasks (both interfaces passed heading
alignment and failed the other six), plus OpenSky freeze-headers (failure).
Native freeze-headers was interrupted after 4 admitted calls/44.74s because it
passed the real returned screenshot URL directly to `fs.readFile`. The policy
required fileURLToPath; it should have allowed the native filesystem's ordinary
URL-string error and subsequent agent recovery. It now tracks direct returned
URLs, converted paths, URL objects and their aliases as the same screenshot
source. An optional encoding is supported, while write-capable file flags,
arbitrary paths, fabricated state and stale authority after errors remain refused.
All 23 policy/admission checks and TypeScript validation pass. Static replay
admits all 176 recorded cells from the 16 attempts, including the rejected read;
this is compatibility evidence, not a fresh GUI run. Earlier native screenshot
reads with namespace/named aliases executed successfully in the Calc formulas
arm, preserving actual reference-backend evidence beyond policy-only checks.

All 16 LibreOffice processes were alive before teardown. Every process exited
and every temporary profile was removed; some unsaved attempts required the
verified disposable-process SIGTERM fallback. No unexpected app exit occurred.
Native's interrupted usage was audited and settled; the cumulative estimate is
$14.469488, with no reservations outstanding. The failed campaign remains intact
and incomplete. Its original native freeze-headers arm stays invalid.

The next campaign retains all 20 frozen task IDs and rotates their order by
eight places to exercise previously unreached Calc, Impress and VS Code tasks
first. The even rotation preserves which backend runs first for each task. No
task, saved-file requirement or prior failure is removed. Only a complete new
campaign at one revision can become the frozen 20-task baseline. The repeated
menu-target refusals, slow/timeout-prone text selection and app-query errors
remain production follow-ups; this policy change does not fix them.

**SET-042 — continue frozen work after pre-model accounting stops (2026-09-08):**
The e73a1a8 full campaign stopped when a timed-out OpenSky call lacked a final
completion receipt. Operator continuations retained prior scored arms by hashed
reference, preserved the blocked pre-model attempt, and checked identical
code/assets/driver/app/native/model runtime fingerprints before every new arm.
The unchanged campaign reached 20 scored LibreOffice arms (10 pairs, neither
interface passed), then hit separate VS Code setup/policy problems. This remains
an incomplete baseline, not 20-task parity. All owned apps were alive before
cleanup, exited, and had scratch removed; no unexpected LibreOffice quit was
observed. Unsaved work sometimes required the exact disposable-PID SIGTERM
fallback. Original campaign summaries and all failed outcomes remain intact.

Four interrupted runs whose final accounting could not be certified were
reconciled by counting their entire $5 reservation, with observed tokens retained
and explicitly marked uncertified. No token counts were invented. The current
conservative checkpoint total is $42.8433996, not a subscription bill; no held
reservation remains. Per-run `usage-audit.json` records the evidence. The operator
continuations live under `evals/runs/campaign-full-3-continuation-{1,2,3}`.

**SET-043 — validate reference discovery, not only app launch (2026-09-08):**
Native VS Code discovery rejected the bundle identifier because six installed
copies shared it. The runner classified that first attempt as a valid task
failure, but audit identifies a fixture limitation: the prompt only supplied the
ambiguous selector. Do not include it in scored parity pairs. A no-agent call
through the original native REPL successfully observed the owned installation
using its absolute app path. Both agents now receive that exact selector and the
scope/consent maps authorize only the known owned installation and its aliases.
OpenSky's corresponding live path probe failed because driver app inventory
omitted the running bundle path and `launch_app` rejected `launch_path`. This is
a production driver/SDK gap, not proof the harness path change is sufficient.
Evidence: `evals/runs/vscode-path-readiness-1`; both processes exited normally and
scratch was removed. Fixed-driver public-SDK acceptance remains pending.

The OpenSky editor arm also stopped on an invented
`app.getElementByIndex(8).press()` chain. The scope parser now admits straight-line
call chains rooted in the bound public app so they reach real runtime errors.
Arbitrary property traversal, other apps, code generation and callbacks remain
refused. All 19 focused policy checks and TypeScript validation passed; actual
REPL error/recovery acceptance is pending the driver path fix. The original
interrupted arm remains invalid. No new agent campaign has started after these
changes.

**SET-044 — retain slow-call and unconfirmed-write experience (2026-09-08):**
The live name-splitting OpenSky arm timed out a batch of setValue calls at the
60-second cell limit. Subsequent observations returned a poisoned-evaluator
error while the appended message still claimed bindings were usable. Driver
set_value can return an unverified receipt that the SDK currently discards.
Fresh menu actions repeatedly failed exact-window ancestry checks, and some
XLSX saves did not dismiss format confirmation. These are pending production
follow-ups, separate from the scope parser. The matching native arms also had
input/selection failures and sometimes incorrect shortcut choices. Failure of
both interfaces is low task success, not proof of useful parity.

**SET-045 — arbitrary task cutoffs obscured feasibility (2026-09-08):**
The current full campaign's 20 valid attempts include 9 call-cap cutoffs,
5 four-minute timeouts, and 6 failures that ended before those limits. Native
was 6/1/3 and OpenSky 3/4/3 respectively. Earlier smoke passed 1/2 for each;
five-task readiness passed native 2/5 and OpenSky 1/5 across revisions. The
partial full campaign is not evidence that either interface fails every task,
nor that their useful task performance is equal.

At the user's request, new evaluations default to `native-compaction-v1`:
no whole-task deadline, no tool-call cap, and the real Codex app-server's native
context compaction. The harness leaves compaction configuration unchanged and
records completed `contextCompaction` events. It does not summarize context or
restart the agent. Profiles are written into run/campaign artifacts; old
`fixed-v1` results and cutoffs are preserved, not rescored as unlimited runs.
Startup/teardown timeouts and backend-local tool behavior are distinct from
whole-task duration. The existing dollar reservations, estimate safety threshold
and $50 review checkpoints still apply. Explicit dispatch arming now distinguishes
an uncapped active run from startup awaiting its spending reservation.
Focused admission/policy/budget checks and TypeScript validation pass; a live
uncapped completion and actual compaction event remain to be observed.

Stable candidate signing also progressed: the existing Developer ID key returned
`errSecInternalComponent`, but the existing driver-specific local certificate
signed the staged candidate successfully. Verification against the real macOS
trust store passes and its designated requirement uses the certificate leaf
rather than the executable hash. Sandboxed verification misleadingly reported
an untrusted certificate. No key, certificate, trust setting or TCC grant was
created or changed. The installed ad-hoc driver remains untouched. Default-socket
permission queries still describe that older daemon; they do not prove the new
candidate's permissions or live behavior. Candidate validation must use an
isolated socket and confirm the returned executable identity.

The first live `native-compaction-v1` attempt is
`evals/runs/uncapped-validation-native-1`: native Calc validation continued for
50 admitted calls and 500.906 seconds, proving it crossed both historical task
cutoffs. The saved-file grader did not pass. The existing $2.50 per-run estimate
guard interrupted it, so it is excluded from completed task scores. No context
compaction occurred; the reported context remained below the model's window.
Its final usage follows all completed items with no active items and a matching
terminal turn. `usage-audit.json` records that evidence and the $2.5443032
estimate; the ledger was settled to $45.3877028 with no reservation remaining.
The owned LibreOffice process exited and scratch was removed. Calls 36/37/49
show native `AXError.notImplemented`, an invalid element ID after a failed
action, and unsupported `PageUp` respectively. More task time alone did not
establish reliable dialog interaction. Direct non-agent diagnosis is next.

The staged candidate's temporary `OpenSkyDriverCandidate.app` name failed the
driver's literal bundle-path recognition and triggered an unnecessary
responsibility re-exec. Moving it to a separate directory as `OpenSkyDriver.app`
restored daemon attribution. An explicit-socket `check_permissions` call then
confirmed that the signed candidate itself has neither TCC grant. The convenience
`permissions status` command ignores its socket argument and kept reporting the
older default daemon; that diagnostic bug remains pending. Both temporary daemon
launches were stopped and their exact process exits verified. No permission
change was requested. The original permissioned driver remains running.

**SET-046 — native dialog receipts need observable verification (2026-09-08):**
The non-agent `evals/runs/native-validation-dialog-probe-1` diagnostic drove a
real disposable Calc workbook through the native public API in 20 REPL cells.
Fresh Error Alert tab clicks returned success without switching tabs; a
screenshot-grounded coordinate click returned `AXError.notImplemented`.
Independent fixture inspection confirmed LibreOffice was foreground. An Allow
popup click also made no visible change, but keyboard Down then `l` selected
List. `set_value` on the Entries field returned success while a subsequent
screenshot showed it blank. `type_text` inserted the three entries visibly.
Clicking OK, pressing Command-S and choosing Excel format saved the workbook.
Independent openpyxl inspection verified A1 list validation with formula
`"Pass,Fail,Held"`; `saved-outcome.json` and `saved-diagnostic.xlsx` retain proof.
This is a successful native interaction primitive, not completion of the
OSWorld task requiring the D-column range. No model ran or spend was added.
LibreOffice quit cooperatively, its exact process exit was verified, and the
temporary document/profile were removed. No native service fix is claimed.

**SET-047 — configured binary was not proof of the connected daemon (2026-09-08):**
The evaluator fingerprinted `OPENSKY_DRIVER_BINARY`, but did not forward an
explicit socket into its agent MCP configuration. The driver's convenience
`permissions status` also ignored its socket option. A newly configured CLI
could therefore operate the old daemon while reports named the new binary.
The macOS evaluator and app-installation SDK fixture now call read-only
`check_permissions` through the selected socket before app setup, require the
daemon's own executable path to match the configured binary, and require both
TCC grants. The MCP adapter repeats the check at startup. Receipts are retained
as `driver-runtime.json`; no automatic start, grant or fallback is allowed.
The older capability-preflight entry point now also uses the uncapped profile.

`evals/runs/driver-runtime-identity-probe-1` exercised real daemons: the matching
permissioned old daemon passed, new CLI/default old daemon was rejected for
identity mismatch, and exact isolated candidate was rejected for missing grants.
Three cases completed in 348 ms with no model calls or GUI actions. Candidate
PID 5521 exited after explicit-socket stop; original PID 94446 remained running.
E2E and evaluator TypeScript checks passed. This proves selection gating, not
the candidate's app-path fix. Verification compares paths and is macOS-specific;
it cannot identify old bytes already loaded after an in-place binary update.

**SET-048 — driver PR ordinary CI is not green (2026-09-08):**
Read-only inspection of driver PR #2 at `05624b9bc` found failed contract,
generated-binding, release-metadata and documentation jobs. Logs are retained
locally under `work/driver-*-ci-failures.log`. Contract fixtures still expect
the upstream `cua-driver` CLI/MCP name, and the exact MCP tool roster omits
`browser_key` and `close_window`. Python UniFFI generated files are stale.
Release validation cannot parse the fork's rewritten Windows installer.
The documentation job fails to link duplicate `CoreMediaBridge` Swift symbols
from apple_cf and screencapturekit. These checks/fixtures and installer were
unchanged by the current three-file app-path PR. They remain fork maintenance
and release blockers; successful local focused checks do not override them.

Driver repair commit `33283a34c` explicitly adapts the two fork identity fields,
adds the missing tools and output-schema counts, and updates ScreenCaptureKit
to the published 8.0.1 Swift module-namespace fix. Local build succeeded in
20.84 seconds without duplicate Swift symbols. Four protocol checks passed in
0.86 seconds using the signed 05624b9bc candidate for daemon fixtures; the
installed candidate was not replaced. Exact metadata matched 58 tools / 34
output schemas. Two unbundled startup attempts failed before a socket appeared;
the canonical signed path worked. All test daemons exited, original driver
preserved, no model spend. `evals/runs/driver-ci-repair-1` records evidence and
these scope limits. Release/docs/contract CI is running on the new commit;
generated bindings, installer release checks and real GUI acceptance remain
pending. Do not treat the older signed candidate's protocol result as capture
or recording acceptance for the upgraded dependency.

The 33283a34c CI run completed with all Linux/macOS/Windows portable protocol
jobs and pinned-client MCP discovery passing. The macOS release link passed in
6m 10s, then reference documentation drift failed its job. Generated UniFFI
bindings remained stale. Follow-up e288372f7 regenerates CLI/MCP reference docs,
lets explicit prebuilt binaries avoid an unrelated docs rebuild, and explicitly
selects source-build metadata validation while retaining historical baked-release
checks as a separate mode. Fourteen version/stamping tests (including source
package-drift rejection), five generator tests and the real-binary docs drift
check passed locally. CI retains generated binding candidates and checkout
commit provenance while still failing on any generated-file drift. Artifact
review/application and remaining legacy installer-wiring tests are pending.
No model or GUI evaluation ran; no task-success score is inferred from these
protocol/build checks. The signed candidate and original driver are unchanged.

**SET-049 — timeout recovery advice contradicted the evaluator state (2026-09-08):**
A strict REPL timeout permanently prevents further cells in that evaluator, but
the tool response said earlier bindings remained available and encouraged retries.
AsyncReplError now exposes evaluatorUsable; the tool reports that a timed-out
session cannot accept more cells. This does not reset, recover, or cancel the
underlying driver operation. In-flight bridge traces now remain pending with no
invented duration until dispatch finishes, and returned traces are snapshots.
Native Codex context compaction and uncapped task duration/call count are unchanged.

Two real evaluator Vitest scenarios passed: ordinary errors preserve bindings;
timeouts reject subsequent cells. SDK build and E2E type checking passed.
The default 60-second public tool-wrapper diagnostic in
`evals/runs/repl-timeout-experience-1` passed its timeout-message and next-cell
assertions after 60,004 ms, with no model, GUI apps, or driver actions. Its teardown
failed trying to close an owned session against an unavailable desktop helper;
the process exited and the parent removed the temporary directory. This is a
partial diagnostic success with a recorded teardown failure, not a clean GUI run.
Delayed real-driver trace acceptance and long-action recovery remain pending.

**SET-050 — generated SDK close-window bindings lagged the driver (2026-09-08):**

CI on e288372f7 passed generated documentation, source release metadata, all
three portable protocol jobs, and pinned-client discovery. Generated bindings
were still stale. Reviewed artifact 10046235837 from run 34201382166, verified
archive SHA-256 b1914915ecb4ed08dd9c25f72bfc003e878506580a2fc6a58f19d5819c5a3bc5,
and confirmed checkout 6fb5f2625505a9c8ec74ab5d9013f32eccd650be has the same
source tree as e288372f7 (80f1188cc865395b9d496efc77101a998bb6e711). Applied only
owned generated files: Python and TypeScript close_window bindings/checksums.
Handwritten node-runtime.ts was not copied. Python syntax passed; regeneration,
TypeScript/native SDK execution and freshness acceptance await the next CI run.

Four installer guidance checks now assert OpenSky's actual identity, home, SDK
link and doctor command; all four pass. The Linux missing-daemon test now expects
the OpenSky name while retaining the failure requirement. A real compiled CLI
probe against an absent private socket returned the required failure and exact
message; its process exited and temporary directory was removed. No GUI apps
opened and no model calls occurred. Remaining installer/channel/telemetry wiring
failures and Windows history-uninstall validation are unresolved; do not remove
meaningful lifecycle or privacy checks simply because a wrapper changed.

Evidence: `evals/runs/driver-ci-repair-1/uniffi-artifact-review.json` and
`missing-daemon-probe.json`. These are build/protocol checks, not task parity
or native window-closing acceptance.

**SET-051 — Windows source uninstall discarded encrypted history (2026-09-08):**
The Windows source uninstaller deleted its whole runtime directory, including
Computer History, while the retained upstream purge contract was tested against
the new delegating wrapper. The implementation now preserves history by default
and forwards explicit -Purge to the exact installed native helper before runtime
removal. Missing/failed helpers abort; shell cleanup never recursively removes
the history subtree. Windows CI will check parsing, ordering/refusal behavior
and public ValidateOnly preserve/purge modes. Full lifecycle acceptance remains
pending; no uninstaller was run on the user's Mac.

Seven legacy download-specific checks were explicitly retargeted to the retained
upstream downloader; their substantive assertions remain. Both affected Python
modules passed 55 tests in 0.16 s. These are historical wiring checks, not source
installation acceptance. Public Unix installer help passed without installation.
A broader local run initially stopped at collection because isolated test Python
lacked jsonschema; this is an environment error, not a product failure.

A prompt:false permission recheck at the exact signed candidate path returned
Accessibility=false and Screen Recording=false. Candidate PID 96454 exited after
explicit-socket stop, its socket was removed, and no GUI test app opened. No
permissions were requested and no model spend was added. Evidence is retained in
`evals/runs/candidate-permission-recheck-1`. The candidate GUI gate is still closed.

After installing the CI-declared jsonschema/toml dependencies in the isolated
driver test environment, the full script suite passed 248 tests and 21 subtests
in 3.96 s. Workflow YAML parsed. Windows PowerShell execution remains assigned
to CI; these local results do not prove Windows uninstall behavior.

**SET-052 — fake Python daemons rejected the real SDK contract (2026-09-08):**
CI cc1140127 passed generated binding freshness, Rust SDK/contract tests,
packaging helpers and external C ABI validation. The Python loader ran four
tests in 0.440 s with two errors: fake daemons advertised contract 0.7.0, which
the actual SDK correctly rejected against 0.7.0-opensky.1. Their unfinished
fixture thread/child prevented process exit until the 15-minute job limit
canceled the run; the runner reaped an orphan Python process. It is not an
accepted SDK run, and increasing time alone would not repair those failures.

Replaced the two fabricated socket/process backends with the real built driver.
Fixture-owned EmbeddedCuaDriverHost startup/cleanup now supports actual metadata,
tool discovery, typed session start/state/end and host/client shutdown scenarios.
The existing in-process runtime scenario also registers cleanup before assertions.
No captured internal request assertions or fabricated action results remain in
this loader file. Python exports now include all three close-window contract
types. CI explicitly builds the real executable and allows 30 minutes for the
combined native build/test job; this is independent of uncapped agent runs.
Python syntax and workflow YAML passed. Real loader execution on this candidate
is pending CI, as are TypeScript native SDK tests and Windows uninstall execution.


**SET-053 — native document fixture ownership and stale app discovery (2026-09-08):**
The first Unicode selection retry prelaunched TextEdit and then called SDK
open_target, which intentionally creates another macOS app instance. This was
fixture composition error. Neither the failed editor lookup nor its cleanup
failure is selection acceptance. After bounded ownership verification, both
owned processes exited and the unchanged temporary document was removed.
Native reference inspection during recovery returned after roughly five hours;
the cause of that delay is unknown. Recovery used the bounded lifecycle helper.
Evidence: native-selection-unicode-1, including recovery-cleanup.json.

The fixture now opens its document in one Launch Services operation and attaches
the SDK without auto-launch. Retry 2 was blocked by a locked desktop before any
app launch; scratch cleanup passed. Retry 3 opened visible TextEdit PID 48904,
but the public SDK selected PID 58643. After cleanup, the original daemon still
listed 58643 as running while ps confirmed it absent. Both driver permissions
were true. Selection was never attempted. Owned app exit and file removal passed.
Evidence: native-selection-unicode-2 and native-selection-unicode-3, including
sdk-initial.txt, fixture-readiness.json and driver-textedit-after-cleanup.json.

The no-overlay daemon joined its server thread instead of running AppKit's main
loop; NSWorkspace application properties stopped refreshing. A bare CFRunLoop
repair failed the live launch probe (native-app-discovery-1); no UI/process/file
was left behind. Sharing the existing accessory NSApplication loop with the
no-overlay mode passed real public-SDK discovery after launch and after quit
(native-app-discovery-2). This creates no overlay or Dock icon. It is a macOS
repair; no new Windows/Linux behavior is claimed.

Permanent Vitest APP-N01/02 then passed (16.29 s) against a temporary signed
build of driver fa11d162c plus the main-loop diff. The same daemon served all
observations. Fixtures launch/quit a real TextEdit document; assertions use only
public SDK isRunning outcomes. Inventory does not need AX/screen grants; this
fixture verifies exact daemon identity without requesting or requiring those
grants. Input/capture evaluation gates still require both by default. The
explicit requiredPermissions field distinguishes these evidence scopes.
All owned apps, scratch documents, private daemon/socket and temporary bundle
were cleaned up. Evidence: native-app-discovery-e2e-1. SDK E2E typecheck passed.
The final save diagnostic now preserves refusal evidence without masking the
original test error; independent process-exit proof still controls file removal.
Unicode selection and final candidate GUI acceptance remain pending. No model
calls or model spending occurred in these attempts.

**SET-054 — real SDK CI completed; Hermes rename fixture repaired (2026-09-08):**
Driver fa11d162c CI 34205193943 passed all portable contract jobs, pinned MCP
discovery, generated binding freshness, Rust SDK, external C ABI, real Python
loader, TypeScript native SDK and packaging checks. Windows unit CI 34205193777
passed, including uninstall parsing/order and public ValidateOnly preserve/purge
checks. These supersede the pending execution statements in SET-051/052, but do
not establish GUI parity or complete Windows uninstall/reinstall acceptance.

Linux 34205193892 and Nix 34205193824 failed because the Hermes CLI fixture
still staged and expected skills/cua-driver after the public skill became
opensky-driver. Corrected those two fixture paths; preserved CUA_DRIVER_RS_HOME,
which the implementation still uses. The real CLI test passed locally (one test,
0.72 s after compilation). No desktop apps or model calls were involved.
The next CI candidate must verify the full Linux/Nix jobs.


**SET-055 — Unicode selection overshot the requested text (2026-09-08):**
To isolate SDK behavior without another permission grant, started a private
instance of the unchanged, already-authorized aa31c70ee driver with its default
AppKit event loop/overlay enabled. The original daemon remained untouched.
Retry 4 observed the correct TextEdit AXTextArea, but nativeEditorIndex rejected
the SDK's leading bullet. Accept both current bullet and legacy plain index
lines. This was a fixture parser error, not a selection failure.

Retry 5 then executed selection and saved `two nechosen` instead of
`two chosen.` followed by the original newline. The SDK converted UTF-16 offsets
directly into Right-arrow presses, overshooting by two positions after two
emoji. On macOS, translate the match boundaries into composed-character steps
using Intl.Segmenter. Refuse a match splitting a grapheme before sending input.
Windows/Linux cursor logic remains unchanged; no native behavior there is
inferred from this macOS result.

Retry 6 passed the exact real saved-file assertion in 47.58 s. The same original
driver and document input were used before/after the SDK change. All test app,
file, private daemon and socket cleanup passed. Evidence:
`evals/runs/native-selection-unicode-4`, `-5`, and `-6`. This proves this emoji
selection example; it does not certify every macOS control or the latest driver
candidate, whose signing identity still lacks TCC grants. Atomic native range
selection and its latency are still open: this correct short edit remains slow.
The first broad SDK regression attempt was blocked by sandbox EPERM binding the
existing local REPL test server; the authorized rerun is recorded separately.
No model calls or spending occurred.

**SET-056 — historical campaign failures obscured the stop reasons (2026-09-08):**
The status canvas kept showing generic Failed labels for the old bounded profile.
The audited partial campaign contains ten valid task pairs: 14 of their 20 arms
hit the old deadline/call budget; six finished but failed saved-file checks.
Nine tasks were not run and one pair is excluded for setup/policy problems.
The canvas now labels old-limit cutoffs distinctly and calls the table historical
and partial. Original scores remain unchanged: a cutoff with a failed saved-file
check still failed under that old profile. No uncapped campaign or new agent
success is inferred from today’s SDK/driver regressions. This is presentation
clarification backed by the summary and audit, not a score reclassification.


SET-055 validation completion: cursor-before and cursor-after each passed their
real saved-file assertion (40.00 s and 47.24 s; 87.48 s suite total). Evidence:
`evals/runs/native-selection-cursor-1`. Both exact owned TextEdit processes quit
cooperatively, scratch files were removed, and the private daemon/socket exited.
The authorized broad SDK suite passed 339/339 tests in 10.20 s; these existing
unit/contract checks are separate from the three real saved-file cases.
SDK build passed. No agent evaluation was dispatched and the spending limit
remains $50: the user's status question did not approve an increase.

SET-054 CI follow-up: ac1352062 passed Linux unit (34236425365), Windows unit
(34236425453), full contract/native SDK (34236425419), scripts, docs, formatting
and release metadata jobs. Nix 34236425382 was still running at this update.
The draft PR remains unready pending the canonical desktop matrix and other
explicit native acceptance gaps.


**SET-057 — Impress raw-reference grading rejects neutral LibreOffice exports (2026-09-08):**
A closer audit of the six historical attempts without a recorded task-level
cutoff found four agent-reported blockers and two claimed completions. Thus
SET-056's "six completed-but-incorrect" wording was too broad. One of those four
stopped at exactly 20 calls citing the limit, although no denied call was logged;
another OpenSky evaluator became unusable after a per-cell timeout. The raw
summary records are unchanged. Reports alone are not proof of tool root causes.

Both claimed Impress completions first failed upstream slides.py line 294,
where a raw background representation difference returns zero. The saved image
was moved from x=628560 to x=6028560, above the task's x=4320000 threshold, and
slide text was unchanged. The duplicated-slide artifact independently had the
wrong text on slide 25, so it remains a task failure regardless of background.
Read-only evidence: `evals/runs/historical-failure-audit-1`.

A production LibreOffice 26.8.0.3 headless no-edit export scored zero under the
neutral comparison while the source compared with itself scored one. No task
input or GUI action was used. This establishes export sensitivity, not proof
that every detected representation change is visually irrelevant. The raw image
attempt also differed in inherited alignment representation; simply disabling
background checks still failed and was not adopted.

Added `audit_impress_export.py` to reproduce this before future campaigns.
It verifies pinned sources, exports only reference/input copies with disposable
profiles, records the exporter identity and file hashes, and applies the same
original grader options to both raw and exported references. The agent artifact
is read-only and hash-checked. `score_extended` accepts an explicit alternate
reference root for this diagnostic; normal campaign scoring still uses original
references. Neither historical scores nor the primary campaign metric changed.

The image audit rejects an unchanged image under both reference forms. The
saved moved image passes against the exported reference with all task checks
retained, while its raw upstream score remains zero. The slide-order audit still
rejects the incorrectly duplicated presentation and the unchanged input. Every
headless exporter exited, and temporary profiles were removed. Evidence:
`impress-reference-port-image-1` and `impress-reference-port-slides-1`.
These diagnostics are not a fresh agent campaign or full reference-port
certification. Before adopting exported references, validate every affected task
and preservation guard, pin the generated reference set plus exporter identity
in the campaign plan/fingerprint, and report raw and adapted outcomes separately.
No GUI apps were opened and no model spend occurred.

SET-057 validation: the unchanged primary scorer passed all 47 existing Writer
and expanded saved-file regressions in 22.96 s. These fixture-artifact checks are
separate from the real LibreOffice export diagnostics. Driver Nix 34236425382
completed successfully on ac1352062; all ordinary PR CI gates now pass. This
does not replace the canonical native desktop matrix or close the grading port.

**SET-058 — Exported references alone reject a task-preserving slide duplication (2026-09-08):**
Added real saved-file grader acceptance controls for all five Impress tasks:
completed examples independently built from the pinned inputs, unchanged inputs,
incorrect edits, unrelated text damage and unrelated background-color damage.
Every specimen is exported by production LibreOffice using a disposable profile.
These are grader tests, not GUI or agent acceptance evidence.

The first run passed table-heading and font-size controls. Two fixtures assumed
slide 1 contained text and failed during setup; they now locate existing text
across the deck. Their corrected green-background and image-placement controls
passed. Duplicate-slide completion reached grading but failed because the gold
deck introduces extra empty text shapes on slides 5 and 7 and removes a newline
on slide 21. The independently constructed completion preserves the input there.
Thus normalizing both references and outputs through the same exporter does not
make this gold reference consistent with the requested task.

The explicit diagnostic policy `task-preserving-export-v1` derives only this
task's reference from the original pinned input plus copies of its final two
slides, in A,B order. It retains all upstream comparison options. Its reference
builder uses presentation parts; the independent completion fixture copies ZIP
package parts and relationships. The remaining four tasks use exported upstream
references. Audit receipts name the policy and record input, derived reference,
exported file and exporter hashes. Default audit policy and campaign scoring
continue to use upstream references; historical results are not rewritten.

Evidence: `evals/runs/impress-export-controls-1` (initial failures),
`impress-export-controls-2` (corrected two fixtures),
`impress-export-controls-3` (duplicate reference adaptation), and
`impress-export-controls-4` (combined controls and existing grader regression run).
See `docs/impress-grading-validation.md` for invocation and scope. Admission still
requires a frozen reference set and explicit campaign profile integration. The
upstream exact-green requirement and incomplete visual-preservation coverage
remain limitations; no benchmark success or model spending is claimed here.

SET-058 validation: the combined run passed 52/52 tests in 83.09 seconds: five
real-export acceptance cases and all 47 existing saved-file regressions. Each
Impress case accepted its independently constructed completion and rejected all
four negative controls (unchanged, incorrect, text damage, formatting damage).
All 32 exporter receipts verify process-group exit and temporary-profile removal.
E2E TypeScript checks and diff whitespace checks passed. No GUI windows or agent
model calls were used. Campaign profile integration remains pending.

**SET-059 — Campaign admission did not bind validated grading references (2026-09-08):**
The SET-058 controls demonstrated success/failure discrimination, but the
controller still dispatched using raw references and had no explicit scoring
identity across arms or ramp stages. Added profile preparation that regrades
all 25 control files, checks their source/export hashes and cleanup receipts,
verifies original asset pins, and freezes the seven Impress reference files,
grader sources, task definitions and production LibreOffice identity.

New campaigns require `OPENSKY_EVAL_SCORING_PROFILE`. They retain their own
reference copies, write policy/profile/reference hashes into the plan and
environment records, reverify before each arm, and pass the admitted digest to
the runner. The runner checks before app setup or model dispatch; the read-only
scorer checks again after completion. Reference/exporter/source changes refuse
admission or invalidate scoring instead of becoming task failures. Prior ramp
stages must use the same scoring and task-limit profiles. Original and adapted
arm outcomes and aggregate raw counts are separately retained. Scoring without
a profile and historical result files are unchanged.

Validation: `scoring-profile-2/profile.json` froze all 25 controls with profile
digest `916e5d6bf07648a43a6d5cb2f3db29c3ab284caeda79a3918a924c649d95663c`.
Twelve real saved-file/profile/controller acceptance cases plus 47 existing
grader and nine admission checks passed, 68/68 in 30.79 seconds. Refusal cases
cover changed/missing/incomplete references, mismatched source pins/exporter,
and post-admission profile changes. The controller refused before creating a
campaign; retained campaign copies survived preparation-file changes. The
read-only scorer reported raw image failure and adapted success without changing
the specimen, and preserved Writer scoring. E2E and explicit controller/runner
TypeScript checks passed. Evidence logs accompany the frozen profile directory.

No model dispatch or GUI launch occurred, and test scratch directories were
removed. This closes the grading configuration gap, not native GUI acceptance
or the new smoke baseline. Pending candidate driver acceptance and the next
spending authorization remain separate requirements.

**SET-060 — Exact candidate staged; macOS permission and spending gates remain (2026-09-08):**
With frozen scoring profile 916e5d6b, the first smoke task's real LibreOffice
setup passed. The expected document became visible, before/after desktop checks
passed, the owned app quit cooperatively and all fixture scratch files were
removed. `validEvaluation:false` is intentional for the setup-only backend; no
model was dispatched or task score produced. Evidence:
`evals/runs/frozen-scoring-setup-1`.

The previously staged candidate and cached debug binary reported `source:null`.
Built the clean driver commit ac13520622d2cb346a0f03c53b73a87980fe6661 with its
source SHA embedded, then staged it at the existing `outputs/OpenSkyDriver.app`
workspace path. The first build was refused by the filesystem sandbox at Swift's
normal compiler cache; the authorized retry completed in 17.54 seconds. No source
change was required. Stable certificate leaf DA664D710A80BF1B995AA4575B7163C9A73C23CB
and the entire designated requirement match the previous staged bundle exactly.
Strict signature verification passed. Binary SHA-256 is
`00e9b7d11b2701c1f6c73af92b3abc95cce5fdab3853dabed49ba80de2963ba4`.
Staging copies were removed and the original permissioned driver was unchanged.
Evidence: `evals/runs/driver-candidate-ac135-staged-1`.

Both public SDK launch/quit discovery tests passed against this exact stamped
candidate in 16.18 seconds. Owned TextEdit fixtures, private daemon and socket
were cleaned up. This verifies inventory freshness, not Accessibility input or
screen capture. A no-prompt permission query attributed to the candidate daemon
still returned Accessibility false and Screen Recording false. No permission
prompt or TCC modification was performed. Evidence:
`evals/runs/native-app-discovery-e2e-2`.

The spending ledger remains at $45.3877028 conservative accounting, zero reserved,
and $50 approved. No new agent run can reserve its required $5. Resuming matched
Terra smoke runs requires the next spending approval and GUI permissions for
the stable-signed candidate. These are user gates, not failed benchmark tasks.

**SET-061 — Fresh macOS results and remote Linux priority (2026-09-08):**
The user approved the next cumulative spending checkpoint at $100 and granted
the exact signed ac1352062 candidate both GUI permissions. Frozen smoke profile
916e5d6b completed two valid pairs: native 2/2 and OpenSky 1/2. The heading failure
left a Word-format confirmation visible; the saved DOCX lacked the requested
alignment despite the agent claiming completion. This is an actual saved-file
failure, not a repaired or inferred pass. Modal observation/input correlation
requires investigation. Evidence: `evals/runs/campaign-frozen-smoke-1`.

The five-task stage completed three valid pairs (native 2/3; OpenSky 1/3): both
passed lowercase, native alone passed heading alignment, and both failed the
third formatting task. Task four stopped before model dispatch because the
private driver was no longer running. Its missing environment fingerprint is
an infrastructure exclusion, not task failure. All six owned app fixtures and
documents were cleaned up. The private daemon had exited but left a stale socket;
a recovery check verified connection refusal and removed only that socket.
Evidence: `evals/runs/campaign-frozen-five-1` and its `-owner` cleanup receipts.

The user now prioritizes Linux on remote machines. GitHub SDK experience tests
pin the current driver ac1352062 and default to two existing real workflows:
Unicode observation and clicking through to a late page result. Explicit five
and full experience stages remain available; these are SDK behavior checks,
not the 20-task agent campaign. No model key is exposed to these jobs. A separate
job inspects the official Linux desktop distribution for the genuine native
runtime and attempts public screenshot capture if present. Its output is an
availability check, never a parity score. Native runtime availability, Linux
OSWorld setup/reset/scoring, and matched Terra runs remain unverified. The
download is hashed for provenance; matched campaigns must pin the artifact
before use. No Linux acceptance is claimed until CI evidence is reviewed.

**SET-062 — First remote Linux smoke isolates startup and probe issues (2026-09-08):**
GitHub run 34268803939 built the stamped ac1352062 Linux driver. FRESH-B01
passed in 11.91 seconds, with a real Chrome click and first post-completion
observation. TEXT-B01 failed during browser creation in 21.95 seconds, before
the Unicode assertion; it is not evidence of corrupt text. The typed browser
route failure was being swallowed and followed by an unrelated native launch,
ending in `Failed to open target`. Preserve `browser_route_unavailable` errors
after exact-session cleanup instead of attempting that fallback. The underlying
startup cause still needs a real rerun. Evidence: `evals/runs/linux-sdk-smoke-1`.

The official Linux package (26.901.51231, SHA-256
62580188d87c3d3a9369dab7c73b42a8a32518d4df8a2d5bae6466ddeac5c05e)
does ship `@oai/sky` and its Linux binary. The availability probe incorrectly
counted CLI aliases and the adjacent CUA package as independent candidates;
select the binary owned by the discovered `@oai/sky` package. Public screenshot
capture remains pending. Evidence: `evals/runs/linux-native-availability-1`.

Companion harness CI exposed inconsistent inferred success/error metadata in
the REPL adapter: successful results omitted `evaluatorUsable`, narrowing the
generic result type. Success now explicitly reports that the evaluator remains
usable. Local E2E and harness TypeScript checks and six existing REPL tests
passed. These corrections do not award any new GUI or agent success. No model
spend occurred; the experience ramp remains at two cases.

**SET-063 — Native Linux capture and two SDK workflows pass; document gate added (2026-09-08):**
GitHub run 34269423873 passed native screenshot capture using the official
package's `@oai/sky` 0.6.26 Linux runtime, both SDK smoke cases (TEXT-B01 and
FRESH-B01), and its driver build. Companion harness CI 34269423896 passed.
This verifies remote availability and two SDK experiences, not agent parity.
The first browser-startup failure remains recorded; a passing rerun does not
prove its underlying cause is repaired. Only error propagation was changed.

Added a paired deterministic LibreOffice heading/save check using the existing
OSWorld document and read-only saved-file grader. Both interfaces receive the
same public keyboard actions and observations, with no mock or output repair.
The fixture requires a disposable GitHub Linux desktop, verifies the visible
window belongs to its newly created process group, and retains screenshots,
saved output and cleanup receipts. Local typecheck and shell syntax validation
pass; real document acceptance is pending remote execution. Linux-first scope
is recorded in `docs/linux-parity-plan.md`; macOS GUI work is deferred by user
direction. Model spending remains unchanged.

**SET-064 — Native Linux document input passes; OpenSky discovery blocks the same task (2026-09-08):**
Run 34270522761 completed the native heading/save check in 4.29 seconds. The
saved DOCX passed the independent existing scorer. OpenSky failed before editing
with `Application "LibreOffice" is not running`, although setup had verified a
visible document window owned by its fresh process group. Both fixtures verified
process exit and removed their temporary files. Evidence:
`evals/runs/linux-office-smoke-1`. This is deterministic input/scoring evidence,
not an agent parity score. FRESH-B01 passed; TEXT-B01 remained in CI dependency
installation when this entry was written.

Linux driver discovery currently joins desktop launchers and running processes
by executable basename; SDK resolution prefers an exact installed app name even
if that entry is not running. The actual LibreOffice inventory is needed to
distinguish these layers. The fixture now retains public `list_apps()` output,
owned-window identity, process command and installed launcher metadata before
binding. It makes no fallback selection or output repair. Remote diagnostic
execution is pending; local E2E TypeScript and shell syntax checks passed.

The real native Linux API uses full-desktop screenshots and coordinate/key
input, unlike its macOS app-scoped interface. Added an explicitly isolated Linux
policy and API guide for the pending agent runner. The existing 19 policy checks
and three Linux policy checks pass. Ordinary app scopes retain their previous
restrictions. The new scope is not yet wired to an agent dispatch: disposable
desktop verification, runtime fingerprinting, remote spending reservations and
matched Terra runs remain required. The official-package probe now records its
Codex/Node REPL executable paths to support that work without guessing paths.

**SET-065 — Verified Linux launcher/process mismatch and exact-runtime preflight (2026-09-08):**
Runs 34270522761 and 34271818879 both finished with two passing browser SDK
smokes, a passing native document check and an OpenSky discovery failure.
The latter run captured `libreoffice-startcenter` and `libreoffice-writer`
as not running, while the visible owned window belonged to `soffice.bin` and
reported WM_CLASS `libreoffice`, `libreoffice-writer`. The installed Writer
launcher declares `StartupWMClass=libreoffice-writer` and `Exec=libreoffice --writer`.
Evidence: `evals/runs/linux-office-smoke-2`; both app groups exited and temporary
files were removed. These results remain deterministic, not agent parity.

Driver c2705becf associates window classes/app IDs with installed launchers
before executable-basename fallback. A bare suite launcher with the exact same
launcher executable also maps to the component's process; other components and
different installation paths are not inferred as running. No fixture selector
or document outcome was changed. The Linux adapter supplies X11 WM_CLASS and
Wayland app IDs through its existing dispatch; Wayland runtime verification is
still outstanding. Focused matching/parser checks and the same public document
test will run remotely against the pinned candidate; only formatting has been
validated locally for this Linux-only Rust code.

The official Linux probe confirmed both `resources/codex` and
`resources/cua_node/bin/node_repl`. Environment recording now supports Linux OS,
LibreOffice binary, configurable Codex executable and native Linux binary hashes.
Linux daemon verification binds the private listening socket inode to the owned
process, checks its executable/start time, compares its reported source revision,
and requires X11 plus a working accessibility bus. The office CI fixture now runs
these actual preflights before input. Local E2E/harness TypeScript and shell
checks pass; remote acceptance is pending. Linux editor fingerprints explicitly
remain unsupported. No agent dispatch or new model spend occurred.

**SET-066 — Linux discovery repair passes saved-file task; native smoke raced UI readiness (2026-09-08):**
Run 34272626520 compiled driver c2705becf and passed its two focused window
association checks plus the desktop parser check. Both browser SDK smokes passed.
OpenSky now lists LibreOffice and Writer as running and completed the unchanged
heading/save test in 31.86 seconds. The independently scored saved document
passed and cleanup verified process exit and temporary removal. Exact Linux
daemon identity/permissions and environment recording also passed for both arms:
Ubuntu 24.04.4, LibreOffice 24.2.7.2, packaged Codex CLI 0.153.4. Evidence:
`evals/runs/linux-office-smoke-3`. This verifies the discovery fix on X11;
Wayland and full canonical desktop certification remain pending.

Native input failed this run after passing the same deterministic task twice.
The first screenshot lacked the editor menu/toolbar; the screenshot after the
save shortcut was identical, and after Return the format dialog was still only
partly painted. The saved result failed. The fixture's visible-window check did
not establish editor readiness, and the test pressed Return without checking
that the format confirmation was usable. Both fixture groups were cleaned.
No agent scores are inferred from these deterministic attempts.

The fixture now waits for editor menu text in screenshots from the assigned
public interface. After save, the test explicitly waits for the visible
`Use Word 2007 Format` control before Return. Tesseract supplies only assertions
over those same pixels; it does not inspect or modify the document or issue
actions. Local OCR of retained screenshots accepts the ready OpenSky editor and
dialog and rejects the native partial frames; this is assertion validation,
not a fresh desktop pass. Both real arms must rerun with this readiness change.

Added a no-model native MCP transport probe: initialize the official Node REPL,
import its trusted Sky service, and verify a screenshot reaches the tool result.
The configured trusted service follows the installed package's actual Sky
proxy, which requires `nodeRepl.rpc`. This is separate from direct module
capture and cannot be reported as an agent task. TypeScript validation passes;
real Linux transport acceptance is pending. Model spending is unchanged.

**SET-067 — Agent transport needs the virtual display's existing authentication (2026-09-08):**
Run 34273607129 passed both browser smokes and the native direct-capture probe.
Both office jobs stopped before launching a document because the actual native
Node REPL's screenshot call could not connect to X11. Its returned error
identified `DISPLAY=:100` and `XAUTHORITY not set`. REPL initialization, tool
discovery and Sky import succeeded, but the environment allowlist omitted the
Xvfb cookie-file path. The explicit native configuration now forwards XAUTHORITY
alongside DISPLAY and the session bus. No new user permission or alternate
backend is involved. Evidence: `evals/runs/linux-office-smoke-4`. Real transport
and readiness acceptance still require the next run; these are not task failures.

Remote API dispatch preparation now requires an existing controller reservation
and a disposable CI run, while retaining subscription authentication by default.
A worker can claim a reservation once without increasing available spending.
Seven real budget-ledger checks pass, including unknown/settled/reused claim
rejection; E2E/harness TypeScript checks pass. No API worker has been dispatched.
The remote envelope replay guard, controller reconciliation and agent task
runner must be completed before using this authentication mode.

**SET-068 — Linux document and native agent transport gates pass; remote agent worker added (2026-09-08):**
Run 34274308972 passed both heading/save checks with screenshot readiness:
native 11.46 seconds, OpenSky 36.03 seconds. Both retained passing saved-file
results and verified app exit and temporary removal. The actual native Node
REPL returned a JPEG through its Sky service on both jobs; both browser smokes
also passed. Evidence: `evals/runs/linux-office-smoke-5`. This completes the
initial deterministic gate, not the paired agent metric.

Added a Linux office agent worker using matched Terra/medium Codex runs and
the real native/OpenSky REPL transports. It launches an owned process group,
checks visible editor controls, scores only the agent-saved file and records
cleanup. The workflow defaults to a no-model setup check. Agent mode requires
an existing cumulative reservation bound to its source SHA; concurrency and
GitHub run history reject repeated dispatches, and rerun attempts are rejected.
Authentication lives only in the disposable runtime directory. The native
package digest and the exact driver artifact from the passing gate are pinned.
Local TypeScript and shell checks pass; the new worker's setup/cleanup must
pass remotely before model dispatch. Linux editor support and the later full
suite remain unfinished; no scope has been removed from the goal.

**SET-069 — Native agent stopped at the CLI's outer tool approval (2026-09-08):**
The first paid Linux arm, run 34276032479 at c5f3182, completed its worker and
cleanup but could not execute its first screenshot. The CLI requested
`Allow the desktop MCP server to run tool "js"?` with the exact active,
policy-admitted screenshot program. The handler recognized the equivalent
OpenSky `cua_repl` prompt and native app-level prompts, but omitted this outer
native tool prompt. It now applies the same active-call/code/scope checks to
both selected REPL tools. One-request approval is retained; unrelated programs
are not admitted. This is an evaluator failure, excluded from task scores.
Evidence: `evals/runs/campaign-linux-smoke-1/01-heading-native/linux-office`.
No final post-interruption usage update arrived, so the terminal run consumes
its full $5 reservation conservatively. The budget API records that explicitly
without fabricating token usage. Validation: all eight focused ledger tests and E2E typecheck
pass; a new real native run is next. No paired agent score exists yet.

**SET-070 — Rendering waits were incorrectly rejected after a correct save (2026-09-08):**
Native retry 34276690212 centered and saved the heading; the read-only scorer
passed heading alignment, preserved text and file format. The next agent cell
included `await new Promise(resolve => setTimeout(resolve, 700))`. The policy
rejected all Promise construction and interrupted the turn, so this attempt
remains not scored. Cleanup passed. Evidence:
`evals/runs/campaign-linux-smoke-1/02-heading-native/linux-office`.
Both backends now admit an inert timer callback with a literal delay up to one
minute. Callback code execution and shadowing timer/Promise globals remain
rejected. This is a per-wait syntax allowance, not a whole-task deadline or
call budget. All 23 policy checks and E2E typecheck pass. Real native retry validation
is next; the interrupted attempt is conservatively charged its full $5 reservation.

**EVAL-L01 — First valid paired Linux task and measured latency gap (2026-09-08):**
At c26ec3aa680486c60147aa53d79b9e068750aa0d, the heading task passed for
native (run 34277243178, 14.705 s, 4 tool calls) and OpenSky (34277549530,
92.365 s, 7 calls). Both saved files passed the upstream outcome plus preserved
text/format checks; both app groups exited and temporary files were removed.
The SDK/assets, driver, native reference, Codex, LibreOffice, OS and architecture
fingerprints match. Evidence: `evals/runs/campaign-linux-smoke-1/heading-pair.json`
and the corresponding `03-heading-native` / `04-heading-opensky` directories.
The lowercase pair also passed: native (34278070435, 40.834 s, 10 calls) and
OpenSky (34278688124, 240.536 s, 18 calls). That pair differs in Ubuntu
point-release labels (24.04.4 / 24.04.5), with matching kernel, application and
evaluation runtime fingerprints; see `lowercase-pair.json`. This proves two
paired tasks, not general parity. The five-task ramp is underway.

OpenSky spent 69.750 s inside its seven MCP calls versus native's 1.361 s in
four calls. Most long calls include app-state and screenshot retrieval; one
save-dialog element click returned a stale-token error and the agent recovered.
The SDK's screenshot-only facade currently takes the same state observation
route. These are diagnostic leads, not yet attributed driver fixes. Retain the
baseline while completing the five-task campaign, then benchmark the
observation path and reproduce token invalidation before changing behavior.

**EVAL-L02 — Native font task completed but changed only one word (2026-09-08):**
Native run 34279810215 completed normally at c26ec3a (43.853 s, 9 calls,
$0.3193536 estimated usage); cleanup and preserved text passed. The saved
DOCX fails both upstream font checking and the all-text guard. Inspection of
its XML confirms only "popularity" has an explicit Times New Roman font;
other text inherits different fonts. Screenshots show the agent dismissed
the document selection before applying the character dialog to that word.
This is an observed task failure, not an interrupted harness attempt. The
dialog also reports Times New Roman is not installed on the hosted image,
so font rendering is substituted; both paired arms use that same environment.
Evidence: `evals/runs/campaign-linux-smoke-1/07-font-native/linux-office`.
OpenSky run 34280504883 was interrupted by the evaluator (SET-071). No scorer
or task prompt was changed in response to this result.

**SET-071 — Extra getApp options interrupted recovery (2026-09-08):**
OpenSky font run 34280504883 stopped after 104.670 s / 11 calls because
`app = await cua.getApp("LibreOffice", {delivery_mode:"foreground"})` was
rejected by the evaluator's one-argument-only getApp rule. Rebinding itself
was already supported. Allow one ordinary object argument after the exact
authorized literal selector; the real SDK decides how to handle it. Executable
options, prototype keys and other app selectors remain rejected. This changes
only evaluator admission, not SDK delivery behavior or scoring. The run is
excluded and its full $5 reservation is charged conservatively because the
interrupted turn has no complete usage receipt. Cleanup passed. Evidence:
`evals/runs/campaign-linux-smoke-1/08-font-opensky/linux-office`.

The trace separately exposes a product gap: OpenSky's public `typeText` on the
font field reaches the driver's background-only default, which rejects XTest
input and suggests `delivery_mode:"foreground"`. The facade exposes no such
option, so following that suggestion cannot recover. This needs a public-SDK
input fix and real Linux verification; do not count the policy change as that
fix. Keep the SDK/driver candidate unchanged for the remaining baseline arms.

SET-071 validation: all 24 focused policy checks and E2E TypeScript checks pass.
The corrected evaluator still needs a completed real paired font run.

**SET-072 — Policy rejection must not terminate the agent (2026-09-08):**
OpenSky font retry 34281141351 ran 199.600 s / 15 calls, then the controller
interrupted an ordinary finite key loop rejected by the straight-line policy.
The turn has incomplete usage and is excluded, with the full $5 allowance
conservatively charged; cleanup passed. Existing native and OpenSky MCP guards
already reject such code before execution and return an ordinary scope error.
The controller now lets those guards return that error so the agent can recover
and finish normally. This is permitted only for the exact repository guard
entrypoint, Node/tsx invocation and matching serialized fixture scope. Other
transports retain fail-closed interruption; unrelated server/app permissions
remain rejected. The policy still refuses filesystem/network access and loops.
No new code execution capability was added. Local typecheck passes; real agent
recovery remains unverified. Further paid font retries are paused until the
separate SDK typing regression passes. Conservative cumulative accounting is
$69.6348276 with no active reservation at this point.

**SDK-L01 — Public typing cannot recover from Linux background refusal (2026-09-08):**
The font agent encountered the typed `background_unavailable` refusal in
`typeText`, while the driver suggested a delivery option absent from the
public facade. The SDK now retries only that explicit pre-input refusal with
foreground delivery to the same resolved window, preserving the background
path when supported. Other typing errors are never automatically replayed.
This matches existing public click/key behavior without agent-only settings.
A real Linux Vitest fixture exposes the public App and saved DOCX as external
state. TYPE-L01 selects all text, types Unicode, saves through Writer's format
prompt and asserts the saved text exactly once. Owned app exit and temporary
removal are recorded. The isolated CI workflow reuses the pinned tested driver,
uses no model credentials, and retains screenshots/files. Local build and E2E
typecheck pass; real Linux execution is pending. This branch is separate from
the active unchanged SDK baseline candidate.

SDK-L01 first CI run 34281622514 failed setup before typing: the readiness
poll inspected default diff output, eventually receiving "No accessibility
changes." The fixture now uses the established screenshot/OCR editor-control
readiness check and records screenshots even on setup failure. The save-dialog
poll explicitly requests full accessibility state. App cleanup passed. No
agent spending or typing acceptance evidence came from this attempt.

SDK-L01 second CI run 34282042224 reached typing, saved successfully, and
verified app cleanup. The exact saved-text assertion failed because the Linux
input route dropped "é" and "—": the file contained "A caf near Dublin Zoo  typed
through OpenSky." This is a real driver Unicode defect exposed after the SDK
routing fix. Preserve the Unicode assertion; do not weaken it to ASCII-only.
Paid agent retries remain paused pending correction and real saved-file proof.

The driver correction is c9d9a66be5fd46f0e80b9a30cc3bdbac05c2c306 on the
existing driver PR branch. Linux XTest and XSendEvent typing now borrow an
unused keycode for unmapped characters rather than silently skipping them;
Latin-1 and Unicode keysyms follow X11 appendix A. The existing restoration
guard lives through delivery. The Linux typing workflow now builds that exact
driver, checks its Unicode mapping unit test and identity, then runs the same
public-SDK saved-document regression. Build and native behavior are pending.

SDK-L01/Unicode verification: run 34282740613 built c9d9a66be and passed the
unchanged real saved-text assertion in 26.441 s. Its DOCX contains exactly
"A café near Dublin Zoo — typed through OpenSky." and the owned app exited.
Driver SHA-256: 9db8474b7a100a15ea6ac62855bcc6f663fa63f72d49939f63cca19485f99fb4.
The next fixture adds CJK, emoji and an independent xmodmap before/after check
for keyboard restoration. It reuses this exact successful binary to avoid
another build. This is supporting SDK evidence, not canonical driver desktop
certification or an agent task score. The full platform matrix remains pending.

SDK-L01 expanded verification: run 34283447522 passed TYPE-L01 against SDK
d2d1a176197c3e594d5a975f705118182d0b9257 and driver c9d9a66be. The saved
DOCX contains exactly "A café near Dublin Zoo — 中文 😀."; independent xmodmap
before/after files match and owned-app exit is verified. Evidence is retained
in `evals/runs/linux-typing-4/artifacts/linux-office`. The input corrections
and SET-072 evaluator recovery are now integrated for the next matched font
pair. This changes the SDK/driver candidate from the original two-task baseline;
compare both new font arms on the same new revision. Agent outcome improvement
and actual policy-error recovery are still unverified.

**DRV-L02 — Alt accelerator becomes plain text (2026-09-08):**
Matched font pair on SDK ed4fe66 / driver c9d9a66be completed with native success
(34284872524: 49.585 s, 10 calls) and OpenSky failure (34284070786: 371.080 s,
21 calls). Runtime fingerprints match. OpenSky saved every text run as
"Times New Romano": public ALT+O becomes option+o, but the Linux hotkey parser
did not recognize option and discarded it as an extra non-modifier. The
corrected driver canonicalizes public modifier aliases before both X11 and
Wayland hotkey delivery, for desktop and window scopes. Real KEY-L01 uses
public menu input followed by save and asserts that no plain o appeared in the
document. Its current-driver regression and corrected-driver build are pending.
No change has been applied to the five-task agent baseline candidate.

The same font trace records fresh save-dialog tokens refused as stale, and
coordinate attempts that did not activate the intended controls. Those remain
separate unresolved gaps; modifier correction alone does not establish parity.

Subscript native run 34285169072 passed upstream but failed the full formatting
check. Independent DOCX XML inspection confirms only the title's 2 is subscript;
the gold document marks eight occurrences. The additional check is detecting
incomplete work, not run splitting or a serialization-only difference.

DRV-L02 baseline regression 34285323345 stopped before KEY-L01: TYPE-L01
intermittently lost the accented e, saving "A caf near Dublin Zoo — 中文 😀."
with the previously passing c9d9a66be binary. Cleanup passed. Unicode delivery
is therefore not yet reliable; retain earlier passes as individual evidence,
not proof of a resolved timing issue. The two independent checks now keep
separate artifacts and run without bail so Unicode failure cannot hide the
shortcut outcome. The suspected remapping/event-delivery timing needs a
reproducible correction; no timing patch has been implemented yet.

Unicode timing candidate 0524101f8 adds an X11 reply barrier after each remapped
character and before restoring its keymap. The prior text paths only flushed
requests and later performed a final round-trip after individual guards had
already dropped. This is a suspected delivery-order race, not yet confirmed
resolved. The same ordering precaution is documented in xdotool's
`xdo_send_keysequence_window_list_do` (https://github.com/jordansissel/xdotool/blob/master/xdo.c).
The candidate is tested across three fresh Linux desktops; each independently
runs Unicode saved-text and menu-accelerator checks, keeps its own screenshots,
DOCX, keyboard mappings and cleanup receipt, and does not consume model budget.

DRV-L02 real acceptance: run 34286117530, SDK af6d86d and driver 183cc3f1c,
passed KEY-L01. The saved file contains exactly "Keep this text." after public
ALT+O, Escape and save; no o was inserted. TYPE-L01 also passed on this attempt.
Both independent fixtures recorded unchanged keyboard maps and verified owned
app exit. Earlier accented-text failures remain reproducible evidence of
intermittence, so this pass does not resolve the separate Unicode timing gap.
The three-desktop timing candidate is run 34286325216 (SDK 7d20c7a, driver
0524101f8); its result is still pending.

**SDK-L03 — Fresh save-dialog button tokens are stale (2026-09-08):**
Font OpenSky run 34284070786 refused the freshly observed Use Word 2007 Format
button twice, including a full observation immediately followed by its indexed
click in the same cell. The agent eventually saved through keyboard traversal.
CLICK-L01 now observes the real save prompt and clicks its observed index, then
checks the actual saved text. It uses the latest built driver; no token or
projection fix is bundled with this reproduction. Investigation has found that
the SDK performs an additional shallow snapshot whenever the Linux driver says
completeness is unproven; that snapshot can invalidate the full observation.
This is a hypothesis pending the isolated regression, not a confirmed repair.

The delivery-barrier experiment 34286325216 did not solve Unicode input:
TYPE-L01 dropped only é on all three fresh desktops; KEY-L01 passed on all
three, with verified cleanup. Key maps were restored exactly. The next
candidate additionally leaves a temporary mapping installed for 50 ms before
injecting its first key, allowing clients to process MappingNotify. This is
still an unverified timing hypothesis, and costs 50 ms only for remapped keys.
The same three-desktop matrix now also exercises CLICK-L01; a save-token
failure must remain distinct from text or shortcut outcomes.

The passive X11 RECORD overlay now retains core `ChangeKeyboardMapping`
requests and delivered `MappingNotify` events separately from its `kind:event`
key/focus rows. Request rows include client base, RECORD server time and
sequence, first keycode, width, and keysyms; notification rows retain their
range and sequence. RECORD supplies those time and sequence values per data
packet, not as evidence that an application consumed an individual request.
This adds evidence for the temporary keycode-248 path
without changing input, focus, keyboard maps, the SDK action, or application
event selection. It can show X server delivery only and cannot establish how
Writer consumes a mapping or key event.

Warm run `v14-sdk-mapping-01` saved the exact TYPE-L01 Unicode payload in
10.58 seconds (40.72 seconds from the prepared patch to its first result).
The trace retained 76 key events and ten valid mapping requests: five Unicode
setup/restore pairs. The keymap was restored and the observer, app, and
container exited. No MappingNotify delivery appeared, so that capture branch
remains unvalidated on a live event. This passing diagnostic run does not fix
or close the original intermittent typing corruption.

SDK-L03 reproduced in run 34286718903: CLICK-L01 failed with the identical
stale-token error; cleanup passed. The SDK now projects only when reported
total elements exceed returned elements, keeping conservative completeness
metadata separate from evidence of an actually truncated walk. This preserves
the current snapshot instead of discarding it for an unnecessary shallow walk.
Build and E2E typecheck pass. Three fresh remote desktops test the exact public
button action alongside Unicode and shortcut behavior with driver e04e1e08e.
Real acceptance is pending; explicit truncated-tree projection is retained.

SDK-L03 follow-up evidence: run 34287213096 with the SDK projection correction
removed the stale-token failure, exposing the driver's separate range bug:
"element_index 1195 out of range (snapshot had 3 elements)". The Linux walker
keeps application-wide indices when emitting one window. The token registry
now accepts an explicit set of observed indices; dense-platform registration
still uses 0..count. Sparse holes and index zero in an empty snapshot are
refused, and refreshing a window still invalidates its older tokens. Linux
registers its actual emitted indices. Common token tests and CLICK-L01 on three
fresh desktops are pending for this candidate.

The 50 ms map-notification candidate passed TYPE-L01 on the three old-SDK
desktops in 34286955716, but a faster-SDK run again dropped é. Unicode remains
intermittent; neither the delay nor a small set of passing attempts proves
that gap resolved. Keep the immutable five-task baseline and its spending
ledger separate from these free deterministic experiments.

SDK-L03 metadata handling is scoped to Linux, whose driver explicitly always
reports unproven completeness. The historical macOS projection reconstruction
otherwise stopped consuming its documented shallow observation. Its behavior
is retained during this Linux-only work; no macOS acceptance is inferred.

**SET-073 — One-off remote debug desktop (2026-09-08):**
The user-provided exe.dev VM has Docker but no Node runtime. The public Linux
fixture now also admits an explicitly opted-in Docker desktop, verified by
Linux platform plus /.dockerenv, without pretending it is GitHub Actions.
A task-owned container can run the same public SDK fixtures and save artifacts
without registering a persistent runner or spending model budget. Container
setup and first real execution are pending. Non-CI macOS/local desktops remain
refused by the fixture guard.

SDK-L03 combined acceptance: run 34287727041, SDK cab1da1 and driver
00e3b936e, passed TYPE-L01, KEY-L01 and CLICK-L01 on all three fresh desktops
(nine checks). Each saved file met its assertion; all nine app cleanups and
keyboard-map restorations passed. The driver build and common token tests
also passed. Subsequent SDK diff scopes unknown-completeness handling to Linux
and admits explicit Docker fixtures; the existing GitHub path is unchanged.
All 339 SDK checks pass after this scope correction. This is current-candidate
regression evidence, not an improved agent score or a universal reliability
claim. The agent workflow now pins this exact tested binary for the font retry.

SET-073 acceptance: the first exe.dev container failed before actions because
its C locale could not represent the Writer window title. With LANG/LC_ALL
set to C.UTF-8, the same container image passed TYPE-L01, KEY-L01 and CLICK-L01
in 80.54 seconds. All owned apps exited, keyboard mappings were restored, and
the --rm container disappeared. Artifacts: linux-exe-input-02 (SDK 0ee7c90,
driver 00e3b936e). This is deterministic public-SDK evidence, not an agent score.

**DRV-L04 — Dialog pixel clicks hit sibling windows (2026-09-08):**
The matched font retry on SDK 16e62c1 and driver 00e3b936e still failed with
OpenSky (427.893 s, 24 calls, run 34288468049) while native passed (87.823 s,
18 calls, run 34289296019). All runtime fingerprints matched, both turns
completed and cleanup passed. The agent's final explanation about missing
Times New Roman is insufficient: native saved that font in the same environment.
OpenSky's trace shows a dialog-coordinate click affecting the document behind
it. Linux's AT-SPI pixel shortcut searched all process windows using each
window's local coordinates, ignoring the explicit window ID. The candidate
passes the ID into that lookup and accepts only nodes under its proven
accessible top-level. The Wayland screen-point path now applies the same
window scope before hit-testing. Unresolved scope falls through without
actuating a sibling. X11 and Wayland acceptance remain pending.

COORD-L01 drives the real Character dialog, clicks its screenshot's Family
field, types an installed font and verifies the resulting field text. The
one-off remote reproduction on driver 00e3b936e failed: final screenshot
still showed Georgia, and the observation included both document/dialog nodes.
Keep possible focus-routing and accessibility-window association defects
separate from the confirmed unscoped hit-test. Evidence:
linux-exe-coordinate-before; this test is separate from saved-document scores.

DRV-L04 first-candidate result: cf83a6692 built and passed the focused Rust
checks. One-off remote COORD-L01 still failed: the first click closed the
Character dialog, before typing. The final screenshot confirms the document
window, and cleanup passed (linux-exe-coordinate-scoped). A text entry's
AT-SPI activation submits the dialog; it is not equivalent to placing a caret.
The next candidate returns a typed pre-input background-unavailable response
for an editable pixel target. The SDK's existing foreground fallback then
performs the actual pointer click in the exact window. It does not replay an
already-dispatched action. Both X11 and Wayland pixel paths share that result;
real candidate acceptance remains pending. These fixes have not changed the
measured agent score.

DRV-L04 follow-up on 8d9fcd05a: the driver now returns the intended typed
pre-input refusal, but the SDK's click fallback matched only older message
patterns. The existing typed-code fallback was in type_text, not click; the
previous statement that clicking already handled it was incorrect. The SDK
now accepts background_unavailable for the same click payload/window only.
Other errors retain their previous handling. One-off remote COORD-L01 is
running with this SDK change; the unchanged test is not weakened.

The completed cf83a6692 matrix (34289751231) passed all three KEY-L01 and
CLICK-L01 cases, failed all three dialog cases, and failed two Unicode cases:
one saved "A caf near Dublin Zoo — 中文 😀.", another saved
"A caf— near Dublin Zoo — 中文 😀.". All twelve cleanups passed. The substitution
is consistent with the shared spare keycode being rebound before the client
translated the earlier key event. The next candidate retains each remapping
for 200 ms after server delivery, before restoring/reusing it. This is a bounded
client-processing allowance, not an acknowledgement or proof of reliability;
it adds 200 ms per otherwise unmapped character. Repeat real saved-text checks
must establish whether it resolves the observed loss and substitution.

**DRV-L05 — Typing appends instead of replacing selected text (2026-09-08):**
With the SDK click fallback, COORD-L01 now focuses the Family field and retains
the dialog, but after CTRL+A and typeText("Liberation Serif") the final field
is "GeorgiaLiberation Serif". Screenshot and AX evidence agree; cleanup passed
(linux-exe-coordinate-sdk-fallback, driver 8d9fcd05a). The AT-SPI insertion path
used the caret offset without checking the selection. The candidate inspects
Text.GetNSelections before mutation. A selected range (or unreadable selection
state) requests native keys, preserving the application's replacement and undo
semantics instead of deleting and retrying a partial write. Background requests
receive a typed pre-input refusal; existing SDK typing escalation handles it.
The exact addressed window/element is retained. Native Wayland uses its real
keyboard path; private nested-compositor input keeps its existing targeted path.

The unchanged field-content assertion remains the acceptance gate. This longer
dialog workflow receives a 120-second deterministic test timeout because its
real observations and foreground retries can exceed the default minute;
whole-agent deadlines and tool-call caps remain absent. Build, E2E typecheck and
339 existing SDK checks passed for the SDK click change. New driver and real
combined acceptance remain pending.

DRV-L04/05 combined one-off acceptance: COORD-L01 passed on driver 7f9e72fcf
with the SDK click fallback (51.641 s of test time). The actual Family field
became exactly "Liberation Serif" after a screenshot click and CTRL+A/typeText;
the dialog remained open. Screenshot, AX assertion, exact keyboard restoration
and app cleanup receipts are retained in linux-exe-coordinate-pass. The
three-desktop exact-source matrix is 34291452142 (SDK b5f2526); additional
Unicode repetitions run in fresh exe.dev containers. Both remain pending.

SET-073 full-set preparation: a separate task-owned Docker image now installs
Writer, Calc and Impress at 24.2.7-0ubuntu0.24.04.6 (image
sha256:a50f77b673f34f483191fe3cc7acb273aa8f0e2d8d0672f31b40f52a83086186).
Only package/version checks have run for Calc and Impress: real setup/reset and
outcome controls, VS Code installation/fixture, and the frozen 20-task campaign
remain unfinished. No persistent GitHub runner or local Mac GUI was started.

DRV-L04/05 exact-source CI acceptance: SDK b5f2526 and driver 7f9e72fcf passed
TYPE-L01, KEY-L01, CLICK-L01 and COORD-L01 on all three fresh GitHub desktops
(run 34291452142). All twelve saved-text/field assertions, process cleanups and
keyboard-map restorations passed. Artifacts: linux-dialog-selection-verified.
The agent workflow now pins that exact built binary by artifact run and SHA256;
no improved agent outcome is inferred until the matched font task is rerun.


SET-073 Linux desktop setup evidence (2026-09-08): the first remote run stopped
before app launch because ignored benchmark assets were absent from the Docker
source archive. Original input files are now mounted read-only in the one-off
desktop; a failed copy also cleans its temporary directory. The second run
(linux-office-setup/office-setup-02) passed SETUP-L03: the public SDK read
"VIRTUAL QUIZ" from the opened Impress slide (25.250 s). SETUP-L02 failed after
130.641 s: Calc opened the correct visible income statement, but the public
SDK returned x11_property_fallback_partial instead of its cell contents. Both
owned process groups exited. These are setup/observation checks, not paid agent
successes. A diagnostic retry shows a GetChildren timeout after 1,614 AT-SPI
nodes, followed by an unresponsive app accessibility tree. The precise failing
node and a safe traversal fix remain to be established; the failure is retained.

VS Code setup is being checked in an expanded one-off image containing the
official 1.136.2 package (commit 88e44fa0e00b08f7758b4f6d05632e4fd5e4df6f,
package SHA256 2493226f723f66c8e83b9d806e3fbe83dcc43f381ece51eaa03d88889542b0c0).
It uses an empty profile/extensions directory and disables updates, telemetry,
extensions and welcome pages. A root-only --no-sandbox flag is limited to the
disposable Docker setup; hosted agent runs should use their normal non-root
user. No editor agent support, full-set scorer acceptance or frozen 20-task
result is inferred from installing this package.

SET-073 editor readiness correction: code-setup-01 opened the benchmark text,
but OCR returned menu words out of visual order and the default Linux Electron
renderer exposed only a frame. Readiness now checks the required menu words
without assuming OCR ordering. The empty editor profile enables standard
editor.accessibilitySupport and --force-renderer-accessibility for both future
backend arms. This is the documented VS Code Linux accessibility option, not a
mock; it changes the editor's accessibility mode and must be recorded in the
matched environment. code-setup-02 passed SETUP-L04 in 14.946 s: the public
getAXState included the real benchmark text. Both editor runs cleaned up their
owned process group. This validates setup, not either editor task's outcome.
Reference: https://github.com/microsoft/vscode/blob/88e44fa0e00b08f7758b4f6d05632e4fd5e4df6f/src/vs/workbench/electron-browser/desktop.contribution.ts

**DRV-L06 — Calc virtual table enumeration stalls accessibility:**
A read-only D-Bus diagnostic on a fresh copy of the same income statement
(calc-tree-01; see linux-office-setup artifacts) reports ChildCount=2147483647
for the table named "Sheet Sheet1". It visits 1,874 surrounding nodes without
GetChildren or expanding that virtual table. The normal driver requests
Accessible.GetChildren on every visited node, including this table; its
diagnostic retry repeats the failure. Replace unbounded enumeration with
visible/bounded virtual-container traversal, preserving actionable references
and truthful partial-tree reporting. The original SETUP-L02 assertion remains
the acceptance gate. No driver fix is implemented or accepted yet.

DRV-L06 bounded visible-range feasibility: calc-table-03 reads screen bounds
[33,153,1174,662] from the virtual table. Component.GetAccessibleAtPoint at its
inset corners returns cells whose Table.GetRowAtIndex/GetColumnAtIndex values
span rows 0–36 and columns 0–11. This establishes a 444-cell visible range
without asking for the full child list. The diagnostic exits normally and its
disposable container is removed. This is feasibility evidence only; bounded
driver traversal, clipping/partial-cell behavior, action index stability and
real SETUP-L02 acceptance still need implementation and verification.

DRV-L06 candidate a251619ec2716a9d9d501e40d3889d303beb83b9: child-count checks now prevent full virtual-table
enumeration, and table corner queries delimit a bounded visible range clipped
to the frame. Partial child lists are labeled in the returned tree. Compilation
and unchanged Calc acceptance are pending. The Linux typing workflow now has
a build_only dispatch option for focused remote iteration; its default still
runs the three-desktop regression matrix. No agent workflow driver pin changes
until the candidate is accepted.

DRV-L06 first candidate result: a251619ec compiled and passed focused unit
checks in CI 34294757380. Calc stayed responsive, returning 2,316-node walks;
SETUP-L02 finished in 35.929 s with cleanup passed, but text headers appeared
as coordinate names with numeric value zero. The driver collected Text but
only surfaced it when Name was empty. Candidate cc2cf0d7440b6d36055af9afda2309960950cd1a preserves cell
coordinates as names and observed displayed text as values. The original
Net Sales assertion remains unchanged; no Calc acceptance is claimed yet.

DRV-L06 cell-text acceptance: cc2cf0d74 passed SETUP-L02 in 34.755 s after
CI 34306147428. CALC-L01 then failed its saved-file assertion: the formula
B2-C2 and cached value 75000 were written to previously active G17, not the
freshly observed E2 click target. Both owned process groups exited. Candidate
bb6fac1c856d4eed03cbb8748deab78ebaf3dcc9 returns a typed pre-input background refusal for table-cell clicks,
including coordinate hits. The existing SDK retry retains the target and uses
real foreground input. The saved E2 assertion is not weakened. Build and
acceptance are pending; paid agent runs still use the earlier accepted driver.

SET-073 shared launch setup: SDK checks and linux-smoke now use the same
prepareLinuxBenchmarkApp helper for Writer/Calc/Impress/VS Code profiles,
arguments, app names and menu readiness. shared-setup-01 passed Impress
(21.444 s) and VS Code (15.553 s) with the accepted 7f9e72fcf driver; both
process groups exited. The public saved-document fixture supports CALC-L01's
formula/value assertion. The Linux runner and E2E TypeScript checks pass.

Linux VS Code fingerprints now include actual package version/commit and
SHA256 values for its executable, launcher, package/product metadata and
main.js. The reader ran against the real remote 1.136.2 installation and
produced editor-fingerprint.json. Editor agent admission requires that
fingerprint and an explicit installation path. Hosted workflow installation,
matched editor agent runs and full-set scoring validation remain pending;
setup passes are not agent parity evidence.

SET-073 grader validation: a separate remote image installs the exact pinned
Python scorer requirements alongside the same LibreOffice exporter. The
original benchmark assets are mounted read-only, verified against their pins,
and original/correct/damaged file controls run without an agent. Real Impress
export controls are included. grader-controls-01 is active; no scoring profile
or agent result has been promoted from its pending outcome.

DRV-L06 candidate build 34306855419 failed compilation because browser setup
and consent callers retained the prior two-argument perform_action API. The
wrapper is preserved and a click-specific entry point receives the new policy
flag; no existing caller is silently assigned different parameters. Corrected
candidate: 978fe0adf32f424599486d4dc7896967e56f4c57. No desktop test was dispatched from the failed build.

SET-073 Linux grader acceptance: grader-controls-01 passed all 52 tests
(108.54 s), spanning the frozen twenty tasks and five real Impress export
control groups. All five completed specimens passed; unchanged, incorrect,
damaged-content and damaged-format specimens failed as required. Export
process/profile cleanup receipts passed. The frozen task-preserving-export-v1
profile has SHA256 1570bdddb8f92038fb316c4886d8b1d12fabfd868e09f2bb60bff58b42691900,
seven reference files, and LibreOffice 24.2.7.2 exporter identity. It adapts the
five Impress references only; other task categories retain raw scoring. This
is grader acceptance, not twenty agent task successes.

The Linux runner now verifies an optional frozen profile against the actual
exporter and environment fingerprint before app launch, requires it for
Impress, and reports rawOutcome plus adaptedOutcome separately. E2E and
runner TypeScript checks pass. The matching profile still needs distribution
through the hosted workflow and end-to-end admission verification before any
Impress agent dispatch. Existing paid-agent workflow pins remain unchanged.

DRV-L06 exact-window geometry follow-up: candidate
978fe0adf32f424599486d4dc7896967e56f4c57 built successfully in hosted run
34307064623 (binary SHA256
a2f8c4150bf707a57bb01204f4c714700e3d5193ac3169899c72cc718f856e30).
Remote calc-candidate-03 passed SETUP-L02 in 35.000 s but CALC-L01 still
failed: the saved workbook contains formula B2-C2 with cached value 75000 in
E1 instead of requested E2. Both owned process groups verified exited; the
remote Docker inventory was empty when artifacts were collected. Thus real
pointer input improves on the prior G17 no-op but has not passed cell targeting.
Snapshot diagnostics apply a SCREEN-to-X11 frame rebase of (0,17), while
get_element_bounds does not share that conversion or an exact-window hint.
This is the next geometry hypothesis to verify, not accepted driver behavior.
Keep the unchanged saved-E2 assertion; share the coordinate conversion before
rerunning the focused tests and existing input regressions. Local evidence:
evals/runs/linux-office-setup/calc-candidate-03 in the OpenSky SDK checkout.

**LOOP-L01 — Repeated manual result inspection delays the next iteration:**
A completed remote test previously required separate result JSON, cleanup,
spreadsheet XML, and driver-log reads, often after copying all screenshots.
`e2e/ci/summarize-desktop-run.py` now emits these facts in one read-only command,
including over SSH stdin without an installation. It preserves original test
failures, skips, and missing evidence rather than grading new acceptance.
Verified remotely against calc-candidate-03 (35.000 s reading pass, 85.539 s
saved-cell failure, E1 formula, both cleanups verified) and locally against
shared-setup-01 (Impress/Code passes). Remote summary command completed in
approximately one second; no end-to-end iteration speedup has yet been measured.
Container removal and actual binary hashing still require independent checks.
Usage: docs/remote-run-summary.md.

**LOOP-L02 — Hosted build queue and artifact transfer on every candidate:**
Added an optional one-off remote Docker compiler helper under
`e2e/ci/remote-driver`. It archives exact committed driver source, retains Cargo
caches keyed by builder image digest, checks all six focused Rust filters, and
verifies embedded source identity plus binary SHA256. Outer/nested shell syntax
and archive contents passed local checks. No remote compilation or speedup has
yet been verified: the VM currently has 7.5 GiB disk free, so cold build capacity
needs to be established before using it. It does not replace hosted or real GUI
acceptance; no persistent GitHub runner is registered.

**SET-074 — Frozen Linux grading references must be shared across agent arms:**
The remote 52-control pass and profile freeze prove the Linux exporter controls,
but hosted agent jobs still need an immutable downloadable profile. Added a
model-free hosted preflight that installs the shared Writer/Calc/Impress and
pinned Code release, verifies original benchmark assets, runs all grader
controls, and uploads one frozen profile plus receipts. An agent run will pin
that artifact run and profile hash after successful preflight; regeneration
per arm is not allowed. Workflow execution and downstream artifact admission
remain pending. These controls do not increase the agent task-success score.

DRV-L06 geometry acceptance: df79e0cf16e25ef586b1a9baf738d6cd39fa75cf
passed build and all six focused Rust filters in hosted run 34308230956.
Exact binary 3d21cdb9d26f67210c6ba80aef5066bcd895128203c8545294dc928f323037c8
passed remote calc-candidate-04: SETUP-L02 34.558 s and CALC-L01 76.844 s.
The saved E2 now contains formula B2-C2 and cached value 75000; both process
groups exited and the container was removed. Added distinct CALC-L02 behavior
coverage for a newly observed E50 after Page Down; typecheck passed, remote
execution pending. Existing input regressions also remain to be rerun on this
binary. No full-suite or agent acceptance is inferred from these SDK checks.

SET-074 hosted validation: run 34308469414 passed all 52 grading controls with
zero skips and froze seven references. Profile hash
7b19e7bc0f75719fe7f8e39d0a189b45c17338f42a3c7b6610e96519a7d1b769 is now
pinned by artifact run and verified against the actual exporter before model
reservation admission. The agent workflow uses the same app installer and Code
package, fetches all pinned task assets, and supports model-free setup by task
ID. Hosted setup and paid agent outcome evidence remain pending.

DRV-L06 scrolled-cell acceptance: calc-scroll-01 passed CALC-L02 in 81.038 s,
saving numeric 42 to the newly observed E50 after Page Down. Cleanup verified.
The four input regressions in geometry-input-regression-01 never reached their
actions: Writer's owned document window was not observed. All four cleanup
receipts passed. The initial live diagnostic missed the short-lived container,
so linux-app now saves the real X11 window tree on launch failure before cleanup.
This is failure-only evidence collection; launch criteria and tests are unchanged.
Do not promote the new binary until these input regressions actually run.

SET-074 first hosted Calc setup run 34309203584 stopped before driver/model
admission because the asset host reset an HTTPS connection. fetch-assets now
retries transient network errors up to three attempts with short backoff;
checksum mismatches and permanent HTTP errors still fail immediately. Existing
verified assets remain unchanged. New hosted execution is required.

Writer regression setup diagnosis: the older opensky-input-debug:0ee7c90 image
had no UTF-8 locale, unlike the passing full desktop image and hosted runner.
The retained window tree showed a live Writer window with a title encoding
failure. The next unchanged regression run explicitly uses LANG/LC_ALL=C.UTF-8;
TYPE-L01 and KEY-L01 have reached their actual actions and passed so far.

DRV-L06 final focused regression result: geometry-input-regression-02 passed
TYPE-L01 36.003 s, KEY-L01 35.146 s, CLICK-L01 43.073 s, and COORD-L01
76.599 s using df79e0cf1's exact binary. All four owned process groups exited,
all four keyboard mappings were restored, and no remote containers remained.
Only locale configuration changed from the setup failure; assertions were not
weakened. Together with Calc read/edit/scroll this is seven real SDK checks,
not canonical cross-platform certification or new agent task successes.

SET-074 source admission follow-up: hosted setup 34309492537 correctly rejected
the old profile because fetch-assets.py's network retry change altered its
pinned scoring-source digest. The full grading preflight is rerunning at
34309681923; both arms must use the newly validated artifact and hash afterward.
No model dispatch/reservation occurred.

SET-074 rebuilt profile: preflight 34309681923 passed all 52 controls without
skips and froze profile c7fa3e09273f8e9c0704eb872361ee8b8a0b41b388efacc206e8b0cb63a26565
against the current downloader/scoring sources. Both artifact copies have that
hash; the hosted setup workflow now pins this run and hash. Source admission
will still reject changes rather than silently using stale references.

**PERF-L01 — Screenshot-only calls extracted the full accessibility tree:**
Native BoundApp.getScreenshot now uses the driver's existing pixel-only path.
Exact-window selection, screenshot input mapping and prior AX token authority
are retained; typed browser observations retain their current path. Same-driver
sequential remote runs shot-speed-before-01 and shot-speed-after-01 passed both
SHOT-L01 (AX index remains usable after screenshot/save) and SHOT-L02 (new dialog
screenshot targets its field). All four owned apps exited and containers were
removed. Six screenshot calls per variant: median 5424.13 ms before, 611.19 ms
after. Combined two-test duration 123939.18 ms before, 95464.22 ms after. These
are small public-SDK latency samples, not new paired-agent scores or Mac/Windows
GUI certification. TypeScript build and e2e typecheck passed; no mocks were added.

**SET-075 — Mutable native package URL breaks a frozen campaign:**
Hosted setup 34310173052 passed grading admission, then rejected the changed
latest native package hash. The new observed official package hash is
2caa7df314ce37e9048359d8e6a4a78e24574a3b54d6bf510f17754b66dda775. Added a
model-free workflow to freeze exactly these bytes after package/entry-point
inspection. Native probing can consume that immutable artifact and still verify
its checksum; neither backend silently follows latest during a pair. New-package
runtime validation remains pending. Official download source rechecked at
https://learn.chatgpt.com/docs/linux/linux-app; Linux UI Computer Use support is
not claimed by these internal-backend probes. Prior reference evidence remains
versioned separately. No model spending occurred in the failed setup.

SET-075 frozen reference run 34310637093 succeeded and retained the exact new
package plus entry-point metadata. linux-agent now downloads that artifact and
checks its digest before model reservation admission. Runtime setup remains a
separate gate. CI 34310637007 found one legacy facade-call expectation still
requiring the old screenshot extraction flags; updated it to the intended
pixel-only request. The two real SHOT workflows remain the behavioral evidence.

LOOP-L01 timing support: the summary now maps typing/SHOT test artifact paths
and reports recorded public SDK method counts, failures, totals and medians.
It preserves skipped tests and distinguishes unavailable, empty and malformed
timing evidence. Existing screenshot before/after runs each report two passes,
four skips and verified cleanups; screenshot medians reproduce 5424.127 ms and
611.189 ms (six samples each). Older input and Calc runs remain readable with
unavailable timings. Temporary receipt copies verified missing-cleanup and
malformed-timing failure behavior. No GUI rerun or agent score is implied;
recorded fixture calls are not agent REPL calls or whole-run wall time.

**REPL-L01 — A legitimate action batch exhausted a hidden awaited-work limit:**
Matched Calc runs 34311313179/34311623462 at SDK757b7d9 passed all fingerprint
comparisons, cleanup and usage reconciliation. Native passed the raw OSWorld
workbook scorer (67.136s,12calls); OpenSky failed (111.632s,4calls) when its
third call batched nine formula entries and hit AsyncRepl's default60s wall
limit. The poisoned evaluator then refused recovery. This is retained as a
real interface failure, not relabeled as success or removed from results.
Public CUA REPL now sets awaitTimeoutMs:null: host actions may finish normally
while synchronous code/microtask bursts retain the60s CPU watchdog. Explicit
AsyncRepl timeouts retain their existing behavior. Real-timer REPL tests verify
action completion beyond the CPU budget, next-cell binding continuity and
recursive-microtask interruption. Desktop replay and new paired outcome remain
pending; tests alone do not establish task parity. Native/app/profile freeze
and all three hosted app setups passed with cleanup before these agent runs.


**PERF-L02 — Strict REPL burned CPU while waiting for host actions:**
The strict evaluator pumped an empty VM turn through `setImmediate` continuously
while host I/O was pending. A real two-second host timer used a median 1,301.922ms
of process CPU across three Node 24.5.0 macOS samples. The scheduler now yields
with a 1ms timer between drains; the same three-sample measurement used median
268.094ms CPU (79.4% less), with median wall time 1,999.603ms → 2,002.935ms.
One hundred sequential 5ms host waits took median 500.671ms → 564.047ms wall time
(+0.634ms/action), while CPU fell 320.132ms → 75.589ms. This trades a small
scheduling delay for substantially lower idle CPU; it is not a measured Linux
agent speedup. `e2e/ci/benchmark-repl-await.mts` reproduces the real-service
measurement; raw before/after receipts are in the workspace
`work/repl-idle-benchmark/{before,after}-repeated.jsonl`. VM synchronous and
microtask timeouts and strict capability revocation are unchanged. Validation:
14/14 existing AsyncRepl tests, 2/2 real timer fixture tests, and TypeScript build
passed. No model runs or GUI apps were started.

REPL-L01 transport continuation: the public CUA runtime now exposes
cua_repl_wait. An action batch continues after a bounded (at most30s) reply wait
and retains its cell ID, bindings and pending result. New code is refused until
that result is retrieved; waiting never replays desktop actions. Repeated reads
of the latest completed cell are marked replayed. The evaluator's default60s
outer MCP timeout therefore bounds an individual wait, not the action batch.
Both Linux/macOS paired adapters expose the same public wait tool. A real65s
operation exercises multiple waits; the isolated Linux REPL-L01 desktop test
checks exact saved text, subsequent-cell binding use and keymap restoration.
Hosted desktop validation is pending. Wait calls remain included in agent tool
counts and will be distinguished when interpreting interaction efficiency.

REPL-L01 real Linux acceptance: hosted run34312831722 passed the actual MCP
Writer workflow. Its first batch lasted124.434s across five waits (four30s
pending replies and a4.425s terminal reply), exceeding both former60s limits
without poisoning or restarting. A later cell saved the exact expected nine
text fragments once. Keymap restoration and owned-process cleanup passed.
This is deterministic public-tool acceptance; the new Terra pair is still
required for agent outcome and latency evidence.
## PERF-L03: repeated foreground typing scans

Real remote `type-profile-01` used the exact df79 driver and existing TYPE-L01 /
COORD-L01 saved-file tests. Both passed with verified cleanup. Thirty characters
took 4.309s to refuse background input and 5.913s in foreground; the 16-character
selected font field took 10.014s then 10.155s. Timestamped daemon diagnostics
show full accessibility walks repeated during the foreground retry. The wrapper
adds diagnostic overhead, so these are route measurements, not an agent speedup.

Driver candidate c2f9a2a60 directly sends unindexed foreground text through its
existing real keyboard route. Native indexed and background paths remain intact.
The focused build workflow pins this candidate; the agent campaign remains pinned
to df79 until saved-file/selection/Unicode and keymap regressions pass. Full native
desktop matrix and new agent timing remain unverified.
## CALC-L03 / CALC-L04: reproduce agent coordinate failures

Agent arm 22 (CI 34313264489, SDK 48c6ab55, df79 driver) outlived the old
REPL deadline but stopped at the spending guard after 728.8s. It repeatedly
failed to create Sheet2; a name-box click was followed by text in ordinary
cells. New public-SDK tests replay screenshot-derived name-box and plus-button
coordinates, guard the observed image dimensions, and assert saved E2 and saved
sheet names. No model or mocked input is used. Typecheck passes; remote real
desktop reproduction is pending. The first remote attempt lacked the workbook
mount and failed before app launch, so it is setup evidence only; a corrected
runner fingerprints and mounts the existing task asset explicitly.

PERF-L03 validation: c2f9a2a60 passed Linux build/focused Rust checks in CI
34314822844. The exact f5421082 binary passed TYPE-L01 and COORD-L01 with both
saved/visible outcomes, app exits and keymaps verified. Same image, wrapper, SDK
and test-source hashes; foreground typing 5.913s → 1.609s and 10.155s → 0.197s.
Including background attempts: 10.222s → 5.911s and 20.169s → 10.310s. Combined
test runtime 96.07s → 81.36s in one sequential diagnostic pair; this is not an
agent benchmark. The accelerator and indexed-save checks separately passed;
both app exits and keymaps were verified from their retained receipts.

CALC-L03/L04 validation: corrected `calc-coordinate-before-03` reproduces both
failures on exact df79. Saved E2 is empty after name-box input, and no Sheet2 is
observed after the plus click. Both app exits verified. The remote 1280×883
layout and original CI 1280×881 layout were visually inspected; both controls
occupy the selected pixels. The fixture accepts those two observed geometries.
Root cause and driver correction remain open; no passing-agent claim.
## CALC-L03 / CALC-L04 candidate: shared screenshot hit-testing

Driver db81cc461 uses shared snapshot bounds for X11 coordinate hit-testing
instead of raw toolkit Window extents. GTK accessibility misses on a headless
desktop now request foreground input before attempting an ignored synthetic
pointer fallback. This targets the saved empty E2 / missing Sheet2 reproduced
in calc-coordinate-before-03. The focused build workflow pins the candidate;
both unchanged real SDK outcome assertions and input regressions must pass
before an agent comparison. The paid campaign driver pin remains unchanged.

Validation of exact driver db81cc461 (binary SHA256
ec5761dd43734a6636fc534849960545787032d5a67bb62958baa94e59b969c2):
focused build 34316016256 passed, but **both unchanged Calc assertions failed**
in `calc-coordinate-after-01`. The candidate is not accepted. A separate
observation diagnostic, `calc-click-diagnostic-01`, recorded accessibility
delivery for the name-box click and foreground global-input delivery for the
new-sheet click. The latter placed the actual pointer at screen (116,861),
matching screenshot (116,844) plus the client origin (0,17), without producing
Sheet2. Both owned app exits and container removal were verified. Target
selection, gesture delivery and focus restoration remain under investigation.

Follow-up controls: real paced external clicks passed both saved outcomes;
unpaced same-connection XTest passed the name-box workflow but failed new-sheet
creation even with no focus restoration. Adding only flush plus a 50ms hold
passed both (`calc-external-paced-01`, `calc-external-unpaced-01`,
`calc-external-held-01`). The accessibility point probe found an actionable
panel around the name box without an EditableText node, explaining the
container activation path. The first probe timed out on Calc's virtual table;
later probes skipped that explicitly irrelevant subtree and recorded the skip.
All owned app groups exited. These are diagnostic bypasses, not SDK acceptance.

Driver candidate a9501e0ca requests foreground pixel input for compound panels
and holds real XTest button presses for 50ms. Its focused build is pinned here;
unchanged Calc and input regression outcomes remain required before updating
the paid agent workflow. Full paired timing and the desktop matrix are pending.

Exact a9501e0ca validation: build/focused Rust checks passed in 34318630951.
Binary SHA256 27329643542ab30c5a9058ee140ee3bb69006e8f6af7e3f946a789d1861160d1
passed both unchanged name-box/new-sheet workflows (98.06s), all four
TYPE/KEY/CLICK/COORD input regressions (132.26s), and both existing indexed and
scrolled-cell Calc workflows (124.13s). Saved E2 contains B2-C2 / 75000 and the
new-sheet workbook contains Sheet1 and Sheet2. All eight owned app groups
exited, all four input keyboard maps were restored, and containers were removed.
Evidence: `calc-coordinate-held-01`, `input-regression-a950-01`,
`calc-indexed-a950-01`. The agent workflow now pins this exact tested artifact;
fresh paired agent timing is next. CLICK-L01 is an indexed save-button test,
not double-click coverage. Real double-click behavior and the full canonical
platform matrix remain pending; the driver PR stays draft.


## RUN-L04: driver client interrupts an otherwise resumable action

OpenSky attempt 23 (`34319911691`, SDK `2c5f01a`) completed with a failed
saved-workbook score after one typing RPC exceeded the CLI client's default
30-second deadline. The REPL continuation worked. Killing the CLI does not
cancel the daemon's action, so this is a product failure with unknown delivery,
not an invalid benchmark to exclude.

Both CLI and MCP transports now omit ordinary operation deadlines by default;
`timeoutMs: null` also waits for completion. Explicit positive integer deadlines
remain available. Identity, startup, handshake, drain and shutdown limits remain
separate. Explicit timeout errors retain unknown-delivery/no-replay semantics.

Real public-SDK TYPE-L02 enters 4,400 ASCII characters with one typeText call,
saves through the normal format confirmation, and checks exact saved text and
keyboard restoration. On exact driver a9501e0ca, the old CLI failed at 30 seconds
(`deadline-before-cli-01`); the new CLI saved correctly after a single 50.152s
typing action (`deadline-after-cli-01`). The old client also could not confirm
session end while typing remained in flight; its app exit and container removal
were verified. Candidate app exit and keyboard map restoration passed.

The first real MCP run (`deadline-after-mcp-01`) exposed loss of the bare typed
background_unavailable code in error envelopes, preventing the same foreground
retry available through CLI. MCP now preserves structured error codes only on
error responses; successful arbitrary payloads are not reclassified as refusals.
The unchanged real test passed in `deadline-after-mcp-02`: one 50.128s
typing action saved all 4,400 characters, with restored keyboard map, verified
owned app exit and removed container. The initial MCP failure remains retained.
Build/E2E typecheck and existing transport contracts passed; those are not real-driver acceptance. Agent timing parity and
the exact spreadsheet interaction still require fresh validation.

## OBS-L01: no post-save evidence when an agent claims completion

Native attempt 24 (`34320620267`) displayed correct Sheet2 calculations but its
saved workbook was byte-identical to the initial asset (SHA256
8f9da5481c2bcefefebae562e037a71b5b93163ff6b48295fd4df30b86cf8279).
It ended immediately after Ctrl+S without observing afterward. A format dialog
is strongly indicated by prior successful native20's explicit confirmation,
but the exact final dialog was not captured. The grader correctly failed the
unchanged file; no scorer relaxation is warranted.

The Linux evaluator now retains an independent full-desktop final-state.jpg and
final-observation.json after the agent returns, before scoring and cleanup.
This read-only diagnostic uses the native observer for both arms, even if the
OpenSky evaluator is poisoned. It never saves or dismisses dialogs for the agent,
and capture errors do not alter task scoring. A bounded child limits only this
diagnostic; no whole-agent deadline or tool-call cap was added. Evaluator
TypeScript validation and unavailable-observer fallback passed. Actual remote
capture validation remains pending.


## PERF-L04: unnecessary background discovery for an already-focused input

Exact a950 range replay with the uncapped client completed its six-character
name-box typing action in 20.713s. It no longer hit a client deadline. The first
replay's E2 assertion failed because CI and exe.dev font metrics put the same
pixel in different columns: the saved formula landed in F2, matching the remote
screenshot. `calc-range-uncapped-01` is retained as a layout-mismatched diagnostic,
not proof of a driver targeting regression. CALC-L05 now selects E2 from current
accessibility state before replaying the same name-box range action.

Driver candidate bf40378b1 tries unindexed X11 typing through real keys only if
fresh active-window and core-focus ancestry checks identify the exact target.
It rechecks before every character without activation, restoration, persistent
focus caches or server grabs. A pre-input miss retains the existing background
path; possible partial delivery errors never fall through or request retry.
There remains a check-to-event race with other X clients; this is not an atomic
focus lease. Indexed, explicit foreground, Wayland and existing terminal paths
are preserved. Compilation and real foreground, sibling-window, modal and
indexed saved-outcome acceptance remain pending. The paid agent workflow still
pins validated a950; the build-only workflow selects bf40378b1 for evaluation.


The corrected real range test passed on a950 + SDK23086b1 in
`calc-range-uncapped-02` (90.475s). Saved E2 contains B2-C2-D2 and E10 contains
B10-C10-D10. The name-box range action took 20.985s; the initial indexed cell
click took 25.584s. This confirms the selected-range saved outcome, not a full
agent task or a performance improvement. Both range-replay app exits and
container removals were verified. The setup-only CI path also calls the final
screenshot helper so that diagnostic can be validated without model spending.


Exact bf40378b1 built successfully in CI34388992875 (binary SHA256
 a79ba9ed566c097931daab2ede6e85c0c86a0bc935e3b7e68f01836a448e4384).
The unchanged CALC-L05 passed in63.343s versus90.475s on a950, with the same
image/runner/test/fixture/SDK fingerprints and all nine saved formulas verified.
Range typing fell20.985s to0.219s; formula typing fell5.466s to0.239s.
This is one deterministic diagnostic comparison, not an agent speedup.
Four unchanged TYPE/KEY/CLICK/COORD regressions also passed (105.97s), with
all owned app exits, keyboard maps and container removals verified.

OBS-L01 real setup validation passed in CI34389002642: final-state.jpg visually
shows the owned Calc desktop; final-observation.json records successful101ms
capture, and app exit/temp cleanup passed. This no-model setup has no agent score.

## FOCUS-L03: a document request can mutate an active dialog

New real public-SDK focus tests use two independently owned Writer processes
and exact SDK window handles. FOCUS-L01 (foreground document) and FOCUS-L02
(background target with sibling retaining focus) passed on bf40378b1.
FOCUS-L03 failed: typing at the bound document while its Find dialog was active
appended FORBIDDEN DOCUMENT INPUT to that dialog's search field. The captured
final-modal-state.json contains the combined field value, proving wrong-window
mutation rather than only an unexpected return value. Both owned app groups
and temporary directories exited/removed in all three cases.

The original PID-wide accessibility fallback remains suspect; a950 control is
being run before attributing the bug to the optimization. Exact-window scoping
must cover every editable classification/write/retry path, refuse before input
when focus belongs to another window, and preserve genuine background targeting.
No paid-driver pin or agent speed claim is permitted from this candidate until
that behavior and the remaining indexed/scrolled acceptance are verified.
Evidence: `focus-typing-bf403-01`; the unchanged FOCUS-L03 assertion remains.


The unchanged a950 control (`focus-modal-a950-01`,27.58s) also appended the
forbidden text to the Find dialog. Its final-modal-state and both owned app
cleanup receipts were retrieved. This establishes that the wrong-window
mutation predates the fast path. Candidate435ef5940 scopes all three background
editable write attempts and focused-widget classification to the requested XID,
validates correlated frame geometry, and terminates on window mismatch before
that attempt can mutate or reach another fallback. Indexed/explicit foreground
paths are unchanged. Build and real unchanged focus/range/input/indexed acceptance
are pending; agent evaluations remain on a950 until the candidate is validated.


Exact-window candidate435ef5940 built successfully with focused Rust checks in
CI34394343940. Exact binarySHA256
4031b914b757bde656f5ea6d0b4ca4cb612fbaa8d3d91e3e7b3e4671fd796d99
passed unchanged FOCUS-L03 (29.20s run), foreground/sibling FOCUS-L01/02
(24.63s), CALC-L01/L02/L05 (178.50s), and TYPE/KEY/CLICK/COORD-L01
(104.91s). All13 owned process-group exits, temporary focus-fixture cleanup,
four keyboard maps and container removal were verified. Retrieved saved
E2:E10 contains all nine expected formulas. CALC-L05 took64.476s;
range-address typing took0.245s, retaining the earlier speed improvement.
Evidence: focus-modal-435-01, focus-siblings-435-01, calc-regression-435-01,
input-regression-435-01 under linux-office-setup. The agent workflow now pins
this exact artifact for a fresh measured pair; no new agent result is claimed.

Remaining limitations: the frame-focus refusal also rejects a nonmodal sibling
inside the same application process, whereas FOCUS-L02 uses separate processes.
The pre-existing Tk fallback still targets a global application name rather
than the caller's XID. These are not covered or resolved by the passing ten
checks. Canonical desktop matrix and full20 remain incomplete.

The earlier GitHub DNS failure was absent when execution used the authorized
network path outside the restricted sandbox. Both pushes and the build dispatch
completed there. Revalidate network restrictions before attributing a resolver
failure to a service outage; do not leave an available build path unused.


## COORD-L02: native screenshot coordinates outside a dialog image report success

OpenSky/Terra25 returned a 595×190 save-dialog image, then accepted clicks at
(448,588) and (450,557). Both are below that image. The two calls and follow-up
captures consumed14.67s before accessibility recovery. Native-style Vec2 is
documented in screenshot pixels, but only finite tuple validation was applied;
legacy native input received these points without an image-bounds check.

The facade candidate retains runtime dimensions per observed native target and
rejects click/drag/scroll points outside the latest known image before input.
Every new observation clears old dimensions; an image observation installs fresh
ones. This prevents a dialog crop from constraining the subsequent observed
document. No screenshot is required when no image mapping exists, and the public
Uint8Array screenshot result is unchanged. Legacy opensky.click is unaffected.
Build, E2E typecheck and19 existing facade checks pass. A real Writer baseline
reproduced the missing rejection in coordinate-bounds-before-01 (17.52s).
The candidate passed unchanged COORD-L02/03 and existing SHOT-L01/02 in
coordinate-bounds-after-01 (116.55s). Invalid click time fell from4.412s
(no-op success) to0.649ms (pre-input invalid_params); the corrected valid click
still saved the expected text. The fresh-document case saved its subsequent
edit, confirming that old dialog bounds were cleared. All five before/after
owned app exits, keyboard maps and container removals were verified. The
retrieved saved DOCX files and candidate source hash were independently checked.
These are real SDK outcomes, not a new agent speedup claim.

The preceding completed paired agent result remains unchanged: at SDK42806bd
and driver435, native26 passed (55.715s/8calls) and OpenSky25 failed the strict
reference comparison (182.606s/13calls). Named-sheet cached-value comparison
found all requested Gross Profit and Year_Profit values correct; the only18
value differences are additional E2:E10 and I2:I10 cells. The frozen reference
leaves these blank. This is no longer the earlier missing-save/typing-deadline
failure. Ubuntu patch labels differ24.04.5 versus24.04.4; other compared
fingerprints match. Both cleanup/usage receipts were verified and settled.
Evidence: calc-window-fixed-pair.json, saved-content-diagnostic.json, and the
retained independent post-agent screenshot. Cumulative spending is$82.7464418,
with no active reservation after this pair.


## CLICK-L02: already-focused coordinate clicks repeat accessibility discovery

Agent25 spent86.844s in12 click calls; the background X11 path performs an
accessibility hit test before using real mouse input. Driver candidate4e3028d6f
checks exact native focus, point geometry and topmost input shapes on the same
connection, then uses the existing XTest gesture directly when those checks
succeed. Modifier cleanup and50ms press hold remain shared. It does not change
indexed/Wayland or prior Chromium background-refusal behavior. Source review
is not runtime acceptance; focus/stacking can still change between requests.

New CALC-L06 exercises actual in-cell double-click editing: prepend9 to the
existing78000 value and require978000 saved, with the year cell unchanged.
This distinguishes double-click edit mode from a single selected cell. Current
SDK30b0a73 and driver435 baseline is running CALC-L03/L04/L05/L06 in the same
remote image used for candidate acceptance. Build-only workflow now pins the
new driver; the paid evaluation pin remains the verified435 executable.

The baseline focused-click-before-01 passed all four cases in164.31s. Candidate
4e3028d6f compiled but all four cases failed with action_outcome_mismatch: its
new internal path label was unknown to the common action-record publisher.
Correction4fb1e892e reuses the existing registered xtest transport, preserving
SDK outcome validation. Both build paths now include the existing known-path
normalization check. Failed artifacts remain focused-click-after-01; no speed
claim or paid pin change is accepted before the same real cases pass.

Corrected4fb1e892e built inCI34400764844 and passed the unchanged four Calc
cases in focused-click-after-02 (144.07s versus164.31s baseline). Independent
retained-workbook verification passed, including all nine range formulas and
the double-click edit. Recorded non-driver source/image hashes match. Coordinate
clicks fell from5.984/5.680/5.937s to0.204/0.201/0.174s; indexed clicking still
took24.835s. All four app groups exited and the container was removed. This is
a single sequential SDK comparison; further dialog/focus/input checks remain
pending, and no agent speedup or paid pin change is claimed.

A local read-only comparison helper now checks individual Vitest passes, source
and image equality, driver identity, owned-app cleanup, and actual saved XLSX
contents together. It rejects failed or same-driver comparisons before emitting
speed deltas. It reduces repeated manual parsing but cannot prove current remote
container removal; that remains a separate check.

The exact4fb1e892e executable has now passed17 real SDK cases: four Calc
coordinate/range/double-click cases, eight input/dialog/screenshot cases, three
focus/isolation cases, and two fresh/scrolled indexed-cell cases. Artifacts:
focused-click-after-02, click-dialog-4fb-01, click-focus-4fb-01,
click-indexed-4fb-01. All20 owned app groups exited, eight keyboard maps match,
focus temporary directories were removed, and all four containers are gone.
Retrieved XLSX, DOCX and ODT saved outcomes were independently checked.
BuildCI34400764844 produced SHA256
3550951c28dd413893f39b2fb4e7c5c5cadb1256517800b8937bad8daab420ce.
This is supporting Linux SDK acceptance; the canonical cross-platform matrix
and a fresh agent benchmark remain pending. The evaluation pin now selects
this exact verified build.

The remaining CALC-L05 indexed click took24.835s: the initial background RPC
took9.760s and the foreground retry15.010s. Five full2,316-node AT-SPI walks
consumed24.640s. These are duplicate element resolution/classification steps
inside the driver, not model reasoning. Next candidate should share one fresh,
window-scoped live element resolution within a request; no cross-request pixel
cache or weakened focus checks. This is diagnosis, not an implemented fix.

Candidate4863e5bff shares a fresh live target within each X11 indexed-click
request. Bounds refresh uses retained proxies and exact window correlation is
required. Typed pre-input unavailability can choose pointer delivery; submitted
AX requests that fail are never replayed. A negative doAction acknowledgment is
an error. Build-only pin updated; paid workflow remains accepted4fb. Exact
compile and real indexed/AX/window isolation validation remain pending.

Exact candidate4863e5bff passed build/focused Rust checks inCI34403392571, then
12 real SDK cases: CALC-L01/02/05, FOCUS-L04, and eight input/dialog/screenshot
cases. Artifacts indexed-resolution-486-01, indexed-window-after-01 and
indexed-dialog-486-01 retain the source identity and saved outcomes. Binary
SHA256ebf7f5426faf4c36431c4ea27f819dae6767742e54114ba8f971b3ac20f38968.
All13 owned app groups exited; eight keymaps and focus temporary cleanup were
verified, and the three containers are gone. Retrieved XLSX/DOCX/ODT contents
were independently verified. Cross-window refusal also passed on the4fb
baseline; it is regression evidence, not a newly reproduced defect.

The three indexed click calls now take5.214/5.197/5.216s versus
25.224/24.951/24.835s before. Each new driver RPC contains one2,316-node walk.
Recorded non-driver source/image hashes match; per-case comparisons come from
different suite selections and single samples. This is supporting SDK evidence,
not an agent benchmark or canonical cross-platform certification.

## SCORE-L02: content guard adds an unrequested sheet-order requirement

Native28 passed upstream (score1) with all named-sheet values matching gold,
but the additional Calc content guard compared an ordered list of sheets and
rejected [Sheet1,Sheet2] against [Sheet2,Sheet1]. This task names sheets without
requiring order. The guard now compares sparse content keyed by sheet name;
mandatory upstream rules still enforce order where specified (six of eight
Calc tasks). Original scores and artifacts remain intact; a separate explicit
named-sheet-content-v2 regrade corrects native28. No new agent run is claimed.

Copied real-file checks: native28 now passes, native26 stays passed, OpenSky27
extra18E/Icells still fail, and a damaged J2 copy fails. A scan of28 retained
receipts found no additional upstream-pass/content-guard-fail Calc cases.
The durable canonical-gold control checks original/reordered successes, damaged
J2/extraE2 failures, and explicit upstream sheet-order refusal before paid CI
admission. Original reference hashes remain unchanged; control tempfiles exit.

## DRAG-L01: foreground-only drag refusal has no public recovery path

Agent27's two scrollbar drag attempts both failed: the native-style facade
accepts only two points, so the agent-supplied foreground option was dropped.
The legacy SDK drag calls the driver without click's typed pre-input foreground
retry. Agent recovered through the name box; this did not cause the final
extra-cell scoring failure. The SDK now retries once only for a typed
`OpenSkyError` with code `background_unavailable`, retaining the exact window
and endpoints and requesting foreground delivery. Other errors and errors from
the retry propagate; uncertain input is never replayed. The facade stays a
normal two-point drag.

Real remote DRAG-L02 reproduces the refusal before the change, then passes with
the change: drag A2:A3, fill down, save, independently read A2=2015/A3=2015 and
unchanged A4=2017. The original baseline retains A3=2016. Both owned apps exited
and both containers were removed. SDK build and E2E typecheck passed. This
proves public cell-range dragging; the exact agent scrollbar gesture and
cross-platform drag behavior still need validation. No newer agent result is
claimed.


SCORE-L02 profile admission follow-up: agent attempt 29 stopped before model
admission because its frozen profile still pinned the old scorer and lacked
the new named-sheet control source. The admission guard correctly refused the
mismatch; the rollout omitted the required profile rebuild. Both admission and
agent steps were skipped, and the unused reservation was reconciled at zero
model cost from terminal CI evidence.

Preflight 34405939927 at SDK 80ffd7e passed all 52 real grading controls without
skips and froze profile b273feecbe566519f2c547c4329f8fe7f033c80a416a0715db40d2c060fd0bc5.
All seven retained reference hashes and exporter cleanup receipts were verified.
Both agent arms now pin this profile. The local dispatch controller additionally
compares exact committed scorer/manifest source hashes (including added/deleted
files) with the pinned immutable profile before reserving funds. Its negative
check catches the old profile in under one second; remote admission stays
mandatory. This is grading validation, not a task evaluation or parity gain.


## AX-L03: independent per-node metadata adds observation latency

Driver486's full Calc observation spends5.396s of6.148s walking2,316nodes. The
next driver candidate overlaps independent Action/Value/Text reads within each
node while keeping traversal order, global indices and returned fields intact.
Real acceptance is pending; the paid workflow remains on verified486. The
SDK fixture now retains exact public AX strings and includes drag in method
timing, enabling observation fidelity checks alongside saved outcomes. Recording
occurs after method timing and does not substitute app responses.

AX-L03 initial acceptance: exact1cd buildCI34407163131 passed focused Rust
checks and three unchanged real Calc cases against a new486 baseline. All saved
cells match, and all nine retained AX observations match fields/indices after
normalizing only owned document URIs from launch receipts. Six app groups exited,
and both containers were removed. AX time56.351s→54.356s and suite110.45s→107.55s
are single samples; this modest difference is not a proven general speed gain.
The paid pin remains486 pending broader fidelity and performance work.

Latest agent pair30/31 at SDK8c818c7 and the refreshed scoring profile completed
with valid cleanup/usage. Native passed58.975s/13calls; OpenSky failed143.448s/
11calls. OpenSky spent81.390s in AX reads and106.937s in tools overall, versus
native12.806s tool time. Requested output values match; exactly18 extra E/I
intermediate values cause the mandatory whole-sheet failure. Driver30's indexed
Save took8.637s versus prior27's17.630s, but different agent strategies prevent
attributing total elapsed improvement solely to that fix. Ubuntu patch labels
still differ; other compared fingerprints match. No new broad parity claim.


AX-L03 next candidate: read metadata concurrently across bounded groups of eight
structurally discovered preorder nodes. The same original operation deadline
applies, and only fully enriched prefixes may be returned, preserving global
index semantics. Structural DFS, child requests, limits and frame identity are
unchanged. Exact Linux build and retained-observation/saved-outcome comparison
against1cd are pending; no speed gain or paid pin change is claimed.


AX-L03 bounded candidate acceptance: exact45cb339ea build34408863210 passed
three unchanged real Calc cases in ax-metadata-chunked-01. The binary SHA matches
436eeb2022e6286d335ef4a7c2761ca6ac083cb7ed638fbfb2c6d30f83e0cc86; image and
non-driver sources match the retained1cd baseline. All saved cells and nine AX
observations match (only exact owned document URIs normalized). All three app
groups exited and Docker inventory is empty. AX54.356s→50.751s is a single
comparison, not a broad speed claim. The accepted paid pin remains486.

User direction on2026-09-09 prioritizes behavioral parity over performance;
park further tuning and broaden paired VS Code / Impress outcomes. Also,
linux-typing.yml and remote-driver/build.sh build Rust's unoptimized development
profile, while canonical cd-rust-cua-driver.yml shipping builds use release.
Historical timings describe the tested development build; the effect of release
optimization has not been measured. This is a comparison caveat, not a new
behavior failure or a reason to defer broader coverage.

Iteration retrieval: work/fetch-linux-sdk-artifact.py retrieves completed owned
SDK artifacts in one compressed SSH stream, verifies terminal report/container
state and safe archive members, and stages without output overwrites or changes
to remote ownership. Its first real use retrieved ax-metadata-chunked-01 in1.521s;
parent independently verified source hashes, saved outcomes and cleanup above.


Dashboard comparison guard: the local scorecard now requires matching nonempty
Code fingerprints for VS Code pairs and matching grading profiles whenever
either arm provides one (mandatory for Impress). It also compares run profiles.
Historical Writer pairs that both predate grading profiles remain eligible.
Seventeen retained-record and changed/missing-field controls passed; the live
server was restarted on the same localhost port and verified to show native32
passed/OpenSky33 running before the latter completed. This validation concerns
score selection, not new desktop behavior; the real Code pair is documented in
the Linux plan and campaign evidence.


One-run artifact finalization: work/finalize-linux-agent.py composes the existing
fetcher's terminal/source/identity checks, exclusive artifact installation and
unchanged usage reconciler. It refuses live, interrupted, invalid and incomplete
cleanup evidence, and never dispatches paid work or updates dashboard narrative.
Offline controls passed; first real uses finalized OpenSky34 and native35. Both
independent saved-background checks and raw/adapted graders passed, along with
cleanup and usage. This removes manual fetch/install/reconcile handoffs without
introducing a second accounting policy. Artifacts remain staged for audit.


Fixed-software baseline indexing: a separate immutable plan and refreshable
summary prevent historical SDK versions or passing retries from inflating the
current20-task metric. The refresh helper checks raw receipts, configuration,
cleanup and evidence hashes, retains failures and inventory of excluded/later
attempts, and does not alter scoring or accounting. Six imported arms and all
supporting hashes verified; seven missing/changed-evidence controls rejected.
The live endpoint was verified at3/20 pairs, native3/OpenSky2, with old-build
Writer rows pending and native36 running. The OS-label exception is explicit;
this is not acceptance of the strict identical-environment campaign requirement.


Baseline selection safeguards: refreshing now refuses to drop or replace a
previously selected arm, or accept changed supporting hashes. This prevents a
later passing retry from silently replacing a failure after evidence loss.
Inventory classifies pending evidence, invalid terminal attempts and later
valid duplicates separately; the status page renders concise notes without
counting pending attempts as failures. Offline loss/replacement/hash-change
and evidence-state controls passed. Live endpoint verification kept native36
Passed/OpenSky37 Running,3completed pairs,0unscored terminal attempts and one
pending-evidence attempt. Raw outcomes and immutable plan remain unchanged.

Native36 passed Calc fill-blanks in48.932s/5calls with valid cleanup/usage. A
separate saved-file diagnostic verified all cells against frozen gold: exactly
46 originally empty cells changed insideB1:E30, with all other values preserved.
OpenSky37 is dispatched on the same source; its result remains pending. The
shared diagnostic helper writes only additive analysis, never official scores.


Fill-blanks pair36/37 completed on unchanged8c software with all recorded
fingerprints matching, including Ubuntu label. Both passed:46originally blank
cells filled insideB1:E30, every other cell value preserved, full saved values
matching gold and cleanup verified. Native48.932s/5calls, OpenSky246.626s/16calls;
no timing change is required for this behavioral pass. The fixed baseline is
4/20pairs with native4/OpenSky3; the earlier Calc-profit failure stays selected.

The OpenSky trace contains79 public SDK calls with one rejected operation:
getAXState({query:"A1"}) on a native app. It recovered with ordinary screenshot
and name-box actions; all78 other calls completed. Shared StateOptions.query
is exposed on App but runtime rejects native app query/context as browser-only.
A future type/documentation clarification is warranted; this is API-use
confusion, not evidence of driver input failure. Do not modify the frozen
baseline source to tune this otherwise successful run.

Hosted live monitoring: gh run watch --compact --interval30 can report stage
changes/completion. The frozen runner saves agent stdout to events.jsonl and
uploads it after the task step, so no individual-agent action feed exists now.
Quiet workflow logs are not a hang signal. Keep a live job rather than restart
on an observation timeout; no new instrumentation is needed to continue coverage.


OpenSky38 passed sorting records by amount in122.419s/15calls. All76 nonempty
saved cell values match the original hash-verified gold workbook; cleanup and
final usage receipts passed. Native39 is dispatched on the same frozen source.
Current settled estimate$87.8222508 plus$5reserved remains inside the$100 limit.
Sorting remains unpaired until native39 is verified; the full-set baseline stays
4/20completed pairs with native4/OpenSky3. The stage watcher ended successfully
and did not affect the underlying run or impose a task limit.


Sorting pair38/39 is complete: both saved all 76 nonempty cell values exactly
as the frozen gold reference, with cleanup and usage verified. The fixed
software baseline now contains 5/20 pairs (native 5 passed, OpenSky 4 passed).
Ubuntu patch labels differ for this pair; other compared fingerprints match.

Native40 passed the dropdown task. An additive saved-file inspection verified
literal choices Pass/Fail/Held, coverage D2:D29, unsuppressed dropdown arrow,
validation settings matching gold, and unchanged cell data. The frozen grader
does not check the arrow flag; this supplemental evidence does not alter its
score and does not constitute fresh GUI rendering. OpenSky41 is pending.

Chart diagnostic preparation: the frozen reference contains one clustered
column chart on Sheet2, title Sales & COGS, with two ten-week series. Read-only
inspection can report full title, series names/cache points, source cells and
charts on all sheets, including details not fully checked by the frozen grader.
Reference-only verification passed; no new agent acceptance follows from it.
Eight tiny numeric differences already exist between original and gold input
values, so diagnostics report both comparisons without attributing those
differences to the agent or changing the scoring policy.


Dropdown pair40/41 completed: native passed, OpenSky failed, with all compared
environment fingerprints matching and both cleanup/usage receipts valid.
Saved-output diagnostic shows correct Pass/Fail/Held choices only in D2;
D3:D29 has an empty list. Existing cell values are unchanged. This validates
the original failure independently and narrows the behavior to applying list
entries across the selected range; cause classification remains pending trace
inspection. Keep this failure selected in the frozen baseline (6/20 pairs,
native 6 passed, OpenSky 4 passed). Chart42 is running on unchanged software.


Chart pair42/43 passed on both backends, with all compared fingerprints matching.
Both saved chart structures (full title, two ten-week series, cached values and
placement) and worksheet values match the original reference. Fixed baseline:
7/20 pairs, native 7 passed and OpenSky 5 passed. Native44 subsequently failed
splitting names/ranks: eight output cells differ from gold, with all original
nonempty values preserved. Matching OpenSky45 remains pending.

DROPDOWN-L01 is a real public-SDK diagnostic using the original workbook and
accepted driver486/SDK8c in the disposable remote Linux desktop. Before01 failed
setup because OCR read Entries as Enties; cleanup passed and no target input
was attempted. Fixture accepts only that observed OCR variant. Exact numeric
serialization (9.0 versus9) is normalized without tolerance; OCR caret suffixes
are tolerated only in the visual observation, while saved choices stay exact.
Before02 verified multiline text remains in the visually focused Entries field
with three correct choices, then failed immediate CTRL+S after closing Validity.
The SDK intentionally retains the exact observed window ID for input and refuses
when that dialog is gone; a new observation adopts the workbook window. This
is a post-dialog API usability limitation, not proven driver input corruption.
Before03 adds the normal post-dismissal observation to complete the saved range
check. No passing saved-output acceptance is claimed until it finishes. Both
prior runs retain source archives, screenshots, output readers and clean exits.


Before03 passed the real public SDK workflow. Separate observations verified
that multiline typing left the Validity dialog open with all three choices.
After observing the workbook following dialog dismissal, save succeeded. Both
the fixture reader and an independent openpyxl inspection verified unchanged
original cell values and exactly the gold list rule across D2:D29. All 28 cells
have Pass/Fail/Held with visible dropdown arrows. Cleanup receipt confirms app
exit; retrieved Docker inventory is empty. This rules out a general multiline
entry failure for correctly coordinate-focused Entries. It does not resolve
the original agent's ambiguous indexed target1551, replace its frozen failure,
or validate every multiline/control/platform combination. Full source archive
and all three outcomes are retained under linux-office-setup/dropdown-multiline-*
for reproduction. No driver/SDK implementation changes or model calls occurred.


Splitting pair44/45 is complete: both failed (eight wrong/missing output cells
for native, six wrong cells for OpenSky), with original nonempty cell values
preserved and cleanup verified. Ubuntu labels differ; other fingerprints match.
Frozen baseline:8/20 pairs, native7/OpenSky5. No failed attempt was replaced.

Native46 passed the slide4 table-header task. Read-only PPTX inspection confirms
T1/T2/T3/T4 and no other text changes; the original table bounds, row heights,
column widths and explicit Russo One32.3pt white header fonts remain unchanged.
The diagnostic retains raw gold comparisons, style fields and adapted-reference
hash receipts without claiming a fresh render or changing the official score.
OpenSky47 is pending. The helper improves failure diagnosis, not the model score.


Header pair46/47 is complete: both passed, with identical compared environment
fingerprints and saved table snapshots (text, header fonts and geometry). Both
preserve other slide text. The fixed baseline now has 9/20 pairs: native 8 passed,
OpenSky 6 passed. Original failures remain selected. OpenSky48 is running the
next duplicate-slides task on the same frozen source.

Duplicate-slide diagnostic preparation verifies the requested order as original
slides1–24 followed by copies23 and24. It reports exact text order, picture hashes
and geometry separately, preserving raw reference differences and official
scores. The raw golds contain unrelated earlier-slide differences; the existing
frozen task-preserving scoring profile handles that policy. No new agent result
or adapted-reference rendering is inferred from this read-only preparation.


## CLICK-L03: indexed editable activation can submit a dialog

Observed: OpenSky dropdown41 batches an indexed click on an unlabeled text
control advertising `activate` with multiline typing; the next observation is
the workbook. The trace does not establish whether click or typing submitted
the dialog. Coordinate-focused DROPDOWN-L01 now passes the same multiline
string and all 28 saved validations, so general newline delivery is not the
remaining hypothesis.

Source inspection found an inconsistent click contract in Linux AT-SPI:
coordinate actions avoid EditableText activation because it can submit dialogs,
while both indexed activation entry points allowed it. An unvalidated local
driver candidate now refuses activation before input for editable controls,
uses the existing exact-target pointer fallback, and requires foreground
recovery when that target window is not already focused. Unknown/failed AX
mutations still cannot be replayed. The baseline remains driver486/SDK8c.

Validation so far: Rust parsing and diff hygiene only. GitHub/remote network
access is unavailable; no Linux build, real GUI result, promotion, or parity
pass is claimed. Existing failed agent41 remains selected.

Required real regression: in a fresh LibreOffice Validity dialog, use a visible
single-line editable field that exposes `activate` (such as the Input Help
Title field), identify it from a fresh public AX observation after entering a
unique marker, then indexed-click it and observe before sending more text.
Assert the dialog stays open, editing changes that field, and accepting/saving
persists that title with other document values unchanged. Run first on486,
then the exact candidate. The Entries editor alone may expose no activation
action and therefore cannot establish coverage of this bug. Also rerun
DROPDOWN-L01, indexed Calc selection, and focus/modal isolation. Verify owned
app exits and container removal. Background editable clicks may now explicitly
require foreground delivery; cross-platform/Wayland behavior is unverified.

CLICK-L03 is now drafted in e2e/specs/linux-editable-click.test.ts with its
fixture in e2e/fixtures/linux-editable-click.ts. Setup uses the real dropdown
fixture, fills valid choices, opens Input Help, locates Title from its screenshot,
and enters a unique marker. A fresh AX snapshot must identify exactly one
marked text control advertising activate; no historical ordinal is reused.
Focus is moved away before the tested indexed click. The test checks the dialog
is still open immediately after clicking, edits the title, accepts/saves, and
reads the external workbook for all28prompt titles, original choices and cells.
Screenshots and AX observations are retained. Typecheck and a read-only reader
check on retained workbooks are supporting checks, not real GUI acceptance.

Review clarified the native Wayland limitation: the generic editable guard
refuses before input, while the existing explicit-foreground pointer fallback
is X11-only. This candidate prevents accidental activation on Wayland but does
not supply working indexed editable clicks there. A Wayland pointer/focus
implementation and real compositor validation remain required. X11's exact
window correlation and no-replay rules remain intact by source review.

Pre-run review corrected CLICK-L03's inherited dialog-open observation: the
Validity AX dialog determines open/closed state. The Entries label disappears
on Input Help and cannot serve as dialog-dismissal evidence. The test also
asserts the dialog remains open after replacement typing. This is a fixture
correction before its first GUI run, not an observed driver pass.

CLICK-L03 before01 reproduced dialog submission from the indexed click alone
on accepted driver486 and SDK8c. The fresh marked Title target was1597 with
activate; immediately after click, both AX and screenshot returned to the
workbook. Failure was the first post-click assertion, before replacement
typing. App group104/pid134 exited; container removal and source hashes are
retained. An isolated candidate fbf0d0c632763f0daae0e326c1d2fe3a44a89f2a contains only this
correction on486 (cherry-picked with provenance), excluding metadata speed
candidates. The separate build-only workflow is pinned to it; paid baseline
remains8c/486. Build and candidate GUI acceptance are still pending.

CLICK-L03 after01 passed on isolated driverfbf0d0c (binary SHA
3506fcdad1a21b474edbc620e8f574f9de3bde5f0b3c4b49aed4f875f31a8bb9)
and identical SDK8c/test archiveafd3ac3c. CI34444425615 compiled and passed
64focused Rust tests; its model-evaluation job was skipped. Fresh screenshots
and AX show the marked field stays in the open dialog after indexed click
and replacement typing. The original driver closed it on the first click.
An independent openpyxl reader verifies all28saved prompt titles, unchanged
Pass/Fail/Held lists, and every original nonempty cell value. App group103/pid128
exited; retrieved container inventory was empty. Both before/after artifacts
and source archives are retained under linux-office-setup/editable-click-*.
This is real narrow X11 acceptance, not an agent-task retry or Wayland/matrix
acceptance. Focus, indexed Calc, and multiline regressions remain pending;
paid baseline pins and its frozen failed dropdown arm remain unchanged.

The same isolated candidate passed seven subsequent real regressions in
editable-regressions-after-01: CALC-L01/L02/L05, FOCUS-L02/L03/L04, and
DROPDOWN-L01. Full SDK source still matches8c; archivef9123277 retains all
tests, fixtures and original inputs. Independent saved-file checks verified
E2/E50, every E2:E10 formula and cached result, all outside cells, both documents
in each focus test, and all28dropdown choices. Ten unique owned app groups
exited; the final container inventory was empty. No model calls or spending
occurred in these SDK tests. The driver change is supported for these X11
workflows; native Wayland remains explicitly unsupported for this fallback,
and the canonical cross-platform matrix/release acceptance is still pending.
Frozen agent baseline and accounting remain unchanged by these checks.

### FINALIZE-L01 — completed arms missing from the live baseline

The local controller finalized and settled a run but required a separate manual
`refresh-linux-baseline.py` invocation before its outcome appeared in the frozen
baseline. The local `work/finalize-linux-agent.py` now calls that existing verifier
after reconciliation when an existing plan matches the arm software revision.
It does not create plans, regrade outcomes, dispatch retries, or change budget
limits. A refresh failure explicitly reports that settlement already succeeded.

Validation used retained passing image arm52 and failing dropdown arm41: both
refresh paths preserved every selected outcome and provenance hash, the frozen
plan, ledger and dashboard selection. An older software arm was skipped. This
is controller validation only; no new agent or GUI acceptance is claimed.
Legacy dashboard running markers remain caller-owned because task/backend alone
cannot distinguish a completed arm from a later attempt. Exact run identity is
required before automating their removal.

### LIB-008 Linux follow-up — selection refuses supported recovery

Frozen agent arm62 (CI34508871812, SDK8c/driver486) called
`selectText(1088, "2")` twice. Runtime trace lines2/5 report background delivery
unavailable before the keyboard selection completes. `pressElementKey` sends
background first, but its focus-error matcher does not recognize this typed
`background_unavailable` refusal. The facade also ignores the agent-provided
`delivery_mode` option on selectText. A native-app query observation was separately
rejected as browser-only. No source correction or real selection acceptance is
claimed yet.

The agent recovered with coordinates and keyboard selection, deliberately
formatted the title only, and saved unchanged text with1of8gold subscript digits.
This incomplete scope is independently established by saved character formatting
and its final answer; the API refusal is not proven to cause the seven omissions.
Original failed score and trace remain retained.

Before changing recovery, reproduce a saved replacement in a non-first paragraph:
the current algorithm combines an element-local offset with Ctrl+Home document
start, and per-key recovery can refocus between movements. Cover duplicate/context
selection, sibling windows and modal refusal. Any replay must use a typed
pre-input refusal and an exact window, not a widened generic error regex.
The independent diagnostic is retained in arm62/subscript-diagnostic.json.

Native arm63 (CI34509449602) independently produced the same title-only1of8
subscript result with unchanged text. Both original failures are now paired.
This is counterevidence against attributing the seven omitted occurrences to
OpenSky selection refusal; the refusal itself remains an observed SDK gap.


LIB-008 Linux selection reproduction (2026-09-10): the frozen strikethrough pair
now establishes a native-only outcome gap. Native64 struck all 387 characters
in the requested final paragraph; OpenSky65 struck none after two selectText
refusals, then incorrectly reported success. Original scores remain unchanged.
The independent saved-file evidence is in `65-writer-strike-opensky/linux-office/strike-diagnostic.json`.

`SELECT-L01` reproduces the exact pre-input refusal on the unchanged SDK8c and
driver486 in an owned Linux Writer window. Its later paragraph contains an
emoji, a combining character, and two identical words; prefix/suffix identify
only the second word. Selection fails before typing; all three original
paragraphs remain intact. App process-group exit, temporary removal and empty
container inventory are verified in `linux-office-setup/selection-before-01`.

Candidate implementation in this work branch calls the Linux driver's new
`select_text` operation with the observed token/snapshot. It accepts only an
explicit completed, verified result; no keyboard or pointer replay occurs.
The isolated driver candidate uses live Text-interface range/caret mutation
and read-back. `SELECT-L02/L03` cover before/after caret placement. SDK build
and E2E typecheck pass. Linux candidate build/runtime, formatting action after
selection, sibling-focus preservation and modal refusal remain pending; this
is not yet a verified fix or an improved agent result. The frozen paid baseline
continues using SDK8c/driver486. Older drivers lacking the new operation refuse;
there is intentionally no fallback to the known incorrect Linux key sequence.

Linux CI34512906961 caught one X11 reply-lifetime compiler error in driver1bad.
Candidate1c39cd44d binds the focus reply before the connection is dropped.
The first build failed before artifact creation; no GUI result or model spending
was produced. A corrected Linux build is pending.

CI34513349949 built1c39 and passed67focused Rust checks. Its real SELECT-L01
run (`selection-after-01`) was refused by missing canonical risk registration
before selection. All three paragraphs stayed unchanged and app/temp/container
cleanup passed. Driver00fb3c4 adds select_text to the existing R1 desktop-input
classification, window-scope/own-process/origin restrictions and token capability;
it does not weaken unknown-tool denial. The two focused policy tests pass locally.
Corrected Linux build and native acceptance remain pending.

CI34514497505 built00fb and its focused checks passed. Real SELECT-L01
(`selection-after-02`) then reached the Text interface and refused a character
count mismatch before mutation. Original Unicode paragraph/text and cleanup
were independently verified. Candidate12c5233 selects an offset convention only
when native count exactly equals live scalar or UTF-16 count, then verifies
GetText over the full matched substring before applying range/caret mutation.
Unknown counts and incorrect substring probes remain refusals; the actual unit
is reported. Five pure matching/unit tests pass. Linux build and real acceptance
remain pending. SELECT-L04 is drafted to assert saved paragraph strikethrough
and unchanged text, rather than only a successful selection call.


CI34515619007 built driver12c5233. Real `selection-after-03` passed the
unchanged SELECT-L01: only the contextual second word was replaced in the saved
ODT. `selection-format-after-01` passed both before/after caret tests, but L04
saved no strikethrough. Independent XML inspection confirmed unchanged text and
absence of any strike property; this was not a parser false negative. All owned
apps exited, temporary files were removed, and container inventory was empty.

Toolbar diagnostics isolated a stale target problem: selection enables Cut,
Copy and other menu actions, changing the indexable application-wide ordinals.
The old token still resolves to its earlier ordinal and can actuate a different
control. A fresh AX observation before the click passes saved strikethrough
(`selection-toolbar-diagnostic-01`, D01); an observed screenshot pointer passes
(run02, D02); observing only after the stale click still fails (run02, D03).
This distinguishes target freshness from waiting after the click. The first D02
attempt used an invalid coordinate object; it failed before input and is retained
separately from the corrected public tuple call. Both runs verified text and
app/temp/container cleanup. No model evaluation spending was incurred.

L04 now observes after selection before using the SDK's stable public toolbar
index. This represents an agent observing its changed UI, not acceptance of the
old silent mis-target. A separate stale-token guard must verify that the driver
refuses old references after submitted selection mutation. Scoped PID snapshot
invalidation is in development because index ordering spans sibling windows;
other sessions/PIDs must remain untouched. Formatting after fresh observation is
verified diagnostically; guard acceptance and agent improvement remain pending.


Driver624fc7e implements invalidation at submission and completion/unwind for
all snapshots belonging to the PID/current runtime. Twenty-five focused registry
tests pass locally; Linux build and real acceptance are pending. It cannot revoke
already-resolved concurrent actions or prevent a late concurrent snapshot from
registering after completion. The new SELECT-G01–G04 public-SDK drafts cover a
same-process focused sibling, active Find dialog, superseded snapshot, and stale
toolbar refusal followed by fresh-target formatting. E2E typecheck and discovery
pass; these checks are not GUI acceptance. The original SELECT-L04 failure is
retained in its immutable artifact directory.


CI34517797281 built624fc7e successfully and passed its focused checks (model
job skipped). The first G04 run on prior12c stopped at selection with
`selection window identity is ambiguous`: two maximized Writer windows shared
identical geometry. It did not reach the stale-toolbar assertion. Both saved
documents stayed unchanged; cleanup passed (`selection-guard-before-01`). This
is a separate unresolved limitation. G04 now opens one window; sibling/dialog
fixtures arrange distinct window bounds through ordinary window-manager input,
and no longer accept ambiguous-identity refusal as evidence of their guards.


The narrowed unchanged G04 reproduced the intended failure on12c in
`selection-guard-before-02`: selection succeeded, then the stale toolbar click
resolved instead of rejecting. The identical fixture passed on624 in
`selection-guard-after-01`: stale reference refused, fresh target clicked, and
exactly `needle` had saved solid strikethrough with all text unchanged. Saved XML,
app exit, temporary removal and empty container inventory were independently
verified. This accepts the sequential stale-target correction for the tested
Writer workflow; G01–G03 and full L01–L04 on624 remain pending. No new agent score
or model spending is claimed. Original failed outcomes remain retained.


`selection-guards-after-02` stopped all three remaining guard cases in fixture
setup: the image has no Openbox maximize/restore key binding, so assumed Alt+F10
did not restore the sibling window. No guard assertion was reached. Fixture
setup now sends the ordinary EWMH restore request to the owned window and checks
the reported state before arranging distinct bounds; no application behavior is
mocked or driver input changed. Typecheck passes; remote rerun pending.


All four SELECT-L01–L04 cases passed on624 in
`selection-regressions-after-04`: exact contextual replacement after Unicode,
before/after caret placement, and saved full-paragraph strikethrough after fresh
observation. Saved text and formatting were independently inspected; all four
apps/temp directories and the container were cleaned up. This supersedes the
pending normal-regression status, not the frozen agent scores. Candidate
linux-agent.yml now pins the tested624 binary from CI34517797281; its immutable
native package and scoring profile are unchanged. No candidate agent dispatch
has occurred yet.


`selection-guards-after-03` reached the real refusal assertions. G01/G03 then
failed exact saved text because LibreOffice corrected `document. needle.` to
`document. Needle.` after typing; G02 failed during teardown capture of the
already closed Find dialog. Saved documents and cleanup were inspected. Fixture
text now uses `document contains needle.` so ordinary autocorrection does not
change unrelated fixture text. Teardown captures each distinct still-live window
once and retains optional capture errors separately, avoiding a closed-dialog
capture turning a completed behavior test into failure. No driver behavior or
LibreOffice settings changed. Typecheck passed; clean rerun pending. Original
failures remain visible in retained artifacts.


`selection-guards-after-04` passed G01–G03 on unchanged driver624: focused
same-process sibling refusal preserves subsequent sibling typing; the active
Find dialog and both documents remain unchanged after refusal; a superseded
snapshot rejects selection and later target typing appends exactly once. Saved
target/sibling files, all app/temp exits, empty container inventory and absence
of capture errors were independently verified. Together with earlier G04 and
L01–L04 acceptance this completes the focused sequential selection suite on624.
Coincident maximized-window ambiguity and concurrent-client races remain explicit
limitations. Proceed to a separate matched agent correction campaign; original
20-task baseline and all failed attempts remain unchanged.

## LIB-009 — Indexed dialog submission can leave no saved dropdown

- Symptom: candidate agent CI34521973488 on SDK e8e6b647 / driver624fc7ea entered List validation and Pass/Fail/Held visibly, called the previously observed OK index1578, and reported success. The retained XLSX is byte-identical to the input and has no validation rules. Native34521515914 passed on matching runtime and scoring fingerprints. Both completed and cleaned up correctly.
- Layer/cause: unresolved. The modal screenshot shows the choices; an earlier out-of-image coordinate click refused before input, after which indexed OK was used. The last observed full dialog labeled index1578 as OK. Possible index/target drift or activation semantics; the agent's unsupported app query and combo selection attempts are separate friction and do not yet explain the unsaved rules.
- Evidence: campaign-linux-selection-candidate/calc-dropdown-pair.json and each arm's dropdown-diagnostic.json, screenshots and action receipts. Original score preserved: native pass, OpenSky fail.
- Validation: added DROPDOWN-L02 to reuse the OK index observed before changing criteria, refresh the visible dialog after Entries input, click the observed button, then require the saved rules across D2:D29 with all existing values unchanged. Typecheck passed; remote dropdown-submit-before-01 pending.
- Scope/tradeoff: no runtime change or paid rerun yet. Existing coordinate-submission test remains separate. This is a consumer-visible saved outcome test, not an assertion of driver internals.

- Follow-up evidence: dropdown-submit-before-01 never reached GUI (input asset absent). Explicitly mounted the verified original workbook in stagev2. Unchanged DROPDOWN-L02 passed in dropdown-submit-before-02; independent XLSX check verifies List choices on D2:D29, all existing values unchanged, app exit and container removal. Generic indexed OK failure is not reproduced. The paid agent typed the option name, while this control used arrow-key selection. DROPDOWN-L03 isolates that public interaction in dropdown-submit-typed-list-01; result pending.

- Further controls: DROPDOWN-L03 passed in dropdown-submit-typed-list-01 (typed option name, indexed OK); independent saved check confirms all28rules and unchanged values, cleanup passed. DROPDOWN-L04 passed in dropdown-submit-rejected-point-01 (combined AX+screenshot, rejected outside-image coordinate, retained indexed OK without an intervening read); artifact retrieved; independent saved check confirms all28rules, unchanged values, app exit and container removal. These results do not reproduce the paid failure. Next discriminating route is the full observed prefix through the public CUA REPL transport, including the original combo actions and selection refusal. No runtime patch has been justified.

- Public transport replay: added actual stdio MCP client and DROPDOWN-L05, preserving recorded cell boundaries, expected query/selectText/outside-image errors, and observations. Numeric control identities are resolved only from emitted current-desktop AX text. The replay additionally handles the normal XLSX format confirmation if submission succeeds. Initial remote attempt01 stopped before startup due nested asset mount under a read-only source mount; bundle now contains the verified workbook. Attempt02 opened/cleaned the owned Calc instance but MCP rejected the Docker host because driver-runtime.ts still required GITHUB_ACTIONS. Reused assertDisposableLinuxDesktop (explicit Docker marker plus /.dockerenv, or CI) while retaining PID/start-time/socket/executable/source/permission checks. Attempt03 is active; no model calls or spending.

- Attempt03 reached the original selectText pre-mutation refusal and continued in the same REPL. It then stopped because recorded CI dialog coordinates (474x455 image) exceeded the remote GTK dialog (425x416). The replay now scales the two in-dialog points from the observed current image dimensions, preserving the explicit outside-image rejection and numeric identities from current AX. Attempt04 pending. This is an explicit replay layout adjustment, not driver failure or agent score evidence.

- Attempt04 passed the complete public MCP sequence after screenshot coordinate scaling. Independent XLSX inspection confirms the requested choices on D2:D29, all existing values unchanged, and normal validation flags. App, MCP group and temporary directory cleanup passed. This does not reproduce the paid failure; recorded CI versus remote GTK layout differs. Added an allowlisted `repl_case=dropdown` option to the existing Linux agent workflow (repl mode only) to run the same regression under the CI desktop installer and pinned driver/native package, with no model or reservation. Existing async-typing default and agent mode remain intact. Typecheck, shell syntax and diff checks pass; CI acceptance pending.

- CI34525442189 passed DROPDOWN-L05 on source7685955 and driver624. Verified the archive digest, source, terminal Vitest result, all28saved choices, unchanged sparse values/sheet order, and app/MCP/temp cleanup. Full desktop shell teardown has no separate verified receipt. A supplemental paid OpenSky run34526207718 on unchanged frozen e8/624 is being retained in a separate reliability campaign; original correction scores stay native2/2, OpenSky1/2. Source review also found live ordinal index resolution as a structural identity risk, but no causal link to this failure is proven.

- Supplemental agent34526207718 finished with LibreOffice Signal6, unchanged input workbook, and no validation. Its last two intended Validity activations actually requested indices observed as Descriptive Statistics and Sampling; do not infer driver retargeting from the agent titles. The original submission failure was not reproduced. The run is retained as an unsuccessful attempt with invalid paired evaluation, app/temp cleanup verified, and terminal usage settled at $0.9416428 through a reviewed app-exit-specific reconciler. No score replacement or further paid retry. GTK INDEX-L01 is being added to isolate the separate ordinal-identity risk; its first disposable run lacked system GI and stopped before app launch.


## LIB-010 — A changing AT-SPI index can activate a different control

- Symptom: real GTK INDEX-L01 observes OK at index1, enables an earlier disabled control using the public SDK, then clicks the retained OK reference without another observation. Driver624 returns success but the visible outcome is CANCEL. INDEX-L02 removes the observed OK control and uses its retained reference; driver624 activates Enable earlier control instead of rejecting the missing target.
- Cause/layer: Linux indexed click resolves the observed ordinal in a fresh enabled-node traversal, so insertion/removal reassigns the ordinal to another object. The existing snapshot token verifies membership, not stable accessible object identity.
- Evidence: gtk-index-drift-before-02 and gtk-index-remove-before-01 retain initial AX/session bindings, click receipts, final screenshots, exact624 driver identity, and app/temp/container cleanup. The first GTK attempt lacked system GI and stopped before launch; it is retained as setup failure.
- Fix: driver8edfebc14001f58e08488cc7b2f01ca692100347 binds the observed target to its AT-SPI object and owning frame, scoped to runtime/PID/window/snapshot; a disappeared target is rejected before input. Draft driver PR3 contains the correction. The later6c3279 head only fixes inherited module declaration formatting; the compiled and GUI-tested candidate is8ed. Paid workflow promotion remains pending supporting regressions.
- Validation: INDEX-L01/L02 are real public SDK tests with an actual GTK app; typecheck passes. Both fail meaningfully on624. Tests verify user-visible action results, with snapshot maps retained only as diagnostics. No mocks or paid agent calls.
- Limitation: these controls prove a driver defect independently; they do not establish that it caused the earlier Calc dropdown failure or the later LibreOffice crash. Original paired scores remain unchanged.

- Candidate acceptance: CI34528098770 built8ed and passed focused Rust checks. gtk-index-identity-after-01 passed INDEX-L01 (retained OK activated OK after the tree changed) and INDEX-L02 (removed OK rejected with no other action). dropdown-index-identity-after-01 passed the unchanged full public MCP sequence; independent saved XLSX inspection confirms choices on D2:D29, unchanged original values/sheet order, and visible-dropdown saved flags. App/MCP/temp cleanup and empty remote container inventory verified. Supporting Calc/window/editable-control regressions remain in progress. Ordinary PR Rustfmt now passes after6c; one MCP discovery check failed and remains under inspection. These are supporting diagnostics, not canonical desktop certification or a new agent parity score.

- Supporting index-identity-regressions-after-01 passed CALC-L01/L02, FOCUS-L04 and CLICK-L03 on exact8ed. Independent saved-file inspection confirms E2 formula B2-C2=75000, scrolled E50=42, unchanged target/sibling documents, and all28dropdown choices/help titles with original values preserved. Five owned app exits and empty container inventory verified; FOCUS-L04 has explicit temporary-removal receipt. Seven focused public SDK/MCP cases now pass across the three candidate runs. This permits a separate experimental agent smoke (campaign-linux-index-candidate, SDKa1e9e40), not release readiness; canonical desktop certification remains pending.

- Iteration friction: GitHub initially returned the generic workflow display title immediately after accepted dispatch34530155297; the next read returned the exact reservation title. The local pair monitor now retries only that specific generic title up to three status reads, revalidating all other identities each time. Wrong reservation titles/API errors still stop. This does not redispatch or impose an agent deadline; offline gate checks are helper validation, not driver acceptance.


## Linux correction smoke: empty dropdown lists and builtin discovery interruption

- Exact SDKa1e9e40/driver8ed OpenSky run34530155297 completed a valid failed attempt:472226ms,30calls,$1.4920846. The saved workbook contains two empty list rules whose union covers exactly D2:D29; all59original cell values and sheet order remain unchanged. The agent claimed success, but the saved file has no requested choices. Call25 exposes a text0control absent from its screenshot; call26 sets that control to a literal escaped string, changes AX text, and produces a byte-identical screenshot with visible Entries still empty. Hidden-control emission and missing labels/selection text are under investigation; this is not proof of a new click identity defect. Original scores are preserved.
- Native counterpart34531183179 was interrupted before desktop admission for builtin codex.list_mcp_resources returning resources:[] (events44–45). App/temp cleanup passed, but no final usage receipt exists; the existing interrupted-run reconciler settled its full$5reservation conservatively. It is invalid/unscored, not a native task failure. Cumulative settled conservative accounting is$110.835879 with$0reserved, approved through$150. No further paid runs yet.
- Harness correction: permit only Codex builtin list_mcp_resources/list_mcp_resource_templates inventory, with optional desktop-only server and string cursor, no unknown args/plugin context. Retain/count the calls; resource reads, other servers, code/actions and existing policy checks remain rejected. Only desktop execution errors invalidate desktop program state. Sixteen focused policy checks, retained-event validation, TypeScript and diff checks pass; no new live agent acceptance is claimed. A new committed evaluator source must be frozen for future pairs.
- Read-only OBSERVE-D01 records public AX/screenshot plus raw AT-SPI visibility and label relations in the real List dialog on the existing disposable remote desktop. This diagnostic is not a behavior pass or parity score. visibility-probe-before-01 is running on exact8ed with unchanged e8 SDK runtime; all raw metadata reads are separate from the public SDK actions used to prepare the dialog.

- OBSERVE-D01 completed with app/container cleanup: raw AT-SPI states show the numeric Maximum field has showing=false/visible=false and inactive-tab contents have showing=false; visible Entries has showing=true/visible=true beneath a panel labelled-by Entries. Public AX nevertheless emits hidden numeric/tab controls without those distinctions. Text-only probe calls hit a GI method-name collision and were retained as errors; state/relations/bounds reads succeeded. The next probe uses explicit Atspi.Text.get_text (not yet rerun). This is diagnostic confirmation of observation fidelity loss, not a completed visibility fix.


## Linux visible-control regression and candidate

VISIBLE-L01 uses a real Calc List dialog and ordinary public SDK actions. It requires hidden Maximum controls to be absent, identifies the Entries editor through its public label, enters the three actual newline-separated choices, switches tabs to check visibility changes, then verifies all28saved rules and unchanged original values. Fixture code owns observation parsing and cleanup. visible-controls-before-01 fails meaningfully on8ed at hidden Maximum; app exit and empty container inventory verified. The first probe's assertions are not substituted for this saved-outcome regression.

Driver PR4 (codex/linux-observation-visibility) implements visibility-aware rendering while consuming every original actionable ordinal, retains unknown state, reads actual label relationships without screen-proximity inference, and clears stale sibling ancestry even for passive/hidden containers. It is stacked on the existing identity correction. Build/after acceptance are pending; closed menu descendants and Wayland observations require explicit regression/coverage accounting. No new paid run or agent score is claimed.

- Candidate2ff75 CI34533766015 builds and passes focused Rust checks. visible-controls-after-01 passes hidden-field filtering, labelled Entries editing, and tab visibility/text retention, then fails immediate CTRL+S after OK: the exact bound dialog has closed and the SDK refuses implicit keyboard retargeting. Final public observation shows the original workbook; app exit and empty container inventory verified. Saved choices remain unverified. The test now explicitly asserts returning to the original workbook before saving, matching the observation step in existing dropdown/CLICK-L03 workflows. This adds a visible outcome assertion; it does not remove the guard or alter saved-file expectations. The first failure is retained; no new agent score or acceptance yet.

- Freeze a separate screen-origin candidate campaign on exact driver2e81b62123eda2807ff15edcf6834389dc938c45, build34552663384, binary ecdaf1129eae2cde7f9021aa743ac76e666cb4cdd10075b82b0a278c877e1904. The evaluator/runtime/model/scoring policy remains identical to825b; only the driver artifact pin changes. Four real font-field SDK controls now pass saved60pt with unchanged text and cleanup. Code and Calc regression acceptance remains a pre-dispatch gate. The preceding complete visibility campaign remains16/20OpenSky,14/20native, with one native-only font task; never replace those outcomes. New paired agent smoke starts with that font task after regression acceptance.

### FONT-AGENT-FOCUS-01 — value replacement does not establish keyboard focus

The fresh screen-origin smoke pair (source81cdcee, driver2e81b, CI34558308462/34558911927) completed with two valid failures and matching fingerprints. OpenSky saved only `audience` at60pt and `you` at28pt; all text and other formatting stayed unchanged. Its initial unfocused setValue+Enter damaged the selected title before the agent undid it. Later indexed font-field clicks worked, but the agent did not reselect the entire textbox. Native saved the full requested60/28pt and unchanged text, but explicitly changed both font families (saved Arial instead of original Marcellus/Poppins). Original scores remain failures; no new parity pass or causal improvement is claimed.

General public API documentation now explains that setValue does not guarantee keyboard focus or send Enter, and subsequent keys target the focused control. The same description is included in the public evaluation adapter, without task-specific instructions. Frozen source81cdcee and its completed outcomes remain untouched. Retained L01/L02 and the agent trace establish the focus distinction; the SDK typecheck and six existing evaluation-adapter checks pass, with no new model or driver acceptance claimed. Pair accounting is$0.8444626; global settled$126.5172288, zero reserved, approved ceiling$150. No expansion beyond smoke until failure diagnosis.

### LINUX-CERTIFICATION-ROUTE-01 — use registered canonical workflow

The fork does register opensky-driver.yml. Dispatched desktop=all on immutable codex/linux-screen-origin-certification at exact2e81b: CI34558519742. Linux, Windows and macOS ordinary builds/unit tests pass. Linux capture has6passed/1failed/0skipped; desktop scroll reports delivery but its visible fixture offset remains0. Retained artifact10183662184 includes recordings and source identity. The exact point960,863 lies on the visible Scroll viewport target in before/after screenshots, which show no movement. Missing-marker default and nested scrolling still require investigation before product attribution. Other desktop lanes remain pending. These results do not complete canonical certification.

Separate installer bridge source d589ee8 on codex/linux-installer-certification now runs CI34559249171. First dispatch was rejected for invalid job-level runner.temp context; fixed using a first RUNNER_TEMP/GITHUB_ENV step. No model spending. Installed binary identity, daemon protocol and cleanup evidence remain pending. Review completed Linux artifacts independently of unrelated platform jobs to shorten feedback without weakening final certification.

### LINUX-RELEASE-CAMPAIGN-01 — separate release-binary comparison

The new campaign workflow pins linux-candidate-release-driver from full Linux certification34561195062, exact driver403572f34dfbdc83b17bda7fe4c351060be32785 and independently rehashed release binarye65549f1a2d77d168581a2c2cc84585f90b51748a1cf85c2cf43bfca7a49ba85. All four CI jobs passed; native39/capture7 and installer identities/oracles/cleanup are independently inspected, with shared83 artifact inspection pending. Both arms verify the binary hash and live product/protocol/source identity before budget admission. The scoring profile/native package and task assets remain unchanged. This new source includes attributed9279 generic focus documentation; existing81cd and825b campaigns stay frozen with all first outcomes.

Nine unchanged real SDK cases are staged at runtime source0eaee203da74f674db60b7bbeb64de8017273378 for the verified release binary; their remote acceptance and cleanup remain pending. Changes after0ea are only workflow pins/admission identity checking and this ledger entry. Do not dispatch paid smoke before full artifact inspection and SDK acceptance. Start fresh font/dropdown pairs, then follow the valid-evidence ramp. No paid result or release-agent performance gain is claimed by the CI pass.


### LINUX-CALC-POINTER-CAMPAIGN-01 — preserve the completed baseline when testing the fill correction

The completed release campaign at SDK2d8879f retains its first outcomes: OpenSky17/20 and native15/20, with blank-cell filling the sole native-only success. The fill failure overwrote pre-existing neighboring cells after retained indexed clicks. The isolated Calc pointer correction has supporting real SDK evidence, but these checks do not replace a fresh matched agent comparison.

This wrapper starts from exact2d8879fcb40861ac8f95fdcd0171642e3a19a635 and changes only three driver pins in linux-agent.yml: certification run34580005558, sourceed9fd15e39a1d2acd07c4f3078440c3ab2ad44f2, and release binary SHA2568b50bfbdbd9c98aaa5d0ff9d4f2196b18115b96fe6c2d68847ddb16c21ce6692. Both arms retain the existing hash and live product/protocol/source checks before spending admission. SDK runtime, task assets, evaluator, native backend, grading profile, model and spending rules remain unchanged.

Preparation validation consists of independently hashing the retained release binary, checking its identity receipt, comparing the complete wrapper diff against2d, and parsing the workflow and embedded shell scripts locally. Canonical CI reports all jobs successful; final shared-artifact inspection, merge and post-merge smoke remain parent-owned pre-dispatch gates. No paid run, reservation or new agent acceptance is implied by this preparation. After those gates, use a separate campaign-linux-calc-pointer-candidate for task01b269ae-2111-4a07-81fd-3fcd711993b0 with new OpenSky/native arms. Preserve the original full20 campaign, including its fill failure; this one-task smoke measures the correction and does not constitute a new full20 score.

## LINUX-ASSET-CACHE-01 — repeated upstream asset downloads block unrelated tasks

- Symptom/evidence: frozen fcd V2 font08 CI34624268001 failed HTTP429 while fetching unrelated profit workbook assets before admission or agent execution. Full-profile verification and the named-sheet control require the entire pinned asset inventory, so selected-task downloading alone would break existing grading checks.
- Implemented future workflow change: derive an immutable cache key from exact manifest bytes and cache only its40explicit asset files. Use separately pinned `actions/cache/restore` and `save` v4.3.0 at0057852bfaa89a56745cba8c7296529d2fc39830, following this workflow's commit-pin convention. No prefix restore keys; an unexpectedly nonexact restored key refuses. The unchanged fetch-assets.py still checks every asset SHA on hits and downloads missing assets on misses. Save occurs only after the existing install/fetch step succeeds, before unrelated subsequent checks can fail. No entire task directories, evaluator sources outside asset entries, model outputs, or credentials are cached.
- Preserved behavior: fetcher, all-task profile verification, named-sheet control, driver/native pins, reservation admission and agent execution are unchanged. Both native and OpenSky use the same cache; original test.py/test_gold.py are manifest-listed input assets and intentionally included. A new workflow/source is prepared separately; frozen V2 is untouched.
- Validation: YAML parses offline; every run block passes bash syntax; executed manifest-output step against real committed manifest selects exactly40unique files and the expected manifest SHA; original workflow steps/order/fields remain identical after removing the four additive cache steps. Git diff check passes. No cache/CI/GUI/model execution has occurred.
- Tradeoffs: first cold run or eviction still downloads all assets; cache scope follows GitHub branch/default-branch visibility. Successful fetches are saved even if later driver/profile/setup work fails. Cache content is an optimization, never scoring authority: existing corrupt cached bytes fail the fetcher's pin check, rather than being silently trusted or refreshed. An exact key is not overwritten by save; deliberate cache removal/key-version changes require separate operational action if needed.
- Official action metadata: https://github.com/actions/cache/commit/0057852bfaa89a56745cba8c7296529d2fc39830 and its restore/action.yml, save/action.yml (node20; exact-hit output and explicit paths/key supported).

Remote cache restore/save behavior remains untested. Any future evaluation using this cache must pin the source commit containing this workflow change; it must not be adopted into frozen V2.

Remote validation on exact source2fcd207 completed without a model:
CI34631602968 was a cold miss, verified40assets/downloaded32, then saved the exact
manifest cache. CI34632098391 restored the exact key, verified40/downloaded0 and
skipped cache save. Both passed the unchanged named-sheet control and frozen
b273feec grading-profile verification, opened the original presentation in the
isolated desktop, retained an unchanged input file, skipped model admission, and
verified owned app exit plus temporary removal. Native final screenshot confirms
the presentation/editor rendered. Reports: work/asset-cache-{cold,warm}-validation.json.
No agent result or score was produced. Cache storage is subject to GitHub branch
visibility/eviction; other branches may still start cold. This workflow is ready
for a future pinned source; frozen V2 remains fcd and cannot adopt it mid-run.

The local checker initially assumed HEAD was the old workflow; committing the
change exposed that moving-baseline bug. It now compares against exact fcd for
both original steps and runtime/fetcher/scorer files. Strict checks pass without
weakening their comparison. This is tooling verification, not agent acceptance.

## LINUX-POPUP-AGENT-CANDIDATE-01 — Pin the certified popup build for a future campaign

- Symptom/layer: V2 intentionally uses the earlier ed9 Calc correction; the standalone merged-popup installer workflow does not supply a paid-agent campaign pin. Starting from the hybrid diagnostic branch would also restore an older driver403 pin.
- Implemented preparation: isolated candidate from exact55a2d50 (validated manifest asset cache); only linux-agent.yml artifact run/source/hash pins change to canonical run34594188537, artifact `linux-candidate-release-driver`, source040d0cacfcaf32e6051b372e2e1e38c2e9c4a22f and binary SHA25630afe80f94d32b2e53b6df6950eba6bb74c31b0382462822109fc4b70bdb001d.
- Evidence: retained certified binary and independent build check under work/popup-capture-certified-driver-040; canonical129 and public popup replay in work/popup-capture-merge-acceptance.json. Certified040 full tree equals merged3a8b719e728914adaa27e22852948a4197274e39. Merged driver contains ed9; intervening diff changes capture and popup documentation only, preserving Calc targeting.
- Identity/tradeoff: retain actual040 build identity rather than relabel the binary as merged3a8. Postmerge installer acceptance is separate evidence, not a replacement binary identity. Artifact availability/retention must be checked before future dispatch.
- Validation: local binary hash/retained identity, exact three-pin-only workflow comparison, YAML/shell syntax and unchanged SDK/evaluator/native/cache checks. No new GUI/agent acceptance, CI dispatch, push, score change or V2 adoption. A future evaluation must use a newly frozen source/version; the completed/active V2 artifacts remain unchanged.

### PASTE-L01 — Linux native multiline paste acceptance

The frozen evaluation build refuses native paste. This candidate routes Linux plain-text paste through the compound driver operation, preserving exact window binding and refreshing after uncertain delivery without replay. The positive consumer workflow uses the existing isolated Writer fixture: select the contextual paragraph, paste two lines, save, and assert the exact text with untouched first/last paragraphs. No mocks, clipboard substitution, injected DriverClient or expected rejection. SDK and E2E typechecks pass. Remote acceptance now passes on SDK9cfbb709de8c87fa34f96f19ca6aadf322c83cc5 and driver445884192f616f4fa3be124a3d4b9148d18adc2c (binary SHA256 e9cfd5cd24d9fc2ae1df2bdc443924cbdb7174dd16c6a8dd0af41a91ebcbd770, built by CI34646617341). PASTE-L01 passed in17.64seconds; independent ODT parsing verified both inserted lines and both unchanged surrounding paragraphs. App exit, temporary removal and disposable-container removal were verified. The fixture disables the ordinary ShowTipOfTheDay preference in its fresh profile, with the exact preferences retained as evidence; this prevents a first-launch popup from intercepting the intended document workflow. The paste method took86ms in this case. Evidence: work/native-paste-sdk-445-independent-check.json and work/native-paste-sdk-445-01. Full-format/race/HTML clipboard cases remain separate; the actor-level five-format restoration check does not replace public-SDK coverage of those cases. This work is isolated from the frozen V3 popup campaign; its driver build and all paid outcomes remain unchanged.


### PASTE-G01 — preserve sibling focus and document contents on paste refusal

The positive PASTE-L01 case verifies an actual saved paste. The distinct PASTE-G01 consumer check binds an App to the target Writer document, brings its same-process sibling forward, attempts public App.paste, then verifies focus and a subsequent normal sibling edit. Both saved documents are the external outcome: no unexpected paste in either document and the later sibling typing appears exactly once. It reuses the existing owned two-window fixture and ordinary Tip of the Day preference; the original selection cases keep their existing setup. TypeScript no-emit and whitespace checks pass. Remote PASTE-G01 passed in49.78seconds at SDK aad608b0fee3296749b2dababe50dca390ce5c57 with driver445884192 and binary e9cfd5cd24d9fc2ae1df2bdc443924cbdb7174dd16c6a8dd0af41a91ebcbd770. The expected exact-focus rejection, retained sibling focus and independent saved ODT texts all passed; owned process, temporary directory and container cleanup passed. Evidence: work/native-paste-focus-445-independent-check.json. This test is not a substitute for successful paste, active modal handling or clipboard-owner race coverage.


### GENERIC-SKILL-01 — remove named-app hints and refresh the bundled skill

The alternate driver evaluation prompt carried a named terminal recommendation,
and distribution examples named one calculator. Removed the recommendation and
made samples neutral. The runtime's native paste remains PID/window based with
no app-name selection. Updated the bundled skill's Linux X11 plaintext paste
contract and uncertainty limits. Package dry-run includes the skill; a temporary
Codex skill installation matched its bytes and was cleaned up. Frozen V3 is
unchanged. Its agents used inline API docs; loading the packaged skill into the
next evaluation version remains to be implemented and validated.


### PROGRAM-EXPRESSION-01 — Admit ordinary expressions in desktop programs

- Symptom/layer: V5’s evaluation admission policy rejected coordinate arithmetic, conditional values and templates before either real REPL could execute them. Retained native split-fields evidence also contains a rejected loop; that larger control-flow gap remains open. This is an evaluator limitation, not a driver defect.
- Implemented candidate: arithmetic/comparison/bitwise expressions, logical expressions, ternary expressions and string templates are admitted when every operand already satisfies the existing capability checks. Both branches are inspected even if JavaScript would skip one. There is no code rewriting, app recipe, new import, dynamic method call or document-read authority.
- Evidence: parent workspace `work/v5-program-fidelity-reproduction.json` executes the frozen V5 policy and confirms the rejected expression; `e2e/specs/desktop-expression-policy.test.ts` exercises the candidate’s real admission API.
- Validation: six new policy cases plus24 existing desktop policy cases pass. These establish admission behavior only, not GUI execution or improved task success. SDK/skill/scorer/driver are unchanged; V5 remains frozen at b1d68bb.
- Remaining work: loops, statement branching, helpers and ordinary data operations still need faithful support with scope checks, followed by a newly pinned two-task real-desktop comparison. Do not claim unrestricted JavaScript parity or adopt this partial candidate in V5.

### PROGRAM-CONTROL-FLOW-01 — Scoped ordinary control flow for desktop programs

- Symptom/layer: retained Linux Calc split-field evidence rejected a normal indexed row loop before the native REPL could run it. The V5 expression candidate still admitted only straight-line statements. This is an evaluator-policy limitation, not a driver or task result.
- Implemented candidate: admit ordinary `if`, `for`, `for...of`, and `while` statements, lexical local bindings, `++`/`--`, and numeric data indexing while validating every branch and loop body through the existing public desktop API boundary. It passes the original array-row sequence unchanged to the real REPL; there is no code rewriting or task recipe.
- Scope guard: branch joins retain only authority present before and on all paths. Loop analysis computes the descending fixed point `Hnext = H ∩ T(H)` over the test/body/update transfer before admission; it therefore checks every later iteration without a chosen iteration cap. A screenshot path overwritten in iteration one, or shifted through several aliases, cannot authorize a later read or test. Lexical shadows restore the outer binding's capability metadata. Thus conditional or shadowed app bindings and screenshot observations cannot promote global authority, and skipped assignments cannot preserve a screenshot path. Existing literal app selectors, native screenshot URL-only reads, and filesystem/process/network guards remain unchanged.
- Evidence/validation: `e2e/specs/desktop-control-flow-policy.test.ts` exercises `DesktopProgramPolicy` directly for native and OpenSky loops, cross-cell numeric bindings and their failure invalidation, branch-local screenshot reads, joins, shadowing, unauthorized app branches, path overwrites, and repeated-iteration refusals for `for`, `while`, `for...of`, and cascading aliases. The focused policy suites pass 43 tests and SDK plus E2E TypeScript no-emit checks pass locally. Parent-owned `linux-program-repl` fixtures prepare separate real native/OpenSky REPL and saved-document acceptance; those results are pending and are not claimed here.
- Tradeoffs: function declarations, callbacks, arbitrary computed property names, `var` inside control blocks and unconstrained JavaScript remain unsupported. This source is a candidate beyond frozen V5 `b1d68bb`; it does not change frozen outcomes or establish full parity.

### PROGRAM-LOOP-BINDINGS-01 — faithful ordinary `for...of` headers

- Symptom/layer: the frozen V7 native split cell `for (var row of rows)` and the retained OpenSky split cell `for (const [cell, first, last, rank] of rowsA)` were both rejected by evaluator admission before their respective real REPLs ran. The policy advertised `for...of` support, so this was evaluator fidelity friction rather than a driver or fixture limitation.
- Candidate: accept a single ordinary `var`, `let`, or `const` for-of header with either one identifier or a fixed array of identifiers and holes. Iterable values are treated as untrusted ordinary data. A `var` header has JavaScript's function/global lifetime, including an empty iterable and when nested in a branch or lexical loop, so its binding persists to later REPL cells; overwriting it clears app, screenshot, import, path and numeric authority. Lexical headers remain local and restore any shadowed outer capability metadata. Defaults, rest bindings, nested patterns, object patterns and duplicate names stay rejected.
- Validation boundary: focused policy cases cover both retained header shapes, cross-cell `var` use after an empty iterable, branch/enclosing-loop persistence, lexical shadow restoration, stale screenshot/import/app/numeric refusal, and unsupported patterns. These are local admission checks only. Parent-owned real native/OpenSky REPL tests exercise the same ordinary cells and saved document behavior separately; neither policy success nor this document is GUI evidence.
- Limitation: `var` declarations in ordinary blocks and loop bodies remain outside the admitted language, and an earlier read of a header `var` is not modeled before that header has been admitted. The candidate does not model arbitrary destructuring, callbacks, executable defaults or unrestricted JavaScript.

### PROGRAM-HELPERS-01 — Scoped named async desktop helpers

- Symptom/layer: the retained Linux Calc OpenSky run `12-01b269ae-opensky` rejected `async function fillDown(anchor, blanks) { ... }` before it reached the public V8 REPL, even though the same cell's inline-loop recovery later completed and saved all 46 intended values. The frozen native evaluator has the same helper restriction. This is evaluator-policy friction, not proof of a driver or product defect.
- Candidate: admit only top-level, named, non-generator `async function` declarations with simple identifier parameters. The evaluator retains a persistent top-level lexical frame (`name → binding ID`) and stores binding provenance by ID. A direct `await helper(...)` evaluates arguments in the caller, then resolves free names through that declaration frame before introducing parameter bindings. This makes later global declarations and global reassignments visible to the helper, while caller-local shadows cannot replace its captures. Parameters gain app authority only when that call-site argument is the already-scoped fixture app; ordinary data arguments remain ordinary. Calls can use the existing public desktop actions, lexical captures, awaits, and supported loops. Nested/conditional declarations, computed/dynamic calls, callbacks, generators, defaults, destructuring, object mutation, and cyclic helper calls remain rejected.
- Scope guard: helper bodies use the same binding and fixed-point analysis as top-level code. Parameter scope restores after invocation, while mutations to captured top-level bindings are reconciled to the binding-ID authority store before caller locals are restored. This prevents a fabricated object or parameter shadow from acquiring fixture-app authority, and preserves the existing filesystem, import, screenshot-path, selector, and network boundaries. A failed cell clears stored helper definitions because the actual retained body may be uncertain.
- Evidence/validation: the compact packet above records the exact rejected OpenSky source, its pre-execution message, and the successful inline recovery. `desktop-control-flow-policy.test.ts` adds the retained OpenSky helper, a native equivalent, cross-cell invocation, call-time parameter provenance, fabricated-parameter/shadow rejection, declaration hoisting, lexical-capture shadow refusal, forward global capture refusal, global mutation reconciliation, failed-cell invalidation, and definition rebinding invalidation. Three earlier name-based candidates were rejected during parent review for hoisting/capture/caller-shadow authority errors; the rejected patch and all probes remain recorded in work/scoped-helper-parent-review-{1,2,3}.json. The parent rebuilt policy analysis from the frozen baseline around a single transactional LexicalState store, with scope entry/return and branch snapshots carrying binding IDs. All 50 applicable policy and lexical-state tests pass, including the post-call shadow and transactional rollback regressions; the full E2E TypeScript no-emit check passes. Independent read-only review additionally exercised 16 policy assertions. These are local admission checks only. Parent-owned public native/OpenSky REPL and saved-document tests remain the required real-behavior validation.
- Tradeoffs: no unrestricted JavaScript parity is claimed. This candidate is outside frozen source `64b1eff49542f2181a39c63fc2adc6c52bd37c7f`; it changes neither the V8/runtime nor any frozen evaluation outcome. This isolated candidate updates evaluation guidance and rejection text to describe named async helpers; no frozen campaign prompt is changed. Public PROGRAM-L05/L06 use both real REPLs, call the same helper across cells and require exact saved text AAB.Saved.; they are drafted but unrun. No helper runtime acceptance or unrestricted JavaScript parity is claimed.

### PROGRAM-REPL-01 — Validate program execution through both real transports

- Preparation: `linux-program-repl.test.ts` sends the same loop/conditional/template editing workflow through each actual evaluation MCP wrapper. Later REPL cells save the DOCX, and the test inspects exact saved text. No mocks or model calls. The native case uses the existing App observer only to assert the visible save-format dialog; all task input runs through the native REPL.
- Interface: `withOwnedDesktopRepl` generalizes the existing OpenSky-only client, preserving its wrapper and pending-cell handling. Native needs the installed launcher config; no fallback or alternate native backend is allowed. Unexpected reverse permission requests are recorded and refused.
- Execution path: existing Linux workflow `mode=repl`, `repl_case=program`. This exports the config already verified by `linux-environment.ts`, skips model admission and runs the two new cases on a disposable CI desktop. Existing driver/native/scoring pins are unchanged.
- Validation so far: E2E and SDK typechecks, shell syntax, parent replay of both exact prepared programs and the retained native rejected loop through the candidate policy. GUI execution and cleanup receipts are still pending. No frozen campaign adoption or new agent scores.

PROGRAM-REPL-01 first execution: CI34703469492 on190da401 passed2/2. Parent independently verified both saved DOCX files contain exactly `1: First. 3: Third. Saved.`, actual loop/cell receipts, unchanged keyboard maps and successful app/REPL group cleanup. Native final screenshot still shows the format dialog; the previous saved-file assertion could pass before UI completion. Strengthened both cases to wait for that dialog to disappear before reading the saved file. This preserves the first success receipt but leaves final desktop completion pending the strengthened run. No driver/runtime/scorer changes or agent results.


PROGRAM-REPL-01 strengthened execution: CI34703733095 on f05f6c2 failed OpenSky saved-text acceptance: expected `1: First. 3: Third. Saved.`, actual `3: Third. Saved.`. The format dialog closed. Both awaited loop calls appear once and complete successfully in the actual REPL receipts; this does not prove delivery. Native was unrun because the suite bailed after the first failure. The earlier 2/2 run remains retained, with its UI-completion limitation. Driver identity and runtime are unchanged between these attempts; the cause of missing text is unconfirmed.

- Diagnostic follow-up: program-only `--bail=0` allows the independent native case to finish after an OpenSky failure. Optional `OPENSKY_RECORD_INPUT_RESULTS` buffers actual `type_text` and `press_key` driver arguments/results, including structured delivery routes, and writes them when the MCP closes. It adds no input actions, retries, app guidance, replacement results or filesystem waits between input calls. It does not establish that the app consumed an event. Other regressions and paid evaluations leave this diagnostic disabled.
- Validation: SDK and E2E TypeScript no-emit, shell syntax and whitespace checks pass. A fresh real two-backend run remains pending. No timing workaround or driver fix is claimed; frozen V5 and all earlier outcomes remain unchanged.


PROGRAM-REPL-01 diagnostic execution: CI34704358094 on1e7046f failed OpenSky (`Hird. Saved.` saved) and passed native (full text and final dialog closed). Independent saved DOCX parsing and both final screenshots agree; both app/REPL groups exited and keyboard maps match. The three driver typing responses report `route:global_input`, `delivery.mode:background`, `effect:unverifiable`; this confirms the missing text is not explained by a rejected REPL call but does not prove event consumption. The first diagnostic filter missed modifier chords because the SDK sends them as `hotkey`; included that tool for subsequent diagnostics. No shortcut response or actual X11 event/focus sequence was retained in this run. Source diagnosis remains open; no driver fix, benchmark adoption, paid run or score change.


PROGRAM-REPL-01 server-event observation candidate: program-only fixtures now start a passive X11 RECORD observer before opening each real REPL. It records server-delivered keyboard and focus events, their client/window IDs, key/modifier state and timestamps. It sends no input, selects no window events, and changes no app preference or input delay. The original test program and assertions are unchanged. This is diagnostic evidence about server delivery only, not app consumption or a scored fixture service. Both backends use the same observer. The process announces readiness, stops on owned stdin EOF, and retains event/stderr/exit receipts. `python-xlib==0.33` is installed only for the program reproduction; Python API reference is the project's [RECORD example](https://github.com/python-xlib/python-xlib/blob/master/examples/record_demo.py). SDK/E2E no-emit, Python syntax and whitespace checks pass; real observer readiness, event capture and cleanup remain unverified until CI. Frozen driver and V5 remain unchanged.


PROGRAM-REPL-01 recorder first run: CI34704849370 on cfd8350 passed both saved-text/dialog checks and all owned cleanup. It did not reproduce prefix loss. The observer captured nine focus events per backend, but zero core keyboard events; this is inadequate keyboard coverage, not proof of no injected keys. Changed the recorder to subscribe to device KeyPress/Release plus client-delivered FocusIn/Out, following the RECORD device-event interface. Device records establish server-side key order, not application delivery or consumption; focus records are separate evidence. The fixture now rejects a trace with no key press or release during this known keyboard workflow. That explicit diagnostic coverage check prevents another superficially green recorder result. The first attempt and its limitation are retained in work/program-repl-x11-ci-review.json.


PROGRAM-REPL-01 device observation accepted: CI34705099922 on21f361b failed OpenSky saved text (`: First. 3: Third. Saved.`) and passed native's full saved text/final dialog checks. Recorder captured36paired key press/releases for OpenSky and11 for native, with no unmatched releases or pressed keys left at end. The missing `1` has a device event with modifier state0; the stream preserves order and has no recorded focus event during the typing span. This narrows the failure beyond REPL admission and missing XTEST submission, but device records still do not prove client consumption. Native's three type_text calls produced three Ctrl+V chords; OpenSky produced character keys. This motivates evaluating the existing generic clipboard-preserving driver path, not adding a named-app delay. Both app/MCP/recorder process groups exited, final screenshots agree with independent DOCX parsing and keymaps are unchanged. Evidence: work/program-repl-device-ci-review.json plus original CI artifacts. No product fix or frozen benchmark update.


PROGRAM-REPL-01 hold-timing candidate: passive traces show OpenSky shortcut key press/release at the same server timestamp while native holds each key for about33ms. Exact frozen driver `send_key_xtest` queues key-down, sleeps its existing10ms, then queues release and flushes. Driver candidate57d1b03e046021dbdaca459602c5734170295693 adds a server round trip after key-down so that existing hold interval can take effect. It changes no text payload, clipboard behavior, app setting or delay constant. Native paste remains a separate public operation: its clipboard authorization, payload limits and newline semantics make automatic substitution inappropriate here. Existing Linux typing workflow now builds this candidate in release mode, matching the frozen binary optimization profile, and runs its existing focused Rust checks in release mode. First dispatch must use `build_only=true`; subsequent real public REPL acceptance must pin the actual returned binary hash. No new agent score or root-cause claim; all prior failures remain.


PROGRAM-REPL-01 key-hold build: CI34705788499 succeeded, release binary source57d1b03e046021dbdaca459602c5734170295693 and SHA256867bbbcea46e8624681cca8fe8ae039cc5cc13007caea2cef48ccd7d8ce62ad3. This is a build and focused Rust-check result, not GUI acceptance or full canonical certification. The candidate Linux agent workflow now references that exact build artifact/hash/source for the unchanged program reproduction. Native reference, SDK runtime, input program and saved-file assertions remain unchanged.


### Canonical X11 key-hold binary adoption (2026-09-12)

The same driver source `57d1b03e046021dbdaca459602c5734170295693` produced different bytes in the focused and canonical build environments. Canonical CI `34709344083` passed 83 shared, 39 native and 7 capture declarations, plus the installed-product check and cleanup. Pin its retained release artifact and SHA256 `6af15f02dae0bcb0781084d42378da047313aca3a463d63a4580c157606ce566` in the agent workflow. The previous three paired program passes used SHA256 `867bbbcea46e8624681cca8fe8ae039cc5cc13007caea2cef48ccd7d8ce62ad3`; they remain historical evidence. A public paired program smoke on the canonical bytes is pending. No test assertions, runtime logic, model guidance, or agent budget is changed by this pin update.


### LINUX-OCR-READINESS-01 — setup OCR exceeds its process timeout

- Symptom: native CI34680133899 and earlier OpenSky CI34657062131 stopped in readiness OCR before any model process. Both attempts remain unscored with verified cleanup and zero inference settlement.
- Change: limit only the Tesseract child to one OpenMP thread for both backends. Preserve the screenshot, OCR mode, visible-menu readiness assertion and setup timeout. No agent prompt, product runtime, app routing, task hint or scorer changes.
- Evidence: the exact native failure frame (SHA256 ad41ae592baab41ca60b4231225ce5e56b97d60bd81b0a2dde9821c689919ebe) on the isolated two-CPU exe.dev image with Tesseract5.3.4 took2.322/2.252seconds by default and0.606/0.592seconds with OMP_THREAD_LIMIT=1. All four outputs have identical SHA256 4767fc294fc490efe1e445e7bdd7af5caabdaf7ecfbaaa148883edc4441d1211. Reports: work/v5-ocr-repro-direct.jsonl and work/v5-ocr-cleanup.txt.
- Limits: the10-second CI timeout was not reproduced on exe.dev; this verifies lower CPU overhead on one retained frame, not a proven complete fix or general timing guarantee. Exact-source CI setup acceptance remains pending. Frozen V5 stays unchanged.

Integrated after the V6 pre-agent failure CI34718756462 exposed that the previously prepared change was absent from source242a986. Original V6 remains unscored, cleanup verified, $0 model usage. Driver and grading pins remain unchanged; setup-only acceptance on this combined source is pending.

PROGRAM-LOOP-BINDINGS-01 real-interface correction: CI34721003447 on d0d4b7a admitted both previously rejected loop forms. Both PROGRAM-L03/L04 then failed with `Cannot read properties of undefined` because the test incorrectly expected a header `var` to survive into another async REPL cell. OpenSky persists program-level declarations only (`src/async-repl.ts`); native produced the same runtime error. Existing PROGRAM-L01/L02 both passed and all owned cleanup passed. Retain this failed attempt. The revised tests check header-var reuse after an empty loop within the same cell, then flat destructuring of the program-level array in a later cell and exact saved text. No runtime, native cell behavior or task score changes. Fresh GUI validation pending.

PROGRAM-LOOP-BINDINGS-01 second real attempt: CI34721274659 on569a93d passed native PROGRAM-L04 and both existing controls. OpenSky PROGRAM-L03 completed the editing cells but refused the final Enter with foreground_unavailable: its bound app still named the document window while the format dialog was active. The new test observed the dialog through the external fixture observer, leaving the acting REPL handle stale. The bundled skill specifies observing after window transitions; src/cua.ts updates the bound handle on observations. The corrected test uses the acting OpenSky REPL's getAXState, matching existing PROGRAM-L01. This is a test correction, not a driver focus-policy change. Preserve the failure; fresh validation pending.


PROGRAM-HELPERS-01 public acceptance: CI34729223727 on b00d8a047658e5b994a09b109c523430d9e379ad passed all six real Linux REPL cases. PROGRAM-L05/L06 both saved AAB.Saved. after same-cell and later-cell named async helper calls; L01–L04 loop controls passed. All owned app/REPL groups exited and keyboard maps matched before/after. The driver is the canonical 57d1b03 release, binary6af15f02dae0bcb0781084d42378da047313aca3a463d63a4580c157606ce566. This accepts the bounded shared evaluator syntax, not unrestricted JavaScript or a new agent benchmark score. Evidence: work/scoped-helper-public-acceptance.json; V8 remains frozen.


**CLI-URL-001 — read a returned screenshot file URL (2026-09-13):** The CLI
skill passed a returned `file:` URL through `pathToFileURL`, which expects a
filesystem path and therefore points at a different, nonexistent file. The
example now passes `new URL(state.screenshot.url)` to the existing `readFile`
helper. This is generic CLI documentation only; the preloaded CUA host does
not use this file-reading recipe. The corrected expression read the retained screenshot byte-for-byte through
the public CLI; full invocation acceptance remains false because CLI cleanup
tries to end a driver session even when no driver was installed or used. Both
original and corrected invocations exit1 at that later boundary. Results and
errors are recorded in `work/cli-screenshot-url-review.json`; no new GUI or
agent acceptance is claimed.
The running V9 source and skill remain frozen on their original commit.

### TARGETED-KEY-FACADE-01 — preserve the requested control

The native-style facade now accepts `pressKey(key, elementIndex?)` and forwards the current element target to the SDK. Previously JavaScript silently ignored the second argument and sent an ambient key. The targeted SDK path now retries only the driver’s explicit pre-input `background_unavailable` refusal in foreground mode, preserving the window and element target. The public skill distinguishes targeted keys from ambient keys and value replacement; it includes no app-specific procedure.

On a fresh remote Impress fixture, the previous SDK deleted the selected headline for the facade call and refused the lower-level targeted call. Both candidate paths saved60pt with unchanged single-paragraph text; two real cases passed, along with19 existing facade contract checks, build/typecheck and skill validation. The driver binary is unchanged. These are SDK behavior results; agent benchmark scores remain unchanged pending a matched rerun.

## LINUX-V14-DELIVERY-01 — Identify the measured driver for fresh installations

- Symptom/layer: source-install instructions linked to the fork without selecting the Linux driver tested by the completed V14 campaign. The fork default branch and the frozen driver source differ, so following the repository link alone does not reproduce the measured build.
- Change: README names the exact V14 SDK and Linux driver commits and links to the complete comparison. The Linux typing workflow adopts the already tested bd7c5a5 driver pin and its owned-popup checks; this changes CI configuration, not agent guidance or frozen task results.
- Evidence: V14 retained all twenty matched pairs and forty saved outputs, with OpenSky18/20 and native16/20. OpenSky passed all sixteen native-success tasks. Driver CI34749589458 passed its build, focused Rust tests and four live X11 popup capture checks. The complete comparison and recovery/scoring limits are in docs/linux-parity-v14.md.
- Validation: deterministic three-desktop public SDK gate34782011989 is pending. The measured VM campaign does not substitute for this integration gate. The source installer and Linux measurement do not certify macOS or Windows.
- Remaining limits: one trial per backend/task; both agents failed subscript scope and freeze boundaries. Preserve these failures. No application-specific instructions were added to the product SDK, harness or skill.

### LINUX-V14-DELIVERY-01 setup repair and remaining input failure

CI34782011989 built the exact V14 binary, but all three SDK jobs stopped before tests because a dynamic native-package download no longer matched its old checksum. Delivery commit4f87493 uses the retained native-reference artifact, verifies its fixed SHA, and optionally reuses the successful driver artifact with fixed binary hash and live identity checks. This preserves the frozen source/model/scoring inputs and avoids another driver build.

CI34782566739 then ran all27 SDK cases:20passed and7failed. Six failures were obsolete dialog test setup: Character was sought while its menu was closed; after opening Format through the public ALT+O shortcut, the font field is correctly labeled Family: with a separate value. Updating these setup actions and visible-value assertions passed COORD-L01, SHOT-L02, TYPE-L01 and KEY-L01 on the warm disposable desktop (v14-sdk-repro-03), with four owned-app exits and container removal verified. Earlier failures remain retained.

The seventh failure is unresolved: one of three TYPE-L01 CI runs saved a truncated Unicode prefix, despite no public action error. Later passing warm runs do not erase that failure. A passive X11 diagnostic is being prepared with the same public typing action; do not promote this build as integration-passed until the input failure is understood and the gate is rerun. No application-specific guidance was added to the SDK, harness or skill.

### LINUX-V14-UNICODE-TRACE-01 — retain input evidence on CI

One of three pinned-driver CI runs saved `É near Dublin Zoo — 中文 😀.`
instead of `A café near Dublin Zoo — 中文 😀.` (run 34782566739).
Three subsequent passive warm-worker traces passed; they do not resolve the
original failure. Exact driver-source review identifies temporary Unicode
keycode remapping as a candidate, with no demonstrated cause yet.

The typing fixture can now attach the existing passive X11 RECORD observer to
TYPE-L01 when `OPENSKY_X11_INPUT_RECORD=1`; Linux typing CI enables it and
installs pinned observer dependencies. Public actions, expected saved text, and
driver source remain unchanged. Traces and observer cleanup accompany the saved
DOCX on both success and failure. This records server events, not proof that an
application consumed them. CI 34784123429 passed all 27 cases. Retained evidence confirms three exact
Unicode saved texts, 27 app exits, and three clean observers, each with 76
keyboard events. This does not resolve the original truncation.

### LINUX-V14-OBSERVER-ERROR-01 — preserve a failed program's original error

An observer attached before app startup reported missing keyboard events when
the app readiness fixture failed before taking any input action. Its final
coverage assertion replaced the actionable setup error. The observer now checks
keyboard coverage only after the observed program completes successfully.
Cleanup verification still runs on both paths.

Real remote acceptance: at half a CPU, `v14-sdk-startup-error-01` retained the
Tesseract readiness timeout instead of the no-events assertion; its owned app,
observer, and container exited. Earlier two-CPU and one-CPU public TYPE-L01
probes passed with 76 keyboard events each and exact saved Unicode text. Those
passes do not resolve the original intermittent CI truncation.

### LINUX-V14-COLOR-SCORING-01 — broad instruction, specific reference color

The repeated native background task saved green shades `81d41a` and `5eb91e`;
the frozen reference uses `00a933`. The task instruction only says “green”.
All scores remain unchanged, but the repeat report discloses this ambiguity:
a strict reference failure is not proof of inability to perform the requested
edit. Source document and reference RGB values and hashes are retained in the
local repeat diagnosis. No prompt, scorer, SDK, or driver behavior was changed.

## Mac SDK-owned document fixture (2026-09-13)

The prior native-success fixture refused an existing user TextEdit process,
blocking current-install acceptance even though public `open_target` creates
a fresh exact document instance. The replacement fixture uses that consumer
API, independently correlates the returned window with a new process identity,
persists ownership before readiness or test input, and performs exact close,
cooperative quit, and verified temporary-file cleanup. Desktop state is checked
before and after actions. It never quits a baseline user process.

Real acceptance: all three unchanged Unicode selection/cursor tests passed
against installed SDK c69 and driver f0e316a8 (binary6f11c320), with exact saved
files, three process exits, three temporary removals, and the original TextEdit
instance preserved. PASTE-N01 reached the real public call and failed because
the then-installed driver did not implement macOS native paste; its setup/cleanup
passed and original text remained intact. That failure is retained, not treated
as fixture acceptance of paste. See [current macOS validation](macos-current-validation.md).

### PASTE-M01 — macOS native plaintext paste routing

The SDK now routes generic native plaintext paste through the macOS driver's
exact-target `native_paste` operation, using `clipboard_policy:"leave"` only on
macOS. It retains the Linux receipt requirement of `transfer_verified:true`.
macOS instead accepts only `status:"completed"`,
`target_value_verified:true`, and `transfer_verified:false`: AX value and
selection read-back prove the targeted result, but do not prove a clipboard
transfer or saved document. The driver limits input to 16 KiB plaintext and
refuses controls without a focused, readable AX value and selection. macOS
leaves the payload on the clipboard, matching browser behavior and avoiding a
clipboard-restoration race. Any incomplete or uncertain receipt marks the action
before propagating the error; it is never replayed automatically.

Update 2026-09-13: real PASTE-N01 now passes on SDK99eb490 and driver082df36c, with exact saved two-line text and verified owned-process/document cleanup. SELECT-N01 also passed as a regression control. The first background candidate left text unchanged; the first foreground candidate inserted a literal v. The accepted driver correction carries accumulated modifier flags on foreground chords; the SDK chooses that exact-window route before dispatching modified macOS keys. Both first failures are retained. The packed SDK and skill were installed and verified, and the unchanged stable driver signature retained both permissions. Evidence: work/macos-paste-modifiers-01/acceptance.json, work/macos-selection-modifiers-01/acceptance.json, and work/macos-sdk-install-99eb490/acceptance.json. This is targeted acceptance, not the canonical release matrix or full clipboard-format parity.

### MAC-NATIVE-OPEN-CLEANUP-01 — quit only SDK-owned test instances

OPEN-N01 previously closed its two document windows but left empty processes
running. Its fixture now observes the unchanged public open/close calls through
a separate facade, records exact window and process identities before returning
to the test, and verifies cooperative process exit before deleting documents.
It never mutates the frozen SDK object or quits a baseline user process. Action
and cleanup failures are both propagated. The initial frozen-method failure is
retained, along with a later independent NSWorkspace launch timeout.

Real acceptance `work/macos-open-cleanup-04`: OPEN-N01 passed in 19.29 seconds;
both owned instances exited, the temporary directory was removed, and the
pre-existing TextEdit instance remained running. Three focused non-GUI checks
and TypeScript validation passed. This validates lifecycle cleanup, not broader
launch reliability: the same installed driver later timed out on a fresh launch.

### MAC-CAPTURE-LAUNCH-01 — distinguish capture grants from fresh launch

Both daemon-reported permissions are granted. The installed SDK captured an
existing TextEdit window successfully; its actual PNG was visually verified and
removed afterward (`work/macos-capture-existing-01/acceptance.json`). No input
was sent to that user window. Fresh `open_target` intermittently times out in
NSWorkspace before any app is observed; restarting the same signed daemon
allowed one opening test to pass but did not resolve subsequent timeouts.
Further permission prompts are not supported by this evidence. A separate
shell-sandbox preflight failure must not be labeled a locked user desktop.


### MAC-CAPTURE-LAUNCH-02 — protected-folder consent is separate

Further diagnosis narrowed the queued native open to an unanswered Documents-folder access request. Accessibility and Screen Recording do not authorize protected-folder file access. The user has been asked for that specific permission; its public-SDK opening acceptance remains pending. Temporary-file paste and selection tests run successfully on the installed daemon. A separate draft corrects timeout replies to report unknown launch outcome and forbid automatic replay; that reporting change is not yet installed.

### SELECT-M02 — replace per-character selection with a native range operation

SELECT-N01 passed its saved Unicode-file assertion but took58.69seconds including its fixture. The macOS SDK still walked from the document beginning with individual keyboard events, and SET-037 retains an earlier long-paragraph timeout. This is an input implementation gap, not a reason to increase the evaluator deadline. A generic driver selection-range operation is in preparation: match live AX text, disambiguate context, set one UTF-16 range, verify range/caret, and propagate uncertainty without keyboard replay. The SDK candidate routes through that primitive. Real short/long selection, cursor-edge, and ambiguous-refusal acceptance are pending; no new pass is claimed here. The long-document fixture uses a fresh owned app/document and an actual saved-file oracle.


SELECT-M02 acceptance update: SDK595250e and driver03d6078f (binary3fb0866809eabadf47a04fb1cf8bd39fd30b244dc417c21cfbdb0bb229fa94df) passed all five real selection cases: the existing Unicode contextual replacement, a match beyond a2,000-character Unicode prefix, cursor-before, cursor-after, and ambiguity refusal preserving an established selection. The paste regression passed too. Saved files, exact process exit, temporary removal, and baseline process preservation were checked for all six workflows. The short case decreased from58.69s to16.28s including fixture; the long case passed in15.75s. Overlap ambiguity, strict snapshot binding, writable-range preflight, exact focus, and retained-object lifetime were corrected during review before live acceptance. The SDK and generic skill are installed; canonical release validation and unsupported AX controls remain separate. Evidence is linked in macos-current-validation.md. A fixture-only TypeScript issue was also corrected: lifecycle observation exposes the public SDK interface rather than pretending its forwarding object contains private class fields. No fake driver selection behavior was added; real saved-file cases own selection acceptance.

### MAC-NATIVE-PASTE-01 foreground observation follow-up

Integrated driver `a1949452` returned unknown after one paste chord in a fresh
public-SDK document; its AX and saved file remained unchanged. No input was
replayed. Candidate `028471ff1d307b9455c39039f9aa5e1b73d4da05` keeps the exact
window activated through the existing bounded AX/clipboard read-back, then
restores focus. Background delivery, clipboard ownership checks, and the
unknown-outcome contract are unchanged. Its signed release build and real
`PASTE-N01` saved-file assertion passed (16.31 seconds including fixture).
This is one passing candidate attempt, not proof that the intermittent cause
is eliminated. [Driver PR #19](https://github.com/tanishqkancharla/cua/pull/19)
retains that distinction and the outstanding canonical macOS GUI coverage.

### SELECT-M02 Space-transition control

The same candidate's long selection control verified selection but refused
subsequent typing because its exact window was off the desktop. A separate
selection-only diagnostic paired driver window records with independent
CoreGraphics observations: the document remained on Space 3 while active
Space changed from 3 to 3050, and both observers reported it off-screen. The
independent observer was already off-screen immediately before selection, so
selection is not established as the transition's cause. The visibility guard
was not weakened, and this diagnostic dispatched no typing or paste. Both
workflows cleaned their owned processes/documents and preserved the existing
user app. Stable-desktop saved-file acceptance remains incomplete; this result
is separate from the prior five successful selection workflows and Linux
agent scores.

### LINUX-V14-UNICODE-TRACE-02 — observe application text changes

A new passive, exact-process AT-SPI observer captured 51 events during one
unchanged public `TYPE-L01` workflow on the frozen V14 driver: 32 insertions,
three deletions, ten selection changes and six focus changes. The paragraph
insertion payloads reconstruct the complete requested Unicode sentence, and
the independently saved DOCX matches it. The test passed in 12.00 seconds;
the keyboard map was unchanged and the app, observer and container exited.
This establishes a usable application text-event channel for this workflow,
not the cause or elimination of the earlier intermittent corruption.

The first attempt stopped before app launch because the image omitted AT-SPI
introspection metadata. The succeeding attempt extracted only the metadata
matching its existing 2.52.0 runtime; no app libraries were installed or
upgraded. That setup failure is retained. The observer's optional `get_path`
lookup is unsupported by Python GI, and its errors remain in the trace, so
stable cross-paragraph identity is not yet verified. Correct that field before
future CI integration; do not spend more identical warm typing attempts.
Observer timestamps describe receipt time, not exact application execution.

The remote trace and DOCX hashes matched their collected copies before the
owned staging directory was removed. No model evaluations were launched and
no V14 agent score was changed. Trace SHA-256:
`aae9404415f5fb25c581e32fd7c891509d84f71567063f48276ca1e479dc7ad6`.

LINUX-V14-UNICODE-TRACE-02 CI integration: the normal typing fixture now has an
opt-in `OPENSKY_ATSPI_TEXT_RECORD=1` recorder scoped to its owned process. The
typing workflow enables it alongside X11 key-event capture for `TYPE-L01`.
The recorder uses the distro Python with GI metadata; agent prompts, public
SDK actions, and saved-document assertions are unchanged. A workflow input can
select a focused test-name pattern while the empty default retains the full
suite. Both observers must preserve the original program failure and retain
their own cleanup/error evidence. Source identity uses retained local proxy
IDs rather than the unsupported GI path method. Full E2E TypeScript checking,
Python syntax compilation, shell syntax and diff checks pass. Real focused CI
validation remains pending; the earlier warm success does not certify this
changed fixture.

LINUX-V14-UNICODE-TRACE-02 accepted on SDK `8d36e31eeb362deed9e7c0aeae9b9ee09b3cf008`:
[focused CI 34812655608](https://github.com/tanishqkancharla/opensky/actions/runs/34812655608)
passed TYPE-L01 and KEY-L01 on three fresh desktops (6 passed, 21 intentionally
skipped). Driver source/binary pins remain V14. Independent collection verified
all six saved DOCX contents, unchanged keymaps and exact owned-app cleanup.
The three Unicode traces contain 48/55/50 exact-app events, each with 29 paragraph
insertion payloads reconstructing the expected complete text under one retained
paragraph proxy ID. Both observer processes exited cleanly in every attempt.
Optional metadata lookup errors for disappearing objects remain recorded (six
per trace); there were no callback errors. A final focus event can drain during
listener deregistration after the stop request; confirmed process/group exit is
the shutdown evidence. Download ZIPs were removed after hash-verified collection.
This accepts the observer integration; it does not resolve the original typing
flake or change frozen agent scores. Do not repeat identical successful probes.

MAC-PASTE-FOCUS-01: independent review of driver `028471ff` found the bounded
readback remains inside foreground activation with one paste dispatch and the
existing target/clipboard guards. The remaining narrow acceptance is explicit
foreground restoration, which PASTE-N01's saved-file assertion did not measure.
New PASTE-N02 opens two independently owned TextEdit instances through the public
SDK, selects the target, puts the other instance frontmost, pastes once, then
asserts the other instance is frontmost before saving. Actual target file content
and the unchanged sibling document are separate outcome assertions. A read-only
NSWorkspace PID observation is exposed as an external fixture; it is not an SDK
internal-call assertion. Typechecking passes; real desktop acceptance is pending.
The prior Space-transition failure remains retained. This does not require new
permissions, modify the paste implementation, or add app-specific agent guidance.

MAC-PASTE-FOCUS-01 first attempt stopped before paste when public bring_to_front
could not activate the owned witness. A user-requested identical retry returned
from bring_to_front but the independent observer saw Codex frontmost throughout
its five-second setup check. The user reported concurrent desktop use; neither
attempt proves an activation defect. Both exact test processes/documents were
cleaned in both attempts, preserving user PID56231. The original failed tests
remain retained. PASTE-N03 isolates paste restoration by reading the existing
non-TextEdit foreground PID, checking it remains foreground after target selection,
pasting once, checking restoration, and verifying the exact saved target file.
It neither activates nor sends input to the observed foreground application.
PASTE-N02 remains a distinct persistent-activation/isolation workflow.

MAC-PASTE-FOCUS-01 narrow acceptance: PASTE-N03 passed18.53s on SDKc881f01
and installed driver028471ff / binary8be5bec. Independent observations show
Codex PID17199 before selection, after selection and after paste; its foreground
was restored without directing input at it. Actual target file contains the
payload exactly once. SELECT-N02 control passed15.46s on the same candidate,
changing only the final contextual match beyond the long Unicode prefix. Both
owned apps/documents were removed and user TextEdit PID56231 remained. The two
PASTE-N02 setup failures remain distinct; persistent activation has not passed.
These results accept the narrow paste correction and its regression control,
not intermittent-failure elimination or the canonical macOS release matrix.

LINUX-V14-UNICODE-STALL-01: one new controlled application-processing diagnostic
reproduced silent Unicode loss on unchanged V14 SDKc69/driverbd7/binaryba8.
The fixture paused only its exact owned Writer PID295 through a retained pidfd
after observing the first remapped é keypress. /proc proved it stopped; the
watchdog resumed it after654.64ms, and independent parent cleanup proved the
same process was running again. The ordinary public TYPE-L01 actions were
unchanged. typeText returned success, but the saved DOCX contained
`A café near Dublin Zoo  中文 😀.` (missing the em dash). Independent AT-SPI
insertion payloads reconstruct that same incorrect text. XRecord shows the
em-dash mapping installed, its keypress delivered, and its mapping restored
while the app remained paused. Thus a server-delivery round trip plus200ms
is insufficient to protect a deferred client's temporary-keymap translation.
This is causal evidence for the induced loss, not proof of the identical cause
for the historical missing-prefix/uppercase-É failure. Native under the same
stall is unrun; this diagnostic is not an agent parity score. Preserve the
existing real keyboard semantics and replace elapsed-time-only map lifetime
with an application-consumption barrier; merely increasing the sleep is not
an accepted fix. All three observers and the owned app exited, keymaps matched,
and the disposable container was removed. Compact local evidence is
`work/v14-app-stall/acceptance.json`; the saved DOCX SHA-256 is
`5935df4377d0cce61e21820aa08734441aed37cb5a344a96069c2f2da86af482`.


### MAC-BROAD-01 — intermittent native document opening and installed-browser metadata

The broader September 14 macOS run passed 16/18 distinct checks on SDK e6dbbb06
(runtime byte-identical to installed 595250e) and driver 028471ff / binary 8be5bec3.
PASTE-N03 and SELECT-N02 stopped in public `open_target` before test input with
`native_target_unproven`. One independently observed fresh process showed only
an Open panel; the other had the requested-title window but null AXDocument
metadata plus an auxiliary layer-0 window. This proves an opening/identity
reliability gap, not a causal selection/paste defect or user interference.
Product behavior is unchanged; exact ownership guards remain in place. Next
diagnosis should capture the raw launch response and PID-filtered document-URL
observations within one fresh open-only control. No replay of the failed input
or title-based adoption is appropriate.

The first Chrome case separately failed before launch because strict signature
verification rejected FinderInfo metadata on the installed app. After explicit
user approval, 69 backed-up metadata entries were removed, full Google signing
requirements passed, and all nine browser cases passed. No code/profile changes or
weakened signature checks. The initial failure remains recorded. All test-owned
processes/documents were cleaned; two failed launches needed independently
verified manual process cleanup, preserving the user's existing TextEdit.

Evidence and limits: [Mac validation](macos-broad-validation-2026-09-14.md),
local `work/macos-broad-20260914/acceptance.json`, `open-failure-review.json`,
`recovery/`, `chrome-installation-repair.json`, and `browser-cleanup.json`.
No matched Mac agent score, platform scroll acceptance, or full release-matrix
claim follows from these checks.


### DOCS-AGENT-01 — duplicated onboarding and stale capability descriptions

The agent skill required about 3,250 words up front, mixing preloaded-tool and
CLI hosts, preferred and legacy APIs, and platform implementation details.
The README repeated those details and incorrectly described native paste as
unavailable. CLI help implied automatic driver installation and listed a stale
skill directory. This was documentation friction, not a driver failure.

The rewritten skill keeps the common `cua` entry points, action signatures,
observation/focus rules and uncertainty handling in roughly 685 words. Setup,
advanced browser context, text-input restrictions and legacy fixed-target
operations are separate packaged references. The README now leads with agent
and SDK quick starts, and CLI help uses `cua` with accurate setup descriptions.
Runtime integration details remain in `docs/runtime-reference.md`. Instructions
remain app-independent; the core preloaded-host path needs no filesystem access.

Validation: TypeScript build; three existing skill installation/evaluation-receipt
tests; a real temporary skill installation proving all four references match;
npm package dry-run proving all five skill files ship; local-link validation;
and YAML/frontmatter/scaffold checks using the installed JavaScript YAML parser
(the standard Python validator lacks PyYAML here). Independent source review
corrected emitted-versus-returned observation wording and a missing socket alias.
Temporary package cache and installation artifacts were removed. This changes
future skill receipts, not frozen runs, and supplies no new agent score or GUI
acceptance evidence. Hosts exposing only the core skill retain ordinary actions;
advanced operations require their linked references or host-provided API docs.

## CHROME-LAUNCH-01 — Prepared process precedes native window registration

A reported intermittent visible `cua.createBrowserTab("chrome", url)` failure
raised “The isolated browser launched without an exact ordinary window.” The
SDK called `browser_prepare` once and immediately enumerated windows once;
process readiness need not imply native window readiness. No raw failing driver
trace was supplied, so this timing explanation remains inferred from the code.

The SDK now polls `list_windows` for the same prepared PID and owned session
at approximately 100 ms intervals for a five-second monotonic window-readiness
budget. It stops immediately on an ordinary window and preserves the existing
exact browser/tab binding and navigation checks. It never repeats preparation,
launches another process, or falls back to a user browser. Exhaustion follows
the existing confirmed owned-session cleanup and lease retention on cleanup
failure. Enumeration errors propagate immediately; headless launches bypass
window enumeration. An in-flight driver RPC retains its own timeout, so the
five-second budget bounds retries rather than cancelling a slow RPC.

Validation: TypeScript build and all 105 tests in `typed-browser.test.ts` and
`cua.test.ts` passed. Added deterministic coverage for empty and auxiliary-only
window observations followed by readiness, bounded timeout with confirmed
owned-session/lease cleanup, and enumeration failure without replay. Existing
first-read success, exact binding/navigation, headless and failed-cleanup tests
remain green.

Existing real-driver `TEXT-B01` was attempted on macOS 27.0 (26A428), with
vendor-signed Chrome 154.0.8037.98 and the already provisioned OpenSky driver
0.23.2. It failed during `browser_prepare`: Chrome exited with SIGTRAP before
exposing DevTools, before the changed window loop. Two direct launches with
fresh profiles (including a temporary-directory profile) also exited with
SIGTRAP and “Failed to get the path for 1001.” This is a separate unresolved
browser-startup blocker; it does not establish the cause or acceptance of this
SDK fix. `PASTE-B01` was not run after that prerequisite failure. Exact owned
process cleanup was verified after every attempt; generated Chrome crash dialogs
were closed without sending reports. The temporary vendor bundle
was removed from Applications and retained with the local validation artifacts.
No live delayed-window recovery, new benchmark score, or installed-package
update is claimed. Recreated from the user's written specification; the original
patch from the other Mac was unavailable.

## SET219 — Driver0.34 explicit transport compatibility

Closed upstream schemas retire numeric index/snapshot aliases, per-call window
timing and native screenshot format/scale hints. The OpenSky fork explicitly
advertises inputCompatibility=token-only-v1 in its verified offline identity.
CLI and MCP clients normalize only those aliases, retain exact token/PID/window,
and refuse index-only input before sending it. Legacy helpers retain arguments.
Native PNG's redundant hint is omitted; JPEG/scale overrides refuse explicitly.
No tool input is retried or broadened.

For explicitly flagged Mac helpers, SDK startup uses trusted daemon-launch
observation settings250ms/50ms; explicit host values win. Launch Services and
spawn fallback receive the same settings. Existing daemons are not restarted or
reconfigured by ordinary calls. Short observation budgets can omit late changes,
so fresh outcome observations remain necessary.

Companion Driver draftPR25 upgrades0.34 while retaining OpenSky identity and
permissions. Current campaign SDK/Driver passed owned app inventory, browser
Unicode/paste, TextEdit selection/sheet/format, Calculator timing (median511.50ms),
Clock and loaded Safari URL checks. These runs include other campaign changes;
they are not isolated acceptance of this clean SDK PR or a new paid score.
Focused public CLI/MCP inert transport/launch fixtures cover compatibility,
refusal-before-send, legacy arguments and host overrides. Clean build and141 focused tests pass. The clean PR checkout now passes actual
PASTE-B01/TEXT-B01/KEY-B01 on final signed Driver d0b065bf12bf81cab99c7566a43a466277a3c722
with exact owned cleanup. New KEY-B01 proves selection before typing, trusted
input and exact Unicode replacement/current title; native Cmd+A coverage remains
in the campaign because its selection metadata API is a separate local change.
Linux/Windows and canonical desktop matrix not claimed.

## SET220 — Cold native Chrome page accessibility

Companion Driver draftPR27 queries the app root AXRole before existing bounded
enablement. Read-only root-role witness restores page controls without native
plugin or setters. New AX-N01 cold native app regression passes on installed
Driver d5a4330615be0b7568ffc1a8994c313f88b0381b: one owned prepared process,
exact ordinary window, loaded loopback page/Count, no typed browser acquisition.
Build-independent E2E typecheck and exact cleanup pass. Mac-only evidence;
canonical platform matrix and fresh resource comparison remain pending.

## SET217 — App-scope Find control window

Observed main AXFocusedWindow and Find focused-control window differ. New Driver
PR28 exposes the exact owner-checked visible focused control window. App scope
prefers/probes it for observations/indexed actions; Mac named-app ambient keys
and typing follow focused keyboard window separately, and opaque CUA handles
remain document-bound. Exact input ancestry/token guards remain unchanged.
Whole focus selection5/CUA23 contracts/build/typecheck pass. Actual clean FIND-N01
proves Next2of2 / Previous1of2 / Close and wrong-main refusal before input on
signed Driver dfbf383. Local page initially0of2 is normalized with one explicit
first-match Enter; no product cause for that fixture substate is asserted.
Canonical matrix and fresh affected paid comparison pending.

SET217 selection follow-up current installed97aa26e: unchanged-runtime extended FIND-N01 first reproduced bring_to_front_exact_window_unverified; focused-editor fix now accepted by the same real keeper in campaign and clean SDK. Actual panel-owned select_text verifies location0/length6, next typeText replaces domain with documentation, then clear/close; exact main-document negative click still refuses. Six existing SELECT-N01/N03/cursor_before/cursor_after, FORMAT-N01(savedRTF), SELECTION-OBS-N03(two owned windows) pass; all GUI cleanup clear. Mac511+2 units pass (desktop ignored/skipped not acceptance). Fresh paired Terra verification pending; canonical platform matrix and other app auxiliary surfaces remain pending.


SET217 iteration102: matched real native/SDK Find setValue changes the query without computing matches; focused typing computes1of2 on both. Shared Chromium behavior; no targeted SDK fix. Previous reviewed1117/1118 pair reused transparently, preserving worse1.54179 index. Current real FOCUS-N02 two-window isolation passes. MENU-N05 filename setup and DOC-N01 cold launch fail before menu/resource acceptance (including unchanged daemon restart and temporary-path control); cause unproven. Fresh current TextEdit1125/1126 both preserve exact original file and cancel MoveTo/Other; SDK initial primary file-label click refuses exact editor focus then secondary Open succeeds, awaiting matched native click classification. All exact owned cleanup clear. Full canonical matrix pending.


## SET224 — Repeated Mac fixture module compilation dominates setup

Layer: E2E fixture setup, not paid computer-use performance. Current lifecycle helper source compiles in19.014s with fresh module cacheA,0.322s reusingA into a different executable,18.377s with fresh cacheB. All three read-only desktop-state probes pass; no app/input. Three lifecycle fixtures now share a private project compiler-module cache while invoking swiftc for current source into each existing isolated helper path. Compiler owns module dependency/toolchain invalidation; source hash checked before/after compilation, no executable reuse. Process/window ownership, fixture activation and exact cleanup unchanged. Per-fixture compiler setup receipt records elapsed/source/binary/cache. Validation pending real changed-source compiler keeper and affected existing Mac E2Es. Other bespoke helper fixtures remain unchanged until needed; no paid score gain from faster setup claimed.

SET224 validation: real compiler keeper changes Swift source and proves separate old/new executables produce v1/v2 despite shared modules. Full E2E typecheck passes after correcting the pre-existing SHEET-N02 fixture generic to include overridden documentText (runtime unchanged). Existing actual SHEET-N02, OPEN-N01 same-named documents and VALUE-M01 Maps writability all pass with exact outer cleanup. Lifecycle setup receipts show18.579s first compile,0.315s foreground and0.309s document, each current-source executableReused=false. No paid runtime/code change or resource score gain claimed.


### SET225 — Recover explicit Mac AX walk timeout before returning missing controls

Actual iteration104 matched file-open control: native public CUA exposes Requested.txt; primary filename click selects its documents parent, then one advertised Open Finder item opens the exact resource. Unchanged SDK default walk stops at 1000ms: truncated=true, reason=timeout, pending64, visited449, returned=total272; requested filename absent. Separate diagnostic-only forwarding timeout5000 exposes filename and one advertised Open succeeds with exact document URL/body. Primary editable focus refusal corresponds to native misselection and is not repaired here; earlier RTF AXOpen false acknowledgement issue13 remains separate, not reproduced by fresh TXT. All three app/helper cleanup receipts pass; raw diagnostics retained.

Issue23 candidate adds exactly one same-PID/window read at5000ms when Mac driver explicitly reports nondegraded timed-out traversal with pending nodes; current capture tokens/pixels replace the partial read. No input/launch replay, guessed completion, permission change, cross-platform retry or executable reuse. Complete observations keep default fast path. A second incomplete read remains partial; pathological trees can cost up to another5s and still lack controls. Unit and existing real GUI gates before paid verification; acceptance pending.

SET225 actual acceptance: campaign115/review80 focused SDK/facade tests and both builds pass. Clean full E2E typecheck initially finds existing SHEET-N02 dependencies on campaign-only fixture fields; test now independently correlates public exact window ID to one native PID, both checkouts typecheck. Existing OPEN-N01, SHEET-N02, WINDOW-N01/N02 pass4/4 after explicit Safari preparation, exact cleanup passed; initial no-Safari setup failure remains retained. Patched public SDK unmodified-control script performs default1000ms read, explicit timeout/pending nodes, one5000ms read per observation with samePID/window, then exposes exact Requested.txt and one advertised Open succeeds; exact requested URL/body and independent current window inventory proved. Native still selects parent on primary click; SDK focus refusal remains, no input or launch replay. Driver/signing/permissions unchanged. Local iteration104/file-open-control/acceptance.json and native-timeout-existing-gates-prepared receipts. Paid verification pending; complete platform matrix pending.

SET225 paid verification104: fresh independent cold Terra native1152/SDK1153 both complete actual Open/resource/title selection/caret/MoveTo/Other/cancel flow; exact input fingerprint and app/helper cleanup pass. SDK105.025s/native128.199s time ratio0.819235, input526866/362011 ratio1.455387, estimated cost0.4504704/0.2969152 ratio1.517169. Best-resource index81.9235 improves saved103 pair90.5465, while input/cost worsen; agent/model latency choices differ, so no isolated causal paid gain. No raw per-arm driver timeout trace; controlled deep-file repro proves recovery, not paid transcript. SDK first undeclared assignment fails shared scope guard; filename primary exact-focus refusal and RTF AXOpen-25205 false acknowledgement persist. Native GoTo opens PathTextField; SDK uppercase chord exposed none before direct exact-resource Open. Matched fresh owned TXT super+shift+g control subsequently exposes actual GoToWindow/PathTextField on both interfaces; RTF-specific gap remains unclassified and no speculative keyboard fix. File-menu observation friction appeared under historical native1137 too; excluded from SDK-specific attribution.

### SET226 — Pair writer owns the controller lease

Current pair recorder used caller sequencing alone. It now acquires the same nonblocking arm-run lease before parsing/writing pair bookkeeping. Actual held-lease check refuses before changing the pair receipt; normal completed pair write succeeds. Durable isolated subprocess test replaces database access with a tripwire and proves admission rejects before it;6 parent feedback tests pass. This parent-only safety change affects no desktop inputs or paid metric definition. Current104 remains running with4 selected tasks pending.


### SET227 — Shared declared handle guidance and scoped Dictionary cold admission

Iteration104 native Maps1156 claims completion but parent before-action map proves first intended ZoomIn90 hits Viator summary after repeated getApp resets indices; actual ZoomIn29 executes once, so second required zoom absent. Failed baseline remains incomplete/unscored, cleanup passes. This is identified native agent procedure, no SDK runtime repair. Shared second sentence now explicitly declares app once/reuses for every listed action; same prompt text and revision hash apply to both. Native retry2 required; no SDK dispatch using incomplete1156. Existing completed TextEdit/Calculator pairs retain their matching older instruction hashes.

Selected Dictionary13-04 has only word lookup/scroll, no persistent artifact mutations. Cold admission now scopes Dictionary to word-lookup family; Calendar and Dictionary bookmark edits refuse.7 parent feedback tests pass, incl minimal two-sentence backend-only difference/hash and scoped admission. Runtime unchanged, prior actual gates remain applicable. Source freeze refreshed before next dispatch.


## SET228 — Driver upgrade lost native tab object identity; explicit binary contract gates
Safari1160 remains incomplete: same-title tab indices132/133 exchange physical order without selection-change rows; final task window is replaced. Focused SDK reproduction120/121 and native comparison establish the missing observation data. Old0.34 actual TAB-N01 fails83/84→84/83; WINDOW-N01/N02 pass. Old fork exported CFEqual-backed native_object_id; the upgrade switched to SnapshotStore and omitted it. Driver draft30 adapts this existing local behavior to lock-held exact semantic publication, with opaque identities, aliases ambiguous, no additional native retains, and exact current-payload read. Tokens/PID/window/session rules unchanged; passive/probe/capture metadata is absent. Core906/Mac512 units pass(6 ignored Mac); signed f6d81a7 runtime installed with same certificate and both TCC grants true. Fixed TAB/window/sheet pass; initial OPEN-N01 correlation failure retained, exact owned TextEdit34698 cleanup recovered by independent parent audit; unchanged OPEN retry passes. Calendar DIFF-C01 and Finder ID-F01/LABEL-F01 pass. Full canonical platform certification pending. Issue opensky25 / driver PR30.
Parent GUI summaries now derive named passed contract IDs from actual Vitest JSON and pin before/after driver SHA. Dispatch requires TAB-N01/WINDOW-N01/WINDOW-N02 for that binary; eight parent tests cover changed source/task, missing/wrong binary gates and writer lease. Paid Safari verification pending; no resource gain yet.

## SET229 — Generated slider ID projection recognizes settable/value metadata
Existing COMPACT-F01 fails on private _NS:86 in actual Finder resize slider: existing compactor only accepted action-only trailing blocks, while0.34 emits actions+settable+value. Candidate recognizes that exact bounded metadata shape, hides only the generated ID, and preserves action/value/settable/index/raw identifier/current token. Unknown shapes and multiline content remain verbatim. One additional deterministic check; actual existing COMPACT-F01 and focused runtime gates pending. Separate SDK display gap from driver-native identity repair, no input change or resource gain claimed.

Clean review SDK remains narrower than the campaign SDK; the slider display patch is campaign-only, not part of this review branch or driver draft. Native object metadata is consumed by the campaign SDK; a focused upstream SDK adaptation remains needed.

SET228/229 final local gate: exact f6d81a7 binary b08c2794, campaign SDK with slider projection, all nine existing TAB-N01/WINDOW-N01/N02/ID-F01/LABEL-F01/COMPACT-F01/DIFF-C01/OPEN-N01/SHEET-N02 pass and owned cleanup clears. Final run includes OPEN again; previous failure/retry retained. No driver source edit after unit/rebuild; previous unrelated cargo-fmt changes restored before runtime commit. Clean SDK review branch remains narrower and is not assigned this campaign runtime acceptance. Paid affected verification follows.


## SET230 — Exact setup ownership and truthful cleanup admission

Layer: parent benchmark orchestration. Final iteration104 audit found Finder setup window54889 still visible: Finder's process inventory omitted its launch date and the GUI cleanup planner silently treated its newly created window as unowned. The original failed audit and earlier optimistic receipts remain historical evidence. Exact preparation before/after receipt proved only that (PID43543, window54889) was created; recovery closed that window and re-inventoried, preserving Finder's process.

Implemented: fresh ordinary windows without process continuity or an exact creation receipt block dispatch as unproven. A common validator requires a positive app/PID/window identity absent from both original baseline and preparation-before, present in preparation-after. Both active GUI and paid-arm preparation callers forward this exact ownership; declaring one window does not authorize other windows in its PID. Final read-only audit can preserve explicitly supplied preexisting process-launch identities and exact window pairs, rejecting additions. Calendar84295 and its two windows were present before these tests and are preserved; no Calendar ownership is invented.

Validation:26 parent tests passed, including reused PID, hidden/revealed baseline, failed close, missing launch date, unrelated window and absent after-proof. Final actual Finder ID-F01/LABEL-F01/COMPACT-F01 pass with exact newly prepared window cleanup; existing9 driver/SDK gates remain passed on unchanged signed binaryb08c2794. Final scoped inventory passes with no benchmark-owned catalog app windows or native helpers; preexisting Calendar remains. Process change makes no product speed/cost claim. No permissions reset or VM.


## SET231 — Native file labels use collection selection without editor focus

Layer: Mac driver selection routing, draft cua#31 / SDK issue26. A matched held-handle TextEdit controller opens the original controlled RTF after one advertised Open on both interfaces. Before the repair, SDK's preceding filename click falsely requires editable AXFocusedUIElement identity and returns an error; native acknowledges its mapped click. The label exposes a native file URL, AXOpen and AXSelected while AXValue is settable for rename. The old selection helpers admit only row/cell/list-item/image roles.

Implemented on runtime ea579178149dd0e696b6b8e723a04a742d3b1f42: admit only native file-URL/AXOpen-backed AXTextField labels through the existing exact selection/read-back path; preserve existing selectable ancestor priority, input tokens/window/PID gates, pointer policy and actual ordinary-editor focus checks. The first candidate passed FILE-N01 but FINDER-N06 failed and its teardown error masked the first failing step. Prefer existing ancestor containers so Finder's established row behavior is preserved. Retain that failed batch and temporary fixture as diagnostics; do not claim a separately traced inline-rename mechanism from it.

Validation:513 whole Mac units/6 ignored plus2 helper integration tests pass. Corrected actual FILE-N01 fails old f6d driver with the exact editable-focus error and passes final ea579 driver; one filename click selects/preserves selection, one advertised Open opens the exact unmodified resource. Initial keeper incorrectly assumed unselected initial filename; corrected to accept the observed boolean, retaining its failure. Existing actual FINDER-N06, WINDOW-N01/N02, TAB-N01, CLICK-M02/W01, FOCUS-N01, SHEET-N01 all pass final signed binary bfeb7f44 with exact owned cleanup. Repeated original RTF reuse control now has no click/Open error and reuses exact Untitled window55697; native matched control acknowledged both. Final keeper selected-label case is live; no forced unselected-label native comparison claimed. Stable cert/TCC retained. Affected paid verification pending; full canonical platform matrix pending, drafts remain drafts.

Issue13's NoValue distinction already exists in the upgraded driver (document outcome draft24, adapted by upgrade draft25); current original-Rtf single-Open control acknowledges reuse. Keep older intermittent paid refusals and the issue open until broader/upstream acceptance; do not reimplement the already present tri-state oracle.

## SET232 — Reproducible per-app GUI gate recipes

Layer: parent orchestration. A mixed fixture batch omitted explicit Safari preparation and failed before input; its corrected mixed setup then prepared Maps last and WINDOW-N01's tab shortcut did not produce the expected tab. No product change: exact same final binary passes WINDOW-N01/N02 with Safari-only preparation. Background shortcut behavior still needs a matched native comparison before SDK-only attribution.

Implemented seven declarative recipes recording catalog apps, explicit preparations, test selectors and required named contracts; existing runner owns exact lifecycle/source lease. The wrapper rejects an empty/missing contract set even when a selected test run exits0. Keep unrelated preparations in separate serial processes and clean each recipe before the next. Actual tab-identity, Maps text-focus, Safari renderer-focus and TextEdit sheet/focus recipes all passed, same driver hash and cleanup clear. Existing isolated window/Finder/FILE executions match their saved recipes. Original failed batches retained. This reduces setup ambiguity, without altering actions/expected effects or scoring historical failures as success. Cleanup failure masking in the legacy Finder keeper is recorded and still merits a separate fixture repair.


## SET233 — Preserve the first failure while recording teardown independently

Layer: E2E fixture. The first file-label candidate failed FINDER-N06, but its finally close_window refusal replaced the original assertion/action exception and skipped root cleanup. Repair only the campaign keeper: capture the original error, attempt exact close and absence observation independently, record original plus cleanup errors in a SQL-importable cleanup.json, and throw both when both fail. The root device/inode is retained before input; remove only the same root after successful test/cleanup, retaining failed fixtures explicitly. This changes test diagnostics, not driver actions or task scoring. Actual existing keeper and E2E typecheck pending; no new product gain claim. Clean SDK branch records this lesson but does not contain this campaign-only fixture.

SET231 paid verification1164/1165 completes both actual final task states: native86.97s / SDK69.29s, aggregate input465801 /293176, estimated cost0.36004 /0.25392. Both cold public acquisitions restore the RTF before input, so SDK's double-click outcome refusal does not validate the original Untitled NoValue transition or this primary-click fix. Retain it separately; controlled primary-click old-fail/new-pass is the repair evidence.

SET233 validation: existing actual FINDER-N06 passes final unchanged bfeb7f44 driver in9.91s; recorded root device/inode removed after success, exact test-owned window absent, outer prepared window cleanup and SQL receipts pass. E2E typecheck passed. No failing dual-error branch was exercised as new live acceptance; original masked-failure evidence remains retained.


## SET234 — Bounded read-only transcript review with raw evidence pointers

Layer: parent review. Repeated ad hoc transcript reads reprinted initial API documentation and entire large trees, slowing diagnosis. Added outputs/review_arm.py: reads completed result.json without database or desktop mutation, prints complete call code/status/duration, bounded relevant state lines, explicit omissions and raw result-item indices/paths. Failed cells include a separate bounded raw failure text even when no state anchors match, so admission refusals are not hidden. It never infers completion or accepts a task. Used on actual Clock SDK1167; raw effect review and cleanup still independently certify the pair. NativeClock1166 effect proof remains raw-reviewed. No GUI or runtime change; read-only CLI help/schema invocation and actual transcript review verified.

When the active catalog has no untested tasks, future selections should prioritize unresolved discrepancies/issue-linked affected tasks. Fresh stable tasks without changed behavior provide descriptive samples, not proof of a fix; keep completed Clock control but avoid paying for repeated unchanged samples by default. The current105 selection remains explicit, with Maps/Safari controls and Calculator still queued.


## SET235 — Granted readiness does not prove input consumption

Layer: Mac driver diagnosis. Safari NewTabButton does not advertise AXPress; one exact public SDK click returns global_input/unverifiable and leaves one tab. Matched native click on the identical native window creates two tabs, confirmed by subsequent SDK read-only state. SDK Cmd+T also remains without the third tab. Frontmost PID/window, desktop readiness, login session, AX and Screen Recording all checked; no lock explanation asserted. Two independent reductions and a same-window mixed diagnostic retained under iteration105/safari-new-tab-primary-control; exact app/helper cleanup passes. History subcase cannot navigate after SDK Return no-op and remains incomplete.

Implemented additive health_report tcc_event_posting, read-only CGPreflightPostEventAccess with macOS attribution and explicit non-consumption limit, draft32. Actual signed daemon reports granted, so no new permission request warranted. Core906 +Mac514/6ignored and2helper integration pass at da591; final tool-description core907 passes at2fa0a1bbf. Restored signed2fa runtime101681e86b retains cert and all three grants. Canonical platform matrix pending; diagnostic is not an input fix.

BUTTON-N01 keeper fails old installedda591 at final two-tab assertion, exactly one token/window-targeted click; no setup or routing ambiguity, same window maintained, cleanup passes. SDK E2E typecheck passes. New keeper remains deliberately failing and is not benchmark success.

## SET236 — Reject a disproven one-factor input candidate

Hypothesis only: foreground desktop pointer event source HIDSystemState→CombinedSessionState. Draft33 created before runtime edit, single mouse-source factor, unchanged activation/addressing/timing/cursor/background semantics. Mac514/6ignored +2helper integration and E2E typecheck pass; actual signed2a41/e95 existing WINDOW-N01/N02, TAB-N01, CLICK-W01 pass. BUTTON-N01 still fails final two-tab assertion with exactly one click/current same window, all cleanup passes. Reverted runtime change, withdrew draft33, restored2fa diagnostic candidate. No paid rerun/causal improvement/canonical acceptance. Retained source, hashes and feedback under iteration105/event-posting-readiness. Input delivery cause remains unresolved.

## SET237 — Stop focused feedback at its first failure; preserve exact runtime rollback

Layer: parent process. New run_gui_feedback.py sequences declarative per-app recipes, fingerprints executable and relevant driver/SDK/tests/controller sources, rejects changes between stages, requires named contracts and exact cleanup, writes atomic bounded stage receipts and stops at first failure. It never dispatches a paid agent or certifies a benchmark candidate. Existing GUI controller continues to own SQL/lifecycle cleanup and lease; add BUTTON-N01 recipe. Exact2a41 trial passes TAB-N01/CLICK-W01, stops on BUTTON-N01 and retains failure; source stable and all cleanup clear. Three parent tests prove5negative admission variants, actual scheduler stop-before-later-recipe, and source-change-before-dispatch refusal; eight existing feedback-loop tests also pass. These are unit evidence, not live input acceptance.

Rebuild wrapper archives the currently installed39MB signed bundle by executable SHA before replacing it; archive verifies hash and codesign, preserves receipt and never launches its alternate path. Actual e95 bundle archive verified before restored2fa installation. This enables future exact rollback/counterfactual without another compile; archived-path TCC attribution is not certified. No permission reset/signing change. Bounded transcript review/known-failure-first selection remain in force.


## SET238 — Standard primary action survives incomplete button enumeration

Layer: Mac driver primary button delivery. Signed2fa oldSDK click on NewTabButton chooses global pointer route and leaves one tab. A trusted exact single-action helper then performs AXPress once on the same enabled AXButton, whose action inventory still omits AXPress; status0 and fresh SDK state proves two tabs in unchanged56192/UUID15994B5F-E425-45BF-98B3-1F6152D0B2DB. The initial probe refused before input on unavailable AXFocusedApplication; corrected NSWorkspace frontmost Safari PID/exact focused AX-window guard passes, both runs cleaned. Native mapped click previously opens two on same exact window; native internal transport not observed. Apple documents AXPress as a single click: https://developer.apple.com/documentation/applicationservices/kaxpressaction . No inference that every arbitrary secondary action is available.

Implemented scoped draft34/runtime190060e03437333cccf4e62b26fd72ca664f8867: one standardAXPress for a plain single unmodified left indexed primary AXButton click despite enumeration omission. Live role/enabled/PID/window/token checks and existing foreground guard/background semantic ownership + focus suppression retained. No pointer/shortcut replay after dispatch; nonzeroAX status exposes unknown outcome, positive acknowledgment remains unverified pending fresh UI. Other roles, advertised actions, arbitrary secondary actions and modified/right/middle/double gestures keep their paths. This replaces the earlier false-negative enumeration→physical-route choice; missing event-posting grant and mouse-source-only hypothesis were not supported.

Mac514 units/6ignored plus2helper integration pass; signed190060e03 binary6d947a84 retains original certificate and AX/Screen Recording/event-posting grants. Seven existing current actual contracts WINDOW-N01/N02, TAB-N01, FILE-N01, CLICK-W01, FOCUS-N01, SHEET-N01 pass, then original BUTTON-N01 old-fail/new-pass (exactly one accessibility-routed click, same56327 window, actual two tabs). Serial source-stable six-recipe runner and all exact app/artifact cleanup pass. E2E typecheck previously passes unchanged keeper.

Original broader SDK reducer now opens the Start Page tab and navigates com→org; Back returns-25204 and its initial controller exits without the instructed observation. Retain that failed control. Corrected reducer catches only explicit unknown AX outcome, preserves error, observes requested actual URL without another input, and passes com Back/org Forward plus a second NewTabButton primary click after history. Both primary cases actual two-tab states pass; no error swallowed as success. This is controller observation correction, not a driver error-policy relaxation. Raw old/new reductions and states under iteration105/safari-primary-ax-repair106. Background inactive-app primary behavior and full canonical platform matrix remain unverified. Fresh original serial Terra verification next; no resource/causal benchmark claim yet.


Paid verification follow-up: fresh independent Terra native1170 completed the original Safari workflow, recovering its own unsupported bracket-key alias. SDK1171 and sole unchanged retry1172 both exercised the repaired NewTabButton successfully, but Reload AXPress returned-25204 and subsequent state showed an unexpected toolbar menu. The page effect is not uniquely certified, so both full-task arms remain incomplete and mac-07-10 is retired under the unknown-failure retry policy. No complete-task score or causal resource gain from partial success. OpenSky issue27 stays open; retirement is benchmark bookkeeping only. Observable single-action Reload diagnostic is next.


## SET239 — Preserve compact action lineage and decisive state in review

Layer: local parent/evaluation feedback. Existing bounded review discarded native HTML URLs, tab identity rows and Calculator scalar values, requiring raw transcript rereads. Separate capped identity/value excerpts now preserve source order, raw item index/path and omission warnings. Applied to actual Safari1170 and Calculator1174 historical transcripts; no rerun acceptance or automatic completion inference.

Optional existing driver timing artifacts now include cell/sequence, token and snapshot binding, exact observed PID/window, helper element index/role/identifier/native object ID/frame, advertised action names, and bounded route/effect/error metadata. Match current exact-window token only; probes do not replace full observations; stale, missing, mismatched and truncated evidence is explicit. No label/value/text/clipboard/page tree or image copied into these artifacts, no added public tool output, no filesystem wait between driver actions. Cached observations and receipts have explicit caps/drop counts. Timing is captured before metadata processing. Public driver input behavior is unchanged.

Three focused unit tests verify remapped index lineage, exact PID/window/snapshot refusals, probe retention, stale tokens, privacy and bounded error evidence. Actual public MCP probe on190060e03/6d947 captures one NewTabButton click with matching token/snapshot/exact56530 window, accessibility/unverifiable result and independently observed two tabs; exact app/helper cleanup passes. Final diff only normalizes recorded action-name strings and excludes metadata processing from elapsed measurement, never input behavior. This is diagnosis instrumentation, not a speed/resource improvement claim. Existing eight actual product contracts retain authority for unchanged driver/SDK runtime; fresh paid comparison was completed before these parent-only changes. Future paid dispatch requires refreshed source certificate accounting for the instrumentation diff.

Reusable parent finalize_iteration.py replaces the need for a new iteration-numbered finalizer. It refuses live/unfinished selections, missing reviewed latest proofs, mismatched prompts/starting states, uncertified source, unrecorded final audit and unresolved cleanup. It neither chooses work nor infers success/retirement. One focused parent unit proves4 early negative gates leave plan/summary untouched; eight existing feedback guards pass. Historical finalizers remain unchanged.


## SET240 — Reject a promising delivery control when the owner counterexample remains

Layer: native Mac primary button dispatch. Owned no-store controls establish native and SDK single Reload both increment the actual displayed page count once. Background SDK Reload returns AXPress -25204/unknown and exposes a visible Recently Closed Tabs toolbar menu; actual screenshots distinguish the popup from an AX-only cache artifact. One raw exact-token foreground driver control applies once without an error or menu, but it is not SDK facade acceptance.

A generic SDK primary AXButton foreground policy passes116 focused units and7 app/window/tab/focus contracts, yet fails extended existing AX-N01 popup-absence assertion. A subsequent passively traced AX-N01 confirms ReloadButton is matched to exact PID61985/window56852/token s000000d7:14, roleAXButton with AXPress and requestedforeground delivery. Single dispatch still returns structuredunknown/attempted and opens the popup; server/display count1→2. Therefore omitted foreground mode and public/helper-index confusion do not explain this retained failure. Do not generalize the single raw success into a repair. Runtime policy is reverted; scoped draft28 is withdrawn, issue27 remains open, no Rust/signing/permission changes and no paid reruns. Source certificate intentionally remains stale pending a supported repair and actual gates. Evidence: iteration106/reload-counter and primary-click-delivery/trace-keeper; all owned cleanup passed. Full task and canonical platform acceptance remain pending.


## SET241 — Put decisive failure metadata in the existing feedback loop

Layer: local parent/E2E diagnosis. The earlier receipt discarded structured unknown-outcome fields and failed GUI stages exposed only a generic test-failed message. Extend the existing passive recorder with whitelisted path/route/effect/retry/verified/dispatch-attempted/delivery fields from error.details; do not invent absent error codes from prose or copy arbitrary details/messages. Numeric AX status is type checked. Enable the capped recorder for serial E2E recipes and flush after SDK shutdown, with no filesystem waits between driver actions or added agent-visible output.

Existing parent GUI runner now attaches a bounded failure packet: up to5 assertion excerpts,16 raw artifact links,8 traces and8 dispatch errors, explicit omission/read/drop counts. It retains the first gate failure and stops later recipes/paid dispatch. Missing/malformed diagnostics cannot replace the primary failure. Unit validation:13 parent guards,120 SDK/facade/diagnostic tests, SDK build and E2E typecheck pass. Actual trace above decisively rules out a missing foreground request; packet rendering of that retained trace is historical review, not new GUI acceptance. No paid time/cost/context gain measured.

Existing CLICK-N01 still verifies six actual adjacent Calculator digits and its1.8s median budget. It reports cursorStyleVerified:false only for the exact macos_cursor_overlay facility_unavailable refusal on the current --no-overlay host; other errors fail. Live input median approximately512ms, displayed121,212, cleanup passed. Cursor-style acceptance is explicitly unverified rather than allowing an unrelated unavailable facility to obscure click evidence. Eight other current experiment contracts passed, while AX-N01 still fails popup absence. Final iteration106/process-feedback109 cleanup audit is clear; unrelated exact Calendar baseline preserved. Paid dispatch remains blocked on the unresolved defect/current certificate. Future improvements are authorized automatically but must preserve evidence and cleanup guards.


## SET242 — Check later actions when an earlier primary acknowledgment looks successful

Layer: Mac driver input. Extended AX-N01 ruled out an omitted foreground Reload request. Serial owned one-factor controls showed direct exact Reload AXPress still returned -25204 with a toolbar popup, and a foreground pixel Reload also failed after the same New Tab preparation. Changing only preparatory New Tab to Cmd+T or one public foreground pixel click made the original Reload complete once without popup. Modifier/button probes stayed clear. This identifies an earlier unadvertised New Tab AXPress collateral effect; Safari internal tracking mechanism remains unproven.

Revise existing scoped draft34 rather than creating another delivery policy: driver0ae94958 routes a plain single unmodified indexed primary AXButton without advertised AXPress through one exact foreground pointer click. Explicit background delivery refuses before input. Retain PID/window/token/role/enabled/focus ownership guards; derive fresh live center/current ordinary-window bounds and refuse missing/nonfinite/outside geometry. No AX/shortcut/input replay. Advertised AXPress and other gestures keep established routes. Stable signed binary96c4a05f retains grants/certificate. Whole Mac crate515 units and2 integration pass,6 ignored; isolated clipboard failure-initializer fixture removes a discovered shared static counter race, production unchanged.

Ten affected live contracts pass on this executable: BUTTON-N01 (background refuses without input, foreground opens exact second tab), AX-N01 (old-fail/new-pass; actual HTTP/display count1→2, no popup, no uncertain branch), WINDOW-N01/N02, TAB-N01, CLICK-W01, FOCUS-N01, SHEET-N01, CLICK-N01 and FILE-N01. Every recipe cleans owned apps/artifacts. Calculator cursor style remains explicitly unverified on the no-overlay host. Evidence iteration106/primary-pointer110 and reload-counter; canonical platform matrix pending. Fresh paid comparison uses a new observable task; retired original1171/1172 stay incomplete/excluded. No causal cost/time improvement claimed yet.

## SET243 — Keep observable fixtures inside the existing arm lifecycle

Layer: parent feedback process. Add a per-arm loopback-only no-store HTTP page counter to the existing serial arm runner for the declared observable-history-tabs family. Each independent agent receives only the same task URLs; fresh counters reset per arm. Parent retains request events after teardown, never infers completion. SQL records pending ownership before server startup and exact socket/thread closure before app cleanup; unresolved fixture cleanup blocks the next arm. New mac-07-11 has16 simple actions and requires the visible reload counter to increase exactly once. Two focused fixture tests prove request counts, no-store, unrelated route exclusion, exact shutdown/rebind/reset and origin/app admission;13 existing parent feedback guards pass. No filesystem waits between GUI actions, no extra agent context or scoring rule changes.


SET242/243 verification follow-up: fresh independent serial Terra native1175/SDK1176 both complete mac-07-11, mapped same-window a/b Back/Forward, actual second tab/c, single Reload displayed1→2/no unrelated menu, closing second tab and final b/load2. App/helper/server cleanup passes; final read-only inventory clean with unrelated exact Calendar baseline preserved. Native81.63s,input281840,estimated$0.2180;SDK77.65s,input317624,$0.2405. Best-resource index95.12. Context/cost worse in this descriptive pair, no original complete SDK baseline/causal gain. Catalog163,tested161,scored141;best66.18/native100. Full Mac/Linux goal active, canonical matrix pending.

Narrow clean SDK counterpart reuses draft28 with revised scope: only observed unadvertised Mac primary AXButton requests foreground, avoiding initial refusal. Broad all-button foreground candidate remains rejected in history; advertised Reload unchanged.81 clean SDK/facade tests/build/typecheck pass. BUTTON-N01 and AX-N01 pass on clean branch96c4 driver, one dispatch/actual effects and exact cleanup. E2E fixture types its actual SDK value separately from the lifecycle API facade. Initial owner unit used incorrect button argument, corrected to mouse_button; initial E2E command duplicated --config and never contacted a test, retained; actual repaired run is separate. These initial scaffolding errors do not represent product failures or acceptance.

Existing GUI controller now accepts only declared campaign or clean SDK checkout, selects its e2e working directory before preparation, and records sdkRepo. This removes manual cross-checkout command construction and ambiguous validation provenance; clean-source live owner checks demonstrate the selected route. No paid/effect inference, source/input/signing/cleanup weakening.


## SET244 — Bind acceptance to the owner assertion, not only its display ID

Layer: parent dispatch certification. Current source has two different AX-N01 contracts: cold Chrome page controls and Safari single Reload/no unrelated popup. A set of display IDs can silently let the first stand in for the second. Add requiredDriverContractOwners to the certificate and derive exact passed assertion/file pairs from original Vitest JSON; expected owner must be in the certified source manifest. A passed assertion from another file, failed/pending assertions, absent/malformed evidence or uncertified owner cannot satisfy the owner gate. Preserve existing IDs and raw receipts; no retrospective live acceptance claim or GUI behavior change. Canonicalize file paths to avoid macOS temporary-directory symlink false mismatches.16 parent checks pass, including collision/failed/pending/uncertified cases.

Iteration107 current Finder-N06 real public Go/listview/selected filename/Open contract passes on unchanged0ae/96c4 driver and exact cleanup. Fresh Terra native1177/SDK1178 both actually complete mac-09-02: intermediate A/B, Alpha/Beta, sorted list, OpenAlpha/Back and independent original-inode folder retention. Native83.13s/input285907/$0.2785;SDK64.50s/input609222/$0.5042;best77.59. Old driver67 pair differs, no isolated causal claim. Current SDK uses more menus/full readbacks and harmless file-label setValue refusal. Initial Go batch to an already-open same fixture returns unchanged state; that alone is not hotkey-failure evidence. Native also recovers navigation and initial naming timing. Other selected traces: Notes already reports exact bold rich text; Calculator click batch is faster but agent adds a full readback. Do not rewrite the harness merely to optimize those model choices.


## SET245 — Make requested navigation observable from the shared initial fixture

Layer: parent Finder starting state. Common setup already opens the task's exact empty disposable Documents folder. An agent then performs the requested Go-to-that-folder action and sees unchanged state, which is ambiguous rather than proof that the hotkey failed. Fresh SDK1178 repeats a Go menu/readback path while native1177 also recovers navigation/naming; the current public Finder owner proves the shortcuts/navigation work. An owned parent starting folder gives a distinct title and leaves the task's requested Documents navigation to the agent.

Add explicit finder-fixture-parent state, admitted only for Finder. Validate original owned fixture device/inode and exact nonsymlink Documents child before public preparation; open the owned parent rather than task Documents, record actual prepared/task paths and owner identity, and require the usual exact fresh window. Generalize the helper's expected title to the passed directory basename; default visible mode remains Documents and all old transcripts/receipts retained. Pair gate rejects reuse of old visible-state native baseline against the revised state. Identical task prompts/selectors otherwise unchanged.18 parent checks pass, including changed owner/child/symlink/state refusals; relevant existing actual Finder-N06 passes on current source/binary with exact teardown. Existing Find ownership and named-plus actual Chrome contracts also pass unchanged driver. Paid revised-state verification pending; no speed/context improvement claim until measured.


SET245 verification: fresh matching finder-fixture-parent Terra1179/1180 complete actual requested folder/Alpha/Beta workflow and exact cleanup. SDK batched Go now produces Documents title directly and uses no repeated Go menu; aggregate input297041 vs earlier609222. Native also changes strategy (initially creates in parent, then recovers); SDK69.70s vsnative56.54s, estimated$0.2495 vs$0.3653,input297041 vs454740, best65.32. These descriptive relative metrics do not isolate a causal resource gain. Current SDK batches OpenAlpha/Back without an intermediateAlpha observation; current mapped selection/input and final sorted parent prove the coupled transition, not independent intermediate-screen acceptance. Incidental SDK A was removed with standard CmdBackspace after selecting its exact owned URL; UI absence proved, Trash location not independently verified. Native incidental clipping/duplicate root reversibly retained in original empty-before scope. Old visible pair1177/1178 retained.

## SET246 — State the existing parent cleanup responsibility in both independent prompts

Layer: parent agent prompt. Fresh native1179 requests permission to remove its own incidental files; SDK1180 spends four extra cells navigating back, trashing an incidental A and returning. Parent already owns exact app/helper/whole empty-before fixture cleanup. Add one shared clause stating that the parent cleans up apps and disposable artifacts after the run, alongside the existing handle-reuse clause. Keep total prompt two sentences, differing only in interface selector; normalize shared clause in task prompt hash. Both arms must use the same revised instructions; old native baselines cannot supply new SDK pairs.18 parent checks pass; this changes future agent context only, no GUI library/driver behavior, signing or permissions. No resource improvement claim before fresh verification.


## SET247 — Carry exact prepared Chrome ownership into app cleanup

Layer: parent launch/cleanup lifecycle. Native Chrome1181 completed its UI sequence but NSRunningApplication omitted the isolated process; cleanup correctly refused an unproven fresh window. The parent browser_prepare receipt already proves spawned_by_driver PID13160 and ready receipt exact window57549. end_session subsequently removed the window asynchronously; recovery retained the original failed receipt and proved actual app/window absence, with no new launch/input or paid repeat.

Future preparation retains before/after native inventories and exact owned ordinary Chrome window, requires the prepared PID and spawned endpoint owner to agree, and passes that receipt into existing exact-window cleanup. Baseline, wrong PID/app/endpoint owner and ambiguous windows refuse; no broad new-window or guessed process ownership. Three focused tests verify ownership without NSRunningApplication identity, mismatch/baseline/ambiguity refusals and delayed readiness using only one preparation call. Existing current actual Find/plus contracts remain authoritative because driver/SDK GUI runtime is unchanged. Fresh SDK run verifies the parent lifecycle. No task success inferred from session teardown or process exit.

SET247 verification: fresh SDK1182 complete Chrome Find1of2→2of2→1of2, query replace/clear/close and independently125%→110%→100%. Parent exact owned window close returns closed, actual absence and session inactive verified; no cleanup recovery required. Native1181 remains reused only across parent cleanup bookkeeping, same prompt/state. Descriptive native36.96s/input108452/$0.1376 vs SDK111.88s/input206505/$0.2764; best190.41, worse. SDK12 cells plus one policy refusal vsnative5cells; shared policies both require a declared handle and SDK guidance permits action batches, so no supported new product defect from this strategy variation. A fresh native baseline would be required for a task/prompt/state change. The same exact prepared receipt now feeds both paid-arm and parent-review teardown.


## SET248 — Guard standalone note-retention bookkeeping with the shared lease

Layer: parent evidence writer. record_note_archive.py formerly depended on callers holding the lease. It now acquires the same nonblocking arm-run lock before database/receipt access; a concurrent controller refuses without writing. One negative test proves refusal occurs before either database or artifact access. Actual native1185 note creation/style/reopen and exact UUID/fullbody archive are independently verified; the recorder still only records cleanup and never task success. Driver/SDK GUI behavior unchanged. Future callers invoke the standalone recorder after GUI terminal rather than under a nested lease.


## SET249 — Explain repeated captures with passive completeness metadata before optimizing

Layer: parent diagnostics. Fresh Notes1185/1186 both complete exact new UUID/title/body/bold/list/reopen and reversible archive. SDK88.05s/input245731/$0.3239 vsnative40.25s/input145108/$0.1792; best169.34, worse. SDK agent requests two full-tree screenshots despite already visible rich bold diff; those model choices alone do not prove missing metadata. Passive per-cell timings reveal three state reads per observation, but previously omitted depth/timeout/completeness flags cannot explain them.

Add only bounded capture flags, finite nonnegative counts, depth/timeout request fields and diagnostic snake-case reasons to the existing passive buffer; no added driver call, disk wait or agent context. Five owner tests pass, including private body exclusion/nonfinite rejection and existing exact lineage/capacity/uncertain-outcome preservation. Campaign instrumentation only; narrow delivery PR scope remains unchanged.

Actual read-only owned Notes control iteration107/notes-capture-metadata-control proves each repeated sequence: ownership probe_only (~1.03s), default walk timeout (~1.06s,23–29 nodes_pending), bounded5000ms recovery (~1.42s,0pending/not truncated). No projection, no input/action replay. Exact app/helper cleanup passes. Thus repeated state reads are probe plus interrupted-walk recovery, not three arbitrary stability reads. Current full snapshot remains authoritative; do not remove recovery or weaken window matching for speed. Next reduce the expensive ownership probe/completeness strategy at its exact owner, with current window/Notes counterexamples, before a paid rerun. No speed gain claimed from diagnostic metadata.

Iteration107 checkpoint: five latest matching pairs reviewed complete (1179/1180 Finder organization;1181/1182 Chrome Find/zoom;1183/1184 Finder navigation;1185/1186 Notes;1187/1188 Calculator). Earlier visible Finder1177/1178 retained, superseded only by matching revised-state pair. Native Chrome initial cleanup refusal preserved and later teardown recovered; SDK exact prepared-window teardown live-verified. All Notes UUIDs/full styled bodies retained reversibly; final audit finds no owned app/helper residue and preserves exact unrelated Calendar baseline.22 parent guards and5 passive diagnostic owner tests pass. Current Finder/Find/plus actual gates retained; no GUI runtime change in this iteration. Current descriptive Notes/Chrome/Calculator resource results are worse; no process-wide performance gain claimed. Next use Notes capture counterexample before product optimization; broad goal active.


## SET250 — Resolve metadata-only window probes before descendant AX collection

Layer: Mac driver exact-window observation. The retained Notes control reveals a full budgeted descendant walk inside probe_only before the tool discards controls. New scoped draft35 records this optimization separately from primary-button delivery. Driverca6ef0c factors shared collection so public metadata probes retain WindowServer ownership refusal, Chromium enablement, bounded application readiness and exact top-level AX matching, then release root references and return without descendants/rendering/retained AX objects/snapshot publication. Normal captures and completeness recovery are unchanged.

Whole platform-macos515 units and2 integrations pass (6 ignored); existing public probe/refusal owner assertions remain. Extend the existing ignored AppKit stale-token keeper: exact public probe metadata, then pre-probe token increments once; newer full reads still invalidate old tokens and refuse without mutation. Actual keeper passes on signed68ff1a6f driver, exactfixture absence verified. Stable signing leaf/grants unchanged. Initial reduced Notes probes16–27ms vs old~1.03s, subsequent full reads finish948–958ms with0pending/not truncated; old budgeted recovery remains implemented. These small cold controls do not establish whole-run resource gain or a canonical matrix.

Passive diagnostics now also retain boolean probe request and exact window_matched outcome so future reductions need no guess from a timing alone; five owner/privacy/bounds tests pass. Relevant existing GUI owners and paid matching Notes verification pending.


## SET251 — Reuse only current reviewed baselines and avoid presentation-only false failures

Layer: parent feedback loop. The original baseline helper hardcoded superseded shared prompt guidance and could reject an otherwise valid native baseline. It now compares the current normalized prompt hash, exact native prompt, starting state, original source row, reviewed mapped-state proof, Terra invocation and retained cleanup; finalized targets and recursive reuse refuse. Standalone execution takes the shared nonblocking lease before database/evidence access. Five reuse/guard checks and fourteen existing feedback-runner checks pass. Actual native1185 will be linked only after current affected Notes acceptance; no automatic task-success inference or paid native rerun.

Existing Notes SELECTION-OBS-N04 initially failed because the rendered focused marker appeared inside a multiline value despite correct bold content. The original failure and exact reversible cleanup remain retained. Its existing assertion now allows only that optional marker at the exact styled title boundary; raw independent focused editor/range/window assertions remain. The same real Notes owner passes, exact UUID/body retained in Google benchmark archive, default scope restored and app exited. Driver/SDK runtime unchanged by this process correction.

SET250 current focused acceptance: eleven current window/tab/TextEdit/button/Safari AX/file/Finder/Chrome Find/plus contracts pass, plus the independent Notes selection observation owner and existing AppKit pre-probe token keeper. Every owned app/fixture cleans up. These focused checks do not replace the pending canonical matrix.

SET251 follow-up: the GUI summary regex omitted multi-segment IDs such as SELECTION-OBS-N04 despite a raw passed assertion. The existing summary collector now accepts canonical multi-segment IDs and still excludes pending/failed/malformed assertions; one guard covers the concrete counterexample. Reusable Notes and Chrome recipe entries carry the same already-tested commands and approved reversible Notes adapter. This reporting-only repair does not rerun GUI work or invent new acceptance: a derived Notes contract index links the original actual passed JSON and cleanup.

SET250 paid verification: fresh independent Terra1190 completes exact Notes creation/style/list-selection/Return reopen; exact UUID27B7BD0C reversibly archived and default/app reset. Native1185 explicitly linked as1189 after current prompt/state/proof checks. SDK62.66s/input208225/estimated$0.198004 vs previous88.05s/input245731/$0.323919; best index110.51 vs169.34 previously, still worse than native100. Seven actual ownership probes18–38ms/exact window_matched; four full default captures still timeout and bounded recovery succeeds. Paid whole-run deltas are descriptive: screenshot choices, action batching, cache use and AllGoogle inventory differ. The direct probe repair is verified; capture budgeting is the next retained counterexample, not yet changed.

## SET252 — Spend the full capture budget once instead of discarding a timed-out first walk

Layer: SDK native Mac observation. Current paid Notes1190 proves four1000ms captures time out before complete5000ms recovery. Same-owned-window read-only ABBA control109 measures default+recovery2561ms versus direct5000ms1472ms, both exact,0pending/not truncated; later three full reads return440elements. Native1185 initial getApp1446ms and action-plus-observation1160–1991ms lack the SDK's repeated partial/full sequence.

Use the already-established5000ms recovery ceiling directly for full Mac AX captures. The driver returns when collection finishes; the ceiling is not a sleep. One snapshot supplies both published state and input tokens; an exhausted budget remains explicitly partial with no repeated walk or input. Browser, screenshot-only, explicit-depth and other platform routes retain their existing defaults. Existing fresh-token and exhausted-walk owners are updated rather than duplicated. Capture-budget control is actual read-only evidence; SDK units, relevant current E2Es and affected paid rerun remain pending. No driver rebuild or permission change.

SET252 current acceptance: campaign117 and scoped PR81 SDK/facade tests/builds pass, including one published full-capture token, one bounded exhausted walk, unchanged Linux default and unchanged explicit-depth projection budget. Twelve existing actual Mac contracts pass on unchanged signed68ff driver; every app/fixture cleanup passes. Clean PR24 public Notes bind/readback independently uses exactly two full5000ms captures (1566/1560ms),0pending/not truncated, exact owned PID/window; cleanup passes. These are focused Mac controls, not Linux live acceptance or a canonical matrix. Affected paid rerun next.

SET252 paid verification109: fresh independent Terra SDK1192 completes exact newly owned Notes UUID3396B36A-8874-45D3-8B15-C044E8AB365E and styled body/list-row unfocus/Return-refocus; reviewed native1191 transparently links1185. All seven paid full captures use one5000ms budget, 1008–1109ms, no truncation or pending nodes. SDK71.811s/input193516/estimated$0.2738188 versus native40.252s/input145108/$0.1791796 gives best-resource index133.36. Input improves against SDK1190, but time/cost worsen; actual initial folder differs (Archive versus native All Google), inventory/cached input, screenshot and typing strategy differ. Preserve this worse latest score; no causal whole-agent resource gain. Controlled ABBA capture latency remains42.5percent lower. Exact same-account archive retention/default reset/app cleanup verified after narrow parent ownership parser repair; original refusal retained. Full canonical platform matrix remains pending.

## SET289 — Integrate the primary-button SDK branch with its updated capture-budget base

The primary SDK PR28 diverged from updated PR24 by two commits and conflicted in the appended friction ledger. Preserve both distinct history sections and merge the base single5000ms full Mac capture budget rather than restoring the obsolete timeout-plus-retry path. The scoped unadvertised primary-button foreground predicate and strengthened BUTTON-N01 owner remain unchanged. Historical generic foreground/AXPress experiments stay rejected. SDK/facade checks, build and current clean public BUTTON-N01/AX-N01 verification pending; no new campaign runtime, driver, permission or causal paid gain. Full canonical integration/review remain pending.

SET289 current merged-wrapper acceptance124: build and82 existing SDK/facade tests pass at83482aa. Actual clean primary owner BUTTON-N01 and later no-store Reload AX-N01 pass on unchanged signed driver7bedb980/binary55bbff90, with exact cleanup clear. First proves one exact foreground synthetic-events input creates the second tab and explicit background refuses before input; second proves HTTP/display1→2 exactly once without popup. No executable or owner change after these gates; this documentation follow-up only. Original local append-only ledger changes are retained in an exact archive, the already-upstream SET252 section is reconciled rather than duplicated, and local SET288 keeper evidence remains unstaged. Campaign SDK/driver remain unchanged; original reviewed Safari1250/1251 transfer only to their actual campaign source, no new paid gain claimed from this public integration. Full canonical platform/review remains pending.

## SET255 — Keep enrichment outside literal multiline AX values

Actual paid1195 full Notes state inserts generated [focused] inside the first quoted body line; native1194 focused footer preserves body. Current SDK helper reproduction with Title/newline/Body confirms physical-line enrichment causes the corruption. Treat quoted multiline rows as one literal record; recognize real row indices only at the row prefix and state cues only outside quoted strings. Append enrichment after the complete row, preserve bytes and structured values, leave unterminated values unchanged. No input/driver/signing change. Extend the existing multiline semantic owner with focus placement, state-like text, escaped quotes, fake indexed/intrinsic rows, existing metadata and unclosed-value negatives. Unit/build, affected existing actual Mac regressions and clean-source public control before paid verification. Canonical matrix pending; no resource gain yet.

SET255 focused acceptance111: campaign117 and isolated81 SDK/facade tests/builds pass. Initial intrinsic test expectation used a label already containing unavailable; corrected fixture to Save while preserving existing label behavior, failed logs retained. Twelve existing actual Mac contracts pass on unchanged signed68ff Driver; strengthened Notes owner proves exact literal styled body plus separate focus metadata and independent native selection readback. All owned note/app/helper cleanup passes. Clean-source public Notes control separately reads exact previously owned archived UUID51729E5D, focuses/selects title without character input, proves full styled body unchanged and [focused] outside closing quote, original AllGoogle scope preserved, exact cleanup passed. Initial clean control expected campaign-only sidebar labels and refused before input; retained. Shared folder-only parent setup now precedes clean public observation; no extra campaign runtime fixes were ported. Paid affected comparison next. No Linux live or canonical matrix claim.

SET255 paid111 verification: fresh independent Terra OpenSky1197 directly exercises full observation16: exact newly owned UUID A0F71366-9F36-4FFA-BBA0-4737D0337A72, complete bold title/three body lines preserved, external actions/settable/focused follows closing quote. Mapped defaultfolder/ownrow/Return leaves note visible; editor-window closure not proved. Exact sameGoogleArchive retention/body/defaultreset/app/helpercleanup passed. Reviewed native1194 transparently reused as1196 after sameprompt/notes-all-google preparation validation. SDK76.785s/input252789/estimated$0.3159996 versus native54.353s/input159300/$0.1426644; bestresourceindex141.2716, worse than previous128.1255. No causal resource gain: inventory72vs75, agent strategy/fullread/batching/cache differ. Runtime renderer repair is accepted directly; keep worse latest score. Canonical matrix/liveLinux still pending.

SET258 implemented candidate: compare logical quoted display rows, retaining complete multiline literal values as one display row. Aggregate only missing rows whose nearest indexed ancestor is in the previous structured control map and absent from the next; removal IDs retain its exact authority identity. Standalone/unknown/surviving-ancestor display removals and fresh additions/changes remain explicit; no display row mints input authority. Existing display-diff owner now covers75-row inventory375descendants, literal fakeindexed multiline content, isolated root/surviving/unbound removals, reparenting, and valuechange/additions. Clean scoped branch adds missing generic display-value diffs with the same aggregation policy; no unrelated local runtime ports. Original pre-fix owner failure retained; hermetic/build/currentGUI/cleancontrol/paid acceptance pending. No driver rebuild/input change.

SET258 focused acceptance112: campaign117 and clean scoped82 SDK/facade checks/builds pass. Seven actual affected existing contracts pass: DIFF-N01/DIFF-N02/FORMAT-N04/SELECTION-OBS-N04/WINDOW-N01/WINDOW-N02/FINDER-N06, exact fixture/app/artifact cleanup verified. Campaign gate includes other local SDK adaptations; clean scoped public evidence is separate. Clean read-only exact owned Notes control after shared parentAllGoogle setup moves to independently empty defaultNotes, emits1825characters with402discarded display rows aggregated; all full drivercaptures exactPID/window,0pending/nottruncated; no note creation/editing. Clean exact owned Calculator control maps AllClear/2/1/3, ordinarydiff299characters exposes213without actionable display ID, fullstate independently confirms result, exactcleanup. Prior paid377rows/25158characters retained as historical counterexample, inventory/scope differ; not an exact same-state size ratio. No input/driver changes. Paid affected verification next; canonical platform matrix/liveLinux pending.

SET258 paid112 verification: fresh independent TerraSDK1199 completes exactnewUUID A0C40EB2-C7B3-46C3-9B25-53BA4C38B3EB/title/threebodylines/boldtitle, explicitly unfocuses editor246 viaAllGooglefolder3 and refocuses through ownrow278/Return, finalcaret105/bodyvisible. ExactsameGoogleArchive/body/defaultreset/app/helpercleanup passed. Reviewed matching native1194 reused as1198. SDK42.334s/input227022/estimated$0.2823432 versus native54.353s/input159300/$0.1426644; bestindex77.8868(time), previous141.2716. Paidrun staysAllGoogle and neverhitsobsolete-subtreeaggregation; no causal performancegain attributed. Directcleanfoldercontrol remainsactualbranchacceptance. Inventory72vs78/batching/strategy/cache differ. Clarify commontaskreturn-list wording to explicitlyselectdefaultNotesfolder for nextfreshnative/SDK pair; preserve originalprompt/history and rejectreuseofoldrevision. Canonicalmatrix/liveLinuxpending.

SET258 freshrevised113verification: freshTerra native1200/SDK1201 both create exactnewownednote/body/boldtitle, selectdefaultNotesfolder and chooseownrow/Return/finalvisiblebody. SDK actualfolderdiff739characters summarizes400obsolete displayrows; native1257characters. SDKextra fullread3865characters locatesretainedownchild289 underaddedparents299/300 (nativefreshchild705+UUID/title presentindiff). Both exactsameGoogleArchive/default/app/helpercleanup pass withoutnewparser. SDK134.140s/input198498/estimated$0.2131788 versusnative52.373s/input159178/$0.1817692, bestindex117.2799(cost); retainworse thanprevious77.8868. Recordedtool13.202/8.295s; remaining120.938/44.078s explicitlyunattributed, sameTerra/medium/defaultservice verified. No attributionofwholelatencytosDK. Freshrevisedprompt/state match; initialinventory79vs80 because retention. Actualaggregationbranch accepted; originaltaskrevision/historypreserved. Canonicalmatrix/liveLinuxpending.

SET259 implemented candidate114: controlled actual existing Notes owner retains full AllGoogle-before/default-after graphs for one exact owned UUID24F7FCFC, same child283 with parent301-to550. Originaldiff781characters omitted ownUUID; existing owner fails at that assertion, primary failure and approved same-account styledbody/default/app cleanup retained. SDK now observes nearest indexed parent from closed logical quoted rows and unique role-matched structured controls, includes current retained row/UUID plus parent annotation when it changes; no new indices/actions/input policy. Unknown/missing/duplicate/unbound/role-mismatch/literal/unterminated ancestry yields no inferred relationship. Strengthened existing display owner and Notes owner; campaign117 SDK/facade/build pass. Current affected GUI/clean scoped controls/paid verification pending. Publicscope issue31; canonical matrix/Linux pending.

SET259 clean reduction114: preserve only minimal relationship diff/helper and existing display-owner additions on PR30 base; clean82 SDK/facade/build pass. Original clean unit refusal (missing campaign-only added-element helper) retained; removed unintended dependency before acceptance. Read-only clean public control for already approved archived UUID375C2225 passes: child9 moves479-to663 in the exact diff-producing stored full snapshot, unique role/identifier bindings and public child/parent cue verified; independent later full read retains child9/styledbody but anonymous parent becomes847. Default empty scope reset, no saved note mutation/new artifact, exact app/helper cleanup. Original control refusal assumed later parent stability; retained and corrected as a parent evidence limitation, not a runtime repair. This83-note archive scope diff43117chars is not the one-note compact benchmark and no resource gain is claimed. Final serialization helper current campaign real gates and paid check next. Canonical matrix/Linux remain pending.

SET259 final affected114 acceptance: campaign117/scoped82 existing SDK/facade checks and both builds pass. Seven current existing Mac contracts pass after final logical-row serialization: Notes selection/reparent witness, both windows, Finder rename, Calculator display, rich text display/format. Every disposable note retained with exact UUID/styledbody in same Google archive, default scope reset and owned apps/helpers exited. Clean actual read-only archive relationship control independently accepted with exact diff snapshot binding;83-note scope not benchmark resource proof. No driver/input/TCC change. Matching paid Notes verification next; full canonical matrix/Linux pending.

SET259 paid114: reviewed matching native1200 reused as1202; fresh independent Terra SDK1203 completes exact new UUID EA866491-4EC6-4601-A0D9-59ED57BDE88D, four-line body/bold title, default folder click, own row/Return restores focus, final body visible. Exact same Google archive/fullstyledbody/default/app/helper cleanup passed. SDK23.480s/input145126/estimated$0.1780636 versus native52.373s/input159178/$0.1817692; best index44.8327(time), cost97.9614/context91.1721. SDK chooses empty default scope before creating the note, so no retained-child reparenting in this paid strategy; no extra full read, but resource gain is descriptive and not attributed causally to SET259. Actual controlled existing Notes owner and clean public exact-diff-snapshot witness remain branch acceptance. Initial79vs84 inventory due retained artifacts, no false exact-state size equivalence. Next paired task must explicitly preserve AllGoogle until after bold formatting if paid branch coverage is required; both fresh agents after prompt revision. Canonical matrix/liveLinux pending.

SET253 parent114 follow-up: actual SDK batch maps default folder4 and NewNote274, literal same-handle fullbody and immediate diff readback; unique new selected UUID/counts/editor prove creation, but prior ownership adapter only understood split SDK creation/native batching. Original refusal retained in red owner. Restrict new adapter to exact mapped empty default scope and NewNote, same-handle literal body/readback, one fresh UUID absent initial state, selected added row/cell, AllGoogle84-to85/default0-to1 and unique existing focused editor equality. Existing38 guards pass including15 mutations and wrong-title negative. Independent real archive keeper verifies unique exact UUID/title/all styled body/default reset/app/helper exit. No SDK/driver/input changes after paid run. Final catalogue audit clear, unrelated Calendar baseline preserved.

SET259 fresh revised115 verification: two fresh independent serial Terra agents keep AllGoogle selected through creation/bold, then select default Notes/own note/Return and leave full styled body focused/visible. Exact own UUID/body/default reset/same Google archive/app/helper cleanup pass. SDK1205 ordinary folder diff886characters includes retained child307/exactUUID8F83C37E/newparent318, alongside430 discarded rows aggregated; the agent directly uses307 without requesting a full tree. Native1204 folder diff1257characters includes fresh own753/UUID/title. This paid run exercises the repaired cue, unlike1203. Independent full before/after parent proof remains the actual114 controlled owner, not inferred from a flat creation diff. SDK65.959s/input222947/estimated$0.1963148 versus native59.110s/input183979/$0.1996996, index98.3051(cost); latest result retained. SDK8 versus native7 cells uses keyboard selection/read separately from bold rather than selectText+bold; no major new SDK-specific interface friction or causal whole-time gain inferred. Tool execution16.787 versus8.936s; remaining model/service/controller time stays unattributed. Native initial85/SDK86 notes from retention. Runtime SDK/driver unchanged after114; no additional existing E2E reruns claimed. Both task-revision histories and old results retained. Current unchanged Chrome FIND-N01/KEY-S04 owners also pass in115 with exact cleanup. Next SET261 controlled Mac clipboard comparison (public issue33) before implementation; canonical platform matrix/liveLinux pending.


SET261 candidate116: actual public same-payload TextEdit comparison proves native preserves seeded clipboard while SDK leave policy retains payload; both explicit saved files and private original-clipboard/app/helper/scratch cleanup pass. Draft driverPR36 adds restore policy with stable privately bounded prior items/formats, exact existing target guards, one input, separate preservation receipt and observed-newer-writer guard; unknown input skips restoration, no replay, final check/write is not atomic on NSPasteboard. SDK requests restore and validates separate restoration evidence; a supporting driver is required, with no leave fallback. Existing plain/rich saved-file/style owners now also prove two prior items/four representations including binary formats with private original-board teardown. Driver516 whole Mac units+2integrations pass; first Objective-C binding compile mismatch retained and fixed. SDK unit/build/typecheck, affected real driver gates and paid comparison pending; draft/RFC review and canonical matrix pending.


SET261 related clean fixture reconciliation116: strengthened existing PASTE-N01 refuses old driver's restore policy before input, preserving primary clipboard_policy_required and privately restored original items/formats. Older clean SDK stack also reports34 native windows after launch, including many historical documents unrelated to the requested file and its fixture cooperative quit returns accepted/not-exited. Outer exact fresh PID39146/launch-time stop-disposable plus independent absent process/windows verifies recovery; exact declared untouched scratch removed, original failure retained. Port only existing campaign owned-launch ApplePersistenceIgnoreState flag and existing same-identity post-public-close fixture fallback into the clean candidate, with the existing fresh-PID launch owner asserting the flag. No new input transport or guessed document ownership. Real clean owner must verify normal one-document isolation and cleanup on the stable candidate; acceptance pending.

SET261 clean real gate116 stopped at RICH-N01 before input: clean base only routes text while campaign already routes Mac text/html/md through the same compound native_paste. Primary capability refusal and cleanup retained in paste-existing-owners-green; no acceptance or paid score. Reconcile only the existing campaign paste method, including honest unsupported-capability refusal, into the clean draft. Existing saved-body/style/clipboard owners must rerun on corrected source; unchanged driver binary cd6227a5.

SET261 actual clean acceptance116: corrected draft passes all8 existing plain/rich/selection cases in77.06s on installed c114403c/binary cd6227a5. Plain and3 rich owners independently verify exact saved content, rich bold styling where applicable, and two prior clipboard items/four text+binary representations. Private original-board/app/helper/temp cleanup passed. First clean rich routing refusal retained; no paid gain claimed. Parent GUI feedback now declares SDK/driver checkouts, freezes their actual sources plus Swift fixtures automatically, and forwards clean checkout selection to existing recipes. First failure still stops later gates; existing contracts remain their acceptance owners. Observed-newer-writer race and platform matrix remain unverified.

SET261 current regression116: reusable campaign recipe accepts9 existing paste/rich/Unicode/selection tests; all13 current-binary driver contracts pass across windows/tabs/file labels/button/AX/Finder/Notes/Chrome/Calculator/rich diff. Every recipe verifies exact owned teardown before continuing. Both fresh agents will receive mac-04-07 revision changing only second body-line type to paste, preserving14 actions and literal saved body/style. Existing saved-file oracle now recognizes both type/paste literals; original task/pairs retained. No paid result yet.

SET261 fresh paired attempt116: native1206 actual public paste/saved exact body/title-only bold reviewed complete in48.927s after parent Documents byte-read and rename timeouts. Single native Finder GUI move retains same inode/time/size518byteRTF; source absent, independent text/style plus own window/helper cleanup pass. Existing Finder CLI recovery cannot launch when current OS app identity metadata unavailable; generic admission/parameterized keeper setup refusals and directory-argument errors retained. SDK1207 confirms type_text790.956ms then native_paste sequence14 waits120031.591ms/0responsebytes. Evaluator unusable, no replay/save/style/body acceptance; owned app cleanup passed and no saved file. Latest SDK classified harness_error/native_paste_daemon_timeout and excluded from score, not hidden by seeded keeper success. Root cause not proved: current main-thread Swift can read com.apple.icns1198140byte representation promptly; types/length only, no clipboard content logged. Stack sample exceeds10s/no trace. Next normal-clipboard controlled comparison before implementation/retry; original task and agent/model histories retained. Parent-only source edits invalidate previous certificate until refrozen; paid dispatch paused by source guard, full goal active.

Feedback116 final parent improvements: known actual candidate failure now blocks paid dispatch even if old seeded gates pass; guard keeper proves this refusal. Explicit quoted fixed owned benchmark workspace save root is supported by existing RTF retainer, with unrecognized root/symlink/preexisting-target refusals and unchanged unique fresh-window/regularfile/inode/body/style ownership. Existing retention/timeout/source/dispatch guard suites pass 6,9,8,4 tests respectively; this is unit/contract evidence, actual new save-location GUI acceptance remains pending. Final read-only audit preserves original Calendar PID84295/windows54774/54778; all owned apps/ordinary windows/native helpers/artifacts clear, desktop ready. Current SDK paste timeout remains unresolved and paid dispatch blocked; next actual reduction before fix/retry.


Feedback116 normal-clipboard reduction: native public paste preserves privately captured original items/formats and explicitly saved body. SDK against old daemon56790 again receives no native_paste response in15002ms, then session shutdown says action remains in flight; private board/app/helper cleanup passes. Parent finally now preserves primary error independently of session-close error. Read-only stack sample25s also times out/reaped; no stack evidence. Privately hold original clipboard, stop exact owned old daemon once, then launch identical signed c114/cd622 binary as38478; original all items/formats unchanged across stop and restored. No source or permission change. Both fresh normal and typing-then-paste native/SDK controls prove exact explicitly saved bodies and private full-board preservation. SDK typed paste103ms. These controls read/materialize/restore original bytes; prior provider identity is not preserved, original hang cause remains unproven. Native typed control initially refuses ENTER before key input, observes body, uses documented Return without paste replay.

Feedback116 affected existing keeper: first fresh clean PASTE-N01 returns unknown after one Cmd+V, retained post-action AX/saved original body, exact cleanup; stops remaining gates. One new disposable retry passes8/8 plain/rich/selection owners with clipboard/app/temp teardown. Neither retry nor passing controls erase SDK1207 or first owner failure; paid remains blocked.

Feedback116 faster diagnosis: clean draft lacked campaign passive action recorder, so failed first owner had no timing/target trace. Reconcile existing DriverDiagnostics and its5 redaction/lineage/cap tests, unchanged, into clean fixture; record forwarded tool errors and timings without input/output bodies, clipboard data or added driver calls.5 checks and E2E typecheck pass; actual current clean PASTE-N01 with independent saved-body/clipboard/cleanup passes and emits native_paste159.23ms/exactPID95102/window60038/completed/no trace drops. Source freeze now also covers SDK eval/parity imports, parent Swift sources and directly executable desktop helpers; existing6-test keeper mutation-checks all added boundaries before dispatch. No SDK/driver product behavior change and no paid score gain claimed. Four owned control files removed after verified teardown; retained saved oracle copies and all failures remain. Workspace save-location GUI acceptance, original timeout cause, concurrent-writer acceptance and canonical matrix remain pending.


## SET262 — Capture decisive state before teardown; qualify owned workspace saves

Layer: parent feedback only. Cold controls now retain their phase, a frozen failure sequence, one bounded public AX read and an independent exact-process read before cleanup, preserving primary and observation errors separately. Existing failure_packet indexes the final three input receipts (including unverifiable effects), capped control errors and evidence paths. Later cleanup actions are excluded from this failure boundary; existing parent review automatically saves terminal summary/failure packets. Existing six-test keeper covers bounded lineage, malformed data, primary/secondary separation, source mutation and first-failure stop; no extra agent context/input replay.

Actual116 native cold workspace Save control retains exact title/body/paragraphs/title-only bold RTF. Native first filename click/Cmd+A dismissed the Save sheet and appended text to its owned document; observed undo/reopen/type/Return recovered. Shared native friction is retained. Four SDK setup guard failures (launch disabled, omitted blank value/focus syntax, absent blank value, variable default filename) are parent errors, retained and corrected. Cold public paste completes197–221ms; one full control then misses Return, and its one fresh retry reaches Save filename type_text_incomplete0/20. These are unresolved input observations, not repaired by the following reduction.

Existing real FOCUS-N01/SHEET-N01 pass on unchanged c114/cd622 driver. Short SDK Save reduction types the body in one call, edits the fresh filename through setValue and clicks mapped Save; independent same-inode retainer/textutil proves exact body/paragraphs/title-only bold, identical SHA256f3ceb37775e7b1baf60556b5dc0cb0ff54361d2e8c3ec747008c9d8f96b7fc5c to native and removed owned source. This qualifies workspace output, not keyboard/paste/root-cause repair or a matched paid result.

New unsaved failure controls cooperatively cancel/close/discard only their exact freshly witnessed Cmd+N window and unique owned body. First background Delete receipt is unverifiable and window remains; failure retained. Current explicit foreground exact token/snapshot action plus bounded read-only disappearance poll verifies deletion of new window60660, then exact app/helper/clipboard teardown. No other document addressed. Historical restored documents remain; cold process/window absence is not proof of empty persistent session. Do not claim this cleanup is implemented across all agent arms.

Evidence: benchmark workspace work/runs/iteration-116/workspace-feedback-improvements-summary.json, workspace-existing-sheet-owners/feedback.json, cold-workspace-owned-discard-foreground-control/failure-review.json and both saved-file-evidence.json receipts. Original paid1207 paste timeout remains cause-unproved, incomplete/unscored and blocks paid dispatch. No SDK/driver shipping behavior change or score improvement claimed. Future process improvements remain authorized automatically.


SET262 terminal116 feedback: native/SDK cold Return-after-paste reductions independently observe the expected new paragraph with cooperative owned-document, original-board/app/helper cleanup. Current existing clean paste/rich/selection8 owners pass on unchanged c114/cd622 binary. A narrowly scoped exact iteration/task/prompt/initial-state/native2/SDK2 diagnostic retry follows the user’s one-unknown-retry rule; existing10 parent guards reject other attempts, changed source, dirty cleanup and reused admission. It never certified the original1207 timeout’s cause or repair.

Fresh independent serial Terra native1208 and SDK1209 both complete exact RTF/body/paragraphs/title-only-bold. SDK final mapped observation proves caret105 and explicit new-document creation; native used the initially provided Untitled editor and did not independently demonstrate new-window creation. SDK normal paste returned without another timeout; its Command-Shift-S duplicated its newly authored document before Command-S. Historical1207 remains incomplete/excluded and cause-unproved. Latest SDK time85.105s/input184874/estimated$0.1973324 versus native43.434s/input110890/$0.1433308; best index137.6762(cost), worse latest result kept. SDK10 cells versus native5; tool18.786 versus8.637s, total response text18012 versus29117characters. More turns/actions, not larger total observed tool text, are the immediate discrepancy; whole-runtime attribution remains unproved.

SDK parent retainer initially refused two same-title fresh-process windows: restored native artifact60971 and actual SDK output61032. Preserve that failure and pre-review SQL row. Existing strict retainer now resolves this ambiguity only with the recorded exact resource URL/window/PID/snapshot, final full driver read and completed public observation; stale, foreign, replayed, missing or duplicate bindings refuse. No new UI reads or agent context. Original new-file/birth/regular-file/no-link/body-marker/same-inode/SHA/reset checks remain. Actual recovery retained SDK inode3768615; native inode3767499 and SHA unchanged. Independent body/style oracle passes. Ten existing parent retainer tests (including eleven refusal mutations), four bounded-I/O keepers, ten dispatch/report guards, six focused-feedback guards and three finalizer guards pass. This is parent-process repair and actual retained-output evidence; no SDK/driver shipping input change, paste causal repair, canonical platform matrix or live Linux acceptance claimed.


## SET263 — Repair explicit historical replay compatibility and avoid duplicate CI validation

Layer: inert evaluation/CI only. Reviewing the five slower retained workflows finds shared undeclared-variable refusals, extra model turns/grouping and historical restored-state differences; no new SDK-specific production defect is established from those ratios. Do not patch product input or rerun those unchanged paid samples from this evidence alone.

Actual GitHub SDK validation at3dd2ac1 fails the frozen GitHub tape at isolated launch: current calls carry explicit base session and ApplePersistenceIgnoreState YES. The first precise bridge then exposes the current5000ms full-walk budget at call3; both red owner runs retained. Explicit Mac-only replay options now admit exactly these declared additions, preserving tool/order/PID/window/URL and every other argument, keeping explicit recorded sessions/depth/timeout/launch arguments exact. Default replay remains strict; wrong flag/value/extra argument/foreign target/session mutations refuse without consuming the tape. The additive receipt records launch call1 and capture-budget call3; depth-limited call4 uses only the original base-session bridge.

Frozen tape.json, scenario.json and expected.json bytes unchanged. The current SDK interprets the recorded launch acknowledgement as requestDispatch sent, while document requestRelation remains unknown. The comparison explicitly permits only that one newer dispatch classification under the declared launch bridge; every observation/identity/resource/completeness field stays exact. The existing keeper now checks the complete serialized historical projection through that declared interpretation, along with current sent/unknown metadata and wrong-resource/relation negatives. Reports remain retrospective_driver_tape/acceptanceEvidence false; no new native input, screenshot, live acceptance or paid score is claimed.

Existing owner15 cases passes; full SDK393 cases has392 passes/one Bun skip; build and browser-eval manifest list pass. GitHub head validation remains required after push. Workflow currently validates the same feature head twice through push and pull_request; default branch confirmed main. Limit push validation to main, retain all pull_request validation, schedule/manual behavior and desktop preflight. This removes redundant feature-push jobs without bypassing the PR gate. Inherited driver-fork attribution overrides, source-only installer/version disagreement and preexisting formatting failures remain separate; the clipboard PR36 diff contains only native_paste.rs and its RFC. Canonical matrix and liveLinux remain pending.


## SET264 — Bounded clipboard helper feedback and real competing-copy evidence

Private test infrastructure only; no SDK/driver shipping input change. Clipboard fixture requests previously had no response deadline. They now reject after8seconds while retaining timed-out FIFO slots, so a late status reply cannot satisfy a later restore request. Worker exit/write/parse errors stay separate from primary action and cleanup failures. Existing private original-byte ownership and no-overwrite-of-foreign-copy rules remain. Three channel keepers cover timeout/late-response ordering, exit and malformed/write failure; transport fixtures are not desktop acceptance.

Extend the existing public native paste owner with PASTE-N04. The separately compiled clipboard helper verifies the exact fresh TextEdit PID/launch, observed window and unique matching AX document/editor before arming. It watches real insertion and copies its own UUID-bearing marker only while the driver's fixture payload still owns the board. No production pause/injected driver response/input replay. Missing the concurrent window fails instead of yielding acceptance. Original clipboard items/formats remain private; teardown can restore only the owned seed/payload/new-copy marker.

Current clean baseline8 and strengthened9 actual Mac cases pass on unchanged c114/cd622 binary. PASTE-N04 independently saves the exact two-line body, observes competing marker preservation before/after save and verifies original-board/app/helper/temp cleanup. The actual public paste receipt is unknown/unverified_input/do_not_replay: the competing copy invalidated the board-token readback. This accepts preservation during uncertain input, not the narrower completed/newer_writer_preserved post-verification restore branch, atomic race safety, canonical matrix or a paid performance improvement. Final shared channel acceptance passes both clean and campaign PASTE-N01/N04 after byte-guarded selective reconciliation; campaign-specific selection/Unicode/window/cleanup behavior retained. Focused recipe takes20.79seconds clean/18.23seconds campaign for2cases; broader8/9-case evidence remains separate. The focused recipe is a smaller check selection, not a causal product speed gain. Three bounded-channel keepers and E2E typechecks pass in both checkouts. Independent final audit finds no owned apps/helpers/artifacts, restores original clipboard items/formats and preserves exact preexisting Calendar. No new paid runs.


## SET302 — Attested native collection viewport rows

Symptom: native Notes exposed9 visible note rows while OpenSky sent106 loaded rows, increasing repeated observation context. Driver45 supplies optional read-only coherent AXRows/AXVisibleRows/AXSelectedRows membership. The SDK projects only attested native direct row subtrees, preserves visible/selected rows and non-row controls/editor, states loaded/visible/omitted scope and offers fresh all-loaded recovery through getAXState({collectionScope:"all"}). Older/unsupported/malformed/stale/web/truncated evidence retains full output. No row cap, inferred absence, invented action or weakened ownership assertion. Preserve collected counts separately from intentional rendering omissions; actual campaign counterexamples caught multiline native action boundaries and false incomplete-walk recollection.

Clean branch build and90 existing/projection tests pass. Actual owned Notes9/112 recovery uses9006/66793 characters, then restores the same9 IDs. Original TextEdit paste/selection/rich-text owners pass with real competing copy, original-board restoration, exact app/helper/temp cleanup. Driver85133444/80969b7b remains unchanged. Campaign25 actual Mac contracts and fresh native-first Terra pairs are separate evidence on its more integrated source: current paired input ratios0.8415 and0.6275, with whole elapsed/cache/plan variation and an essentially flat best-resource score. No clean-branch paid score or causal task-time claim. Residual capture overhead, parallel SDK primary/Chrome integration, canonical matrix, upstream merge and Linux/native parity remain pending. See docs/native-collection-viewport.md and driverPR45.

## SET269 — Validate upgraded Linux runtime at its actual boundary

Existing public Linux typing workflow still pins pre-upgrade cfe578 source and invokes hand-maintained Rust module filters; several old Linux modules no longer exist in0.34, so a green filtered command may run no cases. Pin current final driver4eede80 and run whole affected platform-linux/cua-driver-core libraries instead. Preserve complete existing typing/Unicode/save/dialog/keyboard/owned-cleanup controls and exact native reference. First dispatch is build-only; artifact reuse stays refused until actual downloaded source identity, manifest and bytes are independently inspected and SHA256 pinned. SDK/input/runtime/agent guidance are unchanged.

Native reference artifact34310637093 is currently available and unexpired; no fallback native backend. Separate complete canonical Linux X11 workflow will run unchanged at the exact driver SHA, retaining its full lane selection and preflight/evidence authority. Hosted desktops create no new local VM or Mac app, and no paid agent dispatch or Mac score change. Local type/build/lint and remote build/desktop outcomes pending; build/unit or public SDK smokes do not replace canonical platform certification. Existing issue14 records this selected migration gap; keep draft.


## SET270 — Focused desktop diagnosis with binding evidence

**Symptom/layer:** Current driver4eede80 starts all30 independently owned LibreOffice windows, but public SDK lookup rejects `LibreOffice` before input. All30 owned-process cleanups pass. The initial fixtures retain no raw app catalog, so catalog ambiguity is inferred, not proven.

**Implemented:** The existing typing fixture records passive raw app/window inventories and independent owned-process inspection when binding fails, then preserves the original exception. Existing Linux workflow accepts one desktop for a focused diagnostic run; default remains all three desktops and all cases. Existing verified driver artifact reuse avoids rebuilding Rust for SDK-only diagnosis.

**Evidence/validation:** Original complete run37630684460 and its30 failures/cleanup receipts retained. Focused current-source run37632546898 reproduced the same refusal in one case and retained all192 raw catalog entries. Its running Writer PID5134/window6291573 matched independent ownership; exact `LibreOffice` was the inactive start center (PID0). Correct the fixture selector to `LibreOffice Writer`; keep exact app-name precedence unchanged. Diagnostic artifacts retain structured data once, avoiding three redundant representations. Saved text, native reference, keyboard and cleanup oracles are unchanged. Corrected focused run37632925577 passes the one selected TYPE-L01 (nine cases skipped by the explicit pattern), with independently verified owned-process cleanup. Full three-desktop verification37633414153 reaches input:8/30pass,22fail,30/30 owned cleanup receipts pass. Its failures are retained and categorized in SET272. No shipping input behavior change; this one-case pass does not certify the full suite. A focused green result cannot stand in for complete verification.


## SET271 — Canonical installer consumer identity and focused retry

**Symptom/cause:** Driver4eede80 complete canonical Linux run37629656619 installs the source product successfully, then checks the obsolete `cua-driver-local` filename before its version/socket/source checks. Terminal installer job112820363820 log proves that `opensky-driver` was installed in the requested private namespace. Native GTK and capture lanes pass; full shared lane fails its existing browser_key closed-schema owner (95pass/1fail in SDK library). No whole-matrix acceptance.

**Implemented:** Driver87867c55 changes only the Linux canonical installer consumer and its existing release-wiring owner: bind actual `opensky-driver`, refuse wrong product/protocol/source before daemon startup, and retain installation output on failure. Operations-only dispatch alias accepts a focused installer lane while retaining complete-all default/no cell filter. Run37633377142 tests the affected installer lane at exact87867c55; it cannot emit canonical certification. Rust, public source installer, SDK runtime and installed Mac binary are unchanged.

**Validation/tradeoff:** Whole existing release-wiring module passes52tests/86subtests. Three keeper mutations detect obsolete filename and missing product/source guards. Existing private daemon EXIT cleanup is retained. Hosted installer37633377142 passes at87867c55, including source-product/source-config checks; complete certification is intentionally skipped for that focused lane. Original full failure and unrelated full lanes remain retained. Complete cross-platform certification is still required before ready/merge.


## SET272 — Linux element click closed-schema compatibility

Actual corrected full SDK run37633414153 passes8/30 cases, fails22 and verifies all30 cleanups. Six existing saved-document click/screenshot cases fail before input with `click: unknown argument action`. Current Linux driver schema has no `action` field, while SDK unconditionally sends the macOS press extension. Remove only that field on Linux; retain exact PID/window/token/button and existing macOS/Windows behavior. Extend the existing Linux capture owner to verify actual input/value and binding. Whole core/facade83tests, build and E2E typecheck pass. Focused real run37634656191 now saves the document via CLICK-L01 (previously pre-input refused), while SHOT-L01 proceeds beyond schema validation and refuses its stale element token after screenshot-only capture. Both independent owned cleanups pass. Initial new fixture assertion incorrectly expected a calculator display update; retained failing unit log and corrected it to the fixture’s established clicked-button value. Compare screenshot token semantics with native before classifying the remaining owner as a task/contract flaw or SDK bug; do not weaken stale-token refusal or replay input. Complete re-verification stays deferred until the affected focused controls pass. Other Unicode-stall, Alt accelerator, keyboard-map and coordinate ownership failures are retained; no complete Linux/canonical/paid-score acceptance.


Process bookkeeping: parent `outputs/remote_check_status.py` refreshes live immutable run sources once, caches terminal observations, preserves prior status on observation errors, and updates the registered SQLite change. It never dispatches/cancels/certifies jobs. Current actual observations exercise that reducer; no score or cleanup receipt is rewritten. Pending source accounting keeps the changed Linux candidate out of paid dispatch; earlier Mac acceptance remains historical for its unchanged runtime.


## SET273 — Automatic unit-fixture teardown

Shared makeHarness creates a private directory/mock driver but previously registered no teardown. Add a calling-test after hook that closes the mock session and removes only the directory it created, including after assertion failures. All three existing consumers (SDK core, CLI, async REPL) run in a separately owned short temporary root; inspect remaining fixture directories before controller cleanup. This changes only test resource lifecycle, not SDK/GUI behavior. Never bulk-delete older unknown temp directories or count this as native app acceptance. Actual whole-owner result and zero remaining fixture-directory evidence are retained in fixture-cleanup-existing-owners.json.


## SET274 — Native baseline surface discovery before screenshot classification

Frozen Linux reference package26.903.61454/@oai/sky0.6.26 exposes desktop pixels but no window/AX indices; it cannot establish SHOT-L01 index-preservation parity. Current installed Mac official @oai/cua0.2.5 ships a Linux facade whose screenshot path reads fresh AX/window state, unlike OpenSky's capture-only path. That local source is evidence about the implementation, not real Linux acceptance. Official Linux preview docs still do not claim supported Computer Use.

Add an explicit discovery-only mode to the existing official Linux package snapshot: retain current package digest, package/window-facade inventory and bounded shipped source modules without executing/admitting it. Use a separate artifact name; original frozen baseline/default digest and all historical runs remain unchanged. Inspect actual returned current Linux bytes/API before deciding whether the failed screenshot owner matches native. SDK runtime and installed Mac driver unchanged by this discovery change; native acceptance pending.


SET274 native comparison continuation: independently downloaded current official26.1002.52244 bytes match SHA2569498e417131a278bce35bfff6275d252c0d332f17afc0313e0b782749f4d348a and returned manifest. Admit only a separately labeled deterministic CLICK-L01/SHOT-L01 control through the actual @oai/cua0.2.6 public facade/original Node REPL, exact independently owned Writer window and existing saved-document oracle. Reuse the same existing test owners; current native profile cannot run paid agents, replace frozen historical native runs, or certify general Linux availability. Its explicit workflow option restricts one desktop/two affected cases; ordinary default remains frozen. Runtime change pending actual outcome.

SET274 first actual control37639064703 failed before app binding: the native REPL deliberately exposes only allowlisted environment names through nodeRepl.env. Preserve that parent launcher error. Pass only CUA_REPL_ENABLED_SURFACES through its shipped NODE_REPL_UNTRUSTED_ENV_ALLOWLIST; keep original trusted Sky service and actual facade. No native input behavior change or acceptance claim.


SET274 corrected native control37639510464 reaches the real @oai/cua0.2.6 window facade/original Node REPL. Both selected cases fail at public typeText with `window does not expose a Paste action`, before the save/screenshot-target boundary. Retain actual calls and errors; this is a native Linux input limitation, not proof about screenshot/index behavior. Both owned Writer groups and all three native REPL groups exit. Next use the same simpler preparation on both interfaces to isolate that boundary; original full-input failure remains. Installed Mac/runtime screenshot path unchanged.

## SET275 — Capture CI failure evidence on terminal transition

Parent tracking now fetches failed-job logs once when a registered immutable run transitions to completed/failure, retains them alongside its full job snapshot, and links the evidence in SQLite. Already-terminal results remain cached; an observation error retains the actual failure and records missing logs rather than converting it into success. No dispatch, cancellation, retry, source mutation, acceptance or score change. Actual37639064703/37639510464 transitions exercise this capture; their original launcher/input failures and cleanup evidence remain distinct. One-desktop/two-case selection replaces30-case intermediate diagnosis; complete verification remains a later gate. Unit-fixture success/failure teardown was verified by existing79owners/zero remaining owned directories in SET273. Mac final inventory is ready, preserves exact preexisting Calendar and has no owned apps/helpers/artifacts.


## SET276 — Match preparation when isolating a blocked native boundary

Native control37639510464 cannot reach CLICK-L01/SHOT-L01 because public typeText refuses its Writer window's Paste action. Add an explicit diagnostic preparation profile to the same two existing owners: identical public ctrl+a, a, ctrl+s on both interfaces, expected saved text exactly a. Original full text-entry preparation remains the default and its historical failures remain. Restrict the reduction to those owners/one desktop; both profiles use the same separately pinned current native package and independently verified reused driver. It cannot certify original typing, full suite, paid performance or historical baseline replacement. Run native first, then OpenSky serially; compare screenshot binding only if preparation and fresh-save control succeed. Product runtime unchanged pending actual evidence.

SET276 first reduced native37640706344 reaches an AX read, but the parent adapter requested a formatted object then parsed JSON. Actual original native text also proves the save dialog was absent and saved document unchanged; do not reinterpret it as success. Serialize explicitly with JSON.stringify and emit the actual tree once. Existing target owner parses each interface's exact one-button label format. Add an identical fresh-screenshot document focus click to the reduced preparation on both interfaces; ready screenshot proves that point lies in body text. Keep full original preparation/default, old failures and saved-file oracle. Both Writer and three REPL groups from37640706344 exited. No SDK runtime change or native save/screenshot acceptance.


SET276 further reduction: corrected37642260698 serializes actual AX correctly. Its final pixels show the typed a, but the bound document exposes no expected save button; both tests refuse before screenshot-target comparison. Preserve that actual limitation and all5owned cleanups. The reduced fixture now prepares the same initial save dialog via real X11 setup after readiness, requiring the exact active owned document, same live PID and WM_TRANSIENT_FOR identity. Bind native explicitly to that independently owned dialog through its actual public getApp; SDK retains its public named-app binding. Evaluated calls are AX/screenshot/save-click only, and the independent saved-file oracle remains exactly a. This does not emulate native input, certify original typing/hotkeys, replace the full task, or change paid prompts. Default full preparation remains unchanged.

## SET277 — Reconcile existing SDK owners after upstream import

Canonical4eede80 shared SDK owner fails only the retained browser_key open-schema omission (95pass/1fail). Driver draft38 adds it to the existing explicit allowance; shipped schemas/dispatch/input unchanged. Whole local SDK compilation then exposes another inherited Mac-only fixture mismatch: snapshot_lifecycle AxSnapshot omits newly retained object_ids. Initialize it empty, like actual from_nodes; the normal publication path generates identities. Existing CFString/native retain-count, runtime-isolation and eviction owners remain; no real clipboard/window/input or test-only production hook. Whole affected local macOS library at driver210d09c3d588d7d992e42db78df1d3c036e0fc18 passes100/100 tests, zero ignored/filtered. Removing only browser_key from the keeper reproduces the exact schema refusal; original source restored byte-exactly. Installed c114/cd622 Mac unchanged; no desktop/canonical certification.


SET276 final native boundary evidence:37644825426 binds the exact independently owned Confirm File Format dialog through the actual public facade. Its final pixels show both expected buttons, but getAXState returns only `Accessibility source: x11`, the named dialog and one empty container. Both existing owner tests correctly refuse zero exact save-button matches before evaluating screenshot preservation. All2Writer and3native REPL groups exit. This proves the current control cannot provide a native AX-index baseline for that dialog; it does not establish SDK/native screenshot parity or justify a product patch. Retain original input and reduced preparation failures; stop repeating this unavailable boundary.

## SET278 — Collect immutable desktop artifacts and summarize outcomes automatically

Parent CI reducer now downloads each explicitly registered named desktop artifact once when terminal, checks its embedded SDK source against the immutable run head, and publishes a compact result/first-failure/cleanup summary into SQLite. Existing retained artifact directories can be summarized without downloading twice. Only complete, source-checked downloads are published; failure keeps terminal status and reports missing evidence. Subsequent cached refreshes perform no remote calls. A summary cannot certify desktop behavior or contribute a benchmark score.

Existing CLICK/SHOT artifact37634656191 summarizes1pass/1fail and2verified owned exits; native37644825426 summarizes0pass/2fail/8skipped and5verified owned exits. Missing cleanup returns unverified; wrong source is refused. Verification receipt `desktop-summary-verification.json` retains these checks. Scope is parent bookkeeping only; no shipping runtime, model prompt, native fallback, paid dispatch or historical score change.


## SET279 — Preserve Linux shortcut modifiers at the SDK boundary

All3 current full desktops save `Keep this text.o` in KEY-L01 instead of `Keep this text.`. SDK parseXdotoolKey emits Mac option for Alt; Linux HotkeyTool::is_modifier excludes option, so keys[option,o] becomes an unmodified o. Normalize Linux modifiers to alt/super before both indexed key and hotkey delivery; Mac/Windows retain previous parsing. This is a generic platform translation, not a named-app workaround. Existing Linux native-capture owner checks exact keyed PID/window and canonical modifier arrays, while the original Mac alias owner remains. Whole affected modules, build/typecheck and existing KEY-L01/COORD-L01/SHOT-L02 E2E verification pending. Native whole typing baseline remains unavailable; this correctness repair cannot claim native-relative performance or screenshot acceptance.


## SET280 — Remove the facade screenshot fixture it owns

Whole modifier verification passed89tests, but the controller found one `opensky-cua-facade-*` image directory left by the existing screenshot-default case. Register immediate calling-test teardown to remove only its created image directory. Original mock behavior/assertions remain. Initial build also caught the parser using windows instead of the existing win platform type; use OpenSkyTarget. Keep initial logs and failures. Verify affected whole modules and zero owned fixture directories before outer-root cleanup; no desktop evidence manufactured.


SET279 actual focused37647331367: KEY-L01 now saves exactly Keep this text. (previous3desktops appended o); TYPE-L01 still saves every expected Unicode character. Both dialog-coordinate owners now progress past the opened Format menu but fail later at window/coordinate binding. Preserve2pass/2fail, do not certify full suite/native parity or score gain. All4Writer,1native REPL and2TYPE-L01 observer groups exited. The initial parent summary expected0native groups using the earlier42ed fixture layout; current linux-environment.ts always probes the original REPL. Preserve that initial count mismatch, correct expectation from source, and include both observer kinds in the reducer. No cleanup operation repeated.

## SET281 — Retain the exact screenshot returned before a coordinate failure

The timing fixture saved standalone AX text but dropped combined AX state and every returned screenshot except readiness/final. After Alt correction, this obscures which Character dialog image supplied the failing coordinate. Retain original public screenshot bytes and combined AX state after measuring calls; issue no additional GUI read and add no model-facing data. Two existing coordinate owners will rerun once at the diagnostic fixture revision. Product6e4b215 behavior unchanged; original outcomes and initial cleanup-expectation mismatch remain retained. Whole driver Windows CI also fails at its inherited installed-helper history-purge regression script, before unit/build; no Windows/canonical acceptance inferred.


SET281 actual37648204116 returns the same665×551Character screenshot for both owners. Family input spans x94..631/y59..91, so350,75is inside it; the test point is not intrinsically outside the image. Combined AX confirms Character before the click; subsequent AX/pixels return the document, while screenshot-only owner later refuses its vanished bound window. Retain both failures and exact frames; investigate input/window provenance instead of guessing new coordinates or weakening binding. All2Writer+1native REPL groups exit. Parent collector includes original bytes and all owned observer kinds; no new agent context or benchmark score. Source6e4b215's Alt repair passes KEY-L01 saved-file outcome and TYPE-L01 Unicode control, while this diagnostic revision changes only fixture evidence and journal.


## SET286 - Retain actual driver dispatch provenance for a known coordinate counterexample

SET281 actual665x551Character image contains the font input at350,75 but the dialog closes. SDK public observation/coordinate APIs preserve exact bound handles in source, while Linux's plain background pixel route may invoke an AT-SPI actuator. Existing method-level timing artifacts discard the driver's hit control, route, native frame, request PID/window and pixel conversion metadata; the missing evidence prevents distinguishing wrong binding from wrong actuator. Wrap the already-exposed SDK DriverClient.call only in the owned Linux typing fixture. Retain selected request/result identity, frame, action route/hit/focus reports and bounded text after measuring the original call. Preserve the same result/refusal object, no replay, no extra UI read, no image/AX payload copy, session/lifecycle/transport unchanged. Combined image/AX fixture evidence remains.

Two cheap owner cases prove exact unchanged call arguments/result identity, no extra calls, unchanged ownership/status, refusal identity/code and image/AX omission. Whole existing SDK/facade/key plus recorder modules91pass,0skip/0fail; SDK build and whole E2E typecheck pass. These are passive fixture assertions, not actual desktop acceptance. One existing COORD-L01 will run on one hosted desktop with the independently pinned driver artifact and original preparation. Known counterexample evidence collection is not another blind unknown-task retry; do not guess replacement coordinates, relax exact-window guards, manufacture native comparison or paid score. Source/runtime6e4b215 and installed Mac remain unchanged. Actual dispatch/result and exact owned cleanup pending.


SET286 actual37657914057: the same owned Writer PID5205 has Character6295174 at(308,204),665x551. Original request14 clicks that exact window at350,75; normalized driver summary reports background accessibility/x11_atspi, text \"\" action=activate, screen point658,279, effect unverifiable. Request15 returns only the main document6291573. SDK identity and screenshot coordinate arithmetic are correct; precise AT-SPI hit/action cause remains pending. One Writer and one native REPL exit. This is diagnostic evidence, not desktop acceptance or a native-relative score.

## SET287 — Keep normalized driver action metadata without duplicate observation payloads

The passive trace's selected fields omitted normalized route/delivery/summary, while its bounded text copied an AX prefix. Retain route, delivery, bounded summary and window_bounds structurally; omit original result text entirely. Original public results/refusals and dispatch count remain unchanged. Existing saved images/AX observations remain authoritative. Whole recorder/SDK/facade/key modules and build/E2E typecheck verify the fixture-only change; no fresh desktop success or performance improvement inferred.


## SET288 — Leave Linux coordinate text focus to pointer delivery

Actual SET286 trace preserves the correct Character PID/window/point but reports text activate and loses the dialog. Driver source only skips focus-taking AT-SPI roles when MPX /dev/uinput is available; hosted Xvfb lacks that device. Scoped driver7204f181f21a7d01ee6f85dd32128c4f3d4b0324 always requests the existing focus-role skip for plain X11 background coordinate clicks. The existing pointer route or exact pre-input background refusal handles them; SDK foreground escalation stays unchanged and no unknown dispatched action is replayed. Buttons remain eligible for accessibility delivery. Mac/Windows/Wayland unchanged. Draft driver PR39 remains unselected pending review, linked selected issue14; fork issues are disabled. Whole portable Mac libraries964 pass, but native Linux is cfg-excluded. Pin the exact new driver and clear the obsolete binary digest; first build-only, verify returned source/ELF identity, then admit reuse and existing COORD-L01/SHOT-L02/CLICK-L01 controls on one owned hosted desktop. Original failures and cleanups retained; no score or canonical acceptance.


SET288 build37661276295 at SDK4392aa46 verifies driver7204f181 version0.34.0/protocol1/token-only-v1 and ELF SHAf8773cc6af47a3bd44be04a8b3010b119159fa70747950a48a7e75de73f4daa9. Original Linux whole libraries pass908+636,0filtered, with10desktop tests explicitly ignored by their ordinary library configuration; these are not desktop acceptance. Downloaded bytes match manifest, source string and original executed identity. Admit exact artifact reuse for the three existing affected desktop controls; do not rebuild or change Mac installation.

## SET289 — Require affirmative Hermes linkage under the declared source-product namespace

Ordinary Linux964f passes compatibility4/4 and daemon-required16/16, then its Hermes owner fails because the fixture stages cua-driver while the actual source product stages opensky-driver. Driver test-only63e58c38 builds paths from strict independent installer-distribution metadata and checks the exact Hermes linked row, avoiding linked matching not linked. Whole Mac CLI binary1/1 passes; old-name fixture mutation fails and restored whole1/1 passes. Source-product status/uninstall semantics and per-test isolated homes stay unchanged. Exact ordinary Linux/Windows and full canonical matrix remain pending. Driver pixel-focus7204 and its returned build stay immutable.


SET288 actual37662767036 at SDKe0275a4d / verified driver7204f181: CLICK-L01 saves the exact document. Both coordinate owners now receive a before-input background_unavailable refusal and retry the same bound point through existing x11_xtest_fg; Character remains open, correcting the prior text-activate/dialog-loss symptom. Both fail later: actual Family text and final pixels show GeorgiaLiberation Serif, requested Liberation Serif. Driver AT-SPI writer reads caret_offset and InsertText without selected-range replacement; immediately preceding selected range is not yet directly captured. Original assertion also assumes Family: as editable accessible name while actual AX names it by value. Keep desired value/dialog binding strict when correcting that brittle formatting assertion; never accept concatenation. Preserve1pass/2fail,3Writer+1native REPL exits and0observers, original snapshots/images/RPC route evidence. No full task, native-relative score or canonical acceptance. Next investigate selection at the original public AT-SPI Text/EditableText seam and preserve no-replay handling for partial/unknown writes.


## SET290 — Replace Linux selected text and preserve uncertain dispatch

Focused actual37662767036 shows the right Character window survives but the field becomes GeorgiaLiberation Serif. Native EditableText InsertText ignores selection. Driver96d7c850 reads GetNSelections/GetSelection before writing, deletes only the selected range, inserts at its start, and removes guessed-offset/full-value overwrite fallback. A per-operation mutation phase keeps partial writes, lost replies and outer timeouts terminal through focused lookup, cache refresh, Qt5 and native keyboard fallbacks. Existing unverifiable action contract retained; no replay, no new public protocol. Three native seam tests cover refusal before vs after deletion, lost reply and dispatch timeout. Whole portable libraries964 pass but native Linux code is excluded on Mac. Exact build-only37668932755 at SDKc547c66 is pending; returned ELF/source/digest must be verified before reuse. E2E Family assertion now requires one editable whose entire value is Liberation Serif, independent of the field's value-derived name; the original concatenation remains failing. SDK build and whole E2E typecheck pass. No native Linux acceptance or score improvement yet. Draft driver PR40 stacked on39, selected OpenSky issue14, unselected until maintainer review.

## SET291 — Automatically index remote original-failure evidence

Remote desktop refresh previously recorded the assertion/cleanup but required repeated manual reads of the original call trace to discover delivery/target context. Parent-only remote_check_status now derives a versioned compact failure packet from source-checked downloaded artifacts: at most8 failed cases,3 recent input calls each, exact PID/window/point, normalized route/effect/delivery and2 observation/image paths. Typed text, AX trees, tokens, free-text summaries and image bytes stay in raw artifacts. Malformed, oversized or ambiguous traces preserve the primary failure and report missing diagnostics. Completed packets are cached; old downloaded summaries are rebuilt offline once, never replayed or upgraded into acceptance/score. Whole remote/GUI feedback/feedback-loop owners26 pass. Existing retained desktop facts and cleanup remain authoritative. This is a process improvement, not new driver evidence.

SET291 actual retained37662767036 packet is4599bytes vs25270bytes for its two original failed-call traces (offline serialized byte count, not measured agent tokens/cost). It also retains the last rejected input even when the final3 inputs are later successful deliveries; refusal code/path/window and screen points are copied from original top-level refusal metadata, not inferred from prose. Version4 packets and26whole parent owners pass; cached original desktop facts/cleanup and score unchanged.


## SET292 — Run affected native owners before the full release executable

Linux build-only previously compiled the complete release CLI before testing its affected Linux/core libraries. Reorder the existing whole library owners before that executable build so a native regression stops before unnecessary CLI compilation. Keep --release/--locked, all owner tests, exact candidate source, identity/digest checks and artifact upload after both steps pass. Current immutable37668932755 remains running under its original order; do not cancel or dispatch a replacement. This orchestration-only change is for subsequent builds, not a measured time improvement or product/desktop acceptance.

SET290 build37668932755 at SDKc547c66 passed908core+639nativeLinux (1547total),0filtered;10desktop-only tests remain ignored by ordinary library configuration. New dispatch-phase owners pass. Returned ELF/source96d7c850/identity0.34.0/protocol1/token-only-v1 independently verified; SHAc35e4abc7a7edd52116b734fc80b27dd0d7f93a31c07f61c45e3282abea6bb66. Admit exact artifact reuse for five existing TYPE-L01/KEY-L01/CLICK-L01/COORD-L01/SHOT-L02 controls on one owned hosted desktop. Preserve original preparation and cleanup; no installed Mac change or native-relative Linux score. Ordinary96d7LinuxCI reaches the old Hermes fixture failure before native library execution (its known test-only63e58c38 correction is on the earlier branch), plus independent Arch-channel owner failure; these remain visible and do not negate the separately proven affected native owners.

SET290 actual37671088764 at SDK004e460 / verified driver96d7c850: all five original TYPE-L01/KEY-L01/CLICK-L01/COORD-L01/SHOT-L02 controls pass;5others unselected. Both font controls keep Character open and show exactly one editable value Liberation Serif, delivered via original public accessibility route (no keyboard replay). Exact Unicode document and menu/save checks also pass. All5Writer+1native+1X11input+1text-event groups exited, cleanupverified. This is affected desktop correctness, not fresh CLI-agent efficiency/native-relative Linux parity/full canonical acceptance.

## SET293 — Bound routine remote status without dropping historical failures

Parent CLI --compact limits active rows to8 and latest terminal rows to3 while exposing total active/error counts and complete terminal-conclusion counts. Full immutable records, raw failure logs and desktop packets remain in the source-checked registry; the existing full response remains available. Current plan commands use the compact mode. A whole owner checks hidden-row counts, all retained failures, excess read errors and non-mutating/non-scored output. No execution, certification or acceptance behavior changes.

## SET294 — Guard partial replacement after Unicode text at the real GUI boundary

The two repaired font cases protect whole-selection replacement. Add EDIT-L01 through the same public interface: enter café 😀 suffix, observe the exact editable value, select only suffix via End and six Shift+Left keys, type 中文, and require exactly café 😀 中文 in the same Character dialog. This independently catches whole-value overwrites, ignored selection and Unicode offset/length mistakes. It uses an existing owned field and original screenshot geometry, no shipped hook or extra driver API. Verify only this new control with the already admitted96d7c850 artifact; existing five passed evidence remains immutable. Pending until actual outcome/cleanup.

SET294 actual37672734463 at SDK80c13e4 / verified96d7c850 fails before partial selection: exact Family editable is café 😀 su rather than café 😀 suffix. Public AT-SPI delivery acknowledged13characters, but input is17UTF8bytes and the returned prefix is13bytes. Both Writer/native helper groups exited,0observers, cleanupverified. Compact packet found the precise original type action/state with no replay or additional observation. Do not classify the task as flawed or retry unchanged: cause is observed wire-length mismatch.

## SET295 — Honor the UTF-8 insertion length without confusing character offsets

AT-SPI documentation states InsertText length is bytes while position is a character offset (https://gnome.pages.gitlab.gnome.org/at-spi2-core/libatspi/method.EditableText.insert_text.html). Driver877e3b15d now validates UTF8byte length before deletion and passes it to InsertText. Public typed-character counts and observed selection/caret offsets remain characters. Also keep actual transport in the sticky dispatch phase so a legacy XSendEvent failure inside the editable pipeline is not falsely reported as AX; exact existing transport aliases retained, no public schema change or input replay. Native transport-context owner added; whole portable libraries964pass but native cfg excluded. Build first with the new fail-early whole native library order, verify returned identity/ELF/digest, then rerun new EDIT-L01 plus existing TYPE-L01/COORD-L01/SHOT-L02. Old five passed controls and failed Unicode observation remain immutable. New candidate pending native validation, no fresh score or canonical acceptance.


## SET296 — Report bounded actual editable values at the failed oracle

SET294's missing regex match produced Target cannot be null without the actual value. Keep the same exact one-editable-value/Character oracle, but include at most20observed text-role values capped80characters each in its assertion message. Font-list cells and substring matches still cannot pass. The complete original state remains in the existing observation artifact, and there are no extra UI reads/actions. This directly shortens the next diagnosis without dumping the full accessibility tree or changing task success. E2E typecheck plus existing real affected controls will validate the fixture-only change; no standalone mirror test needed.

SET295 native build37674541460 at SDK85741316 passed1548whole Linux/core owners,0filtered;10desktop tests ignored,not accepted. Exact returned source877e3b15/ELF/identity verified; SHA78a5c1c0d4c8f0e285154c1333b672f84f196c8b97b692d3b267ea2c0e6c3cdd. Admit reuse for EDIT-L01 plus TYPE-L01/COORD-L01/SHOT-L02 on one owned desktop. No duplicate build, installedMac change or score claim.


## SET297 — Keep live remote status rows bounded

Routine refresh copied the complete historical check/log list into each live SQLite change row. It now records total active/terminal counts,8active and3latest completed checks, cleanup facts for those latest checks, retained observation-gap counts and the full source-checked registry path. Every original status/failure/log/desktop packet stays in that registry; the primary change-row error remains intact. Existing full CLI response is preserved. A durable SQLite owner exercises100terminal failures across repeated refresh, no network/replay, all original receipts intact and bounded row. Whole parent feedback owners28pass; current live remote row1007characters. Automatic future process improvements remain enabled; this is report size, not measured agent cost/time or product acceptance.


SET295/296 actual37677495559 at SDKae6073cc / independently verified driver877e3b15: EDIT-L01,TYPE-L01,COORD-L01,SHOT-L02 all4pass,7unselected. EDIT original observations contain exact café 😀 suffix then café 😀 中文 after only suffix replacement; both original typing calls use accessibility. Both original font controls contain exactly Liberation Serif via accessibility. TYPE-L01 actual saved DOCX text remains A café near Dublin Zoo — 中文 😀. All4Writer+1native+1X11input+1text-event groups exited. Reused build37674541460 without recompilation. Whole parent feedback owners28pass and latest Mac inventory has no test apps/helpers outside the explicit original Calendar baseline. No fresh paid arms, efficiency score, native-relative Linux parity or full canonical acceptance. Final base reconciliation and unrelated CI/native screenshot owners remain pending.


## SET303 — Current Safari primary-button and tab comparison

Fresh independent serial gpt-5.6-terra native1221/OpenSky1222 at the separately certified Mac campaign driverc114403c completed taskmac-06-05. Three task-created pages plus the initial neutral StartPage are observed; actual first/second/third URLs, address-bar reload, exact third removal and final first page are retained. Three SDKNewTab clicks use matched native button bindings without listed AXPress, fall back through authorized foreground input, and succeed; no tool error in either arm. Existing actual Safari BUTTON-N01/TAB-N01 owners for identical Mac source/binary already pass.

Native85.476s,input431282,estimated$0.3681944,16calls versus SDK73.361s,input154353,estimated$0.1767072,8calls. Task ratios time0.8583,cost0.4799,context0.3579; bestresource35.7893(context), aggregate63.5187across141completepairs. Native requests repeated full observations with reassigned indexes; SDKkeeps45/72/79tab handles across diffs and batches known actions. These are actual code/output differences in one paired run, not a causal latency attribution or new runtime repair. SDKbatch physically matches second/third/first dispatches; intermediate second selection is not separately observed and driver outcomes remain unverifiable. Final exact first, surviving second and removed third are actual UI observations.

Both owned Safari processes/windows and native helper group exit. Four117pairs retained from original raw proof/current task revision/latest rows/cleanup, without fresh paid runs or copied score rows.44whole parent owners pass; finalizer now synchronizes only its matching active selection and preserves a different future selection. Local source checkpoints preserve321parent scripts without databases/artifacts or remote publication. Linux exact b893 ordinary run37684046849 remains pending; local source Mac daemon startup failure retained, signed campaign Mac driver unaffected. Full canonical/native platform matrix and upstream merge still pending.


## SET310 — Acknowledge borrowed X11 keymap teardown

Full original11-case SDK suite on3fresh hosted desktops37697854981 yields23pass/10fail, all exact owned cleanups verified. TYPE-L03 corrupts/drops Unicode on all3; desktop2 TYPE-L01 saves the correct text but leaves keycode248 mapped to emoji, and its passive X RECORD has5map changes with no restoration request. These are observed failures, not flawed tasks. Driver Drop previously only flushed its restore immediately before connection close. First repair waits for the X server's restore acknowledgment and logs failure without replay. Existing whole key_input_x11 binary adds exact whole-map, event-pair and target-focus coverage for both targeted and foreground typing. Portable Mac964owners pass; native Linux source is cfg-excluded, so acceptance is pending native CI and actual original TYPE-L01/TYPE-L03. Stalled application text consumption, SHOT-L01 stale token and COORD-L03 image ownership remain unresolved. No arbitrary typing delay, clipboard substitution, waived oracle, repeated build or score improvement claim. Candidate preserves history and merges already validated Windows early-history ordering.


## SET311 — Retain all mappings during the original stalled Unicode owner

Full SDK37697854981 keeps all33original results and exact3desktop cleanups. TYPE-L03's existing active X RECORD fixture only reports U+00E9 mappings, so it hides later Unicode aliases and restoration timing even when the final keyboard map differs. Retain every already-validated ChangeKeyboardMapping request with client/sequence/server-time identity and its exact keycodes/keysyms. The same original U+00E9/key-press trigger,650ms exactPID stall, watchdog/emergency resume and decoder refusal conditions remain unchanged. No extra X request, UI read, input replay, production hook or second observer. Python syntax plus whole E2E typecheck validate fixture integration; actual trace delivery is pending the next affected TYPE-L01/TYPE-L03 run after native driver gates. Driver repaire0a87b61 remains separately pending; old SDK33case evidence is not regenerated.


## SET312 — Prepare the exact keymap-repair build without admitting the old ELF

Pinned hosted typing workflow to driver e0a87b610912ba8e8fcd2be64a8b5402fabbc5a1, independently matched to draftPR40 branch head. Clear the old877binary digest; reused builds remain refused until a new source/identity/ELF/digest is verified. Build-only dispatch waits for the current affected native ordinary gate37700238451; no duplicate build or parallel desktop input is launched. The existing whole native library-before-executable build order remains intact. SET311 complete passive map trace is included for later original TYPE-L01/TYPE-L03. Original fullSDK21ca/87733case results and accepted earlier877artifact stay immutable. Mac installed binary, campaign SDK/runtime, signed identity and TCC are untouched. Pin preparation is not native gate, actual repair, artifact or score acceptance.


## SET313 — Include bounded original keyboard-map facts in failed typing packets

Automatic packets previously indexed call receipts but omitted before/after keyboard maps; the actual leaked keycode required a separate manual artifact read. Parent collector now compares the retained map files and indexes at most8existing mapping-request metadata rows, retaining complete request counts. Read/line budgets, duplicate/malformed map refusals and integer-only request metadata keep report context bounded. Missing/bad evidence remains diagnostic and cannot certify input consumption or cleanup. Legacy TYPE-L03 traces with0request rows explicitly do not prove no mapping activity. No network, UI read, task replay, changed primary oracle, outcome or score. Five added owners plus complete original parent modules70pass. Actual old desktop2 data independently returns TYPE-L01 keycode248/5maprequests and TYPE-L03 keycode230/legacy0requestrows, matching original artifacts without regenerating its summary. Mac source accounting changes only the existing collector plus new owner; all other frozen SDK/driver/GUI sources stay byte-identical and current scoped Mac candidate independently verifies. Actual new driver fix/trace acceptance remains pending native gate and original affected desktop runs.


SET310/312 exact build37702544906 at SDKe3be3d5 passed whole native release library owners [('908', '0', '0', '0', '0'), ('640', '0', '10', '0', '0')]; no owner filters changed. Drivere0a87b610912ba8e8fcd2be64a8b5402fabbc5a1/identity0.34.0/protocol1/token-only-v1 and ELF64 x86-64 SHAb9262bf383468f8f1331160fe93906741801ca09d513af087ccec74eb422cfe5 independently verified against returned bytes, manifest and embedded source. Ordinary native run37700238451 passed the complete key_input_x11 binary including borrowed-map restoration. Admit artifact reuse for original TYPE-L01/TYPE-L03 on one owned hosted desktop, with full passive mapping trace. This does not prove stalled application Unicode consumption; original failures remain authoritative until affected desktop results arrive.


## SET314 — Save native dependency caches within same-repository pull requests

Original native PR gates use save-if main-only and repeatedly retain cold misses. Durable issue38 scopes CI-only candidate238fa53a in driver draftPR38: four existing cache guards now save for main or same-repository pull requests; third-party fork writes and cache key/environment/test selections remain unchanged. Parsed workflow semantics match after normalizing only those guards. Native save/hit and measured gain remain pending; do not infer a speedup from policy alone. The Linux input artifact uses separately verified e0a and is unchanged.

## SET316 — Keep current affected runs visible in bounded status

More than eight active remote checks hide the newest original typing run behind older queued gates. Parent compact status now orders active immutable run IDs newest first before its existing eight-row bound; full source-checked history, failure counts, raw evidence and score/dispatch rules remain untouched. One adversarial registration-order owner plus all original parent owners71pass. Source accounting changes only the existing collector and added owner;3893other frozen sources, installed Mac runtime and actual GUI evidence remain unchanged, and scoped Mac candidate independently verifies. This improves visibility; no claimed CI runtime or paid token gain.


## SET317 — Compare the stalled Unicode counterexample against current native input

Exact e0a/SDK91f6084 run37703734400 yields TYPE-L01pass/TYPE-L03fail,9unselected; all2Writer+1native+1X11+1textobserver groups exit. Actual saved TYPE-L03 loses em dash/CJK/emoji, while both whole keyboard maps restore. Complete passive trace retains5temporary mappings and5restoration requests at the same code248; all restoration requests precede the650ms observed Writer resume. This proves cleanup in this run, not application consumption or a complete Unicode repair. Original failed body/oracles remain.

Current native facade comparison is restricted to the same two original typing owners on one desktop, using existing independently pinned current native package9498e417/run37637263448, same fixture/stall/saved-file/map oracles, exact verified e0a driver artifact reuse and isolated app/helper cleanup. No production code, arbitrary delay, extra X request or uncertain input replay. Native setup/input/AX limitations remain distinct from actual text delivery; incomplete native results cannot certify parity. Evaluate shared native friction before another product correction.

## SET304 — Consolidate published SDK fixes and original Mac acceptance owners

The public branches omit several already-tested campaign adapters and owner tests. Merged the viewport/paste/observation stack, primary-button delivery and Linux compatibility branches in an existing clean integration checkout; Chrome readiness is already an ancestor. Preserve both ledger histories and reconcile the sole input conflict by keeping Mac primary foreground policy while omitting unsupported Linux action=press. Build and407 whole SDK unit tests pass with1existing skip. Original Mac owners and their fixture dependency closure imported byte-exactly; initial Notes gate refused missing test before GUI input, preserved with clear cleanup. Typecheck then exposes absent native selection observation; port only existing bounded exact-target selection normalization/footer/types and original selection owner. Real combined GUI acceptance, clean benchmark adoption, Linux/full canonical review remain pending; no new paid score or capture latency claim.

SET304 original Notes owner now reaches live GUI and refuses missing folder labels before note creation (line47). Its raw restored capture has26 AXRow records and zero label cues. Port existing driver label_source=contents observation into structured labels for AXRow/AXCell only; preserve literal values, tokens and input map. Original selection parser/control93pass; untouched owner remains the acceptance criterion. Missing Swift readback asset failure retained and original helper imported byte-exactly. No product resource claim.

SET304 attribution correction: contents labels are SDK-derived from exactly one static descendant, not supplied as native identity by this driver. The next unchanged Notes owner retained the same missing-folder failure: label normalization alone was insufficient. Import original generic anonymous-container naming, selectable row/action presentation and structured-bound custom-action sanitation with their three original unit cases. Preserve native indices/raw capabilities/quoted content and explicit ambiguous/editable/truncated negatives. No driver change or input replay policy. Earlier inference and failures remain visible.

SET304 live original SELECTION-OBS-N04 now passes on unchanged851334 driver, with exact native selection/styled body/reparent witness and same-account archive/default scope/app/helper cleanup. Next unchanged FORMAT-N04 fails at line93: raw text is unchanged and public diffs omit changed formattedValue. Port existing display-only styling comparison/serialization and its original bold/reversion/raw-value unit owner; preserve raw input text and native binding metadata. Combined gates remain partial; no new paid score.

SET304 integrated scope expanded after original WINDOW-N01 fails line24 at the missing physical-window cue. Remaining campaign runtime adapters (opensky/cua/types/session-store and Mac symbol normalization) copied from actual130 accepted source, with original file hashes frozen in integration evidence and two Linux compatibility edits explicitly retained. This also carries existing file-label/parent selection/menu/identity/refusal recovery and150ms Mac post-input settling behavior. Earlier full notes/styling/paste/sheet gates are intermediate evidence only; final source requires whole units/typecheck and all current original Mac keepers. No current driver mutation, benchmark adoption, new score, Linux live or full canonical claim.

SET304 original runtime owners are reconciled by title while preserving Linux-only tests and private fixture/session cleanup. Initial whole suite reports stale mock signatures/emission expectations; preserve red log, update four affected original contract expectations from already-tested campaign owners, import40 original missing/updated owners and exact metadata-probe fake behavior. Existing ambient-key owner additionally asserts250/50ms budgets; missing fake bring_to_front is implemented as receipt recording only. New imported pixel unit registers its exact private directory teardown. No runtime change, success relaxation or real-GUI certification from these fixtures. Whole suite/live final source still pending.

SET304 final combined Mac acceptance132: executable/owner source d84d5412 passes451whole unit tests with1existing skip, build and whole E2E typecheck. All25 current original Mac contracts pass across28 assertions in14serial actual GUI recipes on signed driver85133444/binary80969b7b. Each recipe has exact owned teardown; final independent inventory is clear while preserving the pre-existing Calendar identity/window. Native selection, full styled body/diffs, competing clipboard copy, UTF-16 selection/long Unicode, sheets/window cues/tab identity, file labels/list+icon Finder behavior, Chrome Find/named symbols and Calculator timing all retain their original assertions. Original missing-owner/helper, label, styling, window and unit-mock failures remain inspectable. Final source differs from campaign Mac runtime only in reconciled Linux click/modifier handling; no fresh agent score or causal gain claimed. Benchmark dispatcher adoption, Linux actual/full canonical review and merges/releases remain pending.

## SET305 — Bind paid comparisons to the accepted combined SDK runtime

Parent controllers live in the campaign checkout; selecting another cwd alone would still load the campaign CUA runtime or miss private benchmark scripts. Keep the shared native/SDK controllers and policy unchanged, select the certified SDK separately for doctor and public CUA runtime factory, and retain the exact loaded module path/digest in a private host receipt. Carry existing first-entrypoint/diff/native-field documentation into the combined public REPL descriptor; no input or observation implementation changes. Native prompt/model/context/cleanup remain unchanged. Exact source certificate, original frontend unit owner, actual public MCP binding and fresh serial Terra comparison pending. Combined451units/25real GUI contracts from132 remain runtime evidence; descriptor/transport adoption is a separate gate, no score yet.

SET305 validation: the combined SDK builds;6 original public frontend owner tests and22 parent source/pair/selection guard tests pass. Actual public MCP binding and Calculator input/readback passed through the campaign adapter using this SDK's exact factory, with a recorded module digest and exact app/helper cleanup. A standalone parent probe initially omitted the required backend scope; its refusal and cleanup remain recorded, then the corrected probe passed. This is frontend adoption evidence, not a new paid score or Linux acceptance. All25 original Mac GUI contracts from SET304 remain the runtime regression evidence; production src and their owners are unchanged. Fresh serial Terra comparisons are next.

SET305 fresh paired verification: four original isolated serial gpt-5.6-terra arms completed Calculator memory-chain and Notes title/three-lines/bold/default-folder/reopen tasks. Parent review used actual mappings and returned UI state; each owned app/helper exited, and each exact Notes UUID/full styled body was retained in the same-account archive with the default folder reset. Calculator SDK/native ratios: elapsed0.852, estimated cost0.799, aggregate input0.819. Notes ratios: elapsed2.689, estimated cost0.969, input0.988; the slower latest result is retained. Notes reported tool execution12.252s vs7.633s, with103.140s vs35.282s outside reported tools, unattributed. SDK emitted13,300 tool text characters vs32,849 native and used7calls vs6. Residual full-list capture overhead remains; no new public interface failure occurred. These comparisons verify combined-source adoption and preserve variation; they do not establish a causal integration gain, Linux parity or canonical release acceptance.


## SET321 — Summarize obsolete unindexed display inventories

Actual fresh Mac Dictionary arms1291/1292 at selectedSDK3e063d/driver77f3406 use the same original cold task. Both complete with exact app/helper cleanup. SDK lantern transitions each repeat112 obsolete unindexed display labels (5859characters) after the search changes; native removal output contains no label inventory. This is separate from complete SDK set-definition content versus native's missing descendants. Preserve that current content rather than imitating missing evidence.

Internal diff formatter now summarizes more than8 obsolete standalone display rows by exact role/count. Existing small exact removals, removed-index ranges, removed-index-descendant counts, additions/current changed content, quoted ancestry and input-control identities remain owned by the original helper tests. Only previous-snapshot labels are compacted; full/current snapshots are unchanged. No driver, protocol, permissions, input dispatch, public method or task-prompt change.

Original keeper failed on the112-label inventory before repair. Whole focused94pass; fullSDK452pass/oneBunskip; buildpasses. Actual relevant GUI and fresh affected serial Terra comparison remain pending. Historical context replay, unit fixtures and ordinary CI are not new GUI or score acceptance. Evidence is retained in campaigniteration136/display-removals-* and dictionary-context-counterexample.json; do not attribute prior135 time/cache variation to this repair.


Actual verification (2026-10-08): all seven affected Mac GUI contracts pass on SDK7a1adc56 and unchanged signed driver77f3406/fc1d8bbf, with exact owned app/helper/fixture cleanup. Eighteen original unchanged driver/input contracts retain their source-specific135 evidence; these are not25 newly run SDK GUI contracts. Fresh serial Terra Dictionary arms1293/1294 independently return each result, definition-scroll movement and exactzero, then final lantern definition. Original task prompt/cold policy remain unchanged. Parent actual-state review, both owned cleanups and final preserved-Calendar inventory pass.

The final SDK response is1968chars versus7755 in the preceding actual SDK run: obsolete112labels become an exact role/count summary, with current definition/control content retained. Fresh SDK/native time38.068/46.132s, input168182/149214 and estimatedcost.2932592/.154380 produce time-index.825198. SDK remains12.7%higher input and89.96%higher estimated cost; cache mix/restored initial term/model variation limit causal whole-agent comparisons. Complete current set text still exceeds native's container-only observation. Evidence: iteration136/final-summary.json, display-removals-gui/feedback.json and original arm streams/proofs. Full platform certification, upstream review and release remain pending.


## SET324 — Native web text outside the owning window

Actual current Dictionary state reports a507x8437webarea for the complete Set document; the exact window is690x628.596static text nodes withoutAXPress lie outside the window/document intersection. Native returns a short container/scrollbar observation while SDK repeats complete offscreen definitions.

Internal native Mac observation now projects only indexed static-text leaves whose current geometry proves them wholly outside that intersection. Preserve partial text, selected/focused/parent-selected/editable text, meaningful or unknown actions/ancestors, control labels, unknown geometry, malformed/quoted structure and duplicate identities. Only complete ordinary Mac reads participate; browser semantic, web-only, depth-limited, degraded/pending/truncated walks retain their existing behavior. Current all-content recovery uses getAXState({collectionScope:"all"}) and returns a fresh complete loaded definition. No driver, input dispatch, permissions or public method change.

The existing public-observation keeper fails before repair. Final wholeSDK459pass/oneexistingBunskip; build and E2Etypes pass. Seven relevant existing Mac GUI contracts pass with exactcleanup; new real WEBTEXT-N01 Dictionary owner passes current definition, full recovery, stable root/search indices, actual scroll movement/returntozero and restoredLantern. Actual top10184chars versus full47753; down11327chars. This is real payload/behavior evidence, not a new paid score. Eighteen unchanged physical driver/input contracts remain historical135 evidence on the same signed fc1d8bbf executable. Fresh serial Terra comparison and public draft publication pending; fullLinux/platform/release remain unproven. Evidence: campaigniteration137/web-text-existing-gui, web-text-dictionary-gui and web-text-final-whole-sdk.log.


SET324 cleanup follow-up: first real Dictionary behavior owner passes, but its fixture receipt lacked the completion flag and was correctly marked unverified. Original receipt is retained; exact parent exit and fresh empty Dictionary process/window inventory prove recovery. The owner now records the actual remaining visible window set and completion flag. A fresh complete owner rerun passes both behavior and cleanup; no validator was weakened. Candidate source assembly also restores every original runtime-closure entry omitted by the narrower GUI snapshot before any paid dispatch.


SET324 fresh paired verification (2026-10-08): serial context-free gpt-5.6-terra arms1295/1296 complete the unchanged cold Dictionary task. Parent review checks actual lantern/summit definitions, Set container/current visible definition, actual scrollbar movement and exactzero, then finalLantern. Exact owned apps/helpers exit; independent final inventory preserves the original Calendar. SDK/native time35.783/51.957s, input145202/150054 and estimatedcost.1712936/.1648932 give ratios.688713/.967665/1.038815 and index.688713. Both are complete; aggregate140active pairs now60.5763 versus native100. No copied retained rows.

Actual paid Set response has7423characters and reports596omitted offscreen text nodes with full-content recovery instructions; down3671/top2823 show fresh visible content while root/search remain0/7. In prior136 SDK arm the same stage returned the complete definition; direct source projection and real GUI owner establish payload compaction. Whole-agent speed/cost/context comparisons are descriptive: native starts blank, SDK restores Set, valid actions/scroll distances/cache/model behavior vary. The new pair is not a causal timing claim. Full recovery remains proven by the separate actual GUI owner. Iteration137 is finalized; combined-source Linux public SDK validation and review/release are next.


## SET325 — Validate the combined SDK and driver on actual Linux

The accepted combined SDK2ca9c5e contains all Mac fixes plus the existing Linux click/modifier repairs, but the public Linux workflow still pins driver e0a87b6. Reconcile that test environment with combined driver77f3406, preserving original product history, all11existing public Linux typing/saved-output/click/coordinate/screenshot/selection owners, native package pin and cleanup. First dispatch build-only, verify exact source/product/protocol and returned ELF/digest, then pin the independently returned release digest before any reuse or actual SDK GUI dispatch. No model comparison is admitted by build success.

This changes only workflow source selection and this journal. Mac runtime, stable signed executable/TCC, public APIs and test oracles remain unchanged; existing Mac evidence is retained. Known Linux Unicode-stall counterexample/native Paste refusal in#37 remain visible. Full canonical platform/review/release remain pending. Hosted GitHub X11 is authorized; no local VM is provisioned. Evidence: campaigniteration138.


SET325 feedback-loop improvement: workflow reuse already accepts an immutable runID but required a source edit to hardcode each new independently verified binary digest. Add an optional driver_artifact_sha256 dispatch input, retaining the existing mandatory full64hex check before artifact download and actual source/product/protocol/manifest/binary equality checks. Build source remains the exact pinned77f3406. Missing/malformed/wrong digests still refuse reuse; this does not admit arbitrary source or substitute a binary. Once the parent verifies the completed build, the same release binary can be reused without another digest-only source publication. Product, existing owner tests and Mac runtime remain unchanged. Actual new-field dispatch/desktop acceptance pending.


SET325 actual outcome: SDK8b973753 / exact driver77f3406 and verified binary1b9f1381 completed all11owners on three independent hosted X11 desktops in run37796201160. Each passed8/11 (24/33 total); zero cases missing/pending. Original failures remain retained: TYPE-L03 lost Unicode during the650ms application stall; SHOT-L01 capture-only retired the previous button snapshot while SDK retained its token; COORD-L03 attempted document pixels after only an AX read, lacking current owned screenshot. All33owned app,3native,3X11,3text and3stall-observer exits independently verified. This is actual SDK behavior/cleanup evidence, not paid or native-relative acceptance. Known native Paste/Save-button observation limitations remain unchanged.

## SET326 — Linux screenshot capture retires semantic button tokens

Actual original SHOT-L01 fails identically across all three SET325 desktops: AX snapshot1a is followed by capture-only publication1b, then SDK sends stale1a:2. Linux explicitly retires same-window semantic snapshots during capture-only publication. The shared SDK capture path assumed Mac token-retention behavior. Repair only native Linux capture by collecting AX and image atomically once and refreshing stable input bindings privately. Keep the previous user-visible AX diff baseline, exact window ownership and ordinary stable-index uniqueness rules. Failed/degraded/unvalidated captures clear retired input authority; no input replay or driver/protocol/permission change. Mac/Windows/browser capture paths retain their behavior. Tradeoff: Linux screenshot reads now also collect AX internally; only image output is emitted.

The original SHOT-L01 owner is unchanged. COORD-L03 fixture is corrected to capture a fresh document image after its dialog closes, consistent with current AX-only and owned-pixel contracts; retain the original failure, saved-document/editability assertions and COORD-L02 bad-point refusal. This is a fixture correction, not relaxation of screenshot ownership.

Six public-facade contract tests cover fresh tokens in one collection, no extra read before indexed click, unconsumed visible diff, degraded/invalid-frame/transport cleanup and unchanged Mac capture. Before repair five Linux cases fail while the corrected Mac contract passes; all six pass after repair. Whole SDK465pass/oneexistingBunskip, build/E2Etypes pass. Relevant existing actual Linux GUI verification pending; current native comparison remains unproven. Campaign iteration138/linux-screenshot-before-corrected.log and linux-screenshot-after.log retain both outcomes. No new score or Mac runtime certificate claimed from local tests.


SET326 actual verification (2026-10-08): focused run37799419745 on SDK257a639 / verified unchanged driver77f3406 passed all6selected existing CLICK/SHOT/COORD owners. Independent parent reads exact saved screenshot-save and edited-document files and checks atomic AX/image snapshot0f followed by click token0f:2. All6owned apps/native probe exited. Five typing/keyboard owners were explicitly unselected; passive observers start only in TYPE-L01/L03, so none started. Initial incorrect suite/observer-count metadata is preserved and corrected against unchanged source; no required helper exit is waived.

Full existing11owners ×3fresh desktop run37800556740 at the same exact SDK/binary completed30pass/3fail/0pending. Original SHOT-L01 and corrected COORD-L03 now pass on all3; all other existing owners retain passes. Only original TYPE-L03 fails with the same saved Unicode loss (A café near Dublin Zoo   .). Every33owned app,3native,3X11,3text and3stall observer exits verified; stall emergency resumes prove unchanged exact process start times. Final independent Mac inventory preserves original Calendar and finds no benchmark app/helper leaks. Original24/33run remains evidence. Workflow still correctly fails; no full-suite, native-relative, paid score, full-platform/release certification or Unicode-stall fix claimed.

Next Linux comparison preflight: linux-agent.yml still freezes an earlier driver57d1b03/native package2caa7df, and linux-smoke.ts constructs long different native-guide versus OpenSky-skill prompts. Reconcile current exact driver/native sources and simplify matched prompts before new paid comparisons. Current native package9498e417 exists as immutable37637263448artifact and exposes a genuine Linux CUA window facade; prior controls retain native Paste-action refusal and sparse Save dialog AX. Do not substitute historical V14 results or legacy native API assumptions for current parity proof.


## SET327 — Matched current Linux comparison preflight

The Linux paid workflow pins earlier driver57d1b03/native2caa7df and supplies a long native raw-sky guide versus an OpenSky skill prompt. Current native9498e417 independently exposes @oai/cua/tinyskyAlt with Linux window handles; the existing evaluation guard rejects those public calls. Reconcile workflow source/artifact/digest pins to already verified driver77f3406 / binary1b9f1381 and exact current native9498e417 / artifact37637263448. Preserve original grading profile, asset/source/digest checks, one-reservation admission, Terra configuration and exact owned cleanup; no current paid result is inferred from prior V14.

Shared Linux task/save prompt now differs only by interface name. Preserve the exact original task instruction and save format; no task-specific workarounds or skills are injected into either arm. Tool metadata gives the native REPL only its genuine trusted-module bootstrap; that module supplies its original documentation. Current native app/window calls are admitted only under an explicit nativeFacade flag on independently disposable Linux desktop scope, preserving the existing lexical authority, no arbitrary imports/file/command/browser/prototype access, and genuine runtime parameter errors. Legacy/Mac scopes remain unchanged. As before with native raw desktop input, isolation owns the desktop and one fixture app; the guard does not claim that arbitrary window IDs prove process ownership.

Both interfaces observe the same independently owned document during model-free setup. Native uses original CUA getApp/getScreenshot through its own REPL and exact owned window, not a substitute SDK. Native kernel/Sky/CUA facade JS/package identities are fingerprinted. Native setup requires a fresh successful current-facade receipt before admission; sparse dialog AX and native Paste refusal remain original limitations, not task-prompt advice. Real model-free setup and subsequent matched serial CLI pairs are pending.

Original new native positive policy keeper fails before repair; five current-facade policy cases now pass. Test development corrected two proposed assertions against existing behavior: invalid numeric IDs reach the genuine facade parameter checker, and execution failure clears helper authority while retaining an already-bound app. Original failing logs are preserved. Existing local relevant E2E86pass/12profile cases explicitly skipped without the frozen profile; wholeSDK466pass/oneexistingBunskip, build/E2Etypes pass. First scorer test invocations stopped on missing local docx/odf dependencies; use an owned bundled-Python test venv with odfpy1.4.1/RapidFuzz3.14.6, without changing scorer code or tests. Current hosted setup will run those unchanged profile guards against the actual immutable profile/exporter before a model is admitted. No product/driver/input/permission change in SET327; no new GUI, current score, or full-platform certification from local tests.

SET327 setup prerequisites: independently downloaded original linux-grading-controls artifact34405939927 and verified the expected completed-image control under controls/. Setup now supplies the real Python/LibreOffice/profile/control paths to all12unchanged profile owners and retains their JSON outcomes with the ordinary comparison contracts. Missing controls fail before desktop/model dispatch; the original frozen profile/source/exporter identity guard remains mandatory. Hosted execution remains pending.

SET327 actual original setup37805452692 stops before any GUI/model dispatch because immutable34405939927 grading profile is schema1, while existing scorer077cd07 requires schema2 and complete runtime identity. Retain original failed log/artifacts; never downgrade admission. Fresh unchanged grading-control run37805950030 at f078503 is pending. Source inspection also identifies headless control/freezing versus X11-present agent admission, which strict runtime identity distinguishes. Align grading controls, freeze, verification and setup contract execution with the same real Xvfb/dbus desktop mode as agents. This changes workflow environment only; scorer, assertions, tasks/assets, originals and rendering identity checks remain unchanged. A new profile will be frozen only from regraded completed/incorrect/damaged specimens, then pinned for both agents; no historical profile compatibility or new score claimed.

SET327 fresh grading evidence: original current headless run37805950030 passed52saved-file controls and produced schema2 with x11Present=false; retained as an unsuitable agent-runtime baseline. Aligned X11 run37806735377 at397296a passed all52/0pending with unchanged scorer/assertions. Parent independently verifies all7reference hashes, allsource/asset pins,5completed/incorrect/damaged control sets and all32exporter output/source hashes and group/profile cleanup receipts. Missing local original assets were fetched through the existing hash-verifying fetcher; initial missing-file verification refusal retained. Actual runtime has x11Present=true and waylandPresent=false. Pin this one immutable profile15218ca4 and matching control artifact for both agents, preserving strict admission. Current-native/OpenSky model-free readiness and12real-profile contracts remain pending; no paid score or full-platform acceptance from grading.

SET327 current setup37807941370 passes97/98contracts, including11/12actual profile owners; no cases skipped and no model/fixture app started. Its remaining keeper assumes the completed image-position specimen must fail raw grading; actual current X11 export passes both raw and adapted. Original receipt/log retained. Independent read-only grading of all5completed X11 specimens proves only duplicate-slide task9ec204e4 still exercises genuine raw=false/adapted=true divergence. Select that original completed control in the fixture, retaining the exact false/true reporting and file-hash preservation assertions; no scorer/admission/task/agent artifact change or weakened expected result. Scorer-read-only prerequisites formulas/tldextract/cssselect/xmltodict installed only in the owned local test venv; first missing-module logs remain original failures.

Current native original TYPE-L01/L03 control37808437603 at44ea373 fails both with genuine window-does-not-expose-Paste refusal. Native fails before the injected stall trigger, so this does not reproduce or explain SDK Unicode loss. Preserve original control/test outcomes, native traces, all observer/process cleanup and unresolved SDK loss. No paid pair or score admitted from these controls.


## SET328 — Linux readiness requests the launched Office component

Actual model-free setup37809227894 at8e7ae78 passes all98comparison contracts with no skips, then public SDK getApp("LibreOffice") refuses the independently owned visible Writer window as not running. Its owned app group6557/pid6661 exits with verified cleanup; original failure log and artifacts remain in campaigniteration139. The shared launch helper used the generic suite name despite launching Writer/Calc/Impress. Existing real Writer owners bind "LibreOffice Writer" successfully; original benchmark windows identify Calc/Impress by their component names.

The shared helper now uses the component name matching its launch mode and records that selector in app-launch.json. Both agent prompts and their allowed SDK app selector continue to use the same shared name; native still binds the independently owned exact window. No matching relaxation, fallback launch, public SDK/driver change, scorer change or injected task guidance. Build, full E2E TypeScript checking and the existing matched-prompt owner pass. Actual existing comparison contracts and model-free Writer/Calc/Impress readiness validation are pending. No new scored pair or full-platform acceptance is claimed.


SET328 actual acceptance: candidate76d6352603f65d512c26e2be277dfd719d6058bf passes current-native/OpenSky model-free readiness for Writer37810812138, Calc37811472652 and Impress37812008434. Each unchanged comparison suite passes98/98 with0skips, including all12actual profile owners. Parent verifies all230recorded SDK/code/asset hashes in each artifact against the local source, the shared profile15218ca4, driver1b9f1381/source77, original native import/getApp(exact owned window)/getScreenshot calls and decoded original images with visible menus. Native returns JPEG bytes despite the fixture .png filename; original bytes are preserved, with actual format recorded. All3owned app groups,6native helper groups and3temporary directories exit/remove with retained receipts. Original failure37809227894 remains evidence. No model arms/new scored pairs; this accepts readiness and lookup only, not full Linux parity or unresolved Unicode/native Paste behavior. Campaign proof: iteration139/setup-office-components-verification.json.

SET325 trace follow-up: independent read of original run37800556740 attempt1 TYPE-L03 proves Writer stops for650.47ms after the U+00E9 key; the same spare248 is rebound for subsequent Unicode glyphs and restored to NoSymbol at251.99–252.30ms, before Writer resumes. Retain original trace/hash and timeline in iteration139/unicode-stall-mapping-timeline.json. Current XTest source selects the spare repeatedly from its original map and ends guards after a server roundtrip. Application-consumption lifetime is the next concrete hypothesis: preserve pending glyph mappings until the application translates the keys, with real acknowledgement rather than a longer fixed sleep. No driver change or new acceptance yet; native Paste refusal occurs before the stall and cannot explain or certify this path.


SET325 implementation140 starts from the current combined77f3406 driver and latest released0.34.0. Newest upstream48cc491 retains the same XTest mapping-lifetime path; only this fork's acknowledged restore differs, which is preserved. Add one real stalled X11 client keeper with original text/keymap assertions and select the whole existing key_input_x11 binary in the SDK driver build before executable publication. Baseline driver/source and failing run will remain recorded; product correction and original public stalled Writer acceptance pending. No Mac driver restart, new permissions, clipboard/input replay, model arms or score changes.


SET325 baseline140: actual hosted37814203233/test-only driver3b3a9a053 passes908core/640Linux library owners and all4unchanged X11 keyboard owners; the new stalled-client keeper fails with null instead of exact "é—中文😀é". Original failed log is retained. Candidate Linux XTest path now borrows one glyph, awaits the focused client's advertised EWMH ping response matching exact root/protocol/server timestamp/client/format/reserved fields, verifies unchanged focus, then restores before the next glyph. This is event-loop evidence only; result remains unverified until external readback. A two-second response timeout reports unknown partial delivery and stops without replay. Unsupported clients retain original unverified delivery/end-of-call restoration with an explicit driver diagnostic. ASCII, synthetic/MPX routes, public schema, clipboard, Mac/Windows adapters and permissions are unchanged. Same real X11 client keeper additionally exercises missing response and proves exact timeout/prefix-only/no-replay/restored mapping. Whole affected library/input owners and original actual Writer Unicode/stall/screenshot/click/cleanup suite pending; no score/full-platform/release acceptance.


SET325 first candidate37815436825 stops before executable publication or any GUI owner because three new unit fixture protocol literals default to i32 rather than Atom/u32. Correct only those literal types, preserving all assertions; original failed log/no-desktop-artifact observation retained. A private host crate includes the unchanged original portable app-response module with exact Cargo.lock dependency versions and pinned1.97.1 compiler: it typechecks and passes its1CPU reply-field owner without connecting to X11. This is fast compiler feedback, not Linux/native/GUI acceptance. Enable the pinned Rust cache action's supported cache-on-failure option to retain compiled dependencies after red owners; every library/input test, exact source identity and release digest still run before publication. Current candidate full Writer suite is rerun only after this known fixture correction, not because an observation expired. No paid run or score claim.


SET325 actual acceptance140: corrected driver03b213fbb / SDK7343ea4c / ELF43bcbdd4 completes hosted37817163291 with908core,641Linux library owners, all5real X11 keyboard owners and all11original public Writer owners on three desktops (33/33, zero failed/pending). Each of198recorded runtime/owner/asset hashes matches local source. The original TYPE-L03 DOCX now contains exact "A café near Dublin Zoo — 中文 😀." and each keyboard map is byte-identical before/after. All three actual stalls last650ms; the first borrowed mapping is restored0.78–2.07ms after the exact app resumes, whereas original37800556740 restored before resume. All33owned apps,3native,3X11 input,3text and3stall observers exit; emergency resumption preserves exact app PID/start identity. Original red keeper and candidate fixture compile failure remain retained. This accepts the focused X11 fix/original public regression, not native-relative typing or full canonical platform/release certification. Unsupported non-ping clients and native's pre-stall Paste refusal remain explicit. Reuse this independently verified artifact/source/digest in the existing agent workflow; current matched setup on the new binary is the next gate. No Mac rebuild/restart, permissions, native package, graders, task prompts, resource limits or budget ceiling changed. Campaign proof: iteration140/linux-unicode-full-verification.json.

Fresh Mac controls140:11serial context-free gpt-5.6-terra CLI arms produce5reviewed pairs across Calendar, Maps, Safari, TextEdit and Dictionary. Native's first TextEdit answer incorrectly claimed a saved file after Duplicate/rename; original no_saved_file receipt and false completion remain incomplete, and one fresh identical-prompt retry saves the real RTF. OpenSky's first edit batch produces exact revised/bold text where native needed an observation/reselection; final retained RTF hashes match. Pair indexes are82.6,99.9,81.5,55.8,74.5 versus native100. These are descriptive resource controls, not causal verification of the Linux repair. Every app/helper/owned file cleanup is clear and the original Calendar process/window is preserved. Overall latest Mac index59.97 over140complete task pairs; incomplete native1303 remains unscored. Full goal remains active.


## SET329 — Reviewed task labels lag completed pairs

Fresh iteration140 arms mark selected tasks attempted, but parent review marks only run rows complete; the generic finalizer previously left the five task labels attempted after validating all pairs. This made a later fresh-selection initializer reject already tested tasks. Reconcile the task labels only after the existing latest-run/prompt/state/raw-proof/cleanup/source guards pass in finalization, before the shared commit. Failed run rows remain untouched. Nine existing finalization/retained-pair owners pass; iteration140's five labels are reconciled from their original reviewed pairs. This is database bookkeeping only, with no agent prompt, input, score formula, task proof or permission change.


## SET330 — Native Linux guard rejection hides initialization recovery

First current serial Terra pilot141 native1308/GitHub37825668923 completes its model turn but all nine cells are rejected before any native backend action. The agent uses module destructuring and invented getAppState/getApps APIs; generic guard errors omit the documented side-effect initialization despite the tool description containing it. The retained DOCX is byte-identical to the input and the original saved-file grader fails; its false success answer is excluded. App, two native helpers and temporary profile cleanup pass; actual usage costs an estimated $0.225708 and is reconciled into the existing cumulative ledger.

For the existing isolated native Linux facade only, append the documented initialization cell and global-cua explanation to guard rejections. It retrieves genuine native API help, adds no task advice, changes no task prompt, permitted code, backend execution, oracle, budget or ordinary Mac behavior. Relevant existing policy contracts, actual current setup and the single unchanged task retry are pending. This is evaluation recovery friction on the native baseline, not an OpenSky product improvement or comparative score.

SET330 recovery keeper: matched model-free/native readiness now uses the exact native agent guard, first submits the original rejected destructuring/API cell, requires its actionable initialization error, then obtains the real native API help and observes the exact owned document screenshot. This tests recovery through the actual shipped native REPL without model spending or input changes. App/helper cleanup and original menu visibility assertions remain mandatory; current hosted acceptance pending.

SET330 local verification: all six existing relevant policy/admission/budget files pass, with whole E2E typecheck. A first filter invocation used two nonexistent historical filenames and ran only the other four files (26passed); retained original log, then verified all six current paths exist and ran the complete affected set. No GUI acceptance from local contracts.


## SET331 — Isolated OpenSky MCP child incorrectly requires CI identity

SDK1310/GitHub37828647329 fails during required MCP initialization, before thread creation, model turn or desktop calls. Its original child driver-runtime receipt has working X11/AT-SPI but rejects the missing GitHub/Docker flag. The parent had already verified the actual disposable host and exact driver; the agent transport deliberately strips CI/credential identity. Existing direct SDK readiness did not exercise this MCP startup path. Original failed artifacts and clean owned app/native helper/profile are retained; final usage is unavailable, so the existing cumulative ledger conservatively charges the entire reservation.

Carry only the parent's exact driver executable/PID/start-ticks/listening-socket-inode/source receipt to the isolated verifier child. Recheck every field against the live process/socket/source before accepting; a missing receipt retains the original disposable-host requirement. App launch and task admission still require the real parent disposable environment. No CI identity, credential, public SDK schema, action scope, input or task prompt is added. New negative CPU ownership checks reject replaced/reused/foreign/incomplete identities. Model-free setup now handshakes with the actual isolated OpenSky agent MCP, reads the bound document and emits its original screenshot, with separately named exact helper cleanup. Existing relevant owners, actual hosted startup and unchanged SDK retry are pending.

SET331 local verification: all68existing relevant policy/admission/budget owners plus2new complete/stale/foreign parent-identity checks pass (70total); whole E2E typecheck passes. Hosted actual MCP startup remains pending. No runtime driver, public input, task or permission change.


SET330/331 actual verification141: source328fd14 native recovery setup37827038314 passes98contracts and observes the original owned Writer window through the guarded genuine native transport. Sole native task retry1309 recovers initialization but leaves the format confirmation pending: its bound-window AX/image omit that separately visible dialog, as independently retained desktop capture proves. The original unchanged DOCX fails grading; no third native attempt or paired resource score. Source82a01e5 OpenSky setup37830175036 passes98contracts,230source/asset hashes and actual isolated MCP startup, exact child/parent executable/PID/start/socket/source matching and all app/helper/profile cleanup. Fresh identical-prompt SDK retry1311/37831177301 observes the current format alert, clicks its returned Word2007 button and saves the original DOCX with centered heading and unchanged full text/format (original grader1). Estimated model cost$0.3734866,27.245s,209177input tokens. The startup repair is causally recovered; modal observation is descriptive existing SDK behavior, not a new product change. Native incomplete remains unscored. Shared unsupported Linux selectText is ignored because the frozen native facade also explicitly lacks it.

## SET332 — OpenSky Linux evaluation guard rejects advertised inventory

Completed SDK1311 spends four cells on scope refusals, including two advertised cua.getState() observations. The public SDK genuinely supports inventory; native's isolated Linux facade already admits it. The evaluation guard only admitted SDK bound-app calls, so this is evaluation friction rather than a public SDK defect. Allow getState with its existing zero-argument/object-options shape only for the parent's verified disposable Linux scope. Preserve ordinary host scopes, literal authorized-app selection, filesystem/import/network and computed-call boundaries. No runtime driver, task instruction, model, save outcome, scoring profile or budget change.

The actual model-free OpenSky agent preflight now calls genuine inventory before binding the owned document and obtaining its screenshot. New recovery owner fails on the original guard; negative owners retain other-app/dynamic-selector/executable/document access restrictions and ordinary Mac boundaries. Existing relevant policy/admission/budget owners must pass before current hosted setup and affected unchanged task verification. No score or actual hosted acceptance is claimed yet.

SET332 local validation: all74existing affected policy/lexical/admission/budget/identity checks plus3new inventory recovery/boundary checks pass (77total), and whole E2E typecheck passes. Original red recovery log is retained. Actual hosted inventory/preflight and affected paid verification remain pending.


SET332 actual verification141: source57742c9 setup37833315858 passes103contracts,230source/asset hashes, actual guarded inventory and bound original screenshot with exact driver03b213/ELF43bcbdd4/profile15218ca4, child/parent identity and complete app/helper/profile cleanup. Affected heading verification1312 succeeds the unchanged saved-file grader but uses56.058s/456087input/$0.6142462 versus prior SDK27.245s/209177input/$0.3734866. Repeated undeclared variable assignments are rejected by both backend guards; no resource gain claimed. Lowercase native1313 leaves the independently visible Word-format confirmation pending and unchanged DOCX (grader0); matched SDK1314 confirms the observed alert and passes unchanged whole-text/format grading (25.485s/181530input/$0.3565824). Both pairs remain unscored because native is incomplete. Existing shared native/SDK Linux selectText limitation is not repaired as SDK-only friction.

## SET333 — Observed Linux app ID rejected by label-only evaluation scope

SDK subscript1316 observes inventory ID libreoffice-writer, then valid declared getApp with that literal is refused by the evaluation guard, followed by three unbound-handle refusals. The public API already accepts app IDs; only the private evaluation selector list was limited to the component label. Before granting its literal ID, genuine public inventory must contain exactly one running app with the authorized component name; name and observed ID must resolve to the same opaque target. Record both handles and the original inventory entry. Missing/inactive/ambiguous/padded/opaque/foreign IDs fail before agent dispatch. Actual guarded MCP readiness now binds the verified ID and emits the original fixture screenshot. Native scopes and ordinary host scopes are unchanged; no arbitrary or dynamic app targeting, public SDK/driver change, task advice or permission change.

Original H2O wording asks for "the 2"; both native1315 and SDK1316 edit only the title, while the strict original character-format grader requires every occurrence. SDK saves the title correctly and passes the narrower upstream check, but fails strict grading (gold8, actual1), so it remains incomplete. Revise only this task's instruction to explicitly request every occurrence, retaining upstreamInstruction/revision2, original assets/gold/scorer and both failed rows/raw prompt hashes. Fresh matched task arms must use the revised instruction; original pairs are never retroactively completed.

Local validation passes91existing policy/admission/budget/driver-identity and saved-document scorer owners (including rejection of partial subscript despite upstream1), four new verified-selector boundary owners, full E2E TypeScript checking and SDK build. Actual current hosted ID binding and affected fresh clarified pair are pending. This repairs evaluation friction and ambiguity; no resource gain, public product improvement or full Linux/canonical platform certification is claimed.


SET333 first hosted setup37840069353 fails before contracts or any task agent: the frozen scoring profile correctly rejects the edited manifest hash. Original traceback/profile-admission artifact retained; zero model reservations/spending. Restore the original manifest byte-for-byte and keep clarified wording in a separate versioned task-revisions.json. Both real runner and parent dispatcher verify exact original instruction, unique revision and nonempty current wording before admission; effective instruction is retained as an original run artifact. The scoring profile, assets/gold, scorer and its source-pin verification are unchanged. Current affected validation/setup pending.

SET333 frozen-manifest correction locally passes98SDK owners,32parent dispatch/benchmark/remote owners and full E2E types. Original manifest byte identity verified against57742c9 (SHA4c95488c1ad0325974db4a299f433adb5a7f8a7c082c850adc7620dc614fcfba). First parent validation named a nonexistent finalization module; original failed log retained, all selected real paths verified before the complete passing run. No grader/profile boundary changed; actual setup remains pending.


## SET334 — Linux secondary action wire shape and closed-dialog keyboard binding

Fresh revised H2O pair native1317/SDK1318 remains incomplete: native leaves FindReplace open and input byte-identical; SDK saves the file but subscripts O instead of2 (upstream1/strictfalse). No comparative score or causal formatting conclusion. SDK observed-ID getApp succeeds with0scope refusals after SET333; all original usage/cleanup receipts retained and reservations reconciled.

SDK1318 performSecondaryAction(72,"press") returns click: unknown argument action. The current shared ClickWireInput has no action field and denies unknown fields, while SDK perform_secondary_action forwards legacy click.action. Frozen native package9498e417/bind_linux_app890332d8 exposes performSecondaryAction, but actual native press acceptance is not yet verified. Two other compound cells close the observed FindReplace dialog then press a key through its old window handle, producing safe no-exact-ordinary-window refusals. Named app observations follow dialogs on Linux; CuaFacade unindexed key/type app scope currently applies only on Mac. Preserve exact document-handle authority and no-input/no-replay guarantees during investigation.

Add two model-free public controls on fresh owned Writer profiles: advertised primary press must open an independently observed same-PID/transient dialog; after observing/closing that dialog, another key must reach the document without an intervening app observation or fallback. Run the complete new file through both pinned current native facade and unchanged SDK behavior before choosing a product fix. Existing11Writer owners remain intact. This is test instrumentation only; actual controls and product correction pending. Shared unsupported selectText is ignored, and the wrong-character edit is not attributed to either pending defect without evidence.


SET334 actual model-free controls on7850c12: native37845431325 primary press succeeds and independently opens the owned transient; SDK37845895563 primary press fails before input with click: unknown argument action. Both use pinned native9498e417/current driver03b213fb/ELF43bc; all four app groups and native helpers exited, keyboard maps unchanged. Native dialog control fails earlier: Escape leaves FindReplace open and exact document screenshot omits it. SDK closes it successfully, then refuses the next key because the observed dialog handle is gone. That control does not establish native post-close superiority, so leave the app-scope investigation pending and do not change keyboard authority from this comparison.

Fix Linux primary press by calling the existing exact indexed click route, retaining snapshot token, left button, same bound process/window and one dispatch. Original unit keeper fails on legacy action field before correction; stale-index rejection and visible mock input effect are checked. Mac, browser secondary actions and other Linux actions are unchanged. Current affected unit/build and whole existing actual Writer regressions must pass before affected agent verification. Actual GUI correction and comparative resource improvement remain pending.


## SET335 — Linux preparation delays before model admission

Native Calc retry1321/GitHub37850166817 remained in preparation for11m24s and was canceled before model admission/execution. Retained original logs show slow Ubuntu mirror downloads, last reaching LibreOffice core; VS Code/model had not started. This is preparation infrastructure friction shared by both backends, not an OpenSky resource or completion advantage. Actual agent retry remains available. Original terminal/skipped-gate evidence releases its reservation at zero estimate without inventing provider usage; raw DB model usage stays absent.

Bound the complete preparation step to15minutes and job to30minutes. Set apt connection/read timeouts30seconds with2retries; set pinned VS Code curl connect30seconds/transfer180seconds/retry window240seconds. Cache only that pinned Debian archive by its exact SHA, verify every hit, and install fresh. Preserve pinned package, frozen native/driver/profile, fresh npm/Python installs, action scopes, scoring and prompts. This cache does not address the observed Ubuntu mirror throughput; faster overall preparation is unproven. Shell/workflow validation and current-source model-free setup are pending before further paid comparisons.

SET335 local validation: installer shell syntax, workflow YAML/timeouts and exact-cache corruption refusal passed. A mocked corrupt cache exits before VS Code installation or network fallback; this checks archive integrity only. Current hosted setup and preparation timing remain pending.

SET335 first hosted admission failed before setup/model: GitHub rejects runner.temp in job-level env (run37852180031 and dispatch422 retained). YAML parsing does not validate GitHub expression-context availability. Use the already supported github.workspace context for this archive path; no package/runtime/profile change. Current setup remains pending.


SET334 completed verification: source7ebdf5a passes208existing SDK owners, build and whole E2E types. Actual existing Writer37846601409 passes11/11whole GUI owners with all app groups/observers exited and unchanged keymaps. Corrected primary ACTION-L01 passes37847340605; DIALOG-L01 remains red, so the complete two-owner workflow is not accepted. Current setup37847344055 passes110contracts/233hashes and actual transport/owned screenshot/cleanup. Affected SDK1319 primary press succeeds repeatedly, but H2O formatting remains incomplete (6of8correct2s plus incorrect S/H). Resource use worsens; native incomplete, no score/gain. No further H2O rerun for this fix.

SET335 actual verification: source69e3ba3 model-free Calc setup37852293199 passes110contracts/233hashes, genuine inventory/ID/image and exact app/helper/profile cleanup. Cold preparation671seconds; native37853935595 warm preparation72seconds with exact archive cache hit and digest verification before fresh installation. Different worker/mirror throughput prevents attributing the599second difference entirely to caching. Public source/assets/native reference, driver03b213/ELF43bc and frozen profile15218 remain identical. Original failed workflow admission and canceled pre-model worker remain retained.

Calc native1322 is the one actual retry after1320; it repeats the unknown30second Save/AX timeout and retains a byte-identical unchanged XLSX. Task discarded under the user rule; pre-model canceled1321 did not consume that retry. Both actual usages and exact cleanup are reviewed and settled. No SDK Calc arm or paired score.

Impress native1323 duplicates slides in the UI but leaves the independently visible PowerPoint format confirmation pending; original bound-window images/text omit it and saved PPTX stays unchanged24slides. SDK1324 observes/confirms that dialog and saves26slides in originalA,originalB,copyA,copyB order. Frozen export-aware grader1/content+format true; raw grader0 remains retained. Direct inspection confirms all original substantive text and duplicate order; export removes a blank line on slides21/22. SDK51.691seconds/341861input/estimated$0.5555718 versus incomplete native94.420seconds/1091565input/$1.5627262 are descriptive only, not a paired resource index or causal new product gain. All original app/helpers/profile cleanup passes; reservations reconciled. Selection141 reviewed:3SDK completions, H2O incomplete, Calc discarded; no complete native Linux pair. Full canonical driver/release acceptance remains pending.


## SET336 — Repeated Linux Electron process rows reject a unique app ID

Current VS Code model-free setup37858121899 fails before model admission with `Owned fixture app has no unique running inventory ID`;110comparison contracts pass and the owned app6331/group6331 exits, temporary profile removed. Original failure lacks raw inventory, so its exact multiplicity is initially unproven. Linux driver list_apps emits running process rows; Electron children can repeat one installed app ID. The private evaluation guard counted rows rather than distinct running IDs. A new duplicate-ID keeper fails before repair while all four existing refusal/scope owners pass.

Coalesce exact identical running app IDs only for the already authorized exact display name; inactive installed entries do not add ambiguity. Two different running IDs remain refused, and named/identified target handles must still match. Persist genuine inventory before verification, including on failure, to establish the actual cause. No public SDK, driver, task, prompt, scoring or other-app authority change. Existing related contracts and real current-source VS Code setup are the next gates; no agent completion or resource gain yet.


## SET337 — Repeated universal Linux context-menu metadata

Actual indentation pair: native1327 completes19.537s/107146input/$0.2642246; SDK1328 completes27.943s/112188input/$0.3372656. Both saved files byte-match original gold; all exact app/helper/profile cleanup and reservations settle. SDK uses more navigation operations, so the time difference is not attributed entirely to harness behavior. Retained SDK full AX output is about38k characters versus native20k, and repeats showContextMenu on every indexed control (304occurrences/4864characters in the initial view). Native omits that repeated default capability.

Display this exact shared capability once only when every displayed indexed control has matching structured and rendered showContextMenu evidence. Keep every control, label/value, hierarchy, other action, state and raw token/authority. Heterogeneous, missing, malformed or unterminated evidence stays verbatim; quoted action-looking values and physical newlines remain literal. Linux native observations only; Mac and typed-browser views keep their own presentation. Public-state keeper fails before repair while all original screenshot owners pass. Relevant existing real GUI regressions and affected fresh SDK indentation rerun remain pending; no token or resource gain claimed from historical projection alone.

SET336 actual verification: corrected setup37858654183 passes111contracts/233source hashes and retains11running inventory rows sharing exact code ID; name and ID target handles match. Original document/image, frozen native/driver/profile and exact app/helper/profile cleanup pass. Fresh replacement pair native1325/SDK1326 both byte-match gold; descriptive SDK index31.51. Fresh indentation1327/1328 also both byte-match gold, SDK index104.71. These do not establish a causal product gain from the private selector guard.

SET337 local validation: public-state keeper fails before repair with all six original screenshot owners passing. Corrected148existing/new SDK owners, build and whole E2E types pass. Negative keepers cover heterogeneous/missing/malformed/unterminated evidence and literal action-like multiline values. Actual whole existing Writer owners and current-source Code readiness must pass before affected paid rerun.

SET337 transition review: an ordinary element diff can omit a non-element legend change. A focused keeper fails on f31391c when a shared capability disappears. Publish the full current view when this legend appears or disappears; ordinary unchanged legend views retain normal diffs. Exact affected final-source GUI/setup verification remains required; original intermediate checks are retained.


## SET338 — Private policy rejects a genuine initial app assignment

Actual SDK table-header run1333/GitHub37865125231 completes and saves exact T1/T2/T3/T4, preserving every other cell and slide text. Before doing so, six private policy refusals reject `app = await cua.getApp(...)` and subsequent unbound uses; `let impress = ...` recovers. Public AsyncRepl accepts that initial persistent global assignment. New owners execute the real strict REPL before proving both private native/SDK guards refuse it, while all six original expression owners and negative boundaries pass. Native1332 does not attempt this form; no observed native failure or product advantage is attributed to the guard repair.

Admit only a fresh top-level identifier assigned from the existing authorized app factory, for both backend policies. Keep foreign selectors, protected globals, older data promotion, hoisted/block names, non-app globals, document/network access and arbitrary callbacks refused. Public SDK and driver unchanged. Relevant existing expression/control-flow/lexical/facade owners, build and E2E types plus current exact-source real setup are required before paid arms; affected SDK table rerun remains pending and native incompleteness keeps resource index ineligible. No resource-gain claim yet.

SET337 actual final verification at8251036:149focused owners/build/E2E types pass; existing Writer37862220923 passes11/11real owners with eight independently checked saved texts, all11unchanged keymaps and owned/helper exits. Current Code37862223557 passes111contracts/233source hashes, actual original owned image and exact cleanup. Affected SDK1329/GitHub37863124137 saves byte-identical gold/native1327:30.169s/86906input/$0.2885754. Best index81.11 versus original SDK104.71; input22.54%lower/cost14.44%lower/time7.97%higher than prior SDK. Fewer calls and different navigation confound aggregate gain; initial getApp output39065→34267characters supports actual view-size reduction only. Original worse SDK1328 remains retained.

SET338 local validation: both original shared-policy keepers fail after real strict REPL assignments succeed; all original expression and negative-boundary owners pass. Corrected84existing/new expression/control-flow/lexical/current-facade/inventory/app-scope/admission/budget owners, SDK build and whole E2E types pass. No public SDK/driver edit. Exact-source real setup and affected fresh SDK table verification remain pending.


SET338 actual final verification: exact d9b6603 setup37866135927 passes115contracts/233source hashes, original owned Impress image, unique app ID/handle equality, frozen native/driver/profile and app/helper/profile cleanup. Affected SDK1334/37866614144 correctly saves every requested header and preserves other cells/text,7/7calls admitted and no refusals. It uses const app, so deterministic strict-VM/policy owners, rather than this agent, prove the repaired implicit assignment. Lower descriptive resources are not a causal product gain.

Iteration142 closes all five selected pairs,12serial paid arms including two affected reruns: native2/5complete, SDK4/5complete, two eligible Code pairs. Final Writer SDK1336/37867653168 saves all45actual Latin text runs as Times New Roman, preserving4432characters/41paragraphs/table text; original font grader1. Unused complex-script/East Asian attributes remain Georgia. Four initial refusals follow an unobserved generic LibreOffice selector; observed libreoffice-writer succeeds, so no new SDK-only defect is demonstrated. Native1335 leaves the format confirmation pending and saved input unchanged. Three incomplete Office pairs remain unscored. All original worker/app/helper/profile cleanup and reservations reconciled; canonical driver acceptance pending.

## SET339 — Sheet-copy prompt names nonexistent spaced sheets

Preflight before any model run143 finds that task0cecd4f3 asks for Sheet 1 and Sheet 2, while the original workbook contains Sheet1, Sheet2, Sheet3. Original gold has LARS Resources, LARS Resources (Backup), LARS Resources (Offline), Sheet3. Correct only the spaced names in the separately versioned instruction record, retaining exact upstream wording/provenance. Both agents receive the identical revision; immutable manifest/input/gold/grader and all authority boundaries remain unchanged. Existing task-instruction owners and current real Calc setup precede the serial sample. This is task-quality maintenance, not a public SDK or comparative resource improvement.


## SET340 — Closing Linux popup terminates the driver

Original SDK1344/GitHub37874595367 reaches the exact Impress Slide Properties dialog and visibly applies named Green, then pointer/observation cell10 loses the daemon. The original driver03b213fb/ELF43bcbdd4 log records fatal BadWindow/opcode15 X_QueryTree; the saved PPTX remains byte-identical to input. Usage and exact app/helper/profile cleanup are retained and settled. Native1343 stopped at the shared cost cap and omitted its modal, so this pair remains unscored.

Driver issue https://github.com/tanishqkancharla/opensky/issues/50 and draft driverPR49 preserve the defect. Actual pre-repair canonical37875782929 fails in a new real public-helper keeper with the same fatal error; relevant helper/test blobs match head34a770812 and actual merge checkout95aff204. Repair612355b6 uses a checked child query on the exact Xlib display, retaining empty-on-missing-window semantics, without a global handler swap, input replay, shipped test hooks or public API change.

Only the isolated Linux typing regression workflow adopts this pending repair source and runs the entire existing click/key owner binaries before broader library/build work. The paid comparison workflow remains pinned to accepted03b213fb/ELF43bcbdd4. Corrected native input owners, all existing public Writer owners with independent saved-file/cleanup evidence, then affected SDK task rerun are required before accepting the new binary. No Mac rebuild/restart, permission change, native reference, task/gold/grader or budget-limit change. Full cross-platform canonical certification and maintainer review remain pending.


SET340 focused verification: exact repair612355b6 canonical Linux37877193111 passes every original Linux gate. Release job113648722971 passes5click/5key/core908/Linux641 owners and retains ELF SHA25611ad0b43aa39712745f25ffad3c60ebf1ff9894e6932e5d066ad88c1856d6ed8. Whole public Writer37877302884 passes11/11 on1desktop. Parent independently verifies8exact saved texts, all11unchanged keymaps, all11owned PID/group exits, native/input/text helper exits, exact stalled-app emergency resume and observer exit, all201current source/asset hashes, and actual driver runtime identity/digest. This accepts the focused X11 repair and relevant regression suite. Pin this verified ELF in the paired workflow; current-source owned Impress setup and affected fresh SDK rerun remain required. Original fatal1344/usage and incomplete native1343 remain retained, so this pair stays unscored. Full cross-platform certification/maintainer review still pending.

SET339 second preflight: remaining untested GrossProfit task035f41ba references Sheet 1, while hash-verified original input8f9da548 and gold dce5ec12 use Sheet1. Correct only that source-name space in a separately versioned shared revision before either backend runs. The original input/gold/formulas/grader/manifest remain unchanged; existing instruction owners and current setup verify the shared revision admission.


## SET342 — Initial native app documentation omits text selection options

Actual Dictionary comparison native1395/SDK1396 completes on both backends. Native app documentation lists canonical selectionType values text, cursor_before and cursor_after; OpenSky initially lists only selectionType?. SDK1396 invents selectionType all and receives Invalid params before any input, then refreshes and recovers. The missing documentation and refusal are observed; their causal relationship is unproven. Original task, failed call, final outcome, cleanup and resource measurements remain retained.

Document the three existing values and default text in the emitted native app handle API. Preserve selection validation, exact binding, the compatibility alias and no-input refusal semantics. Add an assertion in the existing app documentation/binding owner; the original implementation fails this assertion with the missing option values. Focused existing facade/selection tests, build and actual existing selection E2E gates are pending, followed by a fresh matched Dictionary comparison. No resource improvement is claimed from a documentation change alone.


SET342 focused validation:31 existing facade/selection owners and the SDK build pass. The existing guidance-size owner initially caught an overlong addition; shorten equivalent batch/focus guidance instead of raising the1200-character limit. Final emitted guidance is1193characters and all existing guidance, binding and driver-call owners pass. The actual whole selection/paste recipe passes every assertion, including exact selection, both cursor modes, ambiguous-match preservation, long Unicode and rich saved text. Owned app/helper/clipboard cleanup passes and the signed driver digest remains unchanged. Fresh matched Dictionary verification remains pending; no comparative resource gain or causal conclusion is established yet.


SET342 affected fresh verification: native1401/SDK1402 both complete the unchanged Dictionary task, with exact app/helper cleanup. Corrected supported values are actually emitted in the initial SDK app documentation. SDK7cells have0tool errors versus original1396's9cells/1invalid-option refusal. It uses keyboard selection, so this does not exercise selectText or prove the documentation caused that choice. Fresh SDK input122146/cost$0.1071244/time40.616s compare with native166938/$0.1362336/24.736s; best descriptive task index73.17 versus original88.03. Native is also faster than before and action/batching choices differ; no causal resource gain claimed. Existing actual selection/cursor E2E and emitted-documentation guards remain the deterministic regression evidence.

Iteration149 final review retains4complete fresh pairs and2excluded native TextEdit attempts. The first only renames a duplicate instead of saving; the sole retry saves exact text but independently converted RTF has no bold title. The existing retained-output oracle also returns incomplete. Retire this campaign case per retry policy without claiming intrinsic impossibility or an SDK defect. Finder and Maps recovery mistakes are ordinary app/selection choices; no additional public SDK correction is justified from them. All exact owned app/window/helper/artifact cleanup passes, unrelated Calendar is preserved, and current signed driver is unchanged.


## SET343 — Saved-document acceptance must inspect the saved bytes

Actual native TextEdit1405 only renamed a duplicate without creating a saved file; its sole retry1406 saved the requested text with an unbold title. Both remain incomplete and unscored. A live Bold checkbox, window title and worker final answer do not prove the requested saved output. The parent already had a retained-file ownership/text/style oracle, but the generic completion recorder did not require it.

Require that existing oracle before completing either backend on TextEdit format-note/revise-note tasks. Re-read actual retained bytes into a new evidence directory on every acceptance, verify exact text and title-only bold, and hash the resulting evidence in the exact run proof. Preserve mapped GUI action review, latest-run identity, model and cleanup guards. Missing files, wrong text/styles, stale positive sidecars and changed retained bytes refuse before any completion status is written. This change is in the private campaign parent harness, locally checkpointed; no public SDK or driver code changes.

The original parent recorder fails the unbold-file keeper on both backend fixtures. All38focused existing/new parent ownership, bookkeeping, saved-artifact and feedback checks pass after repair. Actual retained historical controls reject1405/1406 and accept1397/1398 without rewriting original outcomes; those controls are not fresh GUI acceptance. Fresh matched TextEdit1411/1412 in iteration150 separately passes actual mapped GUI review and the now-mandatory retained oracle on both backends. Their saved RTF bytes match exactly, with only the requested title bold; exact app/helper/file cleanup passes. SDK takes51.18s versus native27.07s while using116202versus149384input tokens; command choices differ and no causal resource improvement is claimed.

Iteration150 closes all5fresh pairs/10serial Terra arms, with no incomplete arms or retirements. All12Mac app-family cleanup inventory checks pass, with the exact unrelated Calendar preserved. Finder begins in native icon view versus SDK list view through persistent app preferences; this limits resource attribution and warrants normalizing the owned starting window before future comparisons. Safari also has an extra original A request before explicit SDK task navigation; its source is unproven, while both requested B reloads are independently verified from1to2. Clock's undeclared assignment refusal is from shared Mac campaign policy, also exposed by native-mcp. These observations do not demonstrate new SDK-only friction. Full canonical cross-platform acceptance and maintainer review remain pending.


## SET344 — Finder view preferences differ between matched workers

Original iteration150 Finder native1413 starts the fresh owned Documents window in icon view; SDK1414 starts in list view after native changes Finder preferences. Both complete with actual retained Alpha/Beta folders, but the original resource index49.43 is descriptive and cannot isolate interface efficiency from the unequal starting view. Preserve both raw runs and their stated limits.

Normalize only the exact fresh visible disposable Finder window to icon view in shared parent preparation before either paid worker begins. Bind an opaque exact window handle, send the standard view shortcut once, independently verify the selected icon-view radio control and unchanged PID/window identity, and retain starting-view evidence. Persist ownership before that input so failed preparation can still close its exact owned window. Refuse when existing visible Finder windows or multiple windows make the preparation ambiguous. Non-fixture preparation and user windows remain unchanged. No public SDK or driver executable change.

Expand the existing actual fixture owner: first seed a disposable window in verified list view, close that exact window, then reopen the owned folder through preparation and independently require icon view. Keep all original sentinel/path/raw-state assertions. Original preparation fails that actual keeper; corrected preparation passes. The generic parent review initially failed before the keeper during new-app launch. Add an exact opt-in mode for this known Finder fixture owner, refuse preexisting Finder windows, use the existing prepared-window identity proof for cleanup, and retain the whole originally empty fixture after window cleanup. The original failed unproven-window cleanup remains retained; a separate exact ownership recovery closes window71774 and retains its fixture.

All42existing focused fixture/preparation/app-cleanup/bookkeeping/feedback tests and JavaScript syntax checks pass. The corrected original GUI owner passes with exact app/helper/fixture cleanup, and the full12Mac app-family inventory preserves the original unrelated Calendar. The local parent source checkpoint and scoped closure preserve every other1701source file. A fresh unchanged Finder pair151 must separately verify identical starting view and actual task outcomes before resources are compared. No improved comparative score or full canonical acceptance is claimed from the model-free preparation check.


SET344 fresh affected verification: original native1421/SDK1422 independently begin in verified icon view on their exact disposable windows, complete the unchanged Finder task with actual retained empty Alpha/Beta folders, and clear their owned windows/helpers/fixtures. Native's incidental clipping is preserved through whole exact empty-before fixture retention; the separate extra-artifact receipt remains false and is not rewritten. SDK's refused display-label write and successful real rename recovery remain in its transcript. Fresh resources109.03s/321716input/$0.2439188 versus native190.94s/1185665/$0.7805036 give best descriptive index27.13. This verifies equal starting-view preparation and completion; ordinary worker recovery differences prevent a causal performance claim, and SDK/driver executable sources are unchanged.

Iteration151 closes all5fresh pairs/10serial Terra arms, with no incomplete arms or retirements. Safari's actual same-window URLs/history/tabs/reload/second-tab close, Maps' actual cards/zoom inputs/selected view switches, Clock's actual start/pause/reset/navigation and Calculator's actual full expression/result46 are independently reviewed. Ordinary external-domain Safari reload has mapped input and changed content, but no server counter; Maps zoom has mapped input/content change, without a measured numeric scale. Calculator native recovers from stale-index and unsupported literal-plus errors using an original screenshot; SDK corrects a wrong digit by clearing and rebuilding the full expression. Original failures and costs remain included. Full12Mac app-family cleanup and native-helper inventories pass while preserving exact unrelated Calendar. Canonical Mac/Windows/Wayland matrix and maintainer review remain pending; draft publication does not waive them.


## SET345 — Hosted macOS unit abort has no retained crash trace

Original driver77314231 whole platform-macos CI38086060311 aborts in Objective-C with SLSWindowManagementFallbackBridge/weak-reference SIGABRT. The same unchanged source passes528local library tests with6desktop ignores and clipboard opt-in disabled. Different host/session conditions prevent this local pass from certifying the hosted failure. The cursor/AppKit initialization explanation is a hypothesis, not an established cause or product fix.

Add bounded fresh-test-binary crash-report capture to the existing canonical macOS unit workflow. Keep the whole original crate, default parallelism, clipboard opt-in and failure result; nocapture only exposes original output. Upload exact fresh platform_macos .ips/.crash files after that test step fails; do not read stale reports, unrelated applications, other extensions or symlink targets. Missing reports remain explicit rather than being treated as acceptance. CPU byte/scope checks, actionlint and all16existing Cargo lock owners pass. Driver commit811237a2 changes only this workflow/collector; no native product or test assertion changes. Existing installed Mac77314231/ab785 binary and all paid source pins remain unchanged.

Actual exact-head recheck38102879029 passes all four original gates:528platform tests,910core tests, protocol schema and the whole hermetic E2E crate. Original log review verifies actual checkout48b6e1687f9f5bc2d00b2c7364bde67379485d9c has the complete candidate tree. The earlier abort remains unexplained; this success did not exercise crash capture or prove a native fix. Ignored GUI tests remain outside desktop acceptance. Public driverPR49 records the diagnostic scope; full canonical other-platform acceptance and maintainer review remain pending.


## SET346 — Attribution fetches unrelated source references before useful refusals

The CI attribution producer eagerly fetches every explicit source reference in every commit whenever any identity needs validation. An unavailable source attached to an already resolved internal author can mask the exact missing-provenance refusal for another author, or prevent verification of an external author with its own valid source. This is CI feedback friction, not computer-use runtime behavior.

Focused driver8c583dce changes only the producer and its existing owner module: fetch references belonging to unresolved identities and preserved authors; retain every explicit source when a newly added identity override needs evidence. Same-repository filtering, exact email/login proof, ambiguous identity refusal, protected mappings, landing-PR refusal and the trusted workflow checkout remain intact. Both complete attribution modules pass50existing tests before the edit. Three new regression cases fail against the original producer; the complete modules pass53tests afterward. All16original Cargo lock owners and git diff --check pass. This is an unselected draft contribution in [driverPR51](https://github.com/tanishqkancharla/cua/pull/51); hosted adoption remains pending.

The actual driverPR49 failure is still unresolved. The original hosted log checks out trustedf3b086f4c01d5d3afe606a0474196e3990e66307, rather than its newer recorded integration base77f3406a. Its older config needs proof for five imported upstream identity mappings, and its source4809 is requested in the fork although the actual contribution is trycua/cua#4809. Real25-commit API data reproduces the original4809refusal under the original trusted policy, and the focused candidate also refuses it. A pass with the newer integration-base configuration is not a reproduction or fix of that hosted policy. No automatic foreign-repository fallback, identity waiver, author-history rewrite or untrusted head execution is introduced.

Installed signed Mac driver77314231, paid SDK executable closuree0db9d67 and Linux comparison pins remain unchanged. No paid resource gain or desktop acceptance is claimed. Required provenance and trusted policy reconciliation remain separate work.


SET346 hosted owner verification: [original script CI38104410187](https://github.com/tanishqkancharla/cua/actions/runs/38104410187) completes all three jobs successfully. Original logs include all three new keeper cases passing. Actual checkout 1fb023e3ea93805b4eb662a3ada4e128f5c6688a has the complete candidate8c583dce tree. This verifies the focused producer/owner contribution through ordinary hosted CPU CI; it does not establish adoption by the protected contributor validator or resolve the upgrade provenance failure. No desktop acceptance is claimed.

Iteration 152 completes a fresh, serial cold-entry Dictionary pair: native1431 and SDK1432. Both declare one handle, commit the actual willow/meadow/compass/final willow queries, expose real definitions, and numerically verify scrolling down and returning to zero. Both have seven successful cells and no retries. Native uses the scroll area and one page; SDK uses the mapped WebArea and two pages, with visible content replacement. Both satisfy the task. Native/SDK initial restored query differs (orchard/compass), but both actually replace it with requested willow before reading.

SDK 30.16s/142706 aggregate input/$0.1265912 versus native 34.13s/152836/$0.1253692 yields time88.37, context93.37, cost100.97 and best-resource index88.37. Minor variation exposes no SDK-only friction and warrants no product repair or causal gain claim. Both exact Dictionary processes exit; full Mac app/helper inventory is clear while preserving the original unrelated Calendar. The original source closure and all platform pins are unchanged. Ledger total69.1419032, reservations zero, original cap75. Canonical other-platform acceptance, inherited attribution and maintainer review remain pending; full goal active.


Iteration 153 completes the fresh serial Chrome tabs pair, native1433 and SDK1434. Both begin with one exact parent-owned isolated about:blank window and one prepare/window read. This common setup is not native browser-provider creation acceptance. Native's original shortcut batch has ineffective actions and an incorrect URL despite the requested string; later actual header clicks, explicit URL repairs, Back and exact close buttons recover the task. All original costs remain included. SDK has eight successful cells, native nine.

SDK 34.08s/144000 aggregate input/$0.135972 versus native 94.37s/230627/$0.23057 gives time36.12, cost58.97, context62.44 and best-resource index36.12. These are descriptive resources, with native recovery included. No new SDK-only friction or product change is established, and no causal gain is claimed. Original proofs retain the brief batch-switch, second-tab URL snapshot and external-domain reload-counter limits. Actual first-tab navigation/Back, extra-tab header removals and remaining com page are observed.

Both exact owned windows close, sessions become inactive, and the final full Mac app/helper inventory passes while preserving the original unrelated Calendar. Installed signed driver77314231 and paid runtime closuree0db9d67 remain unchanged. Ledger69.5084452, reserved zero, original cap75. Canonical other-platform acceptance, inherited attribution and maintainer review remain pending; full goal active.

## SET347 — Completed iteration leaves stale monitor and resume status

The parent finalizer closes the reviewed database iteration and selection, but previously left the live monitor and resume handoff at selection-ready. Each completed batch needed a manual correction. This is parent feedback bookkeeping friction, not SDK or native computer-use behavior.

The existing finalizer now projects iteration-complete only after its original source, actual task proof, pairing, cleanup and final audit gates. It preserves a different newer selection or current iteration, refuses an unsettled current reservation, preserves spending approval and platform certification, and keeps the full goal active. It neither dispatches nor infers an agent outcome. Two new keeper cases expose the old stale-status/unsettled-reservation behavior; the complete four existing owner modules pass31tests after the repair. The local source checkpoint preserves the edit. Only the finalizer and its existing retained-result owner change; the other1702certified files, SDK executable and installed driver remain unchanged.

Actual iteration154 finalization verifies the fix: the database closes, gate/handoff clear task pointers, and the Tailscale API reports Iteration complete with zero unresolved cleanup and zero held reservation. Original paid arms retain their original pre-repair source identities. No paid resource gain is attributed to this bookkeeping change.

Iteration154 repeats the unchanged TextEdit revision task from older coverage. Native1435 uses11cells with2tool errors and successful recovery; SDK1436 uses4successful cells. Both actual retained RTF files independently match the exact three requested revised lines with only the first line bold. Original live mapped input, selections, document-end caret and final saved-file URL are retained; completion is not inferred from final prose.

SDK29.38s/81681aggregate input/$0.1509036 versus native62.89s/240177/$0.1986096 yields time46.72, context34.01, cost75.98 and best-resource index34.01. Native initially opens its save sheet at a previous fixture folder; SDK starts at Documents after native chooses it. Native uses paste while SDK uses direct typing. These differences and native recovery are retained as limits: this descriptive pair establishes no new SDK-only friction or causal harness gain. No product repair or new desktop regression replay is warranted.

Exact TextEdit processes, native helpers and created Documents files are cleaned after each arm; retained evidence stays private. Full Mac app/helper audit passes, preserving the original unrelated Calendar. A proposed System Settings frontier is deferred because an unrelated Wallpaper window preexists; no Settings agent was launched and no new task was created. Charged worker estimate69.8579584, reservations0, original cap75. Live score59.24 versus native100 across140scored pairs,173tested tasks; lower is better. The full goal remains active, with other-platform canonical acceptance, inherited provenance and maintainer review still outstanding.

## SET341 — CLI session ownership, awaited cells and result consistency

Five user reports reproduce against f1b0741: duplicate serve overwrites repl.json; a persistent cell's client rejects at15seconds while execution continues; JSON serialization and console output differ by server presence; missing path arguments select a fallback home; missing executable errors are followed by a redundant cleanup stack. Original failed owner output is retained in cli145-before-tests.log.

Use exclusive0600 endpoint publication, close the rejected listener, and remove only the metadata owned by this server. Client connection establishment remains bounded; after submission wait for the actual response. CLI awaited host work has no artificial wall-clock deadline, matching driver operations; synchronous evaluator work remains bounded. A disconnected client cannot cancel already dispatched work and is explicitly warned to observe before retrying. Both modes normalize non-JSON values through the same representation and emit one JSON envelope including logs. Reject missing home/driver/socket arguments before selecting defaults. Missing concrete CLI executables report driver_unavailable before dispatch; roll back a first base-session attempt only when no other dispatch began. Preserve all previous/ambiguous ownership and genuine cleanup failures in the one result.

New deterministic owners cover original metadata survival, original server usability, a15.5second awaited cell with a usable subsequent binding, undefined/BigInt/cyclic values/logs/errors in both modes, missing flags, and missing executable diagnostics. Validation:30focused CLI/REPL/lifecycle owners pass (one Bun-only owner skipped because Bun is unavailable);39existing/new library lifecycle, driver and session-lease owners pass; SDK build passes; all5existing relevant REPL E2Es pass, including the65second operation. These are CLI/contract validations, not new real-driver or comparative resource evidence. Waiting for host work can wait indefinitely; interruption/disconnection does not imply cancellation.

SET341 shutdown follow-up: after removing the client response deadline, a pending cell keeps its socket open and Node server.close waits forever. A new keeper reproduces this on34607c7. Track owned client connections and disconnect them when stopping; clients receive an explicit unknown-outcome error, and CLI shutdown still drains admitted OpenSky work before exiting. No action replay or claim that dispatched input was cancelled. Focused existing REPL/CLI/library lifecycle owners and relevant REPL E2Es are rerun for this change.

SET341 shutdown validation: new keeper fails before repair. All64focused CLI/REPL/library lifecycle/driver/session-lease owners pass (one unavailable Bun check skipped), SDK build passes, and all5relevant existing REPL E2Es pass again including the65second operation. Initial34607c7 hosted CI passes480owners with one Bun skip; the shutdown follow-up still requires its own final-source hosted CI. No GUI or comparative resource claim.

SET341 primary integration verification: all four original CLI repair/documentation commits from standalone [PR51](https://github.com/tanishqkancharla/opensky/pull/51) are now carried on the paid SDK integration branch with original authors and cherry-pick provenance. Product and existing owner bytes match the independently reviewed final repair exactly. Only the ledger conflicts; retain every existing note and the original SET341 entry. No new protocol or native driver behavior is introduced.

The integrated candidate builds and its full unit suite passes481tests, with one unavailable Bun-only owner skipped. All five existing REPL E2Es pass, including the actual65second operation with no restart. Fifteen fresh built-CLI checks validate exclusive server ownership, the original17second cell returning exactly once, matched JSON/logs/results/errors across persistent/direct modes, actual installed-driver inventory, missing home argument refusal, one missing-driver JSON error and exact server stop. The initial parent inventory assertion incorrectly expects a string; the original successful public response is the documented CuaState object. Preserve that checker failure and successful cleanup, verify the original object against its actual interface, and run only the remaining three cases on a fresh owned server. The long cell is not replayed.

Both independently owned CLI servers exit, their private homes/metadata are removed, no app windows are created and shared signed driver77314231 remains running. A fresh full Mac app/helper audit passes with the original unrelated Calendar preserved. The source certificate records only14changed SDK source/owner/reference/compiled files; all1690other files are unchanged. Original task1435/1436 transcripts and source tags remain immutable. No new paid arm, task score or native-relative gain is claimed by these CLI checks. Worker ledger remains69.8579584, reservations zero, original cap75. The primary benchmark now uses these fixes; npm/main release and the legacy global installation are unchanged. Final-source hosted CI remains pending after publication; inherited provenance and broader canonical-platform gates remain separate.

## SET348 — Fixed per-arm budget hold can strand an admitted native/SDK pair

Iteration155 native1437 completes and settles its actual0.2121024estimated cost, bringing the original worker ledger to70.0700608. The default five-dollar SDK hold is refused before dispatch even though4.9299392of the original75approval remains. Preserve the original refusal, unchanged ledger and valid native outcome; this is parent admission friction, not an intrinsically flawed task or SDK-agent failure.

The parent controller can now finish an already admitted Mac pair using the remainder of its original five-dollar envelope. Only the exact latest native arm with matching task/revision/starting state, original Terra invocation, reviewed task proof, passed cleanup, settled original five-dollar reservation and matching raw usage/ledger entry qualifies. Its actual charge must be positive and at most one dollar, leaving a four-to-five-dollar SDK hold. Native/new-pair holds remain five; the unchanged ledger enforces its strict cap, positive known reservation, single held arm, overspend halt and original usage settlement. It is still an estimated reservation, not a per-cell spending limit. No agent prompt, worker model/context, input behavior or SDK/driver code changes.

Two keeper cases fail on the old controller; all40existing budget/selection/finalizer/dashboard owner tests pass afterward, including invalid hints, foreign or unsettled native receipts, model/proof/revision mismatch, replay and cap refusal. The local recoverable source checkpoint records only the existing parent budget controller and its owner; the other1702certified files are unchanged. Actual SDK1438 reserves4.7878976, completes, settles its original0.0679452usage and releases the hold. The original first refusal remains retained. This verifies completed pair admission, with no resource improvement attributed to the policy.

The unchanged Calculator task now has a fresh pair. Native1437 initially clears its restored46and enters21; raw control IDs move afterClear, causing one invalid Add48call. Its fresh state maps Add45 and subsequent explicit operations build21 +12×3 −13÷2 +14×2 −12; final Equals yields66.5. SDK1438 begins with restored native66.5but explicitly clears and enters a new calculation. Its first successful22-click batch reverses21to12, producing a correctly reported57.5. A second explicit clear and corrected22-click batch produces the exact requested expression and66.5. Both original recoveries and their costs remain.

SDK3cells/0toolerrors versus native12cells/1toolerror:52.67s/64482aggregate input/$0.0679452 versus86.15s/262803/$0.2121024. Time61.13, cost32.03, context24.54, best-resource index24.54. SDK mapped Add40and digit indices remain usable through both clear/redraws; native refreshes its raw indices. This concrete run illustrates the current interface difference. It establishes no new SDK-only repair or causal performance gain, and the initial restored calculations differ. Full original action/state proofs are private.

Exact Calculator/native-helper cleanup and the full Mac app/helper audit pass, with the unrelated Calendar preserved. Automatic finalization updates the monitor to Iteration complete. Score59.08versus native100 across140scored pairs;173tested tasks. Charged worker estimate70.138006, held reservations zero, original cap75. The remaining4.861994does not admit another new pair under the unchanged five-dollar safety hold; further unpaid source/CI/issue work can continue. No valid task is retired because of the spending guard. Full goal active; broader platform canonical acceptance, inherited provenance and main/release review remain pending.

SET341 final-source hosted verification: [original CI38106869845](https://github.com/tanishqkancharla/opensky/actions/runs/38106869845) succeeds. The original actual checkout4701a15c2241e64606dcb31b81b7ead30edb0a70has the complete0209aad5candidate tree. All481whole unit owners pass, with one Bun-only skip. The real-driver job is skipped; this is hosted CPU validation, not new GUI or comparative acceptance. Original logs are retained; an initial reader assumption about the Git binary path is corrected against the same original log without restarting CI.


## SET349 — Tested installer route fix was absent from the driver upgrade draft

Current driver upgrade head811237a still invokes OpenSky source wrappers with published Cua installer options. Its original [release metadata run38102879380](https://github.com/tanishqkancharla/cua/actions/runs/38102879380) fails with Unknown option: --no-modify-path. The focused tested fix5e12b255 exists on separate draft50; this is integration feedback friction, with no new runtime defect or paid comparison claim.

Carry the original fix with its author and cherry-pick provenance into [driver draft49](https://github.com/tanishqkancharla/cua/pull/49) as3c922292. Both changed workflow/owner files match the focused fix exactly. The existing strict distribution validator chooses preserved published Cua downloaders, and missing/drifted declarations still refuse. The original newest-two-version/three-platform matrix and installed product/version/Mac bundle requirements remain. Source installers, native product/tests and installed signed driver77314231 are unchanged.

On the integrated candidate, all140whole existing release-wiring/version owners (86subtests), actionlint and all16canonical Cargo lock owners pass with zero drift. The earlier six actual installations in [focused run38094290160](https://github.com/tanishqkancharla/cua/actions/runs/38094290160) remain focused-source evidence. New integrated hosted workflows are confirmed live and await original results; no result is inferred from local CPU checks. All46prior current-head workflows are terminal before normal publication, with original failures retained. The separate Docs first-run source/baked-release mismatch and protected contributor namespace proof are unresolved, not waived.

The latest original [SDK CI38107961142](https://github.com/tanishqkancharla/opensky/actions/runs/38107961142) independently passes481whole unit owners with one Bun skip. Its actual merge checkoutb0933f887d5fce9d37438221605a92e72379ef43has the complete74c1108candidate tree; real-driver job skipped. No new GUI acceptance is claimed. All1704files covered by the current Mac comparison certificate remain byte-identical. Private DB records this integration; paid task rows, score59.08/native100 and worker ledger70.138006/reserved0/cap75 remain unchanged. New paid pairs still require the unchanged5USDhold. Full goal and broader platform/provenance/review work remain active.


## SET350 — Tutorial first-run preflight requires source to equal published release

Original [Docs first-run38102879214](https://github.com/tanishqkancharla/cua/actions/runs/38102879214) refuses source0.34.1 versus baked Cua0.33.4 before installation. The existing release policy explicitly permits installers to lag source until publication. The retained tutorial installs Cua from cua.ai and uses cua-driver; its smoke must retain that published-product contract.

Prepared driver50212f63 uses the existing whole driver release validator: source/binding/reference/lock agreement, matching published/Unix/Windows baked versions, withdrawal rules and refusal of installers ahead of source. The declared OpenSky source wrappers are validated before selecting the preserved Cua release downloader; ordinary Cua retains its public installer. Provenance states the selected installer and coverage. Exact installed Cua product/version/asset, cold clean checkout, isolation, Calculator accessibility/OCR, fresh tokens, external focus/stack/pointer and owned cleanup remain required. No installer/product code or native runtime changes.

The existing main-preflight owner reproduces the actual old refusal for both distributions and stops at exact installer admission without execution. Drifted wrappers and a mutation back to the OpenSky source route are refused. Existing release/first-run owners pass145tests/91subtests; actionlint passes. A final fixture-only follow-up forces a valid lag after future version bumps; the whole five-test first-run owner is green and the original producer remains red. Initial Python3.9/tomllib and unresolved Mac temporary-path checker failures remain separate evidence. No local installation or desktop acceptance is inferred.

Current primary3c922292 CI is live. The whole16-lock candidate preflight passes, then exact50212f63 is published on separate verification ref codex/first-run-feedback156. The registered existing whole first-run workflow is manually dispatched as [original38108799881](https://github.com/tanishqkancharla/cua/actions/runs/38108799881). It is confirmed queued, with an actual first-run job; no result is inferred. Its distinct ref/cancellation scope leaves the primary remote unchanged, and a subsequent complete inventory verifies none of the previously live primary jobs was cancelled. This enables affected feedback before updating the still-verified primary branch. No workflow bridge, weakened filter/oracle, duplicate model arm or local VM is added. Integrate after original primary workflows end and review actual installation/GUI artifacts.

[Original SDK CI38108283191](https://github.com/tanishqkancharla/opensky/actions/runs/38108283191) independently passes481whole unit owners with one Bun-only skip. Its actual merge checkout has the complete716b3a1candidate tree; real-driver job skipped. All1704certified Mac comparison files and installed signed source77314231 remain unchanged. Private DB change349 tracks the repair and actual hosted handle. Score59.08/native100,173tested/140scored pairs and worker70.138006/reserved0/cap75 remain unchanged. Full goal active; new paid pairs still require the unchanged5USDhold, and broader platform/trusted provenance/review gates remain outstanding.


## SET351 — First-run app cleanup lacked explicit creation-to-exit evidence

Independent review of [original38108799881](https://github.com/tanishqkancharla/cua/actions/runs/38108799881), source50212f63, verifies exact source/installer bytes, published Cua0.33.4 and actual42 accessibility/PNG/OCR with all four external focus/stack/pointer observations. It also finds that Calculator3699 was omitted from the original finally cleanup. Preserve that original GUI success and unverified app exit; hosted orphan disposal cannot establish exact teardown.

[Focused driver draft52](https://github.com/tanishqkancharla/cua/pull/52), sourcef9d7ee4, requires a cold newly launched Calculator, verifies executable/start time before and after Linux pidfd binding, signals only that descriptor and records observed exit. Every independently owned MCP/daemon/compositor cleanup is attempted; unknown launch ownership and cleanup-only errors fail with separate original task evidence. No numeric-PID fallback, adoption, driver/API/installer change or personal-desktop action.

All9whole first-run owners pass and a no-op cleanup mutation fails. All16Cargo lock owners and actionlint pass. [Final-source original38109594658](https://github.com/tanishqkancharla/cua/actions/runs/38109594658) independently verifies actual42AX/PNG/OCR, four external observations, exact Calculator3467 exit after SIGTERM, MCP3455 exit and all three owned daemon/compositor exits. This is published Cua Linux/X11 tutorial evidence; OpenSky source installation, standard permissions, other platforms, agent registration and continuous focus are outside its coverage. No new paid pair or resource gain is claimed.

The integrated published-installer [original38108229361](https://github.com/tanishqkancharla/cua/actions/runs/38108229361) now passes all9required release-metadata jobs. Six original installations across Linux/macOS/Windows and versions0.34.0/0.34.1 are independently checked for exact Cua product/version, validated release routes, asset/checksum and Mac bundle identity. Actual mergef2bdbbe9 has the complete3c922292 candidate tree. This closes SET349's integrated matrix evidence, with source-built/native-desktop acceptance still separate.


## SET352 — Doctor validation duplicated an outdated Driver identity

[Original image-doctor38108229216](https://github.com/tanishqkancharla/cua/actions/runs/38108229216), driver3c922292/actual mergef2bdbbe9, reports96passing checks and one failure: mcp.initialize receives opensky-driver0.34.1 but expects the literal cua-driver. Both source-build identity checks pass; the unchanged stale-build control succeeds. The driver already advertises its source identity, so this is the diagnostic consumer's upgrade mismatch.

[Focused driver draft53](https://github.com/tanishqkancharla/cua/pull/53), sourcefd021edb, derives the expected identity from the same compiled cua-driver-core protocol initializer used by the server. Match exactly; preserve wrong-brand/unrelated-name and malformed-tools refusals, version reporting, session handling and MCP/gRPC registry equality. No driver protocol, installed binary, source installer, comparison source or accepted score changes.

The expanded existing in-process owner reproduces the original refusal through actual authenticated MCP and gRPC discovery. Whole doctor tests pass59reported cases (46unit,5in-process,7tunnel/teleport,1volume opt-in guard); the volume mount stays disabled. An identity-waiver mutation fails the exact negative keeper. All16canonical Cargo locks pass on finalfd021edb with zero allowlisted drift. Local fixture/compile/loader prerequisite failures are retained separately from the actual endpoint refusal. Workspace protoc29.5/CMake3.31.6 and the existing CommandLineTools Swift runtime enable this whole owner without host input, clipboard or volume opt-ins.

[Original hosted38110942195](https://github.com/tanishqkancharla/cua/actions/runs/38110942195) independently passes97checks with0warnings/0failures/23declared skips. Actual merge b9997aa59502 has the complete fd021edb candidate tree; linked/standalone Driver and daemon build/SHA expectations pass. The stale-bundled-build control refuses the wrong source, and both exact owned hosted sandboxes are deleted. Effectful input/AX, GPU and FUSE coverage remains skipped; this is diagnostic guest-image acceptance, not full desktop parity. The original failed run is retained. No skip or identity allowlist is added. Main/release and broader platform/protected-provenance review remain pending.

[Original SDK CI38108994232](https://github.com/tanishqkancharla/opensky/actions/runs/38108994232) passes481whole unit owners with one Bun-only skip. Actual merge13d24b74 has the complete0cc73ca candidate tree; the real-driver job is skipped. These hosted CPU and separate diagnostic/tutorial results leave all1704certified Mac comparison files, task outcomes and paid resource score unchanged.


## SET353 — Generated protocol banners lag the SDK source

[Original driver docs38108229348](https://github.com/tanishqkancharla/cua/actions/runs/38108229348) refuses15protocol reference pages: generated version0.2.0versus source0.4.1. [Focused driver draft54](https://github.com/tanishqkancharla/cua/pull/54), source dd5f9f53, regenerates through the existing owner with pinned buf1.73.0. Every page body and link stays byte-identical; only the generated version comment changes. The actual old owner check fails and the regenerated check passes; all6whole protocol owners, hygiene and internal links pass. The original full hosted generator matrix remains live and separate. No contract or paid-comparison change.

## SET354 — Budgeted production build uses an oversized cold-build configuration

The original Next16.3.6/Turbopack build exceeds the existing6144MB whole-process-tree cap at6313MB. A smaller Node heap passes a warm build but fails a cold rebuild at6892MB; retain that failure and reject the heap-only repair. Select Next's supported Webpack backend for the existing budgeted production command, preserving the cap, kill behavior and original4096MB heap default. Pin docs to the root's existing pnpm9.0.4integrity specification: the ordinary docs invocation otherwise selects12.3.4and rejects the frozen overrides configuration. Dependency versions and lockfiles stay unchanged.

Final ordinary frozen install passes. The cold local Mac production build passes at4606MB. [Original hosted docs38112858480](https://github.com/tanishqkancharla/cua/actions/runs/38112858480) runs the actual Webpack production build on Ubuntu and passes at5262MB under the same6144MB cap. All three original link/block-policy jobs pass; source-checked merge c92e54929426 has the complete dd5f9f53 candidate tree. Unchanged external-link exclusions and earlier original HTTP503 failures remain. All16canonical Cargo locks pass; broader current-head generators/platform/protected-attribution/review gates remain separate. These feedback checks do not establish a new computer-use speed or cost gain.

[Original primary driver SDK38108229167](https://github.com/tanishqkancharla/cua/actions/runs/38108229167) now passes all16jobs; every original top-level job log names merge f2bdbbe9 with the complete3c922292 candidate tree. Per-job reported Rust counts are795Mac/728Linux/730Windows, each with6ignored and0filtered; other original bindings, language and Spaces owners pass with their explicit skips retained. This is SDK validation, not the full native desktop matrix. All43primary workflows are terminal with7original failures retained. [Original OpenSky CI38111301443](https://github.com/tanishqkancharla/opensky/actions/runs/38111301443) independently passes481whole unit owners and one Bun-only skip; actual merge c6380411 has the complete0f2ae4f6 candidate tree and the real-driver job stays skipped.

All1704certified Mac comparison files, task outcomes, score59.08/native100 and worker estimate70.138006/reserved0/cap75 remain unchanged. The next five-task draft uses unchanged prompts/states and has no workers or iteration rows yet; a new pair still requires the original5USDhold and actual budget authorization.


## SET355 — Persistent desktop workers need completion ownership beyond Stop

Halo integration audit against SDK5b547875 and driverdd5f9f53 found that client
wait deadlines cannot cancel dispatched native input. Add a persistent host
queue: queued cancellation dispatches nothing; active Stop reports active;
wait timeout detaches only its waiter; intact transport completion releases
conflicts. Unknown transport completion permanently fences the queue with no
replay/reset. Process-local ownership, awaited callbacks, external-client
arbitration, host-crash limits and application postconditions are explicit.
New queue/capability/browser fixtures and whole SDK tests pass490/one Bun skip
on Node24.19. These are contract evidence; TigerVNC/sandboxed Chrome acceptance
is pending in the new Bookworm/Node22 hosted lane.

## SET356 — Linux foreground browser consent was unreachable in the facade

Current driver already accepts delivery_mode foreground; expose deliveryMode
on click and the fourth scroll options argument, including legacy methods.
Foreground chooses trusted input, exact target/tab/session and fresh screenshot
mapping survive unchanged. No trusted-to-synthetic fallback. Stale exact-tab
route refusal now has a typed pre-dispatch code so host queues do not confuse
it with lost transport completion. Visible focus/scroll/click acceptance is
separate from passing forwarding/staleness fixtures.

## SET357 — Current Linux tool registry contradicts historical paste docs

Driverdd5f9f53 registers native_paste on Mac only. New get_capabilities reports
selected platform-registry availability and Linux app.paste refuses before
input/clipboard mutation when absent or unknown. Fix current README/skill;
retain historical positive Linux evidence against its original older pins.
Registry introspection is not a permission grant or proof of an arbitrary live
daemon; launch daemon/client from the same immutable binary. Tests cover ASCII,
Unicode and no input fallback through public native binding. Actual GTK saved
content/selected text/clipboard invariance remains a hosted acceptance check;
Linux successful paste/replacement is explicitly unsupported.


SET355 original Bookworm run38175661153 compiled pinned0.34.1/dd5f9f53 with
Rust1.97.1 and retained binary identity/hash. Whole Node22 SDK diagnostics have
487 passes,2 failures,2 skips: Node/V8 InternalCallbackScope SIGABRT in the two
CLI REPL runaway-interruption subprocess owners. Desktop acceptance did not
start. Preserve the failure, separate CLI-only diagnostics and require embedded
SDK/lifecycle owners before GUI tests; do not claim the whole Node22 suite green.
Also document the driver's existing120-second socket deadline: null SDK timeout
removes the Node wrapper deadline, not that transport limit. No daemon action
lookup or fence-reset claim. Fixture corrections explicitly install GNOME
accessibility schemas/backend and sample focus rather than require foreground
input to always steal it; sandbox flags/filter evidence strengthened.


SET355 completion classification refinement: parameter and browser-ref preflight
errors previously lacked typed delivery metadata, so the conservative host
queue could fence even when that call sent no input. Mark invalid_params and
browser_ref_unavailable as not_dispatched; keep ambiguous errors fenced. Add a
public host validation owner that uses no daemon and proves later admission
still works after a bad SDK request. This is completion classification only,
not a rollback guarantee for earlier successful calls in the callback.


SET355 original run38176273234 proves258 embedded SDK owners on Node22.23.3 and
real Xtigervnc/XFCE/GTK startup, then refuses driver startup because immutable
origin-scoped grants cannot allow global native bypass tools. No GUI input proof.
Retain original manifest/logs and implement separate persistent native/browser
bounded-grant endpoints under one DesktopActionQueue on the same desktop. Both
socket/PID identities are explicit. Document that the union of global native
input and origin-scoped browser input is not a joint origin security boundary;
Halo must authorize focus/global input. No driver policy weakening or sandbox
bypass. Application effects remain pending the corrected hosted fixture.


SET355 original run38177102280 passes259 required embedded SDK owners on exact
c8db892 and starts both explicit bounded driver endpoints. Its first native
assertion incorrectly assumes sdk.list_apps returns pid/name; the actual public
facade returns id/displayName. Original inventory confirms the GTK python3 app
is running. Fix only the fixture's PID oracle via public DriverClient list_apps,
then bind by its name through the SDK; no private target-memory injection or
production discovery change. No application input was dispatched in this failed
attempt. Preserve inventories, editor buffer/clipboard and daemon logs.


SET355/357 actual run38177715210 (SDK7c0d21a, driverdd5f9f53, Node22.23.3,
TigerVNC1.12.0, XFWM4.18, AT-SPI2.46, Chrome155.0.8059.39) proves native
capability refusal leaves selected replace-me text and Greek clipboard sentinel
unchanged after ASCII/Unicode requests, with exact saved original text. The
500ms host wait deadline observes39/1000 Unicode codepoints; Stop leaves typing
active and eventual saved UTF8 is exact1000/2750bytes. Cancelled queued text is
absent; following save starts only when typing callback finishes16.520s later.
Owned sessions detach successfully. Sandboxed Chrome probe fails namespace
creation with EPERM; no foreground GUI acceptance and no sandbox/privilege
workaround. Preserve original app effects and refusal. Tighten fixture evidence
with saved before/after AX text and active-at-deadline snapshots, plus supervised
PID exit receipts. Move headless probe profile outside retained artifact root to
avoid archiving live singleton sockets; original upload warning is retained.

SET355 final evidence run38178452205 passes259 required SDK owners but correctly
fails the added full-AX assertion: `getApp` already observed the editor, so the
next default diff is "No accessibility changes." No new native acceptance is
claimed from this run; prior run38177715210 effects remain retained. The fixture
now explicitly requests `disableDiffing:true` for both full AX receipts. All
seven owned supervisor processes exited and artifact upload succeeded.

SET355/357 final run38179361234 at SDKacd09e61889797f7f79bd53fe9ae9aeb25f29c82
passes259 required embedded SDK contracts and actual TigerVNC/Node22/AT-SPI
native acceptance with bounded manifests:42 codepoints at500ms; active Stop
remains tracked;1000/1000 codepoints saved exactly after16.904s; following Save
starts at typing end; queued cancellation dispatches no input. ASCII/Unicode
paste refusals preserve text, selection, clipboard and saved original. Full AX
before/after receipts now explicitly request disableDiffing:true. All seven
supervisor PIDs exited. SET356 browser GUI acceptance remains unverified:
Chrome155 sandbox namespace initialization fails EPERM before SDK launch,
without sandbox bypass or privileged workaround. Whole Node22 diagnostic keeps
488passes/2CLI-V8failures/2skips. Ordinary SDK CI passes; workflow correctly fails
for missing browser acceptance. No paid score/task changes or driver edits.


## SET358 — Native saved-file cleanup with equal window titles

**Symptom/layer:** The parent evaluator rejected a completed native TextEdit save
when Duplicate left two owned windows with the requested filename. Its ambiguity
resolver understood SDK session traces but did not consume the native provider's
actual saved-resource URL. This is evaluation bookkeeping, not an SDK input bug.

**Implemented:** Retain the original refusal. Admit recovery only from a completed
native full observation whose canonical standard-window root has the exact
requested file URL and trusted TextEdit tool-surface metadata; reject prose,
child values, emitted fake headers, wrong paths, failed calls and missing body
markers. Corroborate absent-before/fresh regular-file ownership, then preserve
the same inode and bytes in the run evidence. Do not fabricate a native window ID
from identical titles. The original timeout-recovery path remains supported.

**Validation:** 21 existing/new parent ownership tests pass; removing the exact
URL check admits a wrong directory and breaks the negative owner. Actual native
run1491 exposes the requested saved URL and retains inode6914618 unchanged.
Independent RTF conversion verifies the exact three revised paragraphs and only
the first line bold. An earlier unexpected save at a known GUI fixture URL is
retained separately. App/window/helper and saved-path cleanup are clear.

**Limits/tradeoff:** This recovery is resource ownership evidence, not permission
to replay input or automatic task completion. A separate actual body/style and
live-action review is required. The native agent's directory and Duplicate
recoveries stay in its metrics; changed last-used Save location limits causal
comparison with the subsequent SDK run. No product performance gain is claimed.


## SET359 — Released SDK Mac comparisons across five app workflows

**Evidence:** Iteration163 completes ten fresh, isolated serial Terra arms on
SDK0.2.0 and unchanged signed Driver0.34.1. Rich HTML replacement, named
Calculator operators, Dictionary definition scrolling, Notes title formatting
and inline row selection, and Clock stopwatch navigation all reach reviewed
application outcomes. Exact app/window/helper cleanup passes; two fresh Notes
UUIDs retain their full styled bodies through reversible same-account archive
moves. The unrelated Calendar remains preserved.

**Comparison/layer:** [Structured measurements](mac-parity-163.json) retain all
five original pairs, input-token/cost/time ratios, call counts and returned text
sizes. OpenSky returns less text, but whole-run time is higher in all five pairs.
Native and SDK both recover from final Calculator equals-key naming; the native
rich-paste arm also corrects selection/cursor input. These different strategies,
batching, cached tokens and persisted preferences limit causal attribution.
No new SDK-only counterexample is established and no product patch is proposed.

**Limits:** Rich-paste styling is verified by actual rich AX, without a requested
saved file. Notes reopen is exact inline row reselection plus visible styled
body; SDK edit focus or separate-window opening is not certified. Stopwatch
running/paused/reset and Dictionary scrollbar top/bottom effects are actual
observations. This is Mac task evidence, not full platform acceptance or a new
release improvement. No extra E2E run is claimed for unchanged product code.


## SET360 — Reuse the current app-keyboard window proof within one input

**Symptom/layer:** Original Mac Calculator SDK run1498 makes32 window-list reads
for16 inputs. A fresh real public-facade control confirms32 reads/7.235s input
and the exact requested expression/result99. App keyboard scope selects a fresh,
ordinary, on-screen/current-Space window, then repeats its existence/visibility
read before the same input. This is SDK predispatch work; driver polling is a
separate remaining cost.

**Implemented:** App-scoped native key/text input reuses that operation's selected
window. Each next input still reads the live app windows and can select a new
current sibling. Exact-window and indexed routes retain their original checks;
app scope still rejects explicit observed targets, hidden/off-Space/nonordinary
windows and ambiguous sheet parents. The driver independently validates the
exact PID/window at dispatch. No cross-input cache, input replay, permission,
clipboard, driver binary or observation-bound change is introduced.

**Verification:** The new single-read owner fails against original source and
passes after the fix. Unusable-window refusal cases and existing exact-window,
new-sibling, sheet/window/tab/focus owners pass. Whole SDK build/unit validation
passes493 with one Bun-only skip. Seven actual Mac regression recipes pass:
TextEdit sheet/focus, window transitions, same-title tabs, Safari renderer input,
Maps query/card delivery, Chrome Find/named-plus, Notes selection observation.
All owned cleanup is verified. The unchanged real Calculator control now emits
16 reads and observes the same expression/result99; measured input6.866s. One
control does not establish a whole-agent gain; matched paid verification follows.
Driver observation still contributes most per-key time and was not shortened.

**Feedback repair:** The Safari recipe initially finds no test files and executes
zero assertions. Its existing private local Safari/Maps owner was untracked and
absent from the primary SDK; copy it byte-identically into the public test tree,
then pass both original assertions. The parent recipe now refuses absent selected
SDK test files before starting any app. Two CPU owners prove early refusal and
correct selected-root command construction. Original fixture/path assertion
failures are retained; they do not count as product failures or GUI acceptance.

**Cold-entry scope:** Current-source model-free Calculator and Clock cold app
entry, TextEdit app entry and an exact owned TextEdit document launch succeed with
actual accessible windows and exact cleanup. TextEdit app entry makes two driver
launch requests while restoring saved windows; the document request makes one.
The original document probe inspected the wrong AppState field; corrected use of
`AppState.text` verifies the actual file URL/body and unchanged input bytes. These
successes do not diagnose or close intermittent issue19. Cold native/OpenSky task
comparisons remain pending, as does broader platform acceptance.


## SET361 — Iteration164 matched verification and current Linux issue triage

**Status:** Mac verification complete; Linux issues53/54 remain open.

Five fresh serial isolated Terra pairs completed on SDK85b64ff and installed Driver0.34.1 source6bbc64f. Requested application effects, retained TextEdit RTF body/style, retained Finder directories, URL/tab history and exact owned cleanup were reviewed. The aggregate index is59.31 against native100; [per-pair measurements and limitations](mac-parity-164.json) retain whole-agent variation and recovery differences. SET360 halves Calculator input window reads32→16; one control input cell improves7.235→6.866seconds. These counts establish removed redundant work; whole-agent ratios do not prove causal score improvement.

New [issue53](https://github.com/tanishqkancharla/opensky/issues/53) reports black covered GTK captures on noncomposited TigerVNC/XFWM4. New [issue54](https://github.com/tanishqkancharla/opensky/issues/54) reports default synthetic HTML option clicks resolving without selecting. Their reporter used sandboxed Chrome and standard explicit grants; that evidence establishes a working foreground browser control in that environment, independent of the previous hosted namespace failure.

Upstream Driver0.35.2 tagad694f82aaaa12e67257e4510837fc1f6cfc9484 was checked first. Its immutable browser/tools.rs still uses this.click() for the DOM-event route; Linux capture.rs has no Composite/named-pixmap path. Neither report is established as fixed by the new release. Next: reconcile the latest driver with retained fork corrections, then run actual covered-window and native-option controls. Preserve focus and exact/stale target guards; return an actionable refusal when an effect or target pixels cannot be delivered. No black-pixel heuristic, silent foreground activation, synthetic fallback for trusted input, or sandbox bypass is authorized by these fixes.


## SET362 — Driver 0.35.2 observation integration

**Status:** Implemented candidate; focused SDK contracts pass, actual new-driver GUI verification pending.

Upstream's native window observation now defaults to one compact Markdown tree and a smaller walk budget. OpenSky consumes structured elements, background capabilities and its own semantic/diff projection; silently accepting the new default would lose input and collection data.

The reconciled OpenSky driver advertises `windowStateViewCompatibility: "compact-v1"` in its existing offline identity. The SDK transport requests `full_output:true` for default native observations only when that marker is present. Existing drivers receive their previous arguments. Explicit `full_output`, `tree_format` or `since` are preserved; unsupported future markers refuse before daemon admission. Both the CLI client and persistent MCP transport share this compatibility path. No input is dispatched or replayed by this adaptation.

New owner tests fail against the original SDK and pass against the candidate. They exercise both transports through an inert protocol fixture and verify caller objects and other tools remain unchanged. This is contract evidence, not application-level acceptance. New driver GUI, generated binding drift, platform gates and production Linux issue controls remain required.


## SET363 — Precise projected refusal diagnostics and native HTML options

**Status:** Implemented and verified on real Mac Chrome; exact production Linux retest pending.

Driver 0.35.2's public ActionResult preserves refusal cause in `error.code` and `error.hint`. The SDK previously recognized `effect:refused` but ignored those fields and displayed only generic escalation. Actual native-option verification exposed this missing diagnostic; source unit fixtures alone had missed it.

The parser now reads the projected error and producer summary only after an explicit structured refusal is established. Diagnostics remain bounded; unknown delivery warnings and strict pre-dispatch-only session revival rules remain unchanged. Bare/informational error objects do not classify an outcome or permit replay. The new owner fails before the repair; 497 SDK tests pass afterward (one Bun-only skip).

[Application-level evidence](browser-option-54.json): the old driver's native HTML option click resolves, dispatches one event, and leaves Standard selected. The new common driver route refuses before any click event, and SDK reports `browser_action_unavailable` with the actionable hint. ARIA option click still changes its state. Exact native Chrome activation before the trusted parent-select click and native ArrowDown/Enter selects Express. Both old/new controlled runs clean up their owned apps, profiles and servers. This addresses [issue54](https://github.com/tanishqkancharla/opensky/issues/54) through honest refusal, without silently substituting synthetic input for trusted input. Mac popup control differs from ordinary page key injection. Exact TigerVNC/XFWM4 retesting and covered GTK capture issue53 remain pending.


## SET364 — Preserve application evidence through clipboard watcher failure

Layer: real Mac E2E fixture diagnostics. After the Driver0.35.2 import, the independent competing-copy watcher failed twice at its exact process/window identity stage and once without observing insertion. These failures remain in iteration165; no root cause or native paste repair is established. The driver native paste implementation is unchanged by the import. Add only allowlisted boolean identity checks, and preserve an explicit save/file equality oracle even when the watcher fails. Clipboard/document contents remain private; existing ownership, competing-copy, uncertainty/no-replay and restoration assertions remain.

The diagnostic control and subsequent whole clipboard group pass on the installed455a0a9a/256e1a67 Driver0.35.2. The control saves exactly69 characters, observes a real competing write after insertion, preserves that newer board and reports uncertain public delivery without replay. Ten whole-group assertions pass, including rich text, Unicode and selection. Earlier intermittent failures are not erased or treated as causally repaired.

## SET365 — Safari timing owner follows overlapping focus settling

Layer: real Mac E2E timing contract after upstream import. CLICK-W01 actually delivers immediate typing to the page input handler, but its historical total-call lower bound1.1s fails at0.99577s. Driver0.35.2 records the post-AX timestamp before window-change polling and subtracts that elapsed time from the existing800ms WebKit settle; previous code waited both intervals consecutively. The source reconciliation preserves this upstream scheduling improvement.

Align the existing timing owner with the retained800ms minimum instead of requiring extra incidental polling/transport overhead. Keep one exact indexed click, immediate subsequent public typing, real renderer-generated output and exact app cleanup. This is a stale timing assertion correction; no new product delay removal or whole-agent performance claim. The edited owner passes with the real Safari input-handler observation and exact owned cleanup; primary button, Reload, Calculator diff and secondary-action gates also pass.


## SET366 — Lifecycle fixture forwards the current capability contract

Layer: E2E facade. Full E2E typechecking catches the lifecycle-only native file wrapper missing the newer mandatory get_capabilities method. Forward the real SDK method unchanged; capability queries do not launch a target or add input/clipboard authority. Extend the existing frozen-SDK lifecycle owner with an inert Linux registry that lacks native_paste: it fails before repair, passes afterward and preserves unavailable/untouched results with no tool dispatch. All three cleanup/lifecycle owners and whole E2E types pass. Public shipped SDK code is unchanged.


## SET367 — Current Linux candidate and covered-window acceptance control

Layer: production-like Linux verification. Pin the Bookworm/Node22 TigerVNC shared-bus workflow to immutable current driver0c147a8e (Rust product source identical to installed455a0a9a). Add a separate native-only covered GTK control for issue53: real visible, covered and restored PNGs, preserved AT-SPI value, exact PID/window, unchanged foreground during each capture and independent image comparison. A real separate owned GTK process is the occluder; this lane does not certify Chrome or waive its sandbox. Full Halo foreground browser acceptance remains a separate option with no bypass flags.

Local Node/Python/shell syntax, workflow expression validation and E2E types pass. Hosted native capture effects are pending. Fixture pixel tolerance accounts only for caret/paint variation in the owned synthetic document; it is never a shipped darkness heuristic. The control accepts preserved target pixels or an explicit actionable surface refusal with AX data preserved. A returned corrupt frame fails.


## SET368 — Current Mac rendering and persistent fixture cleanup

Layer: driver/SDK integration and campaign cleanup. A current Driver0.35.2 Notes selection/reparenting gate reaches all state assertions, then its archive helper fails. The helper loads the old SDK from the legacy checkout; switching to the declared current SDK exposes a second exact-cell formatting problem. A scoped read-only raw probe proves the cell has structured actions AXShowMenu plus the full Name:trash/Target/Selector token, while native Markdown omits implicit ShowMenu. The sanitizer required both action lists to match, so it left three metadata lines and later appended selected inside the first action line.

Accept only the exact full action list or its known omitted AXShowMenu display form for the current index/role. Flatten verified descriptors before semantic annotation; retain raw actions/tokens and all input authority. Quoted values and omission of another action remain unchanged. Expand the existing public rendering keeper: it fails before repair, then all97 existing opensky.ts owners pass. The actual failed UUID is independently archived in the original Google account with full styled body/default-folder readback and exact app exit. Original failed receipts and app-only summary are retained, and the original owned compiled helper directory is removed through its compilation proof.

The archive adapter now uses the declared selected SDK. Parent cleanup imports both cleanup.json and named fixture receipts such as notes-selection-cleanup.json; process exit cannot clear a persistent fixture failure. A new dispatch-boundary keeper fails before that matcher repair and16 focused parent owners pass after it. The original failed receipts are recovered only through the exact UUID archive evidence. Fresh real Notes selection/reparenting/archive, Finder label and primary-button gates all pass with owned cleanup. This is verified Mac compatibility and cleanup evidence, not a new paired resource score.

The first current Linux control builds Driver0.35.2 and passes required embedded SDK contracts on Node22. Its visible frame is declared valid, but the private probe incorrectly looks only for MCP image content; CLI --raw projects that image into screenshot_png_b64. Correct the fixture carrier reader and retain the original failure. Covered/restored effects remain pending. Whole Node22 diagnostics retain two existing AsyncRepl native Node assertion failures; CLI REPL acceptance is separate from the embedded SDK contracts and is not claimed.


## SET369 — Preserve typed pre-dispatch session refusal across the daemon

Layer: driver admission. New issue55 is reproduced on installed455a Driver0.35.2/SDK0.2.4 through actual Mac CLI and MCP: ending only the client's base label makes list_apps fail; explicit start_session recovers both. The daemon's early legacy guard emits a transport error before reaching the existing core structured refusal. Return that exact pre-dispatch refusal as a ToolResult instead. Runtime revocation returns authorization_suspended and cannot be restored by public start_session; it must not trigger the SDK's session_ended revival path.

The existing real-socket counter owner fails before repair and326 whole CLI owners pass afterward, including zero dispatched probes on refusal, no effect/delivery fields and terminal revocation restart refusal. Main driver01d4b9e4 is signed/installed with unchanged TCC and actual250ms/50ms launch settings. All four real CLI/MCP automatic/explicit SDK base-label controls recover automatically; TextEdit focus/sheets, window transitions and tab identity pass with owned cleanup. [Before/after API evidence](session-admission-55.json). All four actual Bookworm/Node22.23.3 TigerVNC/X11 CLI/MCP automatic/explicit admission controls pass in run38458644876 under explicit bounded grants. Editor text, selection, clipboard and foreground remain unchanged; owned supervisor cleanup passes. The same workflow separately retains the covered-window53 failure. No generic-error retry or unknown-delivery replay is added.

The new named cleanup matcher initially treats the native document fixture's wrapped exit proof as unverified. Recognize only its complete exact identity/verified close/process exit/empty remaining list and verified temporary removal; explicit failures still block. The keeper fails before repair,17 focused parent owners pass afterward, and the real focus/sheet/window/tab controls are rerun successfully. Original stopped gate remains retained.

## SET370 — Current TigerVNC covered-window failure reproduced

[Actual SDK0.2.4/Driver0.35.2 source0c147a8e evidence](linux-covered-capture-53.json) on Debian Bookworm/Node22.23.3 TigerVNC/XFWM4 compositor off and explicit bounded editor grants: visible/restored640x480 editor frames agree, but the covered frame is black and99.9827% of pixels differ. All three reads retain the expected AT-SPI text and preserve foreground; driver wrongly reports screenshot_frame_valid:true for the covered frame. Exact owned occluder/session/supervisor cleanup passes. This is a real native X11 defect, not the earlier private image-carrier failure. Issue53 remains open; no capture repair, Chrome acceptance or pixel-darkness heuristic is claimed.


## SET371 — Attest X11 target pixels and expose partial screenshot failure

Issue53's current TigerVNC reproduction shows undefined unbacked window pixels declared valid. The candidate driver first names existing Composite backing without redirection; otherwise it fences exposure, clipping and stacking with a short RAII server grab through the in-process pixel read. Unavailable pixels stop all unguarded window fallback. Owned overlay scenes retain current owner/ancestry checks. Real AX data survives with screenshot_frame_valid:false and window_capture_unavailable; no activation, repaint or darkness heuristic is introduced.

The SDK now preserves bounded screenshotError on partial get_app_state results, suppresses stale/invalid screenshot carriers, and throws the precise actionable code for facade screenshot requests. Existing retired-input-authority assertions remain; the extended keeper fails before repair and36 affected facade/screenshot owners pass afterward. These are contract tests. Hosted whole Linux units and actual compositor-off refusal/compositor-on backing, restored and legitimate-dark GUI frames are the required next evidence. Mac input and installed driver sources remain unchanged.


SET371 first hosted candidate: immutable f48b328a builds on Linux and all650 platform-linux unit cases pass (10desktop opt-ins ignored). The native visible frame is valid; the first new public facade screenshot then correctly refuses its undeclared output path before the covered phase. Add only nonrecursive files.write for the private pre-created capture-sdk-shots directory. Keep bounded editor PID/window grants and every original failure/permission assertion; do not widen desktop/app authority. Actual covered/composited outcomes remain pending.


SET371 Mac recertification: eight selected recipes pass on the installed e60fc0f8 binary. FORMAT-N04/DIFF-N02 also pass, but the richer cleanup import stops on two fixture-cleanup wrappers that report only temporaryRemoved. Their nested exact owned document close/process-exit receipts are complete and current TextEdit inventories are empty. Retain the stopped original summaries and recover only these two database receipts through linked nested proofs. The three existing rich-text fixture wrappers now include that actual cleanup object; the strict matcher remains unchanged. Rerun the affected real owner with all original state/saved-file assertions, then the remaining recipes.


SET371 compositor-off run38463756849 passes actual Node22/TigerVNC covered-window refusal, public partial AX/typed facade failure, unchanged foreground, restored image and legitimately dark image. The separate compositor-on run38463935516 still refuses covered pixels; XFWM4 logs a compositor-selection warning, and its source redirects root subwindows. Preserve this failure; add a read-only existing-pixmap/ancestor fixture probe before changing product capture. All26 required current Mac contracts now pass across the retained successful summaries, including strict cleanup after the wrapper repair.


SET371 next driver candidate 85afe337f2a5585ce35003f3a1f0bf15d37d4e3e: crop the exact client interior from a proven existing backed ancestor, matching visual/depth and bounding shape. Ancestor backing availability is still being investigated by original probe38465461664; GitHub currently reports an active job with no step data. The corrected private pixmap diagnostic no longer translates a non-window drawable. E2E types and workflow expression validation pass; actual Linux compile/unit/GUI evidence must follow this new immutable pin.


SET371 feedback loop: hosted per-scenario runs duplicate immutable compilation/whole owners, and delayed GitHub step reporting obscures a stalled stage. Add an opt-in capture matrix that builds once and runs fresh compositor-off/on desktops serially with separate original artifacts and buses. Capture observations use explicit30s transport waits and emit phase/timing receipts; they do not claim daemon cancellation. A90s owned process-group watchdog preserves failures, and the supervisor bounds termination of its own processes with recorded forced shutdown. These are fixture bounds, not product input deadlines or successful cleanup/acceptance inference. The full Halo input completion lane retains its unbounded client completion wait. Workflow expressions, shell and JS syntax pass; native matrix acceptance remains required.


SET371 latest full Halo control38468017651, SDKb32be18b/Driver85afe337: all262 embedded SDK owners and650 Linux units pass. Actual typing at the500ms waiter deadline exposes41/1000 codepoints and remains active after Stop; completion14.414s later saves exact2750 UTF-8 bytes, and queued Save starts at typing completion. Queued cancelled input never dispatches. ASCII/Unicode native paste refuses before effects, preserving text/selection/clipboard and saved replace me. All seven owned supervisor processes exit and both SDK domains detach. The overall workflow fails only when the real sandboxed Chrome probe cannot create namespaces in the hosted container; no bypass or production browser acceptance is claimed. Whole Node22 diagnostics retain two separate AsyncRepl interruption V8 assertion failures. [Current evidence](halo-current-native-evidence.json).


SET371 first matrix38469093845 is green but has only flat compositor-off artifacts. Its container step defaults to sh, so the Bash [[ branch is not executed; this is incomplete coverage, not composited acceptance. Set shell:bash explicitly and require both selected scenario evidence files before success. Retain the original flat artifacts, and rerun the actual paired matrix. The product runtime is unchanged.


SET371 proper matrix38471244617 retains successful off artifacts and a real on refusal before pixels: existing backing geometry/depth/visual guard is too strict for the WM format. Driver34f3d150ea7ef86ce171ed7bb3724ce218448e64 compares TrueColor RGB encodings, uses actual source depth/visual, retains exact crop/shape checks and reports precise format details on refusal. Move the private ancestry/encoding probe before first capture so a refused initial frame still has decisive format evidence. SDK0.2.5 candidate passes its whole497 owners (one Bun-only skip), build and E2E types, but no release/composited acceptance is claimed yet. The previous unbounded single on run38466049066 ended cancelled and has no acceptance artifact; new bounded matrix evidence must decide behavior.


SET371 acceptance oracle improvement: comparing the driver's covered pixels only to its own foreground pixels could accept two identically corrupt frames. Add an independent X11 root foreground crop and compare the actual text ROI as well as the whole image. The expected light GTK phase must be genuinely light; this is a fixture oracle, never a product darkness heuristic. Matrix source248e014 remains a format-diagnostic run; final acceptance must also pass this independent application-pixel oracle.


SET371 text oracle calibration: actual visible/covered PNG inspection confirms GTK changes inactive text from black to gray and the light background slightly, while preserving glyph positions. Use a64-channel difference threshold only in the small text ROI, retaining its2% changed-location bound; whole-image threshold remains16. Missing, shifted or black/blank text frames still fail against the independent root reference. Product capture has no image thresholds. Retain every original run and require a fresh real matrix after this fixture change.


SET371 final38476505768 passes both actual modes on Driver34f3d150 / SDK6535e4db. Independent X11 root crops verify foreground and dark glyphs; covered composited glyphs match at the calibrated fixture threshold, restored frames remain stable. Noncomposited covered reads preserve actual AX/foreground and return window_capture_unavailable through both public SDK paths. All14 supervisor processes and both owned occluders exit, no forced termination. Original corrupt-frame, permission, incomplete-matrix, format and strict-color failures remain retained. SDK0.2.5 packages this verified partial/error contract; version/README/evidence changes are non-runtime. Node22 strict AsyncRepl failures are now tracked separately in issue56. Mac normal-desktop readiness refuses before agent admission; no new benchmark-agent cost or score is claimed.


## SET372 — Preserve strict cell attribution without Node legacy async hooks

Node22.23.3 actual SDK promise-runaway probes print a timeout then exit SIGABRT;
process exit, not final stdout, is decisive. Removing ALS in a private control
avoids the abort but is not a repair because it loses stale-generation tracking.
Node's experimental async-context-frame flag works only without external legacy
hooks; an explicit external async hook reproduces the upstream VM interruption
failure on Node22 and Node24 too. These failures remain retained.

The candidate uses one weak V8 promise-context tracker for strict generation and
artifact ownership, including nested scopes. Every timed VM turn restores its
local attribution stack after timeout, while existing poisoning/revocation
remains. The original three externally bounded subprocess owners pass on plain
Node22, without removing timeout enforcement or requiring a startup flag. Extend
the existing lifetime owner: a completed cell's deferred continuation cannot
borrow the next active generation; disabling attribution makes the keeper fail.
A real artifact-writer owner verifies nested/parallel scope and strict realm
awaits.23 focused owners pass on Node22 and Node24, one Bun-only case skipped.
Whole suites and actual strict computer-use bridge acceptance remain required.
External async_hooks can still trigger Node's VM abort independently of OpenSky;
this concrete host/runtime limitation remains unresolved, and56 stays open.

## SET373 — Require explicit opt-in for untracked API eval spending

The old nightly computer-use workflow can reach API-funded Terra evaluation
outside the campaign's serial CLI budget/controller. Scheduled and ordinary
runs now remain model-free validation. API-funded evals require explicit manual
run_models=true; no secret, permission or tracked budget is changed. Edited
workflow expression validation passes. This does not dispatch a model or claim
new desktop evidence.


SET372 candidate whole existing suites now pass498/499 on plain Node22.23.3 and bundled Node24, one Bun-only skip. Build and E2E types pass. This is contract evidence, not desktop acceptance. The bounded TigerVNC supervisor now runs an actual strict CUA bridge with two persistent cells, a retained exact app handle, real AT-SPI text and artifact-owner readback before its existing capture matrix. No input is injected by this bridge observation control. External host async_hooks remain a separately reproduced Node VM limitation.


SET372 actual38481237185 passes on SDKf1b687b / Driver34f3d150: two strict CUA cells read real GTK AT-SPI text with a retained bound app across a realm await; artifact ownership is preserved in both compositor modes. Existing independent foreground/covered/dark capture oracles pass. All14 supervisor processes and both occluders exit with no forced termination. Linux Node22 whole owners497 pass/two skips, embedded262 pass; local Node22/24 whole498 pass/one Bun skip. SDK0.2.6 packages this runtime. Original failures remain retained and56 stays open for independently reproduced external legacy host-hook VM aborts. No browser, new saved-input or paired-score acceptance is inferred. Mac normal-desktop readiness still refuses, so current Mac source certification is stale and paid dispatch remains stopped.


## SET374 — Bind streaming artifact subscribers to their run

SDK0.2.6's promise attribution preserves realm awaits, but a real timer callback registered inside an artifact scope observes null rather than its owner. The API evaluation harness subscribes to independently delivered session events; such delivery can silently drop transcript rows or borrow an unrelated run's scope. Retain the before control (expected owner-a, actual null, exit1). Capture the artifact owner explicitly when registering the subscriber and restore that owner around each invocation; a subscriber registered without an owner explicitly retains null. No legacy async hooks, global timer patches or capability attribution changes are introduced. Extend the existing artifact writer owner with late callback/timer delivery, a competing active run, exact agent/judge file rows and unowned subscriber isolation. Focused/full owners and harness typechecking remain required; this is transcript ownership validation, not new GUI or parity evidence. The shipped desktop SDK runtime is unchanged.


SET374 focused23 owners pass on Node22/24 (one Bun-only skip). Direct harness typechecking also exposes current agent-library integration drift: an optional createAgentSession argument defeats the old conditional customTools type, and actual cell replies declare details optional while AgentToolResult requires them. Use the dependency's exported CreateAgentSessionOptions and make returned cell metadata required; unknown IDs include explicit unknown metadata, still refusing without dispatch/replay. Keep optional operation input details unchanged. Existing pending-cell lifecycle owners, full SDK and direct harness typecheck remain required. These failures are retained, not treated as successful builds.


SET374 final verification: the extended artifact keeper and affected strict/tool owners pass23/24 on both Node22 and24 (one Bun-only skip). Direct typechecking of the actual eval harness/artifact writer and keeper now passes; full E2E types pass. Whole SDK498/499 passes on Node24. The original real65-second pending-cell owner passes unchanged, including refusal of a conflicting start, bounded waits, original completion and explicit replayed output. No model, daemon or app is launched by these checks. This change affects repository evaluation tooling; the SDK0.2.6 package runtime remains unchanged, and no fresh GUI or score acceptance is claimed.


## SET375 — Independent Linux and Mac validation feedback

Ordinary source CI uses one Mac runner and global workflow concurrency. Candidatef1b687b validation38481238455 remains queued after20 minutes; later sources remain pending or are superseded without their unit feedback. This observation does not establish the runner's queue root cause. Keep the existing Mac/Node24 owners and add independent Linux/Node22 and24 model-free lanes. Move concurrency to each validation lane (superseded validation may cancel) and separately retain serial, non-cancelling explicitly opted-in real desktop/model jobs. Add the actual eval harness typecheck so agent-library type drift is caught automatically. No GUI/model acceptance, runner permission change or new benchmark cost follows from these lanes. Actionlint and actual fast-lane execution remain required.


SET375 actual [run38483456981](https://github.com/tanishqkancharla/opensky/actions/runs/38483456981) on source91dfa9350324ce16534606e3a7c6927ae806399b completes both Linux model-free lanes: Node22 in68s and Node24 in62s, including build, current agent-library types, case listing and all497 SDK owners (two platform/runtime skips). The retained Mac lane remains queued; its acceptance is not inferred from Linux. Superseded old queued push checks were cancelled only after exact source/event/job review showed model-free validation, with original states retained. Desktop/model jobs remain serial, non-cancelling and explicitly opted in. This is actual CI feedback improvement, not GUI or benchmark acceptance.


## SET376 — Establish sandbox startup readiness before driver builds

Actual Halo contract38468017651 reaches Chrome only after a full driver build and native input assertions, then fails at namespace creation before an SDK tab opens. Add an opt-in ordinary-user Bookworm/Node22 preflight that probes clone/unshare user and user/PID/network namespace creation in isolated short-lived child processes, records exact errno, UID/capabilities/seccomp/LSM/kernel settings and real default-sandbox Chrome startup logs. Gate full contract builds on this prerequisite; capture-only controls remain separate. A dedicated probe lane avoids Rust/SDK/model/desktop setup. No policy changes, elevated runtime container, sandbox-disabling flags or input dispatch. A denied probe is an environment refusal, never browser GUI acceptance; EPERM alone does not identify which policy layer denied it. Validate action expressions and actual hosted diagnostics before claiming results.


SET376 actual38485034979 fails only the unchanged-policy sandbox prerequisite, with artifacts retained and container stopped. UID1001/CapEff0 on Bookworm Node22.23.3/Chrome155.0.8059.79 gets EPERM for all four clone/unshare user/user-PID-network checks; Chrome exits SIGABRT before SDK tab/driver/input setup. Seccomp2/one filter and docker-default AppArmor are observed; the exact denying layer is not identified. No readiness or GUI acceptance is claimed. Original diagnostics incorrectly print childReaped=true when no clone child exists; correct that field to null for denied/unshare cases and separately record each operation leader's actual reap. Preserve the original raw report and validate the corrected private probe fresh.


## SET377 — Admit empirically verified app-window computer use

The parent refuses every Mac arm because NSWorkspace names loginwindow as frontmost, although CGSession has no usable physical-lock key and the session is logged in/on console. Installed Driver01d/e60 can read an exact Calendar AX tree and real1140x598 window pixels, switch Month→Week by AX press and foreground scoped cmd+2, and restore Month. One cold Calculator launch returns real AX/screenshot; exact owned process/window cleanup passes. Driver desktop_unlocked is a legacy capture-authorization field, not physical lock state. No physical unlock or full-desktop capture is inferred.

Keep the normal desktop guard unchanged. Explicit app/window controllers may use a one-hour empirical readiness proof, bound to all current SDK runtime source, original action/capture/cleanup artifacts, selected binary SHA and an exact live daemon. Changed code/artifacts/driver, dead daemon, expired evidence, a reported physical lock, screensaver, or unknown/nonconsole login refuse. Source, pairing, outcome, budget and cleanup gates remain independent. The new parent owner verifies positive admission and these negative conditions; current budget/source owners pass.

All26 required current Mac contracts pass in fresh app-window mode, with owned cleanup. Actual strict CUA bridge retains its exact app across realm await, performs the Calendar keyboard effect, restores Month and detaches. Original malformed reporter invocation (duplicate outputFile options) is preserved; its exact owned process exits and outer cold audit recover cleanup, and fresh standard invocation passes. Reject controller-owned reporter/output arguments before any app preparation. No paid pair or score gain is claimed by these controls. [Content-free evidence](mac-app-window-readiness.json); detailed GUI/transcript evidence remains private.


## SET378 — Select the driver client with the evaluated SDK facade

The private Mac comparison adapter imported the selected current CUA facade but injected its own older checkout's driver client. On Driver0.35.2 compact-v1, the old client omitted full_output, publishing native Markdown indices without the structured element authority consumed by the facade. Actual Notes index163 New Note and editor157 were displayed and then refused locally; keyboard/coordinate recovery completed the task at171s/528k input tokens/15calls. Common setup used the current built SDK and therefore did not expose this hybrid source failure.

Resolve facade, driver and platform modules from the same canonical SDK checkout and retain each actual loaded module identity. Existing shipped SDK compatibility code is unchanged. Actual repaired-adapter index click and exact title selection pass;32 relevant SDK owners and the existing real Notes selection gate pass. The original affected Terra rerun completes with6 successful calls at59s/115k input tokens, compared with native56s/141k. Both original saved notes have exact four-line text and bold title, retained by reversible same-account archive moves with folder reset and exact app exit. Keep original before-fix run and single-run/different retained inventory limits. [Content-free evidence](mac-current-client-evidence.json).

The direct CLI arms also used per-arm budget ledgers despite the parent campaign cap. Both now require the existing shared ledger and reserve before model turn dispatch; both repaired OpenSky arms' reservations and exact settlements are observed there. Native1516's original local charge was reconciled once by original UUID/usage, explicitly after the run. Do not claim that it had a recorded prior shared reservation. Parent budget/Notes/cleanup owner coverage24passes; cap remains$100 for benchmark agents only.


## SET379 — Keep displayed spend current after direct CLI settlement

The direct Mac wrappers now settle the shared ledger, but the parent spending gate retained its older total. The monitor correctly refused the inconsistent snapshot and hid campaign status. After each terminal arm and original result/cleanup bookkeeping, refresh display totals from that existing ledger without repricing, reserving, changing the approval cap or marking the task reviewed. Missing-ledger snapshots refuse before creating any allowance; a cap mismatch preserves the old gate.11 shared-budget and9 dashboard owners pass; current85.5354968/100 with0reserved is displayed.

## SET380 — Native observation bindings and literal data

The earlier hybrid-client failure demonstrated that indexed native Markdown can arrive with no structured bindings. The SDK now refuses that shape as native_observation_bindings_unavailable after one capture, retires previous input bindings and names the current-client/full_output requirement. A real signed0353 read through the older client reproduces this exact refusal after one native read, with0 desktop inputs and its own session detached. It does not retry, fabricate authority or imply input rollback. Current CLI/MCP clients already request the advertised full-output contract.

Index stabilization also rewrote bracketed numbers inside document values and labels through a global text replacement. Remap only actual row prefixes outside quoted multiline values, retaining both current and legacy row syntax. The public SDK owner verifies preserved literal text and mapped control indices, rejection/retirement of malformed observations, refusal of stale input and fresh valid recovery. All500 SDK owners pass on each Node22/24 with one Bun-only skip; TypeScript build passes.

On immutable Driver0353 source1e5f6a146, all26 current required Mac contracts pass with exact owned cleanup, stable signing/TCC and250/50ms settings. The initial PASTE-N04 process-registry fixture failure is preserved: actual saved payload is exact, original app/clipboard cleanup passed, and both an unchanged keeper and fresh full paste suite pass. No relaxed identity assertion or speculative runtime fix follows from that transient. [Content-free current evidence](mac-driver-0353-evidence.json). Linux0353 native GUI/sandboxed Chrome and the full canonical desktop matrix remain separate.


## SET381 — Keep common Finder preparation on the current client

The parent-only Finder setup still loaded the older SDK checkout and certified icon view only through a selected toolbar radio button. Current projected native state exposed an actual AXList with IconView identity while collapsing those toolbar descendants, so preparation1529 failed before a model turn. Use the existing canonical campaign SDK loader and verify an unambiguous actual content-view identity or the legacy selected control; quoted document text and conflicting views cannot certify it. Seven existing fixture owners and two negative/compatibility predicate keepers pass. A real list-view seed normalizes to icon view, preserves its owned sentinel, and closes its exact window before whole fixture retention. No runtime SDK defect or score gain from that preparation fix is claimed.

Iteration166 keeps both failed native TextEdit save attempts and retires their rough task; no SDK comparator or score is fabricated. Four later original pairs complete with actual app state/artifact review and exact cleanup. Finder is43s/12 SDK calls versus242s/24 native calls, including native corrective naming/paste/back-navigation; other pairs retain their run-specific limits. Cold Calculator restores different initial values despite both tasks clearing first, and the unchanged final SDK diff prompts extra verification. These single-run ratios do not establish causality.

## SET382 — Integrate the complete current driver delta and verify refusal effects

After the0353 merge, inspect every driver-path commit since the immutable upstream base, not only the latest commit. Preserve attributed e1091afe finite-window-bounds parsing,1c36a5cb verbose-badge showcase setup, and c18bb1c0 background browser paste refusal. The type_text conflict keeps both the fork's editable-control Unicode packet gate and upstream's focused browser-chrome classifier. No keypad batching regression or silent trusted/synthetic substitution is accepted.

The initial hosted Windows whole-driver owner fails because its manifest/runtime arguments are native Windows paths while the test checks String suffixes with Unix separators. Compare Path components in the existing owner, retaining exact filename/subdirectory assertions. Original hosted38508984102 remains failed; exact910ce5b4 rerun38510201114 passes Linux,Mac andWindows build/unit jobs. This is not new Windows desktop acceptance.

On current signed driver a6c67006, the actual public SDK client hotkey request with background delivery and an exact owned Chrome window refuses focused omnibox paste as paste_target_is_browser_chrome/delivered:false. KEY-S05 observes the unchanged address field and owned page after refusal; original clipboard items/formats stay private in the existing fixture process and are restored. Existing FIND-N01 and KEY-S04 also pass with exact owned session/app cleanup. The façade's existing Mac modified-key route remains foreground; this new guard evidence uses explicit background input through the public driver client. New driver main and these focused gates do not claim sandboxed Linux browser acceptance or removal of open issues19/56.


## SET383 — Preserve the primary paste outcome before watcher assertions

An existing PASTE-N04 run on the final0353 driver fails with no insertion: original saved document remains unchanged, public paste rejects and the competing-copy watcher times out. Exact app/clipboard cleanup passes. The primary public delivery metadata was lost because the subsequent watcher assertion replaced it before the outcome report was written. Record closed delivery status/effect/restore/replay fields beside the existing independent application oracle before watcher assertions; no clipboard contents, payloads or free-form diagnostic message are added.

The one focused retry keeps the same original payload/input/assertions and uses a fresh owned document. Actual saved text is all69 characters, the watcher observes insertion before its copy, and the newer copied marker remains. Public paste still reports unknown/unverified_input/do_not_replay as expected for that competing copy; do not convert it to acknowledged delivery or replay it. Original failed non-delivery remains evidence. This diagnostic change does not identify or repair the intermittent initial cause, and the complete affected paste suite subsequently passes with unchanged input code. All27 final Mac contracts pass with exact cleanup; the initial cause remains unestablished.


## SET384 — Match current intrinsic-action omissions before flattening names

Actual paired Maps output still contains raw custom-action target/selector lines that native Computer Use presents as readable action names. The SDK sanitizer attests the whole displayed action list against structured authority, but recognizes only the legacy full list and ShowMenu omission. Current Mac Markdown also omits AXScrollToVisible while keeping it in the binding inventory. Recognize that exact combined omission; preserve legacy forms, raw capabilities, index/role checks and quoted values. Do not accept an arbitrary subset or flatten unbound text.

The existing custom-action owner fails before the repair with the current omission and passes afterward, retaining negative extra-action/literal cases and raw authority. All500 SDK owners pass on each Node22/24 with one existing Bun skip; build passes. Existing ACT-N01,CLICK-M02,DIFF-N02 andFORMAT-N04 real Mac gates pass with cleanup. One owned live Maps popup produces the same raw snapshot for old and current display functions:17139 to17011characters, four opaque descriptors tozero, structured authority unchanged. Initial ordinary-view control finds no descriptors and fails its relevance assertion; its original app cleanup passes. Both controls remain private; no re-rendered result is promoted to a paid task score.

The display reduction in that control is less than1%; it does not explain the original328610 vs233743 paired input-token gap. The SDK arm also makes additional full observations and result selections. Re-run the affected original Maps task against its unchanged reviewed native baseline and retain one-run/model-latency limits before a performance claim.


SET384 verification: original task rerun1548 completes with readable Explore/Satellite names and exact cleanup. Input328610→324896 (1.1% lower), estimatedcost0.3166568→0.280856 (11.3% lower), elapsed57.38→69.77 seconds. Against unchanged native1542, best-resource index1.0206→1.2409 worsens. Use latest1548 in the score and preserve1543; no repeated search for a favorable timing result. This verifies the display correction, not overall performance improvement.


## SET385 — Integrate current driver fixes with cross-platform feedback

Six additional driver-path changes landed after the earlier upstream inspection: synthetic pointer/mouse sequences, sharing approved Chrome connections, Chromium frame rebasing, Windows embedded-daemon console suppression, Mac popup preservation, and Linux typing preflight/error reporting. Preserve their original authors and upstream commit references. The synthetic-click conflict retains detached-node and native-option refusal in the same dispatch turn; the Linux conflict combines distinct-keycode capacity preflight with the existing application acknowledgement barrier and exact keymap restoration. No uncertain input is replayed.

The fork workflow now runs the whole applicable platform crate and the existing complete isolated X11 keyboard binary. Exact source79d347a6 passes all three hosted build/driver/contract/core/platform jobs; Linux additionally passes seven actual X11 keyboard contracts, including exhausted-capacity refusal before input and acknowledgement timeout. Local Mac passes all27 required SDK contracts with cleanup. The existing FRESH-B01 page now reacts to pointerdown, requiring the expanded synthetic route to produce the actual delayed result; FRESH-B01 andSTALE-B01 pass. The existing standalone trusted-click owner changes the real Chrome counter0→1 while independent focus,z-order,cursor and no-leaked-input oracles pass; owned Chrome and Electron witness cleanup passes.

SDK TypeScript runtime remains unchanged from0.2.9. These results support the new exact driver pin; they are not sandboxed Halo/TigerVNC browser acceptance, new Windows GUI acceptance, a closed issue19/56, or a benchmark score improvement. [Current evidence](driver-maintenance-2026-10-14.json).


## SET386 — Separate Safari typing latency from successful tab outcomes

The unchanged0.2.10/Driver0.35.3 Safari task completes on both interfaces after one native agent unnecessarily requests confirmation to close a task-created tab. Preserve that incomplete run; one unchanged fresh native retry becomes the baseline. Native31.42s versus SDK85.31s, input206027 versus179592. SDK traces attribute4.44,3.37,3.36s to the three address typing driver calls, rather than state formatting alone. Five full SDK observations and distinct model batching remain in the original comparison.

An owned, model-free Safari control observes four exact typed markers. Initial typing takes4.80s; explicit public exact-window activation then reports verified focus and typing takes0.82s. Subsequent unassisted typing takes1.08s; a second explicit activation followed by typing takes0.80s. Exact app cleanup passes. Two earlier diagnostic setup failures (bad module path, then disabled app launch) dispatched no input and also cleaned up; they are not successful controls.

This narrows investigation to activation/settling state; it does not identify which internal wait accounts for the delay. Persistent explicit activation changes focus semantics. Do not ship it silently, remove exact targeting, shorten safeguards speculatively, or replay uncertain typing. Pending: time existing activation/settling stages, reproduce the slow state, and retain actual typing and focus effects before a repair. [Compact evidence](parity-iteration169.json).

All five iteration169 pairs are reviewed with no unresolved cleanup; current score62.41 versus native100, estimated benchmark spend93.61 of100. Ordinary model timing differences, cache-dependent cost and Dictionary scrollbar recovery remain descriptive evidence, not product gains. Newly published upstream Driver0.35.4 and main8be7052a are inspected candidates only; integrate with contributor history and retained Unicode acknowledgement/restoration owners, then certify the affected runtime before switching the comparison. Issues19 and56 remain open.


## SET387 — Verify Driver0.35.4 without conflating native and browser acceptance

Integrate13 inspected upstream driver changes throughc2a42eaa, preserving original contributor history. Resolve history-root namespaces against the fork distribution metadata, retain the local X11 application acknowledgement barrier alongside spare-keycode batching, and preserve the local source-build installer instead of replacing it with upstream release downloads. The mirrored upstream PowerShell installer still matches the attributed upstream source. The existing delayed-client owner now limits the map to one spare, forcing reuse across batches; timeout still stops the remaining sequence and mappings restore. Nine actual X11 keyboard tests pass.

The new CLI/history CI step exposes an upstream test's hardcoded Cua brand. Preserve the failed run and correct its literal expected message to OpenSky. An installed-bundle local probe is invalid for the source-build admission-refusal control; a Documents-path source probe cannot make its test sockets ready. The same source binary copied outside Documents passes the unchanged isolation and shared-host refusal assertions. Do not reinterpret those setup failures as successful tests or change production admission policy. The final driver commit after runtimeaee4fd3a changes this one test assertion only.

The Mac signed runtime keeps its stable identity and grants. All27 required SDK contracts and the new canonical AppKit middle-click owner pass; the latter observes exactly one ordered native pair in the exact window while fixture-state,focus,z-order,cursor and no-leaked-input oracles pass. Every owned app is cleaned up. Node22/24 each pass500 SDK tests with one Bun-only skip.

A separate explicit native-only Halo lane reuses the existing native application assertions while preserving the full browser route. Actual TigerVNC/Bookworm/Node22 typing is42/1000 characters at the500ms host wait deadline, stays active after Stop, completes after16.936s, and saves all1000 characters/2750bytes before the following queued Save. Queued cancellation does not dispatch. ASCII/Unicode native paste remains unavailable and preserves the selected text and clipboard; all seven supervisors exit without forced termination.264 embedded SDK owners and the real strict bridge pass. [Native evidence](halo-0354-native-evidence.json). Browser status is explicitlynot_run, never inferred from this green job.

The candidate freezes the13 changes inspected at integration start. Later upstream capture/window/lifetime/acknowledgement changes are queued for separate reconciliation; the newer upstream acknowledgement path has different timeout behavior and cannot replace the existing unknown-delivery refusal without retaining its stronger owner. No new benchmark performance gain or issue19/56 closure is claimed.


## SET388 — Keep the daemon alive across AppKit automatic termination

Fresh Safari SDK run1571 loses the first hotkey response when macOS automatically terminates the driver. Unified logs identify AppKit's memory-pressure automatic-quit path at the exact dispatch time, including canAutoQuitQuietly=1, delegate approval and graceful process exit. The installed and source bundle opted in through NSSupportsAutomaticTermination=true. This was not a Rust crash or worker cancellation. Preserve the incomplete run, unknown delivery and original cleanup failure. An unchanged observer restart recovers only the proven owned Safari PID; it never replays the input.

Drivera6473bea disables automatic termination in the shipped Info.plist. The existing local signing owner now asserts the persistent-daemon policy; its new assertion fails against the original bundle. The whole signing/TCC owner suites pass25 tests and are now selected in Linux/macOS CI. The stable signing certificate remains unchanged. Actual new daemon permissions and observation environment pass; explicit expected-PID Stop exits and a fresh launch preserves grants. No system memory exhaustion test is used. This addresses AppKit's opt-in quiet termination, not arbitrary OOM or forced termination.

The parent source manifest now includes installed/source Info.plist and installer/signing helpers. Extending its existing mutation owner fails before the repair and passes afterward. SDK EOF errors already use OpenSkyError without a refusal code, which the host queue conservatively fences as completion unknown; no input replay or SDK classifier change is needed. All27 required Mac GUI contracts in16 serial groups pass on the same repaired daemon, with exact cleanup and the original Calendar preserved. Explicit expected-PID Stop/restart passes. Current-runtime source closure is recertified; the original Safari retry is next. No performance gain is claimed yet. [Issue57](https://github.com/tanishqkancharla/opensky/issues/57).

SET388 verification: original-task SDK retry1572 completes all three requested URLs, address-bar reload, selected second tab, exact third-tab close and final example.com visibility. It uses the new empty Start Page created by cold launch; native1570 opens one additional unused blank tab. Both start from an independently empty Safari baseline and use the unchanged prompt. All11 tool calls return, the same repaired daemon remains available, and owned app/final inventory cleanup passes. Original failed1571 remains retained. Native36.54s vs SDK75.58s; context238673 vs223133; estimated cost0.2316572 vs0.2229284; best-resource index0.93489. This verifies recovered completion, not faster execution or a whole-system lifetime guarantee. Safari activation/settling latency from SET386 remains unresolved.


## SET389 — Preserve partial selections at the actual local budget boundary

Iteration170 has three reviewed cold-state pairs: Safari1570/1572,Calculator1573/1574,Maps1575/1576. Original autoquit failure1571 remains. Calculator ends13 on both; SDK starts with persisted13 and needs a full final observation after an unchanged diff, while native starts123. SDK tool service time totals9.81s of74.04s; do not assign the whole latency difference to driver execution. Maps38.53s native/40.96s SDK is close, but SDK context280518 vs226891 is23.6% higher, with12 versus10 calls and additional full observations. Repeated intrinsic-action labels are more verbose. Establish their contribution and preserve binding authority before a formatting change.

Native Dictionary1577 verifies orchard/lantern/summit definitions and actual scrollbar0→1→0, then returns to orchard. Its SDK arm and both Clock arms are unstarted. Estimated benchmark spend95.050798 of100 leaves4.949202, below the canonical local CLI's5 reservation. Stop paid dispatch; preserve the still-open selection and exclude the unpaired new Dictionary baseline. A standalone paired-remainder helper exists but is not connected to this actual CLI path; its unit-level reservation proof does not establish runnable integration. Do not fabricate old reservation receipts, erase cost or loosen the live hold to finish the batch. Any follow-up wiring must cover the real claim/settlement path before use.

Final owned process/artifact inventory is clear, including native helpers; the original Calendar window is preserved. SDK0.2.12 hosted unit/contract jobs pass. Driver's newer installer-owner CI passes Linux/Windows and its hosted Mac job is still running; earlier corrected all-platform driver CI passed. [Partial campaign evidence](parity-iteration170-partial.json). The five-task iteration and overall goal remain incomplete; unpaid maintenance can continue.


## SET390 — Verify deferred releases without mistaking image-cache warmup for a leak

Cherry-pick upstreamb6a8280d/#5170 with original author injaneity and coauthor Irfanwani preserved. Drivera67954e3 wraps the SCK worker in an autorelease pool; capture gate, timeout, exact target binding and fallback routes are unchanged. Strengthen its existing result/error owner using a real deferred Cocoa object on each path. With the pool, objects deallocate before returning on both success and error; removing only the pool makes the keeper fail0 versus1. Whole Mac platform crate passes632 tests,6 ignored. Later driver main166b1066 changes only that existing test; the installed production source remainsa67954e3.

A fresh signed baseline and candidate each decode20 exact-window PNGs(4 warmup) and4 desktop PNGs with visible pixel variation. SCK is sampled on both; original Calendar and both owned session cleanups pass. Initial RSS growth is89,210,880 versus89,227,264 bytes: no reduction. A preview-only control also grows initially, excluding action-capture publication as a sufficient explanation. A native reverse-reference trace identifies one sampled large bitmap rooted in CoreGraphics get_cache.image_cache; the leak scanner reports only19,936 bytes in416 smaller allocations, not the large bitmaps. A further20-frame warmed preview has RSS delta−1,392,640 bytes. Do not label the initial RSS slope a demonstrated unbounded leak or claim a memory/performance gain from this pool fix.

The first diagnostic used a desktop-scoped session for a window call and correctly refused before capture; that setup failure and its detached session remain separate. Strong-owner mutation and its exact refusal are retained; initial rustfmt assertion wrapping is corrected without runtime changes. All27 required current Mac GUI contracts plus TYPE-N06 pass in16 serial groups with exact cleanup on the same repaired daemon. All20 paired window images have identical decoded pixels. SDK Node22/24 suites each pass500 with one Bun-only skip. Linux/Windows driver CI passes; hosted Mac is queued. Installed package verification is recorded with the release assets. No paid agent, input, app launch, pressure injection, VM or sandbox bypass. [Issue58](https://github.com/tanishqkancharla/opensky/issues/58); [content-free evidence](mac-capture-worker-58.json).


## SET391 — Verify public delivery metadata on the real wheel path

SDK0.2.13/Drivera67954e3 sends explicit foreground consent for screenshot-coordinate click and wheel input, but its public projection reports background for both. A real owned Mac Chrome fixture increments0→1 with event.isTrusted=true and scrolls0→600. Calendar remains foreground: foreground consent permits activation; it does not guarantee activation or establish application verification.

Adopt upstream6e48c334/#5222 as4e5972f0 with original author injaneity preserved. Whole core units and normalization/pointer mutants pass their intended checks, but the same real fixture exposes an incomplete fix: click becomes foreground while the trusted wheel result stays background. Our existing wheel-gesture return bypasses success_json. Follow-upb973a50b emits its executed mode and extends the existing foreground owner across hover and wheel. Removing only this field now fails null versus foreground after an acknowledged gesture. Initial test construction failures (tuple access, hover delta and missing mock gesture method) are retained as setup failures, not product counterexamples. Whole core passes1047,1 ignored. SDK Node22/24 each pass500,1 Bun-only skip.

On the final signed daemon, both public modes are foreground and fixture effects match the baseline exactly. Existing real trusted-background and trust-gated synthetic browser owners pass their fixture/focus/z-order/cursor/no-leaked-input oracles; owned Chrome processes exit after each. Signing identity, Accessibility, Screen Recording, automatic-termination policy and250/50ms observation settings remain intact. SDK TypeScript runtime is unchanged. This is truthful reporting, not a new input route or measured performance gain.

Current native FOCUS-N01,SHEET-N01,TAB-N01,WINDOW-N01/WINDOW-N02 pass. The broader batch then stops because macOS changes to login_window_frontmost and the old scoped readiness proof has expired. Fresh exact Calendar AX/key Month→Week→Month and cold Calculator capture/exit support app/window scope only. The document fixture independently requires a normal desktop and still refuses PASTE-N01 before any driver call. Preserve both failed batches; do not claim all27 current native contracts pass or weaken that fixture. Independent inventory confirms no newly owned catalog apps/helpers remain and the original Calendar survives; an unrecognized no-launch cleanup shape is recovered by review of zero calls, removed temporary and empty TextEdit inventory. User action is pending for ordinary desktop readiness.

Linux/Windows execution effects are not recertified by this Mac probe; sandboxed TigerVNC Chrome remains unaccepted. No paid agents are added;95.050798/100 remains below the canonical five-dollar per-arm reserve. Current paid dispatch stays blocked by budget and incomplete desktop certification. [Issue59](https://github.com/tanishqkancharla/opensky/issues/59); [content-free before/intermediate/after evidence](browser-delivery-59.json).


## SET392 — Respect the selected operator PID file and keep its evidence scoped

On signed Driverb973a50b, a private daemon writes its exact PID, but both `status --pid-file <path>` and leading `--pid-file=<path> status` ignore that existing file and print unknown. The parsed Status variant carries no path; both platform dispatchers use the default. Adopt upstreambab00b7b/#5246 ascd461d84, preserving author injaneity and coauthor Tim G./methanoya, and reconcile only the generated doc help while retaining OpenSky anchors. Wire its real isolated-daemon owner into the fork's existing3OS CLI/history test step (a5e907a5). All three changed workflows pass actionlint.

The first local source-owner/mutant runs stop at daemon startup rather than the target assertion. A native sample shows the parent waiting in responsibility re-exec; the unchanged source executable copied outside Documents starts, reports its private PID, and shuts down through public expected-PID Stop. This establishes a local artifact-location constraint, not a diagnosed OS or permission defect. Keep those startup failures separate. Follow-up1007552b makes only the Mac test fixture copy its exact current Cargo artifact into its isolated temporary home, avoiding older installed binaries and production test hooks. The existing history testkit uses an independently byte-matched current source copy for the local run; standard CI remains source-built. With this setup, removing only Status selected-file dispatch fails unknown versus the written PID at the intended assertion. Whole driver units327 and all3 CLI/history/status test binaries pass.

On the final signed1007552b build, both selected-file forms match the private daemon PID; another selected file reports the value actually written there; no override still reports unknown in the empty private home. Public expected-PID Stop exits the private daemon and removes its socket/PID file before artifact cleanup. All controls use0 GUI input. Status text is file metadata, not authenticated daemon identity, application completion or input delivery proof. Never use it to justify replay, rollback or stopping an unverified process.

Signature/TCC grants, automatic-termination policy and250/50ms observation settings remain intact. SDK Node22/24 each pass500,1 Bun-only skip. Shared core and all native adapters are byte-for-byte unchanged fromb973a50b; the TypeScript runtime is unchanged. Full current native GUI certification remains blocked by login_window_frontmost; no previous GUI result is promoted to the new executable hash. Sandboxed TigerVNC Chrome remains unverified. No paid agent or speed/cost/context claim. [Issue60](https://github.com/tanishqkancharla/opensky/issues/60); [content-free exact contract evidence](driver-status-pid-60.json).


## SET393 — Keep read-only permission status on the selected daemon

Actual SDK0.2.15/Driver1007552 permissionStatus with an explicit nonexistent socket reports the default signed daemon's granted Mac TCC booleans. The SDK supplies --socket, but the Permissions command drops it before either platform dispatcher. Drivera164e38e carries that endpoint through dispatch; absent selection now returns unknown/daemon_running=false without fallback. Endpoint-specific grant refuses exit64 before UI, since that command configures the installed Mac app. Host callers must inspect grantPermissions' returned exit code. No action capabilities or lifecycle semantics change.

Adopt upstream1ff756bd as84b7b0c7 with injaneity/Ritikag33 attribution: Linux/Windows schemas now accept the existing optional prompt flag; native human status replaces erroneous Mac denial labels. Preserve fork schema snapshots and shared protected-prompt authorization. The existing complete permissions CLI binary owns the private-daemon/native-shape/absent-endpoint/grant-refusal assertions on all3OS; its stronger owner replaces the upstream Linux-only registry duplicate. Linux CI additionally removes the prompt property, requires invalid_arguments plus the keeper failure, restores source in finally and reruns the whole owner. The native Linux real-owner and schema-removal/restoration steps pass in38759816438; complete workflow and Windows remain pending at this entry.

Local Mac:327 whole driver units,2 real permissions CLI cases, the existing protected-prompt refusal owner and5 generator tests pass; changed workflow passes actionlint. Removing only status endpoint dispatch makes the real owner fail at selected-daemon readiness, restoration passes. An initial existing testkit owner stalls before its socket while executing under Documents; retained separately. A byte-identical current source artifact outside Documents passes through the existing testkit seam. No older installed binary or production hook substitutes for current source.

Signed current Mac SDK/CLI default/private/missing controls pass: default grants stay attributed to com.opensky.driver; the explicitly selected private daemon is distinguished from default; missing selection never reports default grants; grant refuses before UI. Public expected-PID Stop exits the exact private child and removes its socket/PID file. Stable certificate/TCC, automatic-termination policy and250/50ms settings remain; zero GUI input or paid benchmark. Current native GUI recertification and sandboxed TigerVNC Chrome remain unaccepted; historical proofs retain their original pins. [Issue61](https://github.com/tanishqkancharla/opensky/issues/61); [content-free evidence](driver-permissions-61.json).


## SET394 — Report desktop uncertainty without inventing a physical lock

The live parity monitor labels the Mac Locked when the actual readiness probe returns locked:null, ready:false, reason:login_window_frontmost. A real existing in-app monitor tab reproduces the mismatch. The client renderer incorrectly treated foreground loginwindow as proof of lock; that foreground state only makes ordinary desktop readiness unavailable.

The monitor now reserves Locked for locked:true or an explicit session_locked reason. The same live unknown state displays Unavailable with the detail "Login window is foreground; lock state unknown." Existing dashboard owners9/9 and5 rendering cases pass: unknown loginwindow, known lock flag, explicit lock reason, normal ready and probe failure. The original unknown case fails before the fix. Extracted page JavaScript passes syntax checking; actual existing monitor tab reload shows the corrected text over Tailscale. No additional tab is created.

Only the monitor HTML constant changes; the Python functions/gates retain identical ASTs. Source checkpoints preserve the before/after controller. The exact owned monitor process is restarted on the same loopback endpoint; its Tailscale proxy, driver identity/grants, SDK runtime, physical-lock state, desktop readiness refusal and benchmark scores remain unchanged. This corrects presentation and does not admit GUI or paid work. SDK0.2.16 remains the current tested package; no new SDK/driver release or performance gain follows from this monitor repair.


## SET395 — Accept explicit no-launch cleanup without claiming test success

The normal-desktop document fixture refuses before any driver call while loginwindow is foreground. It removes its temporary directory and explicitly reports launched:false, verifiedExited:true and an empty baseline, but the parent cleanup importer demands a launched PID and incorrectly strands dispatch as unverified. Extend its existing strongest owner and classifier to accept only that complete no-open shape as not_applicable. Missing proofs, an identity or remaining-app field, explicit failure and actual launches still require their existing exact cleanup proofs. The original failed GUI assertion and failed raw summary remain unchanged.

All18 cleanup/dashboard owner tests pass, including the real producer shape, every missing-proof negative and DB import without score changes. Actual failed FOCUS-N01 has zero recorded driver calls and empty TextEdit process/window inventories; its exact receipt is imported without promoting the test. Parent-only change; no SDK or driver behavior changes, paid agent or performance claim.

## SET396 — Wait briefly for the campaign lease before GUI dispatch

Two serial current-source Mac owners pass with exact cleanup, then a dashboard cost refresh holds the campaign lease as the third controller starts. Nonblocking flock refuses before readiness or app preparation; the parent also loses its terminal write to the same brief contention, leaving a misleading running status. Preserve that original failure and both genuine passed owners.

GUI controllers now make bounded nonblocking lease-acquisition attempts for up to ten seconds. They still exclude concurrent mutation, preserve source snapshots and cleanup gates, and never retry an action or test after dispatch. The existing GUI feedback owner verifies real lock contention, timeout refusal, acquisition after owner release and mutual exclusion. All8 GUI feedback tests pass. The interrupted third stage is explicitly stopped with no dispatch; actual current-source GUI validation is rerun in a fresh evidence directory. Parent-only orchestration change; no measured speed, cost or context improvement claim.


## SET397 — Resume paid parity only after current Mac owners pass

Human approval raises the cumulative benchmark-agent cap to150; existing95.050798 charges and every original ledger entry are preserved. The Mac normal desktop later reports ready, without a physical-lock claim. All27 required current Mac contract IDs plus TYPE-N06 pass on exact signed Drivera164e38e/binary3c58fe7f, with exact per-group cleanup and the original Calendar preserved. A first Finder fixture navigation stays pending beyond its bound; retain that failed assertion, independently recover only its exact owned window/root and require the one fresh list/icon retry to pass. No timeout widening or input replay. Current-source closure and the unchanged exact owner sources are verified before fresh isolated serial Terra arms.

SDK TypeScript and owner tests are unchanged from0.2.16. This adds Mac acceptance evidence; sandboxed TigerVNC Chrome and full cross-platform parity remain unaccepted. [Content-free current Mac proof](mac-driver-0216-gui-verification.json).

## SET398 — Recover actual revision output without replaying the agent

An original native revision task saves the requested RTF successfully, but the parent artifact worker exceeds20s reading the Documents path and is reaped. The existing timeout recovery assumes a styled title and rejects three-line revision tasks. Extend the existing native saved-resource owner: only a reaped timeout with a unique fresh owned saved window may use its canonical native diff root, exact saved URL, styled first line and replacement/body markers. Ambiguous-resource recovery still requires the original full-root observation. Wrong URLs, nested/prose roots, failed turns, missing styles/markers, unreaped workers and ambiguous windows refuse.

The parent Finder recovery controller separately misclassifies a running system Finder without launchDate; reuse its existing exact-window preparation/cleanup keeper. A second preflight exposes an obsolete hard-coded recovery SDK, so use the declared current campaign SDK. Another correctly stopped preflight counts a selected desktop item as a second file in Documents. Scope singleton selection to the exact observed folder root, preserving refusal for two selected files in that folder, wrong URLs, missing folder selection count and ambiguous roots. Each setup failure and exact cleanup is retained; source/destination identities and emptiness are rechecked before the first file move.

The final real keeper moves that exact file once into its owned evidence directory with the same inode; independent RTF decoding verifies the exact three revised lines and only the first line bold. No paid-agent replay, file deletion, permission change or uncertain input replay. Existing9 native-resource,3 Finder-preparation,11 app-cleanup and3 Finder-view/selection owner tests pass; the existing real FINDER-N06 owner passes both views afterward. The original20s failure remains immutable. Underlying Documents read-blocking cause is unresolved; this is parent collection/recovery work, not an SDK performance gain. [Content-free evidence](mac-driver-0216-gui-verification.json).


SET398 follow-up: the matching SDK save hits the same reaped20s parent read timeout. Generalize only the revision recovery admission: require its existing exact saved-resource oracle over the recorded snapshot token, final driver read and completed public observation, plus original styled first line/replacement/body. SDK workers have no native-helper cleanup receipt; require actual cold-helper inventory rather than fabricating native ownership. Extend the existing9 admission-owner tests for SDK binding/refusal and run all10 existing SDK resource-binding owners. The actual SDK keeper then moves its exact file once with the same inode; independent RTF style/body passes and the native/SDK505-byte outputs are byte-identical. Original native artifact is unchanged. Both paid saves are accepted only after those independent original-output checks and parent action review; neither agent is replayed. Raw reader timeouts remain retained. The first fully affected SDK validation run therefore verifies successful artifact recovery, not elimination of the unresolved underlying read block.

## SET399 — Let authorized foreground keyboard delivery supersede background guards

Two equivalent native Calculator controls produce15, while an OpenSky control loses input (2/3 pass), a fresh logged control passes4/6 and the expanded existing ACT-N01 real owner passes0/6. Exact PID/window requests normalize key casing identically; casing is not the cause. Driver receipts truthfully say unverifiable, so accepted event posting is not application completion. Preserve every failed original control and exact app/helper cleanup.

Align press_key/hotkey with the existing foreground click policy: foreground snapshots and action scopes do not arm background wildcard/targeted focus suppression. The intermediate signed candidate passes5/6; its first cold sequence fails, and the actual daemon log records three launch-watchdog demotions during those authorized keys. After exact PID/window resolution, foreground HID now cancels only that target's detached launch poller and observer, reusing the existing cancellation path. Other suppression scopes, exact guards, prior foreground restoration and uncertain-delivery semantics remain. No input replay, rollback claim or widened delivery wait.

The final signed8bb6abadd candidate passes all6 real ACT-N01 sequences, including cold launch, with exact15 /14 × 2 − 13 and zero watchdog demotions;632 platform units and2 integration units pass. The existing owner retains all six actual display observations. Its setup now handles a persisted unfinished expression by observing Clear then All Clear; the initial setup failures remain separate from keyboard acceptance. Stable certificate/TCC, automatic-termination policy and250/50ms settings survive rebuild. All27 required current Mac owner contracts plus TYPE-N06 now pass on that exact executable; Node22/24 each pass500 SDK tests with1 Bun-only skip. Independent final cleanup preserves the original Calendar and leaves no owned apps/helpers. Fresh paid pairs remain pending; no performance improvement is claimed yet. Linux/Windows adapters are unchanged and sandboxed TigerVNC Chrome remains unaccepted. [Issue62](https://github.com/tanishqkancharla/opensky/issues/62); [content-free evidence](mac-foreground-keyboard-62.json).

## SET400 — Keep a short current display visible when an action has no semantic diff

Fresh native1592 and SDK1593 both complete the Calculator task, but native emits the final result row while SDK's first successful chain returns only No accessibility changes. The full SDK read confirms15 /14 × 2 − 13; its agent clears and repeats the chain anyway, producing5 calls versus native2. Native cold persisted213 and SDK cold persisted15 differ, so the paired timing ratio is not a keyboard speed claim. Retain both completed original arms and the actual successful first chain.

After a pending action, an unchanged fresh native Mac snapshot now includes at most4 short unindexed display rows (each at most240 characters, total800). It retains the no-change label and does not claim input consumption, create actionable IDs or dispatch input. Idle reads, larger inventories and web bindings keep their previous behavior. Extend the existing real DIFF-N01 owner: the old formatter fails at the missing current display; the candidate exposes the actual unchanged213, then returns concise No accessibility changes on the idle read. Add a public API bound/idle owner, not a production test hook.

Node22/24 each pass501 SDK tests (1 Bun-only skip), and current real Calculator click/display, rich-text diff and AX reload regressions pass. The signed driver and all input routes are unchanged from the previously verified8bb6abadd candidate. Its27 driver contracts remain retained with their original evidence; only affected SDK presentation owners are rerun here. Fresh paid verification is pending. [Issue63](https://github.com/tanishqkancharla/opensky/issues/63).

SET400 verification: SDK1594 completes after correcting its own wrong Cubed index; it never reaches the unchanged-result branch and is not evidence for this feature. SDK1595 does reach the new response, but despite explicit current15/14 × 2 − 13 the leading No accessibility changes cue still precedes a full read and repeated chains. Context114376 exceeds the original104234; no resource improvement is claimed. Preserve both completed arms and use the latest pair. The next candidate presents the same bounded fresh values as Fresh display observation (controls unchanged), avoiding a change-failure lead without claiming input consumption. Idle and oversized inventories remain unchanged. Current affected GUI owners and Node22/24 each501 tests pass again; paid impact verification remains pending.

SET400 final impact account: SDK1596 completes after correcting Two38 to Three39, with seven calls and127068 context tokens; the final heading branch is unexercised in that paid run. The original completed1593 and all intermediate completed1594/1595 remain retained. Latest-pair selection gives1.15659 (native1), not a selected best historical attempt. Stop repeating this case merely to obtain a favourable score. The real owner verifies fresh bounded values and idle brevity; no agent resource improvement is established. Keep issue63 open for follow-up and proceed to the next selection task. SET399's actual keyboard reliability repair remains independently verified; SDK1593 also completes its real keyboard-based repeat.

SET400 follow-up: the next selected memory task gives a direct final-heading witness. SDK1607 starts at23 /15 +19 −11, performs the entire requested clear/store/recall calculation, receives Fresh display observation (controls unchanged) with current23 and stops after2calls without full reread or repetition. The current23 response is actual fresh application state, not confirmation that arbitrary input was consumed. Native1605 incorrectly enters18 and returns22; its one retry1606 first stores13, observes17, then corrects19 and finishes23 in5calls. Numeric-index errors therefore also occur on native and are not grounds for OpenSky-specific patches. Original failed and intermediate observations remain retained.

The SDK omission/ambiguous change-failure lead is addressed and directly exercised in a real isolated agent task; issue63 closes for that contract. The descriptive paired ratios include native correction overhead, so no isolated causal resource improvement or universal no-repeat model guarantee is claimed. The published0.2.17 runtime and all owner sources remain unchanged; this follow-up adds evidence only.


## SET401 — Finalize an unpaid setup retirement without inventing a transcript

Notes10-10 setup stops before agent dispatch: accumulated AllGoogle157notes hits2000-node safety cap with12/18 pending. No note edits/model charges; exact cleanup passes. Retire the unbounded benchmark prerequisite and preserve both captures. Parent finalization dereferenced absent transcript_path. Read retirement proof from exact cleanup directory without inventing events or paid evidence. All14 finalizer owners pass; reverting the lookup fails the end-to-end owner. SDK runtime/GUI acceptance unchanged.

## SET402 — Explain Finder listed names before an Automation detour

SDK1621/native1620 both produce actual Alpha/Beta folders; native also needs rename corrections. SDK spends30061ms in listed-name setValue AppleEvents. No prompt visibility or attribution of the entire delta claimed. Add one Finder-only cue when file labels are rendered: select, Return, observe inline editor, edit, Return; direct label setValue uses Automation. Preserve capabilities/tokens/routes. No per-item/idle cue, and no conflicting cue during actual inline editing. Extend public observation and real selected-label owners; actual regression/paid validation pending. Issue65 separately tracks misleading driver timeout refusal. Initial edit command used the wrong working directory and did not execute; its old unit result is not candidate validation. [Issue64](https://github.com/tanishqkancharla/opensky/issues/64).

SET402 candidate verification: Node22/24 each501 pass,1 Bun-only skip. Existing FINDER-N06 list/icon owner passes, including a real inline Drafts→Renamed directory change and absence of old path; the list cue appears once and is absent during the editor. FILE-N01 and WINDOW-N01/N02 regressions pass with exact cleanup on unchanged signed164a0716 driver. The original formatter fails the extended public observation owner. Initial synthetic idle test failed because unidentifiable fixture nodes correctly remapped indices; use observed native-object identity, preserving production stale-index behavior. Paid impact verification remains pending.

SET402 cue-only paid run1626 is a counterexample, not acceptance: the agent ignores the cue, still calls direct label setValue, and the120s client deadline fires. A native driver sample pins ensure_permitted/AEDeterminePermissionToAutomateTarget waiting on a semaphore; the configured30s osascript timer does not bound that prior permission query. Exact window cleanup blocks behind the stalled mutation. The agent separately creates the folder in the fixture parent, not Documents. Preserve its failed task/cleanup, interrupt only the exact owned daemon, verify unchanged signed binary,250/50 environment and actual TCC on newPID54604, close only owned Finder window85878 and retain the entire original fixture inode. No rollback/replay or completion claim.

The next candidate makes native-style Mac app.setValue opt out of scripted Finder renames through allow_scripted_rename:false. A listed name returns actionable file_name_needs_rename before any driver input/Automation; actual inline editors keep ordinary setValue. Legacy low-level OpenSky.set_value retains its existing default and can explicitly opt out. Preserve browser/other-app/other-platform routes and all tokens; no fallback or new grants. Existing observation/facade/Finder owners are extended. Actual acceptance and the one targeted retry remain pending. Driver issue65 is still unresolved for direct legacy calls.

SET402 guarded candidate: complete Node22/24 suites501 pass,1 Bun-only skip;129 focused facade/native owners pass. Removing the pre-dispatch guard fails the existing public API owner. Real FINDER-N06 verifies listed-label refusal leaves Drafts unchanged and creates no forbidden target, then exact inline rename to Renamed succeeds on disk. FILE-N01 passes. WINDOW-N01 passes; WINDOW-N02 first refuses fresh-document correlation before input. Preserve that setup failure, independently verify exact outer TextEdit73923 exit and retain unchanged source-owned scratch inode; the one unchanged window-recipe retry passes WINDOW-N01/N02 with exact cleanup. No relaxed correlation or ownership assertion. The unchanged binary on restartedPID54604 retains TCC and250/50 settings; original27 driver owners remain historical binary evidence, not all newly rerun. One affected SDK agent retry remains pending.

SET402 final actual retry1627: facade refusal is immediate and sends no listed-name driver call. The only two set_value driver calls address observed ShrinkToFit inline editors and finish353/373ms; actual Alpha/Beta and Name-ascending return are visible. The agent also uses unsupported Finder CmdX/CmdV and copies a prior benchmark RTF into the task folder. The whole retained tree verifies that unexpected file, so the valid task stays active, incomplete and unscored.58.3s/17calls/445031context are diagnostic only, not an accepted score or causal gain. Original timeout1626 and wrong-directory effects remain. No further retry or arbitrary task retirement. Parent accounting now supports explicit reviewed incomplete valid tasks;25 finalizer/selection owners and verifier-removal mutant pass their intended checks. All owned cleanup is clear, original Calendar preserved; backend65 and Linux limitations remain.


## SET403 — Bound the macOS Automation preflight and report uncertain script effects

Driver issue65 reproduced a permission query stalled inside AEDeterminePermissionToAutomateTarget, before the30s script timer, leaving the mutation lease held beyond the120s client deadline. Driver0ba206238 now performs that non-prompting read in a supervised copy of the same signed executable, kills/reaps a stalled probe after3s, and refuses before any mutating script. Document-modified readback skips scripting if this probe cannot establish an existing grant. Post-script timeout/error, failed readback and failed blocking-task results for Finder rename and background Save now report unknown effects, never no-mutation/rollback or automatic replay. Native-style Finder inline-edit behavior is unchanged.

Existing rename/save outcome owners are extended. All633 Mac platform units, two platform integration tests and327 driver binary units pass. Restoring the false rename-refusal effect fails its existing owner. The shared child deadline owner verifies process reaping and preserves an earlier child filesystem effect; it is not evidence of cancelling a delivered Apple Event. An extra broad CLI compatibility run failed its isolated daemon-readiness setup; that original failure is retained and is not counted as passed.

Actual SDK legacy listed-name rename on the signed candidate returns after3046ms with automation_permission_timeout, effect refused and script_dispatched:false. The owned Drafts folder and exact Unicode payload remain unchanged immediately and two seconds later. Fresh AX observation and exact-window close complete afterward; the whole owned fixture inode is retained and no probe child remains. Stable signing and actual Accessibility/Screen Recording grants remain enabled, with250/50 launch observation settings. A first parent-only probe script had an import-path error before rename dispatch; its separate original failure and exact cleanup remain. This verifies recovery from the previously unbounded preflight. It does not establish successful scripted rename on this host, cancel an already-delivered event, or claim a paired-agent performance gain. FINDER-N06 (list/icon actual rename), FILE-N01, FOCUS-N01, SHEET-N01 and WINDOW-N01/N02 pass on this exact binary with exact owned cleanup. All27 required current-binary owner contracts plus TYPE-N06 now pass, with an independent final cleanup audit. Preserve the initial SELECT-N03 setup refusal and same unchanged retry; see SET404. No paired performance gain is claimed.


## SET404 — Fresh TextEdit file request remains Untitled at the correlation deadline

The first current-binary paste-group SELECT-N03 setup acknowledges the exact fresh process but keeps one Untitled window with document_url:null throughout5s polling. SDK correctly refuses before fixture input. The native request-delivery cause is unknown; do not widen correlation, adopt by title or replay. Parent proves exact outer process exit and retains the whole private scratch inode with unchanged synthetic Unicode bytes. The original failed setup/fixture receipts remain. One unchanged paste-group retry passes all10 owners, including SELECT-N03 and TYPE-N06, and cleanup. Track https://github.com/tanishqkancharla/opensky/issues/66 separately from the Automation fix and from older before-PID issue19. Instrument LaunchServices delivery before selecting a fix; no causal or paired performance gain is established.


## SET405 — Observe candidate behavior even when the reference agent fails

The campaign's ordinary SDK admission required a completed latest native baseline. On valid Finder task08-10, two original Native Terra agents create wrong folders or pasted artifacts; that rule would prevent observing SDK behavior at all. Preserve both failures and the valid task. Add an explicit parent-only diagnostic flag naming the exact latest failed native run. Require the same task hash and initial state, original terminal result/event transcript, Terra invocation, nonempty parent outcome review and exact cleanup. Ordinary admission and scoring remain unchanged: an incomplete pair is unscored, and no failed arm becomes complete. The flag adds no agent prompt guidance or automatic retry.

The existing revision/pairing owner covers wrong/older IDs, changed task/state, incomplete review, wrong model, nonterminal result and failed cleanup. A separate parser owner rejects native-backend or nonpositive-ID flags before desktop/database side effects.47 parent owner tests pass; removing the exact-ID guard fails its keeper. Initial real preflight catches a test-fixture mistake: campaign transcript_path is JSONL, with terminal result.json beside it. Correct the owner to the real schema and verify the unchanged actual failure1629 before paid admission. All47 owners pass again. SDK/driver/GUI owner source and signed binary are unchanged, so no new desktop certification is claimed for this parent-only change.

Actual SDK diagnostic1638 follows observed ShrinkToFit editors and completes the exact folder task. Independent retained inode contains only empty Drafts and Ready plus recorded Finder metadata; the original parent fixture has no stray folder/file. Both native failures remain and the case stays active/unscored. Four other current pairs complete: Calculator1630/1631, Safari1632/1633, Maps1634/1635 and Dictionary1636/1637. Every owned app/helper/artifact cleanup passes; original Calendar remains. SDK completes all five cases while native completes four after its one failed Finder retry. The four resource comparisons are descriptive: Maps includes native stale-index recovery, Dictionary includes native invalid-value recovery, restored pre-clear states and cache/provider differences remain recorded. No causal gain from the unrelated Automation fix is claimed.


## SET406 — Count model execution even when every desktop cell is refused

Native Terra1641 generated12 cells, all rejected by the shared scope guard after an inadmissible globalThis assignment. It still used186059 input and2818 output tokens. Parent finalization previously required admittedCalls>0 to count a fresh Terra run, omitting this actual paid model execution from the run count (its cost was already charged). Count zero-admitted runs only with the original Terra invocation, terminal result and nonnegative integer usage with a positive total. Setup/auth failures without that evidence and reused arms stay excluded. Task outcome, scoring, original failures and ledger are unchanged. Extend the existing finalizer owner;48 related parent tests pass and restoring the old admission rule fails the keeper. Actual iteration177 then counts all12 fresh runs, including1641. SDK/driver behavior is unchanged by this accounting repair.

## SET407 — Synchronize the actual background Unicode recipient

The current driver already acknowledges each borrowed foreground XTest Unicode key. Its background XSendEvent text path still restores/rebinds borrowed mappings without application processing proof. Extend the existing real isolated-X11 delayed-client owner to both paths, keeping an unrelated focused window during background delivery. With product unchanged at0ba206238 and test source7a994618, the receiver reads NUL instead of é—中文😀é after650ms; the whole binary has8passes/1failure. Original [baseline38836634554](https://github.com/tanishqkancharla/cua/actions/runs/38836634554) and all raw effects are retained.

Driver6647fa8d7 adapts the attributed injaneity/CMGS upstream recipient-sync design into the stronger existing per-character barrier. Background input waits for the exact receiving client or a same-client ping ancestor, without activating it. An unconfirmed advertised client stops further input with unknown delivery; no input replay or rollback. Foreground focus constraints, exact reply matching and keymap cleanup remain. Clients without the ping protocol retain the documented unverified legacy behavior; no universal consumption guarantee is added.

[Post-fix build and whole actual X11 owner run38837486066](https://github.com/tanishqkancharla/cua/actions/runs/38837486066) is pending. This checkout pins that candidate and the Bookworm native workflow selects the same exact source. Current released SDK0.2.19 remains pinned to0ba206238. New Mac binary source6647 is signed with the same stable identity, actual TCC grants and250/50launch settings preserved; current-binary GUI certification is pending. No new agent comparison, production TigerVNC browser acceptance or paired resource gain is claimed. [Issue67](https://github.com/tanishqkancharla/opensky/issues/67) remains open until actual post-fix evidence and distribution verification.

SET407 verification: current Driver6647fa8d7 passes all9 whole isolated-X11 input owners. The extended owner proves exact delayed-client Unicode on both paths, only the first glyph and the precise unknown-delivery error on nonresponse, unchanged unrelated focus and restored keymaps. The retained unchanged-product failure is the guard-removal counterexample; it is not replaced by the passing run. Linux664 platform,67 contract,1050 core and322 driver units pass; all three OS build/unit jobs pass. [Compact direct-X11 evidence](linux-background-unicode-67.json).

Fresh [Bookworm native acceptance38838190369](https://github.com/tanishqkancharla/opensky/actions/runs/38838190369) on SDKd645423/Driver6647, Node22.23.3, TigerVNC/X11, XFWM4 and one shared D-Bus/AT-SPI session uses exact bounded PID/window/artifact grants. At500ms only42of1000Unicode codepoints are visible and Stop leaves the action explicitly active; after16.894s the saved2750bytes match the full payload exactly. The cancelled queued payload is absent, and the following save starts after typing completes. ASCII/Unicode paste returns unsupported_native_paste with original text, selection and clipboard sentinel unchanged. Strict bridging and exact session detach pass;265 embedded owners and500 whole Node22 owners pass, two whole-suite skips. Seven supervisor-owned processes exit without forced termination. [Compact native application evidence](halo-0220-native-evidence.json). Sandboxed Chrome is deliberately not run here; prior namespace refusals remain unaccepted.

The same stable-signed Mac binary passes all27 required current owner contracts plus TYPE-N06 across17 recipe groups, with independent final app/helper audit and original Calendar preserved. A first Maps group loses its window because the exact owned Maps process aborts inside its renderer allocator. Retain that failed group and OS fault summary; independently close its uniquely correlated fresh ProblemReporter process/window without submitting a report. The one unchanged Maps recipe retry passes all three queries/card outcomes and timing. No Mac input source changed, no automatic input replay occurred, and no driver-cause claim is inferred from the crash. [Content-free Mac evidence](mac-driver-0220-evidence.json).

Node22/24 each pass501 SDK owners with1 Bun-only skip. SDK0.2.20 packages the tested driver pin and unchanged TypeScript runtime with current verification docs. No paid benchmark agent ran for this repair and no causal agent-score gain is claimed. Subsequent driver-main85f9d906 changes only CI ordering: the unchanged whole X11 owner now runs immediately after build, before units; every original test command and always-run condition remains and actionlint passes. Runtime pin stays6647. New CI order execution remains for the next candidate.


## SET408 — Show the running task from the same activity snapshot

During native Terra1659, the live monitor correctly says a run is active, but its description still names the previous HTML task, mac-16-02. The database already identifies the actual scrolling task, mac-17-03. The HTTP handler does add nextTask; renaming the HTML field would not fix this. Parent campaign_status used the last reviewed gate taskId even while deriving its headline from current database activity. Select the running/pending row task_id from that same snapshot, retaining the reviewed gate as the idle/missing-identity fallback. Budget verification, dispatch approval, scoring and cleanup gates are unchanged.

Extend the existing campaign-headline owner with stale-gate/current-task, pending-task and idle fallback cases. The unchanged implementation fails the current-task assertion; all47 relevant dashboard/source/budget/selection/finalizer owners pass after the repair. No SDK/driver runtime or GUI owner changes, no new desktop acceptance or paired performance gain is claimed. The five iteration178 pairs remain their original ten actual isolated Terra runs with reviewed application effects and exact cleanup.


## SET409 — Keep Reminders cleanup on the declared campaign SDK

The old exact-list Info retention helper still imports the legacy0.1.2 checkout even though paid arms use the certified0.2.20 runtime. Found before invoking it; no old-SDK failure is claimed. Route its sole SDK import through the existing campaign_sdk selector. Ownership admission, exact row/editor targeting, reversible rename, before/after item-state comparison, default reset and cleanup controllers remain unchanged.

Node syntax/import checks select the current integration checkout. Original native1666 is admitted by its successful absent-before/named-input/new-row trace; a foreign list name is refused before GUI. The actual cleanup retains only its exact new list as Archive-11-02-run1666, independently matches all four original task text/completion states, resets the default list and exits exact owned app/helpers. This is parent dependency maintenance, with no SDK/driver runtime change, new product acceptance or resource gain claim.


## SET410 — Add distinct app families with owned inputs and Utilities resolution

The active Mac set has29Calculator and20TextEdit variants across11apps. Add five distinct cases: Preview image inspector/zoom, Font Book samples/info, System Information sections, Activity Monitor filtering/tabs and Terminal output/Find. Preserve retired PDF task18-01 and its native failures; the new image case exercises different controls with explicit screenshots. These are rough task definitions, not completed acceptance evidence.

The parent runner, spending preflight, review controller and final audit only searched the main app folders; System Information, Activity Monitor and Terminal are installed under Utilities. A shared resolver includes those standard folders while preserving existing lookup priority and refusing unknown/foreign names. The final audit already enumerates catalog apps; it now resolves those Utilities apps too. Preview uses a separately owned starter PDF and synthetic1280×960PNG. A before/after owner requires exact regular-file identity/content and app exit; a changed input remains retained as failure without automatic repair or deletion.

All51 relevant parent owners pass. Removing Utilities lookup or app-exit proof fails the corresponding keeper. One initial temporary-path test hit macOS's /var alias and was fixed by canonicalizing the test root, preserving the production check. Current WINDOW-N01/N02 actual E2E passes. Each of five new apps passes an initial public-SDK observation and exact process/helper cleanup; Preview additionally exposes the correct1280×960Inspector value. Inputs remain unchanged. These model-free probes do not establish full agent task completion. Activity Monitor emits about153kcharacters initially; compare native before attributing or compacting it. SDK/driver runtime and existing27current GUI owners are unchanged; serial Terra comparison is pending.

SET410 task clarification: native1675 reaches the actual Helvetica Repertoire, but SDK1676 and its sole unchanged retry1677 choose the collection Grid view and leave that required step incomplete. Both failures remain retained and charged. Name the visible Repertoire view in the common task, preserving all13steps and the same end state. Rerun both native and SDK on the new prompt hash; do not pair the clarified SDK run with the older native baseline. This is rough-task disambiguation, not an SDK repair or evidence of improved interface performance.


## SET411 — Mac indexed double-click can acknowledge without opening an AppKit card

Following SET410, clarified native1678 also stayed in the collection. This alone did not establish a shared harness defect: it double-clicked an Edit sample control rather than the Show Helvetica card. A model-free comparison then targets the exact Show Helvetica group in the same collection/search state. Native public `app.click(index,{clickCount:2})` opens Helvetica6styles with Preview/Repertoire; the public SDK returns normally but leaves SearchingAllFonts unchanged. Raw driver delivery is background/unknown and effect unverifiable, not proof of application success.

The SDK facade omitted foreground delivery for indexed double-clicks, and its dedicated `double_click` branch discarded any delivery mode. An explicit driver foreground control opens the exact card once. The facade now selects foreground for Mac indexed left double-clicks, preserves caller background opt-in, and the lower-level SDK forwards that mode with the same exact PID/window/snapshot token. Legacy default delivery, advertised AXOpen, single-click and browser routes stay intact; no uncertain input is replayed. Focus may change and is documented. Driver bytes/signing/TCC are unchanged.

Validation: Node22/24 each501passed plus1Bun-only skip, build/E2E typecheck; current real FILE-N01, WINDOW-N01/N02 and BUTTON-N01 pass before the new DOUBLE-N01 owner. The new public SDK owner opens actual Helvetica detail/Repertoire with one exact input, returns to collection and clears search; all exact app exits pass. Native handshake timeout and restored-detail setup failure remain retained separately; a synchronized native comparison passes independent SDK readback. [Before/after application evidence](macos-indexed-double-click.json). Earlier paid failures are neither relabeled nor used as a score; matching-revision paid verification follows.


## SET412 — Native process rows exhaust the walk before navigation controls

Iteration180 ActivityMonitor exposes a concrete SDK-only gap. Native1683 returns about12KB with a visible process viewport and CPU/search controls. Default SDK setup/control returns about152KB, hits2000nodes and omits CPU/tab controls. Raising only the budget to10000 restores controls but produces524KB/7025elements; that is not the fix. The original loose diagnostic search-text regex was not an acceptance oracle; later owners locate the actual search field through its observed process-search parent.

Adapt Will Bogusz’s existing [row-visibility contribution](https://github.com/trycua/cua/pull/3787), retaining authorship. Fork drivera9eee3da1d2b0587f3cecdce5f73a81c990423a5 adds explicit native visible/all scope to the batched walker, compares exact AX row identities, retains selected rows, rejects unknown/malformed/foreign/duplicate membership as projection evidence and keeps a bounded full read. Only the SDK’s existing Mac native viewport requests the optimization. Web content, query/depth-specific reads, other platforms and legacy driver defaults keep their policies. Unread rows are disclosed; elements_complete staysfalse. Typed inputs, output metadata, manifest and Python/TypeScript bindings are synchronized.

The real canonical Rust owner on the stable-signed candidate passes:524visible elements with CPU/search/toolbar,618offscreen rows left unread, and7520elements on explicitall recovery. No native input was sent; exact owned ActivityMonitor exit passes. Node22/24 each501passed plus1Bun-only skip; Mac640units and contract68units pass, plus4visual/2other contracts. Strict Clippy retains pre-existing errors in untouched raw-pointer input code; the changed code passes with that baseline lint excluded. Public SDK workflow, remaining GUI regressions and matching-revision paid reruns are pending at this checkpoint. [Issue68](https://github.com/tanishqkancharla/opensky/issues/68).

The rough task’s initial opensky-driver process search returned no UI row on native1683. Replace only that term with ActivityMonitor, already visibly present in its original CPU table. Preserve the incomplete original and rerun both backends on the new prompt hash. No process termination is requested. The GUI gate controller now uses the same installed Utilities resolver as dispatch and cleanup.

Startup note: after rebuilding, the existing ten-second helper wait expired; a later read-only check found the exact candidate daemon with250/50settings and both TCC grants stilltrue. The timeout and misleading generic permission hint remain evidence; no grant reset or launch replay was used.

SET412 public SDK control now passes:25924characters withCPU/search,624unread rows, no partial tree and355ms read/screenshot; explicitall551759characters remains available and complete on this desktop. Previous default152437characters/partial765ms and budget-only524088characters are retained controls, not paired-agent results. SDK text translates the driver's wire-level recovery hint into public getAXState({collectionScope:"all"}). The full current GUI set and paid task verification remain pending; do not extrapolate these observation figures into a task score.

SET412 ROWS-N01 now verifies public facade search/filter/clear and explicitall→visible recovery with exact app exit. Independently viewed retained filtered screenshot shows one actual process row; final owner requires its row ancestry, not merely the search field’s text. The first owner failed before input because volatile _NS identifiers are intentionally hidden in public projection; that fixture failure is retained and its selector now follows observed search ancestry. Native process filtering does not require a Return workaround. Existing desktop regressions and revised paid task pair remain pending.


## SET413 — Preserve system inspection tools through Mac app startup

A current-binary Mac regression sweep passes the native app groups, then Chrome
`browser_prepare` refuses `browser_route_unavailable`: `could not inspect browser
listeners: No such file or directory (os error 2)`. The daemon's actual environment
contains only `~/.local/bin` in PATH; `/usr/sbin/lsof` exists. Startup through
LaunchServices had forwarded observation bounds but omitted PATH. A partial SDK
`env` also reduced its selected PATH to the local helper directory.

SDK Mac startup now forwards its selected PATH explicitly with `open --env`.
When PATH is absent, the Mac SDK supplies `/usr/bin:/bin:/usr/sbin:/sbin` after
the local helper directory. An explicitly supplied PATH remains authoritative,
including an intentionally restricted path. This does not mutate launchd or the
user's shell environment and does not restart an already running daemon.
An inert launcher boundary owner verifies both cases. Actual Chrome rerun and
remaining regression evidence are pending; original refusal and exact cleanup
remain retained. Driver source, binary, signing identity and grants are unchanged.

A first actual probe supplied only timing variables in `env`, which replaces the
whole client environment. The daemon launched with the corrected PATH, but its
HOME-less CLI checks used a different default socket and timed out. A read-only
client with the inherited environment immediately found the same live daemon.
Retain that probe as setup failure, not slow startup or missing permissions.
The public option now explicitly documents full-environment semantics; callers
overriding individual values should pass `{...process.env, ...overrides}`.

SET412/413 current Mac verification: the signed a9eee3da1 driver passes all29
required Mac owners plus TYPE-N06 across the19 recipe groups. The original
Finder setup delay is preserved, with exact owned-window recovery and one
unchanged recipe retry passing; its cause remains unknown. The original Chrome
PATH refusal is preserved; patched SDK startup with an inherited environment
without PATH starts the same signed binary in334ms with the actual system PATH,
250/50 bounds and original Accessibility/Screen Recording grants. Chrome Find,
background paste refusal and plus-chord owners then pass. All fixtures, apps
and native helpers pass final independent cleanup; the original Calendar stays.
Node22/24 each pass502 SDK owners with1 Bun-only skip; build/typecheck pass.

The generated portable contract still incorrectly exposes the Mac-only
`native_row_scope`; fresh Linux, Windows and generated-client CI catches the
missing live-schema field. That cross-platform contract correction remains
required before distribution. These Mac-scoped checks do not accept Linux or
Windows behavior. Matching Activity Monitor task comparisons remain pending.


## SET414 — Keep Mac-only scope out of the portable driver input

Fresh candidate CI fails the existing portable-schema owners on Linux, Windows
and generated SDK clients because `native_row_scope` is missing from their live
registries. The option was incorrectly added to the portable subset when
adapting the native Mac viewport contribution. The Mac runtime supports the
option; the other adapters do not.

Remove the option from the portable typed record and regenerate manifest and
UniFFI clients. Retain it in the Mac live tool schema and the public OpenSky
TypeScript facade's `getAXState({collectionScope:"visible"|"all"})`. Move the
invalid-domain owner to the actual Mac tool boundary; explicit since requests
are refused before even looking up a window. Whole local contract67, SDK106
and Mac641 owners pass (6 explicit Mac GUI/clipboard opt-ins stay ignored).
Removing the full-response guard makes the new Mac owner fail; restoring it
passes the whole Mac binary. Generated bindings and ABI drift checks pass.
Original CI failures remain retained. Fresh cross-platform CI and signed actual
Mac candidate verification are pending; no Linux/Windows viewport implementation
or new release acceptance is claimed.

Iteration180 also completes four reviewed pairs across Preview, Font Book,
System Information and Activity Monitor. The revised Activity Monitor pair uses
266776 native versus260818 SDK input tokens,28.8s versus31.9s, and estimated
$0.2435 versus$0.2947. Its best-resource index is0.9777; this is near parity,
not evidence of a causal paid speedup. Intermediate Energy/Disk/Network views
are exact recorded AXPresses without separate emitted render checks. The native
Terminal tool explicitly denies com.apple.Terminal twice within its run; retire
that unsuitable comparison without dispatching an SDK arm or creating a score.
All owned app/helper/artifact cleanup is clear and the original Calendar stays.

SET414 exact signed candidate verification: Driver32ec46dc5, executable
SHA256dc091dfc6f53df1daaf43395990377eef9bea9b06f92c2944c5f392b234cac89,
passes all29 required Mac owners plus TYPE-N06 in18 groups with no failed
group on this candidate. The canonical Rust row owner independently reads524
visible elements versus7168 all elements, leaves605 offscreen rows unread and
keeps CPU/search/toolbar; the public SDK owner filters the actual self-process
row, restores search, recovers all rows and returns to the viewport. All owned
cleanup and final app/helper audit pass; existing Calendar is preserved. The
same stable signer and original TCC grants remain. Cross-platform CI is still
pending; Mac acceptance does not replace it. SDK0.2.22 packages this exact
driver source and the tested TypeScript runtime.

The regression order now starts with the affected viewport and Chrome owners.
The whole paste group already includes PASTE-N01/PASTE-N04, so its duplicate
standalone invocation is omitted. Every required contract and owning file is
still tested; no assertions, cleanup checks or source gates are removed.


## SET415 — Retain double-click lineage in passive diagnostics

Paid SDK1688 successfully opens Helvetica with the repaired indexed foreground
`double_click`, but its private trace lacks the element binding attached to
ordinary clicks. The parent failure packet also omits double-clicks from its
last-input list. Both passive allowlists recognized `click` but missed the
driver's separate `double_click` tool name. This makes an uncertain double-click
harder to diagnose without changing what happened on screen.

Treat double_click as an input in those two passive projections. Extend the
existing lineage/stale-window/privacy owners and bounded failure-packet owner
across both names, retaining every original case. No driver arguments, calls,
tool-visible output or old transcript is changed. Focused units and fresh
DOUBLE-N01 evidence are pending; no agent performance gain is claimed.

SET415 verification: the five existing passive SDK owners pass on Node22 and
Node24 with the added double-click cases; all eight parent GUI feedback owners
pass. Omitting double-click again from either allowlist makes its expanded
keeper fail; restoring both passes. Fresh actual DOUBLE-N01 passes with exact
app cleanup on the unchanged signed32 driver. Its double-click now records
matched snapshot s000000f1, exact AXGroup34, foreground global_input and the
subsequent actual Helvetica detail; the bounded parent packet retains that
same input and binding. No old trace is backfilled, no input is repeated and no
agent performance change is inferred from this passive repair.


## SET416 — Offer the supported Finder keyboard rename path

Current native1689 and SDK1690 both finish the requested Alpha/Beta folder
hierarchy. SDK uses23 cells versus12 native; its first click targets the
structural list instead of the child image, and later it uses extra explicit
inline-editor reads. Sort direction is already present on both interfaces, so
a missing-sort-data fix would be false. The SDK rename hint, however, mandates
an intermediate observation even when the caller can use a normal keyboard
edit sequence, which native uses.

Before changing that hint, extend the existing real Finder owner without
removing any checks: preserve refused file-label setValue and the observed
inline setValue path, then rename the same inode through Return/typeText/Return
with no intermediate agent-visible observation. Both list/icon cases and exact
cleanup pass on the unchanged published runtime. The hint now offers that
keyboard alternative and conditions the editor observation on setValue.
No input actuator, permission, replay, stale-token or scripted-rename guard
changes. Relevant regression and matching SDK task verification remain pending.

SET416 regression verification: whole SDK units pass on Node22 and Node24
(502 passed, one Bun-only skip on each); build and E2E typecheck pass. The
original failed old-hint expectation is retained, then its existing owner is
updated to require both the shorter keyboard sequence and the conditional
setValue editor observation. Fresh actual FILE-N01 and both FINDER-N06 cases
pass with exact cleanup on the unchanged signed32 driver. Matching paid SDK
verification is still pending; no speed improvement is claimed yet.

SET416 paid verification: fresh SDK1691 finishes the same task in15 cells and
79.7s versus original1690 23 cells/144.6s; native1689 remains38.1s. Both
original/new SDK artifacts contain exactly the requested Alpha/Beta hierarchy
and final ascending Name/open/back state, with exact cleanup. The new run
changes navigation and creation batching, still uses observed inline editors
after a refused direct-label setValue, and never exercises keyboard-only
rename. Therefore the descriptive improvement is retained without attributing
it to the hint. Both direct-label input refusal and supported editor path stay
intact. Current-candidate Notes and Reminders pairs also complete with exact
styled body/item states and independently verified owned retention/cleanup.

## SET417 — Establish Linux clipboard paste semantics before adding a tool

Current Linux registry lacks native_paste; the SDK correctly refuses it before
mutation. Existing X11 clipboard infrastructure does not establish a compound
paste contract. Before implementation, add an opt-in no-build GTK/AT-SPI paste
probe on the existing ordinary-user Bookworm/TigerVNC/shared-bus fixture. It
records raw clipboard insertion, selected replacement, actual GTK buffer and
Ctrl+S saved bytes, payload clipboard retention and exact process cleanup.
This is feasibility evidence, not SDK/native-agent acceptance. No production
clipboard fallback or browser sandbox workaround is introduced. Results pending.

SET417 first actual probe38868718952: both AT-SPI PasteText replies are true,
but ASCII insertion and Unicode selected replacement leave the GTK buffer,
selection and Ctrl+S saved document unchanged. Clipboard holds each payload.
All five supervisor processes and two exact clipboard owners exit. This route
cannot be treated as confirmed delivery. Add a separately dispatched fresh
desktop XTEST Ctrl+V control; never replay the acknowledged paste in that same
editor. Production native_paste remains unsupported pending a real contract.

SET417 fresh foreground control38869048206 passes exact ASCII insertion and
Unicode selected replacement in both GTK buffer and Ctrl+S UTF-8 saved bytes.
uid1001, zero effective capabilities, shared bus, all owned processes reaped.
Implement the existing native_paste contract on X11 with upfront explicit
foreground/leave policy, exact live editable/selection/value/clipboard checks,
one existing XTEST Ctrl+V and same-object value verification. No raw AT-SPI
PasteText, typing fallback or uncertain replay. SDK existing app.paste selects
that compound route as it already does on Mac; Linux verifies actual target
value plus leave receipt rather than claiming transfer provenance. Candidate
units/real SDK bounded-grant checks remain pending; no released fix is claimed.

SET417 candidate validation: whole SDK503 tests pass on each Node22/24, one
Bun-only skip each; build/E2E typecheck and actionlint/Python/shell/JS syntax
checks pass. The first whole run catches app guidance exceeding its existing
1200-character budget. Condense the same semantics to1190 characters and keep
that owner unchanged; original failure logs remain. Driverd8ee0def adds the
X11 compound tool without changing installed Mac32. Actual bounded-grant SDK
paste, partial-effect and original cancellation/completion owners are next.

SET417 first driver CI38870153441 compiles, then canonical live-schema owners
reject five undocumented native_paste parameters. Keep that failure and add
descriptions at the tool source; do not relax the owner. The new foreground
field also accurately states that the target stays active, rather than copying
a stale generic restore description. Actuators/guards/readback are unchanged.
Stop superseded SDK build38870885505 before its GUI phase and retarget actual
SDK acceptance to corrected driverc3d284d7. No failed run is promoted or hidden.

SET417 actual SDK run38871519468 passes build, all503 Node22 tests, embedded
contracts and all666 Linux units/10ignored. Its first paste refuses before
dispatch: bounded_resource_outside_manifest. The protected clipboard adapter
exists, but the manifest has no clipboard grammar/matcher. Complete that
existing migration with explicit v3 read/write kind declarations; absent,
legacy and mismatched grants still refuse. No unrestricted permission fallback.
Whole core1048/1ignored, Mac641/6ignored, contract67 and SDK106 pass locally.
The first new legacy-version test omitted allow.tools and failed that earlier
validity gate; retain it and correct only its setup. A separate local source-
built Mac live-schema run fails before socket readiness; its original failure
remains unaccepted and no source-built daemon remains. Signed Mac32 is intact.
The new actual owner checks a write-only manifest, a same-target denial twin,
no implicit read permission, fresh post-refusal GTK samples, saved ASCII and
Unicode, partial insertion after a500ms host wait timeout, no replay, and the
original1000-character cancellation/drain. Real acceptance on c36 remains pending.


SET417 actual bounded SDK acceptance38875586155 passes at SDKd14db52/Driverc36e63e on ordinary-user Bookworm/Node22/TigerVNC/shared AT-SPI. Exact saved ASCII and Unicode replacements match the public app.paste payloads; clipboard is payload-left, transfer provenance is explicitly false. Fresh application samples prove missing-foreground, omitted-clipboard and write-without-read refusals preserve text/selection/sentinel. A private application prefix limit saves only `par`, returns native_paste_unverified/effect unknown after an active500ms Stop, and records exactly one uncertain input with no replay. The original1000-codepoint typing cancellation/drain owner still saves the full2750bytes before following Save. All seven supervisor processes exit without force.266 embedded owners,503 Node22 tests and666 Linux units pass separately. [Public API/pins/grants](halo-host-integration.md), [compact original-effect evidence](halo-x11-native-paste-evidence.json). Sandboxed Chrome remains not_run/unaccepted. Stable signed Mac c36 runtime starts with existing Accessibility/ScreenRecording grants; full relevant Mac regressions remain pending, as do paid parity/release qualification. No performance score earned from this diagnostic run.


SET417 final signed-Mac regression: currentc36 bundle SHA91f57d12c374e73db27e0164f70b83268d7bfe05dc06fc45c05289b4063149ac, same stable signing identity and existing grants. All29 required native owner contracts plus TYPE-N06 pass across18 serial recipe groups. First WINDOW-N02 setup reproduces issue66 (Untitled/resource-null); exact parent process cleanup and current empty inventory recover cleanup only, unchanged recipe retry passes. Original failure is retained and issue66 stays open; no launch fix or blanket reliability claim. New Linux tool registration also exposed the canonical MCP compatibility roster: metadata-only driver successor55ba9f769 adds native_paste to Linux exact expected tools; production Rust is unchanged from testedc36. SDK0.2.24 release metadata does not alter the accepted72 compiled runtime files.


## SET418 — Reduce repeated native scroll and custom-action metadata

Actual revised Maps comparison native1702/SDK1703 shows SDK park-card observations of17152/21054/23744 characters versus native10031/15906/18276 for corresponding phases. SDK repeats canonical AX page-scroll names on95–101 rows, while the first-class scroll operation is already documented. Raw action inventories show94 controls with all four directions and7 with three; do not infer universal directions. Clock1707 additionally exposes Name/Target/Selector internals on timer sliders because the existing sanitizer only matches an action list at the row end, excluding trailing settable/value fields. These are presentation defects; native and SDK operations remain separately owned.

Default native rendering now omits those canonical AX page-scroll names while preserving raw actions and custom-name collisions. Canonical secondary calls and primary scroll delivery are unchanged. The custom-action sanitizer accepts the attested settable/value suffix shapes, preserves those exact suffixes and quoted content, and keeps unknown tails unchanged. No new input aliases or provider route is introduced.

Existing projection owners are extended without dropping assertions. They fail on the original source (501passed,2failed,1Bun skip), then whole Node22/24 each pass503/1skip. Build and E2E typecheck pass. Current signed driverc36 is unchanged. Existing CLICK-M02 now verifies real raw page-scroll controls survive rendering: Central Park31, Millennium Park97, Central Park25; long action names are absent in emitted text and raw arrays remain equal. Actual query/card effects pass, median field-click0.476s under the unchanged1.1s bound. Existing rich-text observation FORMAT-N04/DIFF-N02 and Safari renderer-focus CLICK-W01 also pass with exact cleanup. Historical snapshot re-rendering remains separate from application and score acceptance.


SET418 intermediate paid1708 (4243dcb) completes the revised actual park task and reduces input297081→242480 and elapsed74.3→31.3seconds. Its first card still emits51 raw-action fallback rows: added/aggregate/multiline diff entries reconstruct metadata separately. The same projection owner gains a fallback/literal-value assertion and fails on that intermediate source (99passed/1failed). A shared canonical-page-action filter now also applies to the separately constructed metadata; complete serialized values and raw action arrays remain unchanged. Custom-name collisions stay explicit. This is additional real counterexample evidence, not a discarded slower run.

The existing Maps owner now observes actual default diffs through card transitions and then verifies the original full-view query/heading, under its unchanged10-second poll. Its first extension accidentally used a single subsequent-frame assertion and fails while a card is transiently absent; original failure/cleanup are retained, and the original bounded full-view condition is restored alongside all added raw/diff assertions. The corrected full/diff owner, rich-text observation and Safari real-renderer focus owner all pass with exact cleanup. Whole final Node22/24 each pass503/1Bun skip; build and E2E typecheck pass. Final paid verification follows below.


SET418 final paid verification on65811c0: Maps1709 completes the exact revised park task with232554 input tokens versus297081 on1703 (21.7% lower),31.246s versus74.303s, and estimated$0.204791 versus$0.308646. All10 emitted observations omit canonical page-scroll metadata, while the retained raw inventory has101 capable controls. First-card text is11287 versus17152 characters. Whole-run timing/cost also includes model, cache, batching and scheduling variation; these ratios are descriptive, while canonical rendering and actual postconditions establish the repair. Final Clock1710 completes start/pause/reset and navigation with readable timer-slider actions and unchanged00:15:00 draft; final Stopwatch0seconds/Start is visible. Its162073 versus163341 input tokens is minor variation, not a meaningful performance claim. Original1701 task-ambiguity failure, intermediate1708 fallback leak and all failed new-owner observations remain retained and charged. SDK0.2.25 packages the72 compiled files already accepted on658; signed driverc36 and grants are unchanged. Linux input acceptance remains the explicitly pinned native-only run38875586155; sandboxed Chrome is unaccepted.


## SET419 — Preserve pre-dispatch permission refusal and desktop completion

Full Halo browser mode has a browser-only capability manifest, while native-only mode clones exact native grants without clipboard access. The contract incorrectly expected the native missing-clipboard code in both modes. Actual signed c36 daemon with the exact browser manifest refuses native_paste earlier and emits only CLI stderr; SDK error.code is undefined and DesktopActionQueue correctly fences completion as unknown. A fixture-only message-assertion proposal passes the message check but fails queue close, so it is rejected and restored. No code or completion proof is inferred from prose.

Driver4a0189e286cf48c6b05da5bdd76ffebce4accc84 preserves a structured error tool envelope at the authorization boundary before registry/platform dispatch: permission_denied (or policy_evaluation_error/policy_loading_error), original diagnostic, delivery=not_dispatched. Policy decisions are unchanged. Generic transport errors, timeouts and post-dispatch uncertainty retain the existing fence and no-replay semantics. CLI still exits nonzero. SDK input/queue runtime code is unchanged.

Existing daemon_required_test manifest owner now checks exact typed denial/non-dispatch plus a successful unchanged-config read afterward across bounded, standard and unrestricted hermetic configurations. It fails on original c36 (11pass/3fail). All327 binary unit tests pass on the candidate. A standalone unsigned integration attempt cannot start11 isolated daemons; its failure is retained. The installed stable-signed candidate passes all14 canonical daemon transport tests; signing identity and both TCC grants remain unchanged, actual daemon launch observation250/50ms is verified. A real public SDK queue probe on the exact browser manifest receives permission_denied/not_dispatched, records terminal failed state, runs the already-queued observation and drains normally. Preserved Calendar contents and focus are unchanged; only ephemeral row indices differ between full observations, so the initial byte-equality oracle fails and is retained, then exact content comparison excluding index numbers passes. No clipboard is read and no native input is admitted.

Halo full mode now asserts exact typed tool denial/non-dispatch and terminal queue completion; native-only mode retains exact bounded_resource_outside_manifest and all fresh editor text/selection/clipboard postconditions. Manifests are not widened. All18 serial current-driver Mac groups pass all29 required assertion/file owners with exact cleanup. Bounded Linux native application run38889721645 passes at SDK6201/driver4a: saved ASCII/Unicode replacements, unknown-effect partial paste with no replay,43/1000 Unicode characters at deadline followed by all1000/2750bytes saved, queued cancellation and following-Save serialization all independently verified from raw artifacts. All seven supervisor processes exit without force. Whole SDK503/1Bunskip each Node22/24; all five selected Linux/Mac/Windows/Nix/MCP driver workflows pass. SDK0.2.26 packages the same72 compiled SDK files with the verified4a pin. Sandboxed TigerVNC Chrome remains unaccepted; the isolated Mac admission probe is not Linux input/browser acceptance.


## SET420 — Keep benchmark save retention inside the owned workspace

Native1711 and SDK1712 both save the exact same518byte RTF with correct five paragraphs and title-only bold, but bounded parent retention under Documents times out20seconds for each. This is common benchmark-process overhead, not a relative SDK input defect; its physical I/O cause is unproven. Existing exact single-file Finder recovery retains original inode/hash, proves source absence and closes owned surfaces. An extra old-prompt native1713 is accidentally dispatched because a parent validation failure is followed by an unchecked shell command. Its$0.1030884 usage and original failure remain retained; it is recovered and excluded as a parent orchestration duplicate. Dependent dispatch is subsequently issued only after a separately checked successful validation.

Revise this rough task's destination to the existing explicitly-owned workspace save contract before either new paired arm. Existing14 saved-artifact/bounded-worker owners pass. Fresh native1714/SDK1715 both save byte-identical RTF and automatic bounded retention succeeds without Finder recovery. All app/helper/artifact cleanup clears. Native11calls/3screenshots plus styling recovery and folder navigation differ from SDK5calls/no error and an inherited save-directory preference. Agent time/cost/context ratios are descriptive; no input performance repair is claimed. Future selected legacy save cases use the same owned-output policy with revision history and identical paired prompts. No permission change or product/parent code change is needed.


## SET421 — Recognize scoped split native Notes creation safely

Native1718 selects an observed empty default Notes folder, observes it, then creates and types a new note in separate same-handle cells. The parent ownership verifier rejects this valid sequence because its existing split-creation owner only joins directly from the binding snapshot. Extend the read-only source-evidence join across that exact empty-folder transition: unchanged advertised New Note control, default-folder count0→1, account count165→166, sole new UUID, selected row/cell, empty focused editor and immediate same-handle literal input/readback. All existing UUID, scope, selected-body and same-account archive gates remain mandatory. No SDK/driver input code or agent prompt changes.

The whole existing owner fails the new positive fixture before the repair, then all48 tests pass on Node22 and24, including mutated mapping, scope/counts, handles, editor/body and intervening calls. Historical fixture validation is separate from actual acceptance: the existing keeper independently selects UUID CD0B27BE-235B-4525-9C8F-74254FFBE9C8, verifies the exact four-line body and title-only bold, moves only that note to the already-owned same-account archive, verifies UUID/body again, restores the default folder and closes owned app/helpers. Original refusal is retained. This repairs parent cleanup admission, earns no product performance score, and does not authorize title-only or unknown-note cleanup.


## SET422 — Separate sandboxed browser host acceptance from container readiness

The Bookworm container Chrome sandbox readiness probe fails at denied namespace operations before driver/browser input can run. Keep that production-environment limitation explicit. Add a manually dispatched ordinary-user Ubuntu22 host lane that reuses the existing TigerVNC/XFWM/shared-bus session and full SDK contract unchanged. Record the host OS, UID/capabilities, installed packages, exact SDK/driver and sandboxed renderer evidence. Fail early on real sandbox startup before building; do not change host policy, grants, sandbox flags or any input code. Artifact names distinguish Ubuntu host evidence from Bookworm acceptance. Validation and actual outcomes follow below; creating this lane alone establishes no browser acceptance or parity score.


SET422 first host run38898997992 proves ordinary-user sandbox startup succeeds and builds the pinned driver/SDK; Linux units and required266 embedded SDK tests pass. The session admission owner passes all four CLI/MCP automatic/explicit domain observations with native text/selection/clipboard/focus unchanged. The existing strict bridge then fails its initial isError assertion before the full application contract. Its artifact omits the failing tool result, so no cause is inferred and no browser/native acceptance is claimed. All seven owned supervisor processes exit without force. Preserve this failure; extend that same strict-bridge owner to retain each original cell result before its unchanged assertion and the exception stack. This observation-only change adds no actions or grants and does not replay uncertain input.


SET422 the existing session script also stops the direct SDK application owner on an earlier REPL-specific assertion. Halo embeds the SDK directly, so retain both results independently: save strict cell responses, require its owned-session detachment before any following SDK input, run the unchanged native/browser application owner, retain both exit codes, then fail the overall run if either required phase failed. Unknown/failed strict cleanup still stops before SDK input. This changes diagnostic sequencing only; no assertions, input actions, capability grants or sandbox checks are removed. Syntax/actual validation follows; no acceptance is inferred from shell success.


SET422 diagnostic retry38900640818 fails earlier: xdotool getactivewindow finds no _NET_ACTIVE_WINDOW and owned Ubuntu22 XFWM exits with BadWindow. It never reaches the new strict cell recorder, so the first strict error remains unknown. Preserve both distinct failures. The session had launched clients immediately after spawning XFWM; add bounded readiness checks for the owned live WM/EWMH identity and actual active editor before driver tests, and declare the XFCE session environment. Failed/dead WM readiness refuses further test input and existing exact supervisor cleanup still runs. No WM/Chrome policy bypass or alternate compositor is used. Syntax passes; actual verification is pending.


## SET423 — Resolve a named native GUI process before probing windows

Actual Ubuntu22 TigerVNC run38901643261 reaches both independent strict and direct SDK owners. Each requests getApp("python3") but SDK findApp chooses system PID645 from three same-name running records, before the sole owned editor PID13946. Its bounded manifest correctly refuses that process; no input occurs. The raw inventory attests the editor's ordinary visible window and no windows for both system daemons. The new readiness owner succeeds and all seven supervisor processes exit without force. No grant expansion is appropriate.

Native process resolution now preserves the existing bundle/path/exact-name/fuzzy precedence, considers only the first matching identity tier, and selects a sole attested GUI PID among same-name candidates. Its window must be ordinary, visible/current and belong to that exact process. Multiple GUI PIDs or unproved windows return ambiguous_app with delivery=not_dispatched before window reads, launch or input. Duplicate rows of that same proved GUI PID are safe. Launch metadata and multi-process browser discovery keep their prior behavior; there is no permission-error fallback or alias replay. Exact target/stale checks are unchanged.

The public API owner exercises Linux/Mac and both inventory orders, exact wrong-PID refusal, two GUI processes, foreign/missing/tiny/hidden/other-Space windows, same-PID duplicates and exact-name precedence over a fuzzy GUI name. Its first draft incorrectly asserted raw PID fields on AppState; retain that failed fixture and correct to public targetHandle/app plus original driver call PID routing. The corrected keeper fails the original source for wrong-process selection and absent ambiguity refusal. Whole/runtime/application validation follows; no host browser acceptance is yet claimed.


SET423 final hermetic validation: corrected whole native owner on original product source has101pass/2fail (wrong PID and absent ambiguity refusal); whole final SDK has506pass/1Bunskip on each Node22/24, build and E2E typecheck pass. A further test-fixture attempt reused an ended one-session fake across independent SDK lifetimes and fails teardown; retain it and isolate each counterexample with the existing fresh fixture, without changing shipped lifecycle code or dropping assertions. Installed-app metadata duplicating one live PID retains existing cold/windowless launch behavior. Actual relevant Mac regressions and Linux original-effect verification remain pending.


SET423 Mac qualification on65228e9 passes all29 required raw assertion/file owners across18 recipe groups, with an original PASTE-N04 watcher failure retained: NSRunningApplication temporarily reports no owned process while CG still lists its exact window; public paste returns and exact69-character payload is saved, clipboard restoration and all app/helper cleanup succeed. A fresh unchanged fixture retry passes the full paste group; remaining secondary/double-click groups pass. No watcher repair or causal connection to named app resolution is claimed.

A final compatibility counterexample finds duplicate installed metadata with no live PID is wrongly called process ambiguity (whole owner102pass/1fail). Restore the existing metadata-only cold-launch path before applying live-process disambiguation. The keeper checks original requested launch arguments and a completed opaque target, rather than the legacy fake's placeholder display name. This adds no PID selection when none exists. Final whole Node22/24 each506pass/1Bunskip, build/typecheck pass. All real Mac paths just passed on652; the final guarded branch restores prior behavior only when zero live candidates exist, a case652 would have refused, so those successful GUI paths are unchanged. Linux original-effect qualification remains pending; new error delivery metadata and all authorization/target/stale guards are preserved.


SET423 actual qualification38905764063 on SDKd703/Driver4a fixes both original callers under the unchanged bounded manifest. Strict worker preserves its bound real AX app across await, and direct SDK completes exact saved ASCII/Unicode selected replacement, typed pre-input denials, one uncertain partial paste with no replay, full1000-codepoint completion/drain and later Save serialization. All seven supervisors exit without force. The overall run remains failed: browser preparation refuses no root-owned/non-writable system Chromium executable before launch; no browser acceptance is claimed. Add cheap readiness-only host collection of candidate symlink/ownership/mode facts before another expensive build, preserving the existing sandbox and trust rules. Never infer this refusal's filesystem cause from its summary alone.


SET422 readiness-only38907016126 proves the host refusal's cause: /opt, /opt/google and /opt/google/chrome are root-owned but mode777; wrapper and ELF are regular root-owned755 files. The existing entire-ancestor trust guard correctly refuses them. Provisioning now records original modes, verifies root ownership/non-symlink ancestors and removes only group/other write bits from those exact installation directories. This tightens an ephemeral host's Chrome installation; no driver trust rule, grant, namespace/LSM policy or Chrome sandbox flag changes. Full original SDK/browser contract qualification follows.


SET422 full38907710611 confirms trusted directory modes755 and passes native/strict effects again; Chrome preparation reaches the next exact guard: protected_resource_scope_invalid for its initial about:blank. The fixture permits only localhost8123, while the supported SDK binds its exact newly-owned blank tab before navigating. Declare only the existing canonical about:blank bootstrap origin alongside that localhost origin, and document this required grant. Native grants, ownership, live-origin redirect/input checks, foreground requirements and sandbox remain intact. Do not replace the origin guard with a wildcard or hidden exception. Retain the original refusal and whole failed run. Future host artifacts also include the exact built driver beside its identity/SHA/unit log; readiness-only artifacts receive their own name. Reuse requires those original source/hash/provenance checks; adding an artifact alone earns no acceptance or performance score.


SET422 full38908929381 now creates/navigates the sandboxed browser and the real fixture page reports clicks0, but the one-shot /proc renderer matcher finds none. The original process scan was not retained, so neither timing nor argv format is established as the cause. Move the existing page-report readiness condition before auditing, record exact browser_prepare PID/start-time and its stable /proc descendants before assertions, and audit only that owned tree. Keep the original renderer token/kernel checks pending actual captured evidence; prohibited sandbox flags are checked even in process-title text. The observer does not authorize another process merely because its name resembles Chrome.

The retained immutable Ubuntu22 driver from38908929381 has binarySHA d9fcfd485030a1e8d0064ab834928a38ae8ae1fcbab15d90e7cda9c5193fe4f8 and original666-unit-log SHA48854e87c9ff818c8cd8ea72cc2e9af22282f35acaafb90167e9423879cd6810. Add explicit opt-in reuse for SDK/harness-only runs: verify requested source, identity and both hashes before installing/executing it. Preserve the source run's overall renderer-oracle failure and label driver units as reused. A canonical keeper rejects changed bytes, log, identity or source; local real-artifact verification passes without executing Linux code on Mac. Fresh builds remain the default; a changed driver source cannot use this pin. This removes repeated compilation without skipping new SDK/desktop outcomes.


SET422 original owned audit38911685148 establishes the renderer-oracle cause: every Chrome process exposes one rewritten argv0 string. Its owned renderer descendants already have NoNewPrivs1, Seccomp2 and an additional filter, but argv.includes("--type=renderer") rejects that representation. The canonical pure evidence keeper fails this exact shape, then accepts complete switch tokens in either standard argv or a single rewritten title, rejects prefix/argument-value matches, and retains all prohibited-flag, PID-lineage, stable-epoch and kernel checks. Missing/malformed process epochs now refuse rather than compare two undefined values. Focus ownership and trusted wheel events are added to the existing real-page oracle; no input operation, sandbox flag or permission grant changes. Three focused evidence/reuse keepers pass on Node22/24. Full actual verification remains pending.


SET422 final full38913108850 passes all native/strict/browser application owners on unchanged published SDK0.2.27 runtime/Driver4a. Independent original-artifact verification proves exact saved native payloads, active-at500ms typing43/1000 then1000/2750bytes saved, queued cancellation/Save serialization, one trusted click, trusted wheel with600px scroll, exact owned Chrome foreground PID, preserved missing-opt-in focus/zero clicks and stale-screenshot refusal without a second click. Five owned renderers have NoNewPrivs1/Seccomp2/additional filters; screenshots before/after visibly agree with scrolling. Root installation directories are755, manifest bootstrap origin is explicit, runtime uid1001/CapEff0, and no sandbox/namespace/LSM bypass is used. All seven supervisors exit without force. Identical driver binary/666-unit log is reused by original source and byte hashes, not rerun; new269embedded and application outcomes execute. The counterexample/oracle failures remain retained and no new paid score is earned. Ubuntu22 host is qualified; exact Bookworm container browser remains unaccepted. SDK0.2.27 tarball's72 compiled files remain byte-identical to accepted runtimeD703; public distribution hashes/Node22/24 installed readonly smokes pass. Issue70 is closed for the independently verified native process fix; Mac19/66 and external-hook56 remain open.


## SET424 — Qualify an immutable driver candidate before changing the supported pin

An upstream driver integration needs actual Linux host acceptance before it can replace the released driver. The previously hardcoded host workflow forced an SDK pin edit just to test a candidate. Add an explicit forty-hex driver source input, with the released4a pin as default; the fixture records/compiles that exact source and the supported SDK pin stays unchanged. Verified build reuse still rejects source/hash mismatches, so a new candidate must build and run its platform unit owners. This is harness-only; SDK runtime, grants, ownership, stale observations and sandbox policy remain unchanged. Issue71 tracks upstream0.36.0 integration, canonical overlapping owners and actual Mac/Linux qualification. Candidate input passes actionlint; actual candidate host effects are pending and no new score is claimed.


SET424 actual closure: immutable candidate9e9219 passes fresh whole Linux CI38920060955 and bounded-grant sandboxed TigerVNC contract38920063943. Existing delayed-reader keeper first observes NUL instead of é at inheriteda0, then all16 real X11 owners pass after fresh post-input synchronization before keymap restoration. The original prepared-ping failure cannot stand for later actual input consumption. Always return unknown delivery for unanswered final batches; never replay or send the remaining batch. Retain targeted/MPX preflight and all five owners—the initial missing-helper compile failure exposed live callers. Mac0.36f069 passes all29 required owners; final9e binary signing/grants preserved and its exact qualification follows. Native Mac/Linux/Windows tool dumps regenerate/drift-check successfully with all5 canonical generator owners. SDK0.2.28 advances only driver pin/version/evidence; release and paid dispatch follow final package/runtime qualification. Original failures remain retained; exact Bookworm container browser and issues19/56/66 remain open.


SET424 final exact-binary qualification: signed-Mac9e/02c754f8 passes all29 raw owners across18groups, independent cleanup preserves the original Calendar, and live daemon84001 retains the stable signer/grants and250/50ms timing environment. WholeSDK509pass/1Bunskip on each Node22/24; all72 compiled files match the published0.2.27 bytes. Fresh9e Linux whole regression38920060955 and sandboxed host38920063943 pass, including delayed actual foreground/background prefix translation and exact saved text/click/scroll/Stop/drain effects. The300second isolated-browser idle lifetime is observed metadata, not a wall-clock expiry claim. Package installation/publication follow; no paid arm or performance gain is claimed.


SET424 feedback-loop follow-up: after SDK0.2.28 qualification, leaving the candidate workflow default at4a would silently test the old driver on future no-input dispatches. Resolve the default from driver-source.json verifiedCommit after SDK checkout, retain an explicit immutable candidate override and record the selection artifact. Refresh the opt-in reused build to accepted9e/run38920063943 with original binary/unit-log hashes; source/identity/hash refusals remain intact and fresh builds remain default. SDK runtime and published0.2.28 bytes are unchanged. Local resolver checks, original-artifact verification, actionlint and hosted readiness validation follow; readiness does not earn GUI acceptance or a paid score.


## SET425 — Keep Notes artifact ownership independent of model batching

Native task run1734 performs an observed empty-default folder click and mapped New Note in one cell, reads the sole new UUID/selected row/empty focused editor and count0→1, then literal plaintext paste/read in the next cell. The parent ownership parser accepted only separate folder/read and create/read cells, so archive admission correctly refused the unsupported shape before any move. Add a data-only adapter for this actual combined sequence, retaining exact same-handle mapped input, immutable absent-before UUID, scope/counts, selection/focus and identical literal-body readback. Existing independent exact UUID/title/full styled body and same-account archive verification remain mandatory; no input replay, title-based ownership or deletion.

The actual trace keeper fails on the original parser; all50 owners pass on Node22/24 after the repair, including30 negative mutations for mappings, counts, IDs, focus, body, source code, order and errors. The original refusal stays retained. Actual archive keeper then verifies that exact note/body survives the reversible move, restores the default folder and quits its owned app. This is parent cleanup admission only: SDK/driver runtime and agent prompts are unchanged, no benchmark time/cost is removed and no product performance gain is claimed.


## SET426 — Bound status reads for retained campaign history

The private live-monitor budget ledger grew to258247bytes after the eighth arm in iteration187. Its read-only status reader applied the same256000byte cap to both the small gate snapshot and the retained per-run ledger, so spending status became unavailable while the spending controller continued enforcing the approved cap. Give the ledger its own bounded2000000byte read limit; retain the256000byte gate limit and independently sum original settled/reserved entries with the existing finite/nonnegative/boolean checks and exact gate-total comparison. No history is removed, no cost is changed and no approval or dispatch logic is modified.

A new retained-history keeper fails on the original reader; all10 dashboard owners pass after the change, including stale totals, invalid money, private-label omission, read-only behavior and oversized gate/ledger refusals. Restart only the exact owned dashboard process. Actual localhost and Tailscale status now agree on the verified150 cap, ledger total, zero reservations and comparison score. This parent monitor repair creates no SDK/driver acceptance or paid score claim.


## SET427 — Capture the document-delivery boundary after an exact refusal

Issue66 recurs on signed9e/0.36 in SELECT-N01 setup: actual fresh PID39489/window95290 stays Untitled/null document_url through21 exact reads over the unchanged5second bound. Original fixture sends no input and refuses cleanup authority. The outer identity keeper verifies that fresh process exited; independently empty TextEdit inventory and the complete unchanged source-owned scratch inode permit separate recovered cleanup, never a test pass. Exact-window recipe passes; the ten-case paste recipe then passes unchanged runtime on retry, and six isolated no-input public opens pass. These successes do not fix or erase the intermittent failure; paid dispatch remains blocked.

Native unified-log comparison records a same-PID/different-ASN conflict during the failed LaunchServices handoff, followed by a document-event send/client-port lookup before the new TextEdit checkin. Both preceding successful processes log receiving odoc; failed-process capture does not. This narrows the delivery/identity-routing hypothesis, without proving exact misrouting from absence of a log. Do not clear system service state, replay open, adopt an Untitled window or increase the resource timeout as a speculative fix. Compact evidence: docs/cold-document-66.json; raw process-scoped logs remain private campaign artifacts.

The existing fixture now passively samples one independently fresh process after original refusal, retaining snapshots at0/3/6seconds for the next recurrence. Original request, exact deadline, error and failed cleanup remain unchanged; later readiness cannot turn the failed request into acceptance. E2E typecheck passes and all10 existing paste/selection/Unicode/rich-save owners pass; the diagnostic failure branch has not yet executed on a real recurrence and remains unverified. No SDK/driver runtime, signer, grants, benchmark prompts or scores changed.


## SET428 — Keep Bookworm acceptance on the declared SDK driver

The Bookworm Halo job still hardcodes4a/0.35.4 after SDK0.2.28 adopts9e/0.36; it therefore cannot establish current Debian behavior. Reuse the already validated host-lane immutable selector in that job: default to driver-source.json verifiedCommit, retain an explicit forty-hex candidate override, record the selection, then checkout/build exactly that source with matching compiled identity. Fresh units and actual desktop owners still run. No driver behavior, grants, container/Chrome sandbox policy, native reference or paid-agent admission changes. Actionlint, actual selector controls and a fresh native-only Bookworm job follow; sandboxed Bookworm Chrome remains unverified.


SET428 actual verification: fresh Bookworm38934464996 selects SDK pin9e/0.36 and passes508whole SDK tests/two skips,269embedded owners,669Linux units/ten ignored, actual native saved text and53→1000codepoint/2750byte Stop/drain/queue effects. Independent artifact reads confirm29byte ASCII,46byte Unicode, partial par with unknown effect/one dispatch, clipboard payload left, following Save after active completion and seven unforced supervisor exits. Separate current sandbox38934689420 returns EPERM on all four namespace probes and Chrome155.0.8059.84 aborts under unchanged docker-default/AppArmor policy; no bypass or Bookworm browser acceptance. Scope: docs/bookworm-native036.json. Native forced/unforced Mac controls each pass once and do not establish a correction;66 stays open and paid Mac admission stays blocked. No runtime or benchmark score change.


## SET429 — Refuse unsafe host promise tracking before strict VM entry

Latest SDK D703 still aborts all four preloaded/tsx promise-runaway probes on Node22.23.3/24.19.0, even after printing the timeout marker. New effect keepers also show the cell prefix runs under preloaded/late tracking, and a continuation runs when tracking is enabled during an awaited host call. Before each first-cell entry and awaited VM resume, probe a fresh host Promise with public executionAsyncId; nonzero refuses with AsyncReplError.code=strict_runtime_unsupported and evaluatorUsable=false, poisons and revokes the evaluator. No hook mutation, private Node binding, timeout removal, input replay or rollback. Already dispatched host actions keep their independent completion/drain contract.

All18 bounded Node22/24 probes exit naturally0: six original bare sync/then/async timeouts still poison, twelve instrumented cases refuse with zero cell prefix or zero resumed continuation. A later native timer callback also survives. Node's test runner itself enables tracking, so move eleven existing positive scenario bodies unchanged (97 assertions, independently compared with original source) into bounded compatible standalone hosts; retain all wrapper owners and add six refusal owners. Whole SDK515pass/one Bun-only skip on each Node; build/E2E typecheck pass. Hosted real bridge effects follow; CPU fixtures earn no desktop or benchmark score. Trusted synchronous host capabilities must not enable incompatible instrumentation while a VM turn is already entered; separately supervise that host configuration. Compact evidence: docs/strict-runtime-56-refusal.json.


SET429 actual closure: current runtimecb13 passes Bookworm38939166394 strict CUA/realm-await/artifact owners, exact saved native text,52→1000codepoint Stop/drain/queue effects,514whole SDK/two skips,269embedded and669fresh Linux units/ten ignored. Ubuntu host38939170188 passes the same real bridge/native effects plus trusted click/600px wheel, exact owned foreground PID, absent/stale refusals and five sandboxed renderers. Original9e binary/669-unit evidence is independently hash-verified reuse on that separate host; new desktop outcomes execute. Each desktop's seven supervisors exit without force. A corrected read-only Mac control verifies exact Calendar PID/window across two strict cells and preserves the baseline; its original optional-field assertion failure is retained. Twelve installed0.2.29 Node22/24 probes exit naturally0 and all72 compiled files match qualified runtimecb13. README now selects this tested distribution and its actual9e driver pin. No driver rebuild/signing/grant change, no paid arm or score change, and no Bookworm browser or Mac19/66 closure.


## SET430 — Test file handoff with competing recipients before changing the route

Mac66 remains unresolved on unchanged file-opening components through SDK0.2.29. Eight preceding successful cold opens all log receipt and no same-PID/ASN conflict. New main/worker controls both use a hinted Mach port via CoreServicesUIAgent; the original failed send follows the conflict and addresses kpid39489. Disabling error prompting keeps the same actor/port route. This narrows the routing boundary, not a proven cause or correction.

Nine isolated app-creating OS controls retain every outcome. Five verify exact URI/nonce body. Two NSOpen startup variants fail the unchanged5s bound and passive10s interval; independent argument-domain reads confirm array/string encoding, but do not establish the failure cause. A direct process-serial-number handoff control resolves/readies the exact process, then refuses no-prompt permission preflight with -1744 and zero document attempts. That is the unbundled control caller, not an installed-driver permission result; no grant is changed. The Swift-only old-API compile failure and early unknown-mode refusal remain retained separately.

Crucially, with two independently owned TextEdit instances, NSWorkspace accepts a configured document event addressed to69997 but reports its default69996 and opens the requested document URI in69996. There is one file event; no replay. Single-instance success would miss this recipient error. Do not adopt that staging route, another window or an increased timeout as a fix. Ten created processes exit, nine unchanged source scratch inodes/payloads are retained, the original Calendar baseline survives, and no SDK/driver runtime, signer or permission changes. These OS diagnostics earn no SDK/driver acceptance or paid score. Exact procedure, scope and limits: docs/cold-document-66-controls.json. Issue66 and current paid admission remain open/blocked.

The parent recoverable checkpoint had omitted Swift sources. Include .swift alongside the existing source extensions; independently verify all fourteen current Swift files round-trip through the actual checkpoint before/after edits. This repairs source recovery only; it changes no admission, scoring or cleanup authority. Diagnostic C shim source/binary hashes remain with the immutable original artifacts.


## SET431 — Measure the actual transport and benchmark frontend before changing defaults

Read the same preserved Calendar window26times through the current signed driver: one warmup per client, twelve alternating measured CLI/MCP pairs. All AX tree hashes match. CLI/MCP warm medians are154.45/126.63ms; session setup41.93/59.21ms. Both sessions detach and the owned MCP proxy exits0 without force; daemon and Calendar survive. Keep existing transport opt-in: a28ms primitive saving with17ms extra setup alone does not establish a worthwhile per-task gain, context/cost reduction or default change. Compact evidence: docs/transport-read-profile.json.

The actual campaign node --import tsx JSON-RPC frontend also initializes/lists tools and completes three strict cells with the same exact Calendar binding across awaited reads; stdin closure exits0 unforced. Retain the first observer failure: default diffs omit unchanged Month headings, so the corrected observer validates initial/stored full tree, exact target identity and real emitted diffs. No SDK error or paid score is inferred from that bad observer assertion. C/H diagnostic sources are now included in the recoverable parent checkpoint.

One synchronous public legacy LaunchServices file-open control observes exact URI/body and OS document receipt, but still sends through a hinted port before TextEdit checkin. It is not a demonstrated correction and is not adopted. Original launch66 counterexample, gates, source/signer/grants and SDK/driver runtime remain unchanged. Every newly owned process/session/proxy and complete scratch artifact is accounted for; no paid agent or new score row.


## SET432 — Fresh named app discovery must not reuse an exited process

Issue72 reports Bookworm/TigerVNC getApp("python3") retaining an exited PID although listApps sees the replacement. A model-free real Mac Calculator restart reproduces the same refusal on0.2.29; both independently owned processes and original failures are retained/cleaned. requireResolved's in-process alias shortcut bypasses current inventory. A named get_app_state observation with scope:app now invokes current discovery into a separate handle. Cua.getApp(name) already uses that public scope. No new option, alias trick, input replay or SDK restart is required. Opaque handles retain their original process and never migrate; existing exact document/window/close authority is not transferred. Multiple visible namesakes still refuse.

Two Mac/Linux contract owners fail on the original source and pass with the correction, including stale-read/input refusal, new exact input routing, distinct same-PID discovery bindings and ambiguous replacement refusal. All134 focused owners and build pass. Existing actual Calculator CLICK-N01/DIFF-N01 pass; the same real restart now binds the replacement and refuses the retained original handle. Existing FOCUS-N01 hits the retained independent TextEdit66 setup failure before test actions; original refusal stays failed. Its new passive0/3/6s diagnostics execute for the first time and remain Untitled/null throughout. Exact outer process exit and whole unchanged scratch inode/bytes establish separate recovered cleanup, not acceptance.

A standalone ordinary-user TigerVNC/XFWM/shared-bus regression uses one SDK across actual GTK process stop/start, fresh canonical discovery, stale retained paste refusal and exact saved Unicode replacement. It receives a separate bounded canonical-Python-executable/window grant plus display/clipboard-text-write/listed tools; no app-launch/termination or unrestricted grants. Original PID/window-only native contracts and all existing cleanup owners remain unchanged. Node22/24 whole suites and actual Bookworm outcomes follow; no Linux acceptance, issue closure, release or paid-score improvement is claimed from fixtures alone. Mac66 still blocks paid admission.


SET432 qualification update: all517SDK owners pass with one Bun-only skip on each Node22/24, build and E2E typecheck pass, and ordinary main CI38981224601 passes its three platform jobs. Bookworm38981264234 is still running, so no Linux acceptance/issue closure/distribution claim yet. Compact source/effect scope: docs/native-app-rebind72.json. The actual second66 recurrence also records a same-PID/different-ASN conflict immediately before kpid file delivery and no observed target receipt; all three passive samples remain Untitled. No new OS cause or fix is inferred.


SET432 actual Linux closure: Bookworm38981264234 passes516whole SDK/two skips,269embedded,669fresh Linux units/ten ignored and all original native/strict/Stop/drain effects. New independent GTK stop/start binds PID30689 after30626 exits even though XID6291459 is reused; retained read/paste refuse before dispatch, one replacement paste saves75exact UTF-8bytes, clipboard payload is left, three children/three new supervisors exit unforced. Seven original supervisors also exit unforced. Source/hash/original-log evidence is independently read, not inferred from green CI. Add the two new discovery owners to the required embedded list for future runs; they already pass in this run's whole suite. SDK0.2.30 packages the unchanged qualified452 runtime and9e driver pin. Mac66 recurrence/paid block and Bookworm browser limitation remain; no paired-score gain is claimed.


SET432 distribution closure: SDK0.2.30 is published fromeadb0e1 with the exact qualified452 compiled runtime. All72 packed files match; independent Node22/24 installs expose the public exports,9e driver pin and CLI0.2.30 with zero desktop calls. Public tarball/checksum bytes and tag target round-trip identically. Issue72 is closed with the actual Mac/Bookworm evidence. No installed Mac driver, signer or grant changes, no npm registry publication, no Mac66 closure or paid score change.


## SET433 — Distribute the pinned driver instead of rebuilding it in every consumer

Issue73 reports Halo0.1.88/SDK0.2.30 spending roughly24minutes in a cold Rust build and nearly exhausting its30minute build limit. Previous Bookworm application evidence did not publish an executable; the Ubuntu executable was only a90day CI artifact. Add a source-addressed Linux amd64 archive qualification workflow: exact driver-source.json fork SHA, Cargo --locked release/default features, Rust1.97.1 and Bookworm, executable identity/version, full SHA-256, ELF DT_NEEDED/GLIBC requirements, Cargo.lock/toolchain/source provenance and third-party notices. Copy the executable out of the archive, then install that archive into a separate Node22 Bookworm consumer job with runtime libraries and no Cargo build. Existing bounded-grant TigerVNC/shared-bus native paste, strict bridge, partial/timeout/Stop/drain and replacement-process owners must pass there before distribution. Archive publication and SDK asset metadata follow only after independent byte/application receipt review. This is native-only qualification, not sandboxed Bookworm browser acceptance or a benchmark speed gain.

Candidate330c8f94fd29c05d507745775a065131d4d52320 is building in run39176405633; it is not yet accepted or released. The superseded3908261 run39176349174 was cancelled during compilation, before desktop dispatch; retain its outcome. The first workflow-dispatch request also returned404 during GitHub workflow registration; the later explicit dispatch succeeds. Static Python syntax and GitHub expression validation pass; ordinary330 CI39176405258 passes all three platform jobs. SDK runtime452, driver9e, Mac signer/permissions and paid Mac66 gate are unchanged. No driver asset, immutable-release guarantee or issue closure is claimed while qualification is pending.


SET433 qualification failure retained: run39176405633 builds the exact driver and passes its Linux units, then root SDK git rev-parse refuses dubious ownership after the Rust action changes HOME. Consumer/native jobs never start and no archive is published. Scope safe.directory to each exact owned checkout in the packager git invocation, without changing global Git trust or desktop/driver permissions; also assert the SDK checkout commit equals GITHUB_SHA. Rerun original archive and clean consumer owners.


SET433 feedback-loop improvement: source preflight now verifies both exact checkout commits before Cargo compilation, after the Rust action can change HOME. Three source-only owners prove matching pins pass without any binary/Cargo, and wrong SDK/driver pins refuse before producing an archive. These CPU fixtures establish early refusal only; they earn no native acceptance. Future releases are configured for GitHub immutability; a subsequent no-cache API read confirms enabled after an initially stale false read. No archive has been published yet.


SET433 second failure retained: run39194227474 finishes Cargo/669 Linux units and produces a complete source/hash/provenance archive, then Bookworm Python3.11.2 rejects the newer tarfile filter keyword; no consumer/native job runs. Replace extraction with a version-independent helper that validates every member before writing, permits only ordinary files/directories beneath one root, refuses traversal/links/devices/duplicates, and preserves executable bytes/mode. Its source/extraction owners pass locally. Approve exact original archive/binary/provenance/unit-log hashes for first-party build reuse; reuse never certifies native effects. Fresh clean-consumer contracts are still mandatory. This avoids repeating a10minute Cargo build for an extractor-only correction, and does not introduce a runtime CI-artifact dependency for Halo.


SET433 actual qualification: clean Bookworm/Node22.23.3 consumer39195336821 passes271 embedded owners and the original bounded native/strict/Stop/drain/rebind desktop owners using extracted archive bytes, with no Rust build. Original f6 archive/build/669-unit evidence is hash-verified reuse, never relabeled a successful original workflow. Independent review verifies766 file checksums, exact29/46byte pasted saves, one partial `par` unknown,52→1000codepoint typing and ordered Save, queued-before-dispatch cancellation, retained strict app, replacement13576→13638 with75saved UTF-8bytes, three unforced children and7+3unforced supervisors. Prepare0.2.31 exported asset metadata/docs and unchanged452 compiled runtime; actual publication/attestation follows. No Bookworm browser, Mac66 or paired-score claim.


SET433 distribution closure: immutable GitHub release0.2.31 publishes the exact accepted Bookworm archive92b7f95d and executablea55b7e50 from driver9e/0.36.0, SDK tarballd673173f, provenance, exported driver-assets.json and checksums. Anonymous downloads of all five assets match; SDK and driver signed release attestations verify; tag7d3f612 is frozen and source-exact. Independent installed Node22/24 imports verify existing public APIs, new JSON asset export and CLI0.2.31 with zero desktop calls. All72 compiled files match qualified0.2.30. The original smoke observer guessed nonexistent createDesktopHost; that pre-execution failure/script is retained and corrected to existing createOpenSkyHost without changing the package. Main release CI39195738306 passes all three jobs. Issue73 is closed; Mac19/66, sandboxed Bookworm Chrome and paid admission remain unchanged. No fresh model score or driver/signer rebuild on this Mac.


## SET434 — Qualify upstream plist reads before projecting a task-speed gain

An upstream source audit after0.36 finds a self-contained Mac app-enumeration optimization: read bundle plists through CoreFoundation rather than repeatedly spawning plutil. Preserve source author/coauthor history by cherry-picking upstream231c953 into fork runtime034fd65; evidence/read-only example descendant4948edd. A full unpublished upstream merge has26 conflicts across authorization, browser routing, signing/install and generated contracts, so it is not silently substituted for the selected driver. No inspected cold-file delivery code correction is established for19/66.

Original whole platform-macos tests pass681/0fail/6ignored; canonical Cargo owner checks16locks/0fail/0drift. Read-only actual Mac inventory profiles, three alternating source orders with one warmup and six measured reads per source/mode each round, preserve all42 raw inventories per mode (7running/82full rows). Running median129.19→5.84ms; all-app median400.11→9.08ms. Compare exact PID/name/bundle/running/active/path/kind, retaining raw timestamps separately. Public reproduction/evidence: tanishqkancharla/cua at4948edd, libs/cua-driver/docs/opensky-mac-plist-read-candidate.json. Temporary example copies are identity-checked and removed; the initial missing examples-directory observer failure created no app or binary and remains separate. The final public wrapper adds an explicit non-Mac refusal around the same measured Mac body and compiles successfully.

These are native read primitives, not SDK/daemon acceptance, a task-pair score or a published SDK gain. SDK0.2.31/driver9e, installed signed daemon, permission identity and Mac66 paid gate remain unchanged. Track SDK-boundary/owned-app qualification and source-exact distribution before adopting this new driver pin: https://github.com/tanishqkancharla/opensky/issues/74. No new model arms or GUI input.


SET434 SDK-boundary evidence: rebuild exact034 into the canonical Mac app with the same stable designated signer, retaining Accessibility/Screen Recording without new prompts. SDK-started daemon37210 retains250/50ms settings verified in its actual environment. Seven public cua.listApps reads/source (one warmup omitted) preserve all82 id/displayName/isRunning rows; median446.75→33.08ms. Read the exact preserved Calendar84295/window54774 before/after. Existing Calculator CLICK-N01/DIFF-N01 pass, and exact app exit plus independent all-catalog/helper audit is clear. The first controller mistakenly prepared Calculator although the owner requires cold launch; that pre-input assertion failure/cleanup is preserved separately. Original source681unit/16lock evidence remains, and no task-pair score is inferred. Read-only public example rustfmt failure is corrected in fork bbcf906; unrelated fork image-reference CI reports missing/unauthorized upstream registry images and is not a driver qualification. Source-exact fresh Bookworm archive/consumer39217544182 is still pending, so0.2.31/9e remains the supported published pair;0.2.32-dev has intentionally empty unpublished asset metadata. Mac66 and paid/source gates remain false. Compact evidence: docs/mac-plist74.json.


SET434 source-exact Linux acceptance:39217544182 freshly builds034 with Rust1.97.1/Cargo --locked and passes669Linux units, then extracts the archive into a clean Node22Bookworm consumer with no Cargo.271embedded owners and original native/strict/Stop/rebind effects pass. Independent archive/766checksum/source/ABI review confirms exact29/46byte selected replacements, payload clipboard, pre-input refusals, one partial `par` unknown,52→1000codepoint Stop/drain/ordered Save, queued cancellation before dispatch, strict app retention and replacement13902→13964 saving75UTF-8bytes. Three children/7+3supervisors exit unforced. Source-exact archive b90923f1/executable7ba6c7fb replace9e distribution only in new0.2.32 metadata; immutable0.2.31 bytes remain untouched. Prepare supported0.2.32 release with unchanged TypeScript operation runtime452. Update approved build-reuse receipts to this exact completed build, keeping fresh consumer mandatory. Bookworm browser,19/66 and paid admission stay unresolved; no new agents or score. Public proofs: docs/mac-plist74.json and docs/linux-driver-distribution74.json.


SET434 release regressions: all 518 SDK owners pass with one Bun-only skip on each Node 22/24, five source/archive owners and E2E typecheck pass. The updated approved-source reuse verifier checks the completed034 archive without execution; workflow expression validation passes. Actual Mac and Bookworm effects stay scoped to their original runs; packaging/import/CLI checks follow before immutable publication.


SET434 distribution closure: immutable release0.2.32 at5aedc9d publishes SDK585c6071, source-exact Bookworm archiveb90923f1 and executable7ba6c7fb, provenance/asset metadata/checksums. All five anonymous downloads match original verified bytes; SDK/driver signed release attestations verify and tag target is exact. A reusable private package verifier checks the committed source, all72 unchanged compiled runtime files, exact packed metadata and isolated Node22/24 public exports/CLI with zero desktop calls, removing repeated hand-written release observers. No npm registry publication claim. Source-exact distribution and Mac SDK qualification address issue74; paired performance remains deferred behind unresolved66 and source/ownership gates. No paid agent or score change; stable signer/grants and exact cleanup remain clear.


## SET435 — Exclude the hardware pointer from native single-window captures

Issue75 reproduces upstream5476 on the current signed034 driver / SDK0.2.32. Four public Calculator getScreenshot observations at inside/above/above/inside pointer positions all report674×408, scale1 and valid frame geometry. Both inside images fill their674×408 alpha bounds and all six edge samples are255. Both pointer-above images shrink to alpha bounds(0,2,630,408); five edge samples become0, so coordinate mapping can be wrong despite apparently valid metadata. The exact owned process95762 exits and original pointer is restored; no keyboard/click input or paid agents. Preserve raw images/driver receipts and negative outcome.

Backport upstream757ae8c with original f-trycua authorship/coauthor history into forkfc1b38e8. Single-window ScreenCaptureKit configuration now explicitly excludes the hardware pointer, matching other window capture routes; exact identity/frame/stale checks remain. Original whole Mac crate passes682/0fail/6ignored, canonical AppKit owner compiles without running a desktop, format and16Cargo locks pass. The new ignored pointer-outside owner is selected by the original canonical Mac runner. This is no signed-after acceptance or distribution yet: fresh source-exact Linux qualification and actual Mac SDK screenshot/window/input regression follow before any supported driver pin. Published0.2.32 remains selected; unpublished0.2.33-dev intentionally has no archive metadata. Mac19/66 and Bookworm sandboxed Chrome remain unresolved; no new score or paid dispatch. Compact evidence: docs/window-capture75.json.


SET435 actual signed-after acceptance: canonical fc1 driver retains stable signer and existing grants, SDK-started daemon99633 has250/50ms settings verified in its actual environment. First run existing CLICK-N01/DIFF-N01/WINDOW-N01: all three pass with exact Calculator/Safari cleanup. Then repeat the identical public SDK inside/above/above/inside sequence: all four674×408 images fill(0,0,674,408), all six edge samples are255, and original pointer is restored. Both original failed pointer-above captures remain invalid; metadata had claimed frame validity on both sources. Exact Calculator1046 exits, separate all-catalog/helper audit passes and Calendar84295/window54774 is preserved. Original unmodified PNGs and bounded public stats are in docs/window-capture75.md/json. Source-exact Linux39244867947 remains pending; no release/pair score or Mac66 closure follows from this Mac-only acceptance.


SET435 exact-source distribution acceptance: Linux39244867947 freshly builds fc1 with669 Linux units and clean extracted-binary Node22Bookworm consumer.271embedded owners and original native/strict/Stop/rebind effects pass. Independent source/ABI/all766 checksum and raw application review verifies29/46byte selected replacements, payload clipboard, pre-input refusals, one partial `par` unknown,52→1000codepoints after Stop with ordered Save, queued-before-dispatch cancellation, strict retained app and13560→13622 replacement with75exact saved UTF-8bytes. Three children/7+3supervisors exit unforced. Prepare0.2.33 metadata with archivebbafde82/executable7a0783f3 and unchanged452 TypeScript runtime. Original capture failure, Mac66 gate and Bookworm browser limitation remain; no paid arm or score. A private observer hit transient lease contention; bound acquisition to1s before filesystem/network work. All11observer owners pass, including held-arm refusal; restoring original nonblocking behavior fails the new transient owner. No action or remote dispatch is retried.


SET435 release regressions: all518SDK owners pass with one Bun-only skip on each Node22/24, all five package/extraction owners, E2E typecheck and workflow expression validation pass. Approved-source archive reuse verifies the new original build hashes without executing it. Public/CLI metadata preparation changes no TypeScript operation runtime; isolated packed installs and immutable publication follow.


SET435 distribution closure: immutable 0.2.33 at4349599 publishes SDK655e108c, exact-source Bookworm archivebbafde82/executable7a0783f3, provenance, asset metadata and checksums. All five anonymous assets match; exact frozen tag/source and signed SDK/driver attestations verify. The reusable committed-source package verifier confirms all72 unchanged compiled operation files and isolated Node22/24 public exports/metadata/CLI with zero desktop calls. Before/after PNGs remain original bytes, with explicit Mac screenshot versus Linux native distribution scope. Qualification/publication address75; no npm registry publication or new paired score is claimed. Source/ownership/Mac66 gates remain false, budget unchanged and all owned cleanup clear.


SET436 candidate: Backport upstream c2b20141 and d52ec6eb with injaneity’s original authorship. The Rust daemon clients allow the maximum 120-second tool budget plus 30 seconds of response overhead. The TypeScript SDK’s explicit client deadline, unknown-delivery warning, host completion tracking and no-replay behavior are unchanged. Background application-menu actions must confirm both the exact focused and main window before lookup and dispatch; hotkeys preserve safety refusals instead of falling through to key events.

The upstream deadline implementation exposed a Darwin regression: setting SO_RCVTIMEO after the server replies and closes returns EINVAL even when a complete response is buffered. A native Unix socket-pair control reproduces this three times. The imported Rust SDK suite initially fails one and then four actual transport owners. The new closed-peer owner deterministically fails before the correction. A nonblocking poll bounded by the remaining deadline preserves replies, EOF/newline framing and uncertainty guidance. Four real socket owners cover closed buffered replies, fragments, empty EOF and a short deadline. Whole core/SDK/Mac suites pass 1061/106/685 tests respectively (one core and six Mac desktop owners ignored).

Two owned TextEdit document windows are prepared with the native NSWorkspace helper. With Calendar in front, an SDK driver invoke_menu(File > Close) naming the nonfocused document returns background_unavailable on stable fc1 and window_not_key on the candidate. Both documents and files remain unchanged on both sources; Calendar stays in front. This is verified refusal behavior, not a reproduction of wrong-window mutation or a fix for cold public SDK document launch. Existing CLICK-N01, DIFF-N01 and WINDOW-N01 pass; all owned TextEdit/Calculator/Safari processes exit. Signing identity, existing grants and actual daemon 250/50 ms launch observation settings are preserved.

Exact-source Linux archive/consumer qualification and publication remain pending. No paid pair, score improvement, canonical AppKit desktop execution, Mac19/66 closure or sandboxed Bookworm browser acceptance is claimed. See [bounded evidence](native-menu-transport76.json).

SET436 explicit foreground control: a 300ms snapshot did not establish Close and is retained as failed. A fresh exact-owned repeat observes the requested document close under bounded2s passive reads after explicit bring_to_front; sibling and both files remain unchanged. No original command replay or new task score. Independent all-catalog/helper audit remains clear with original Calendar identity/window preserved. Four real socket owners and all16Cargo lockfiles pass; fresh exact-source Linux qualification remains pending.

SET436 distribution acceptance: fresh Linux39342956249 builds source5a9a4483 and passes669 Linux units/271 embedded owners; exact-source clean consumer native/strict/Stop/rebind application effects independently verify. Original29/46byte selected replacements, partial par unknown,52→1000codepoint completion/ordered Save, queued pre-dispatch cancel, strict app retention and13541→13603 replacement75byte Unicode save remain exact. Three children/7+3supervisors exit unforced. Stage0.2.34 archivea5bddcc5/executable81b48aa7, no automatic install or Bookworm browser claim. Mac19/66 gates remain; no new paid arms/scores.

SET436 release regressions: 518 SDK owners pass with one Bun skip on each Node22/24. Five source/package/extraction owners, approved archive reuse verification and E2E typecheck pass. A fresh original-profile public SDK cold TextEdit control opens the exact document and exposes its payload in4.224s; original recovery files are untouched. This is another passing control, not a fix or reclassification of intermittent66. All owned apps/helpers exit and original Calendar process/window remain. Pack/isolated-install verification follows before immutable0.2.34 publication.

SET436 immutable publication:0.2.34 at5a72d9f publishes SDKf0f94d20 and exact-source Bookworm archivea5bddcc5/executable81b48aa7 with provenance/manifest/checksums. All five anonymous downloads match; frozen tag and signed SDK/driver asset attestations verify. Packed Node22/24 public/metadata/CLI probes pass and all72 compiled TypeScript files match qualified0.2.33. Main publication closure follows asset verification in one push, avoiding a duplicate docs-only CI cancellation. Unix reply deadlines are explicitly scoped; Windows named pipes/native desktop are not newly qualified. No paid pair/score, source-gate relaxation, state wipe or Mac restart. All owned cleanup clear.


## SET438 — Bind daemon startup and capture output to exact paths

**Symptom and layer.** The Mac driver CLI still used `open -a OpenSkyDriver`, allowing LaunchServices to select a different registered copy. The direct TypeScript SDK already starts its selected bundle by path. Separately, a real SDK observation with a relative `homeDir` preserved Calendar AX data but returned `px_capture_unavailable`/ENOENT for pixels: a persistent daemon can have a different working directory from its host.

**Changes.** Adapt only upstream41eee2fb91c20a77a9e55e4f013fc968081ad74c's exact installed-bundle CLI launch, preserving Francesco Bonacci's authorship. Keep custom socket and grant forwarding. No installer/uninstaller cleanup, doctor reset, copy unregistration, signer or permission change. Resolve home paths and explicit screenshot directories against the host working directory before dispatch; relative SDK paths now have a defined construction-time meaning.

**Evidence.** The CLI argv owner fails on the original name lookup; all329 CLI units pass after correction. A real signed cold MCP launch starts the canonical bundle under its own responsible process, retains Accessibility/Screen Recording grants, outlives proxy EOF and stops by exact PID; its private socket and directory are removed. SDK restart verifies actual250/50ms launch settings. Original relative-home Calendar capture fails; absolute control and corrected relative-home/default or explicit screenshot directory captures produce exact1140x598 window images without input. The new public SDK owner fails before correction and passes all four Mac/Linux fixture variants afterward. This fixture coverage is not Linux desktop acceptance.

**Qualification.** The pinned source44e81796 is on driver main; SDK0.2.35-dev advertises no binary pending fresh Bookworm archive/consumer qualification. The native consumer now verifies a real PNG from relative SDK paths, exact editor target, unchanged focus/text/clipboard and existing bounded output grants. Original harness preflight/parsing mistakes and capture failure remain retained. Mac19/66 remain unresolved; no replay, benchmark pair, score improvement, permission request, state wipe or full0.37 integration is claimed.


SET438 Linux acceptance: fresh build39388147788 passes669Linux units and272embedded SDK owners. The ordinary-user Node22 Bookworm TigerVNC/X11 consumer observes one640x480PNG from relative SDK home/screenshot directories; original driver-output PNG bytes/hash match, exact editor target and unchanged focus/text/clipboard verify under existing bounded grants. Native selected29/46byte replacements, partial `par` with unknown effect,49→1000codepoint completion/ordered Save, queued cancel, strict handle retention and13826→13889 replacement75byte Unicode save all verify. Three children and7+3supervisors exit unforced. Archivef87c34f9/executableb1fd3843 are source44e81796; Bookworm browser remains unqualified.


SET438 release regressions: Node22 and Node24 each pass519 SDK owners with one unavailable-Bun skip; package/extraction owners, approved archive reuse and E2E typecheck pass. The reusable build manifest pins original run39388147788/SDKaa961724 and every fresh consumer remains mandatory. Four unrelated monorepo/VM lanes were explicitly cancelled for source44e81796 and remain in the remote registry. Driver CI-only descendantc96dc975 keeps fork Nix checks on package/source builds; canonical upstream retains its policy VM targets. Actionlint and all4existing Nix path owners pass; this changes no driver runtime or published binary pin. Pack/isolated-install and immutable publication follow.


SET438 immutable publication:0.2.35 atd6eedcc9 publishes SDK5b7c4663 and exact-source Bookworm archivef87c34f9/executableb1fd3843 with provenance, metadata and checksums. All5anonymous downloads match local bytes; frozen tag and signed SDK/driver asset attestations verify. All72 compiled files match testedSDKaa961724, and isolated Node22/24 imports/JSON/CLI pass without desktop calls. Original generic GTK fixture PNG is published unchanged; its visible `replace me` text was manually inspected. Main closure is documentation-only and follows verified assets in one push. No npm registry publication, Mac19/66 closure, new paid pair/score, permission change or source-gate relaxation is claimed.


## SET439 — Accept the installed bundle path returned by list_apps

**Symptom and layer.** Signed driver44e81796 refuses the real `/System/Applications/Calculator.app` from `list_apps` when supplied as `launch_app.name`: APP_NOT_INSTALLED, before dispatch. The Mac resolver prepended standard application roots to an already absolute path. The high-level SDK's existing bundle-id route is unchanged; this does not explain or fix Mac19/66.

**Fix.** Adapt upstream8ae3222b with injaneity's authorship preserved. Accept an existing absolute `.app` directory, including a trailing slash, before name lookup. Keep bundle-id precedence, missing-app refusal, protected-host checks and exact target semantics. Update the public tool descriptions and generated CLI spec; omit the unrelated upstream docs layout migration. No Linux/Windows runtime code changes.

**Evidence.** The upstream regression owner fails original code; all686 Mac units pass with six opt-in desktop owners ignored. Existing CLICK-N01/DIFF-N01/WINDOW-N01 pass on signed1d7ca76c. The identical path then cold-launches exactCalculatorPID82750/window95819, returning a real674x408PNG which is independently hashed and visually inspected. One launch, no probe input/replay. All owned apps/helpers exit; the preserved Calendar process/window survive. Signer, grants and actual250/50ms daemon settings stay unchanged. The first parent probe checked error.code instead of details.error and failed its assertion; original refusal and failed review are retained separately from successful cleanup.

**Distribution.** Candidate0.2.36-dev pins driver1d7ca76c but advertises no binary until a fresh Bookworm archive and ordinary-user native consumer are independently verified. Existing immutable0.2.35 remains supported at44e81796. Sandboxed Bookworm Chrome, native Windows desktop and full paid admission remain unqualified. No new benchmark arm or score. See [scoped evidence and SDK example](mac-app-path78.json).

SET439 distribution acceptance: fresh run39448763085 builds exactdriver1d7ca76c from SDK728ef8806ee0fa6ece7e0c88341ecc7a2a9d4fae and passes669Linux units/272embedded owners. Ordinary-user Bookworm Node22 TigerVNC/shared-bus selected29/46byte replacements, partial par unknown, 50→1000codepoint completion/ordered Save, queued cancel, strict retention and replacement75byte save independently verify. Exact640x480relative-path PNG bytes/hash, target and unchanged focus/text/clipboard verify. Three children/7+3supervisors exit unforced. Stage0.2.36 with exact archive/executable/provenance; no Bookworm browser, Windows native, Mac19/66 closure or paid score claim.

SET439 immutable publication:0.2.36 at58c619dc publishes SDK8e969bf0 and exact-source1d7ca76c Bookworm archive86b5f7f0/executablec8ad4ac0, provenance and metadata/checksums. All5anonymous downloads are byte-identical; frozen tag and signed SDK/driver asset attestations verify. Final72compiled files match fresh consumerSDK728ef880 and isolated Node22/24 exports/JSON/CLI pass. Main closure changes documentation only. Mac19/66 remain open; no npm registry publication, new paid arm/score, source-gate relaxation, VM or sandbox bypass. All owned cleanup remains required.


## SET440 — Retain runner allocation evidence when failed logs are empty

**Symptom and layer.** Scheduled driver-fork CI39478134531 on unchanged1d7ca76c reports failure, yet its failed log is empty. Eleven jobs pass; five Mac jobs are cancelled before any step executes. GitHub's check-run failure annotations report that hosted runners could not be acquired after multiple attempts, with Mac arm64 capacity notices. Earlier main CI on the same source and the qualified immutable0.2.36 artifacts remain separately retained. No failing application effect or product-code regression is established by this scheduling failure.

**Change.** The campaign observer now reads check-run annotations once for unstarted unsuccessful jobs when a terminal failed log is empty. It retains the original failure, normalizes a bounded summary into the dashboard, and keeps full bounded evidence in the registry. Limit8jobs/8provider annotations/4retained notes per job; messages are capped at300characters and oversized/malformed/unavailable responses remain unconfirmed. Annotation content is data. No dispatch, automatic retry, status promotion, model spend or terminal re-poll is added.

**Evidence.** The new boundary owner fails the original observer. All20observer/watcher owners pass, including source/lease/terminal retention, request and context bounds, invalid source identity and unavailable evidence. The actual failed run now reports `runner allocation reported for 5/5 unstarted jobs`; the workflow stays failed and the original empty log remains retained. This is a parent feedback-loop improvement, with no SDK/driver runtime or release-asset change.

**Upstream triage.** No new OpenSky issue or PR. Upstream97991403's screenshot-prefetch recovery is inapplicable to current1d7ca76c: this fork captures after awaiting AX and has no prefetch. Upstream1bc57bd0's GTK4 CSD ownership correction has a source difference here but no actual application reproduction yet; retain it for an owned TigerVNC/GTK4 control rather than claiming acceptance from arithmetic fixtures. Mac19/66 remain open; no new paid pair/score, permissions, VM, reset or sandbox bypass.


## SET441 — Exercise GTK4 foreground point ownership before backporting geometry fixes

Upstream1bc57bd0 corrects a GTK4 CSD inverse transform and accepts a descendant label of the observed control. Current1d7ca76c differs, but arithmetic fixtures do not establish the application effect. The optional GTK4 lane reuses only the exact approved archive, first runs existing native/strict/Stop/rebind consumers, then starts an owned GTK4 HeaderBar/button fixture under ordinary-user Bookworm TigerVNC/X11/XFWM4/shared D-Bus. A foreground opt-in targets fresh observed button indices; independent counters/visible labels verify One, Dot and Two exactly once without changing siblings. Record original tree/pixels/CSD properties, input receipts, effects and exact supervisor exits. No absent-consent fallback, replay, model agent, unrestricted grant, VM or Chrome sandbox bypass. This is pending diagnostic evidence, not yet a production fix or score.


### SET441 SDK guard finding

Initial owned run39515696275 completed all existing native/strict/Stop/rebind consumers but the GTK4 step refused in the SDK before any driver click: explicit native Linux delivery was incorrectly restricted to Mac gestures. Two facade boundary owners fail on the original guard. Permit Linux native click delivery modes already implemented by the driver; retain exact observed tokens and window identity, unchanged defaults and bounded-resource refusals without replay. Focused OpenSky/facade/browser/foreground owners pass. Real GTK4 effects remain pending on the corrected candidate; this SDK guard fix is not proof of a geometry defect.


### SET441 real outcome

Corrected candidate12db868 / released driver1d7ca76c passes run39516754665: real GTK4 counters change One, Dot and Two exactly once, no siblings change; exactly3fresh indexed foreground dispatches retain the owned PID/window; all4supervisors exit unforced. Existing native paste/partial/Stop/drain/strict/rebind consumers also pass. The initial no-input SDK refusal remains retained as failure. This establishes the guard fix on ordinary-user Bookworm TigerVNC/X11/XFWM4/shared D-Bus; it does not reproduce upstream1bc57bd0's geometry bug on this GTK version, so that patch is not imported. No benchmark rows or score changes.

## SET442 — Apply the published Rust TLS distrust update to the shipped driver

The shipped Rust ureq HTTPS graph locked rustls-webpki0.103.15/webpki-roots1.0.7. Adopt upstream149ea51c's narrow0.103.16/1.0.10 lock updates and original public-certificate owners, preserving contributor authorship. The old graph fails actual verifier distrust and root-removal assertions; all3owners and329driver tests pass on the new graph. Sixteen public certificates cover8SPKIs; no private key or live forged-leaf exploit is used. Root0.26/Electron/other SDK changes are outside this driver's graph; unrelated tempfile resolver churn is excluded. No OS trust-store/permissions changes. Fresh Linux archive and stable-signed Mac checks remain required before release; immutable0.2.36 assets retain their historical lock. This claim covers Rustls HTTPS, not Node/browser/native-tls trust.

SET441 explicit-error follow-up: a new boundary owner reproduces2dispatches from the legacy message-based focus fallback after one explicit Linux foreground/background click raises a focus-looking transport timeout with effect unknown. Explicit Linux delivery errors now return unchanged after one attempt; defaults and other-platform behavior remain unchanged. The keeper fails the old path. Fresh current-SDK application qualification is required before release; original run39517115699 remains the exact driver binary build source and is not relabeled.

SET442 release qualification: fresh SDKe773c8d63182e6d41c382df7424b51886ec395bc/driverf3d58810afc97483c1c26cb6664aee9a6dfbe7d9 run39518439431 passes669Linux units/275embedded owners/3TLS owners and all native/strict/Stop/rebind/GTK4/relative-storage application checks. Stable-signed Mac read-only exact Calendar capture retains grants and250/50ms daemon settings. Stage0.2.37; full upstream driver0.37.0, Bookworm sandboxed browser, Windows native and Mac19/66 remain unqualified/open. No new paid arms/benchmark score.

SET441/442 publication: immutable0.2.37 freezes SDK41c9cee7, qualified current-runtime sourcee773c8d6, driverf3d58810. Final72compiled files equal the qualified runtime archive; isolated Node22/24 public exports/asset JSON/CLI pass. All5anonymous downloads are byte-identical; signed release and SDK/driver asset attestations verify. Binary build39517115699 retains SDKeadcfdcd; current SDK consumer39518439431 retains original build identity while275embedded owners and native/strict/Stop/rebind/GTK4/relative-storage effects independently pass. Current released SDK exact Mac capture retains the same signer/grants/settings. Docs-only publication closure adds no runtime difference, new paid run, score or Mac19/66/browser/Windows acceptance.


## SET443 — Qualify canonical driver0.37 while preserving OpenSky integration contracts

Upstream0.37.0 is published and selected by its canonical installer. Merge source2d2f9922, resolve49conflicts, preserve browser_key/clipboard input alongside browser_select, bounded authorization, Unix reply polling, native collection and exact-window ancestry, source-only installers and stable com.opensky.driver identity. Preserve TLS distrust0.103.16/1.0.10. Include later upstream97991403 prefetch validation/recovery before qualification; now that prefetch is introduced its prior triage exemption no longer applies.

68contract/1154core/708Mac/353driver/3TLS/30installer CPU owners pass. Existing startup-instruction owners caught context above200words; shorten the instructions without losing narrow reads, exact tokens, verification, conditional history or explicit owner-authorized OpenSky permission setup. Native Mac registry regenerates and matches64common tools plus2Mac tools.15docs-generator and53release-wiring owners pass; stale count and missing Linux native_paste expectations are corrected to retain the actual registry. Seven Mac and one core opt-in owners remain unrun. Public Linux/Windows native snapshots, actual Mac controls and fresh Bookworm effects remain pending; no full parity or score claim.

An earlier0.2.37 TLS-test import-order failure is fixed on driver main1265020c; both workspace format checks pass. The archive verifier now reads the expected release version from the exact selected driver's Cargo.toml, retaining historical0.36.0 archive/application acceptance. This avoids another hardcoded version edit while preserving identity/source/ABI/checksum/effect gates. Existing immutable0.2.37 releases stay supported until a qualified successor ships. No paid agent, VM, sandbox bypass, permission reset or app recovery deletion.

SET444 driver0.37 qualification build39541608770 compiled successfully but platform-linux's new isolated focus owner failed before application acceptance because Xvfb was absent. Install Xvfb only in the build/test job; acceptance remains ordinary-user TigerVNC/X11. Preserve the failed log. Archive reuse now checks the original approved unit count (floor669), rather than assuming every newer driver has exactly669 owners; count mismatch and legacy compatibility are covered without executing fixture binaries.

SET445 release qualification: SDK c185f2600ec8a526ccc6e771a68164191e836076/driver fb777b006e0c63d3e060c87ec31be7c580fc6155, run 39542863439, passes 671 Linux units/275 embedded/3 TLS and actual native/Stop/drain/rebind/GTK4/relative-storage effects. Stable-signed Mac 3 native contracts and capture_id pass with cleanup and existing grants. Native registries dumped on all 3 CI hosts. Stage 0.2.38 with exact 0.37 archive. Mac19/66, sandboxed Bookworm Chrome, Windows native and paid-source admission remain open. No paid arms or score change.

SET446 publication closure: immutable GitHub0.2.38 freezes SDK 5e9465d433613893ae3291369a4f96be502ea4fc with all5anonymous assets and release/SDK/driver signatures verified. Isolated Node22/24 imports, JSON export and CLI/version pass; all72compiled files match the qualified candidate. Both repo main branches receive the integrated source and qualification record; no npm registry publication claim or new paid score.

SET447 — Fork CI ownership after the driver 0.37 merge. Six new skill-install assertions expected upstream `cua-driver` directories; the established OpenSky product stages `opensky-driver`. Preserve the complete public CLI filesystem checks and correct only the expected paths: 4 passed/6 failed before, all 10 pass afterward. Include that whole test binary in the earlier OpenSky build job. Linux OpenSky CPU, full Linux Rust and Nix source jobs pass at driver main `3a832bb677280d6d4bd7497de7c80c94937f9509`. Twelve inherited canonical image/VM/provider/model/release schedules were disabled in this fork's GitHub settings to preserve the existing ownership/no-VM/budget boundaries. Original failures stay failed; source/contract CI remains active. Product Rust, immutable SDK 0.2.38 and installed signed driver bytes are unchanged.

SET448 — Local Mac source-test loader path. Seven standalone CLI targets timed out waiting for private sockets. A bounded sample of the exact owned child shows dyld blocked in `__open` before Rust startup. A byte-identical executable copied outside the Documents checkout through existing `CUA_TEST_DRIVER_BIN`/`CUA_TEST_REQUIRE_DRIVER_BIN` makes the same protocol check pass. Re-run the seven original targets: 27 checks pass, one existing test stays ignored, and every owned temporary executable/process is cleaned. The reusable parent runner pins source and executable checksums, stages only CPU test code, disables desktop opt-ins, and leaves GUI tests on the signed app. Path dependence is verified; TCC is an unproven explanation. No new permission, source-policy waiver, GUI acceptance, Mac19/66 closure, paid arm, or parity score is inferred. [Detailed boundaries and source CI](https://github.com/tanishqkancharla/cua/blob/97274e8d27331f47d28f7e938c13e6266ec961de/libs/cua-driver/docs/opensky-fork-automation.md).


## SET449 — Withhold zero-delivery retry advice for self-clearing Mac web fields

Upstream driver 0.38.0 contains injaneity's fix `3133bbbff53a1eb07a919ff9973851eb44a3c129`: an unchanged AX value can follow real input consumed by a self-clearing web field. OpenSky's existing normalized-value protection covered changed values but still reported zero delivery for unchanged web values. Preserve the original author's fix on driver main `4a9dc4da3225f7880c58b45a4be719e837954fe1`, plus OpenSky's normalized-readback owner and Unicode packet routing. At the existing deadline, classify the same bound target only for an otherwise-zero result; web delivery becomes unverifiable without delivered-character or retry-from fields. Native zero delivery, polling bounds, completion and positive partial counts remain unchanged. This does not establish that positive partial counts are safe on self-clearing fields.

All 711 Mac platform unit checks execute and pass on physical macOS; seven existing desktop opt-ins remain ignored. Removing the downgrade makes the new unchanged-web owner fail (`Some(0)` versus `None`), while 710 other checks pass. Preserve both logs. A hosted Mac CPU build is requested, with desktop lanes disabled. Live WKWebView application effects remain unverified. This is an unreleased driver-main correction: installed signed driver `fb777b00`, SDK 0.2.38 assets and grants remain unchanged. Full upstream 0.38 integration is separately under assessment. No paid comparison, score improvement, Mac19/66 closure, or new native acceptance is claimed.


## SET450 — Verify self-clearing web typing with independent application effects

A real owned AppKit/WKWebView fixture records trusted input events, clears its field synchronously, and displays an independent received-text counter. On signed driver `fb777b006e0c63d3e060c87ec31be7c580fc6155`, one foreground `type_text` of `Alpha87` produces seven trusted character events and the exact payload, while `type_text_incomplete` reports `delivered_chars:0`, `retry_from_character:0`, `retryable:true`. No input is replayed. The first diagnostic's error-property assumption failed; its original application evidence and cleanup remain retained. Correct recording through public `OpenSkyError.details` reproduces the complete counterexample.

Stable-signed driver `4a9dc4da3225f7880c58b45a4be719e837954fe1` preserves both TCC grants and actual 250/50ms daemon launch settings. Existing Safari renderer input contract CLICK-W01 passes first. The same owned WebKit effect then returns `effect:unverifiable` with no delivered count or retry offset. The public normalized envelope may omit `verified`; do not require the platform's internal optional boolean. An original overly strict diagnostic assertion stays failed. New permanent public SDK owner TYPE-W02 passes against the exact candidate: all seven trusted events arrive once, the field stays empty, the independent rendered receipt contains the payload, and the response withholds unsafe retry advice. Its exact child and temporary bundle exit/disappear; Calendar baseline and user data remain unchanged.

Hosted Mac CPU suites pass. E2E typecheck passes. The unit mutation from SET449 still detects the removed safety branch. Full upstream0.38 remains under assessment; SDK0.2.38 GitHub assets retain their historical driver pin. A fresh source-pinned Bookworm artifact/consumer qualification is required before publishing the next SDK package. No Mac19/66 closure, paid-source waiver, benchmark row or score improvement. Positive partial counts on self-clearing fields remain outside this narrow fix.

SET451 — Stage0.2.39 after independently verified Bookworm39628731420 and real Mac CLICK-W01/TYPE-W02 effects. Driver4a9dc4da3225f7880c58b45a4be719e837954fe1; compiled SDK bytes unchanged. Stable signer/grants/cleanup preserved. Positive partial self-clearing counts and Mac19/66 remain unresolved. No paid arms or score change.


## SET452 — Integrate driver 0.38 without losing uncertain-input safety

The upstream Linux token migration could retry an edit against a fresh index after a dispatched edit returned an uncertain result. Driver `95b620a301c23af9da5f771c7c3f0a448a91590c` retains the fork's dispatch marker across token fallback, with a regression owner for both window-proof states. The merge preserves authorship, policy refusal records, native option/failed DOM dispatch refusals, source-only installation and stable Mac signing. Upstream exact-window raising and foreground HID paths replace duplicated local branches while retaining AX child focus checks.

724 Linux units, whole core/Mac/driver owners, the three-platform OpenSky build and Valgrind attempt 2 pass. Original Valgrind startup failure remains retained; its cause is unconfirmed. Fresh Bookworm 39664557670 verifies actual native/Stop/drain/rebind/GTK4/capture effects. Physical Mac CLICK-W01/WINDOW-N01 pass before and after; TYPE-W02 passes once with exact cleanup. [Evidence and limits](driver038-qualification88.md). No full Mac, sandboxed Bookworm browser, Windows GUI or paid-source acceptance is inferred.

## SET453 — Observe retries by run and attempt

A maintenance monitor cached a terminal workflow result by run ID; GitHub reuses that ID for a retry, so the live monitor kept showing attempt 1's failure. The local monitor now reads the attempt generation, stores prior observations, and writes attempt-specific snapshots/logs. It never replays a run. Prior desktop artifact acceptance cannot transfer to a retry without explicit attempt-bound registration. Nineteen regression checks pass; live Valgrind attempt 2 is observed separately while attempt 1's original failure remains intact. This is maintenance bookkeeping, not SDK or GUI acceptance.

## SET454 — Withhold unsafe suffix retry counts for retained web values

Actual released driver95b620a consumed all seven trusted characters of Alpha87 in an owned WKWebView while the input retained Al. It returned type_text_incomplete/delivered_chars2/retry_from_character2/retryabletrue. The field length was not an exact delivery receipt. Extend the earlier zero-delivery protection to all web timeout prefixes and atomic AX partial readbacks; retain polling bounds, no replay and native count semantics. Driver1e63ff2d7 and TYPE-W02 prefix0/prefix2 owners now return effect unverifiable without retry/count fields; each independent app receipt proves all seven characters once.711Mac units, E2E typecheck and mutation detection pass. Exact temporary bundles/children removed, signer/grants unchanged. Detailed supported scope and raw before/after effects: web-partial-typing89.md/json. Release archive qualification pending;0.2.40 remains immutable, no Mac19/66 closure or paid score claimed.


## SET455 — Publish the verified web partial-typing fix

OpenSky0.2.41 selects driver1e63ff2d7b0f0e5267cea2e216d5fa2cf0c537c4, following independent fresh Bookworm39719016542 archive/application verification and successful three-platform driver39719012411/SDK-main39719010756 checks. Native selected paste, uncertain partial effects,500ms typing deadline followed by completion and orderedSave, queued cancellation, process replacement, GTK4 counts and relative capture pass under bounded grants; all owned supervisors/children exit unforced. Original Mac prefix0/prefix2 trusted event receipts,711Mac owners and mutation detection remain the direct regression evidence. TypeScript runtime bytes are unchanged; release package/import/metadata verification is separate from GUI acceptance. Mac19/66, sandboxed Bookworm Chrome, WindowsGUI and paid-source admission remain unresolved. No new paid arms or score rows. [Evidence](web-partial-typing89.md).


## SET456 — Never synthesize a second edit after an acknowledged uncertain AX write

A real owned AppKit editor consumes and clears AXSelectedText. Released driver1e63ff2d7 sends Alpha87 through AX, then seven keystrokes after unchanged readback: the app receives Alpha87Alpha87 while the driver reports delivered_chars0 and retryabletrue. Candidate2947bad807 stops after the acknowledged uncertain edit; TYPE-N07 independently observes one AX call, zero key events and Alpha87 once. Effect remains unverifiable without count/retry fields. Native typing hints describe an unverified application effect instead of claiming delivery. Existing focus/save and foreground web owners pass;711Mac and1159core units plus E2E typecheck pass. [Evidence and deliberate tradeoff](native-ax-replay92.md). The background WebKit control now remains silent after its no-op acknowledgement; its exploratory unconditional-delivery assertion fails and stays retained, not reclassified as a pass. Authorized foreground can be chosen before dispatch; uncertain edits are never automatically replayed. Exact cleanup, stable signer/grants and no paid arms are preserved. Fresh archive/cross-platform qualification pending; no Mac19/66 closure or full acceptance claim.


## SET457 — Qualify and distribute the native AX no-replay fix

OpenSky0.2.42 selects driver2947bad807 after independently verifying fresh Bookworm39845132948 archive and native/Stop/drain/rebind/GTK4/capture application effects with bounded grants. Actual typing advances from48codepoints at the deadline to1000saved; queued cancellation dispatches nothing, later work waits for completion.724Linux units,275embedded SDK and3TLS owners pass; driver39845125010 and SDK-main39845122410 checks pass. TYPE-N07 remains the direct Mac before/after regression: Alpha87Alpha87 becomes Alpha87 with one AX setter and no duplicate key events. The background WebKit unconditional-delivery assertion stays failed and retained; foreground can be selected before dispatch. Release metadata/package validation is separate from GUI acceptance; TypeScript runtime is unchanged. Exact cleanup and stable signer/grants preserved. No Mac19/66 closure, sandboxed Bookworm Chrome acceptance, paid arms or score change. [Scope and evidence](native-ax-replay92.md).


## SET458 — Withhold native retained-prefix retry offsets across typing routes

A native AppKit editor consumes all Alpha87 while displaying Al. Driver2947bad807 atomic AX and intermediate355fef757 foreground keystrokes both report delivered_chars2/retry_from_character2/retryabletrue despite independent receipts proving all seven characters. Candidate9efa30f021 withholds those counts for incomplete atomic AX and synthesized typing readback, preserving bounded polling for full readback and never replaying input. Permanent TYPE-N07 now owns background/foreground × retained-prefix0/2 effects; all four pass, along with existing TYPE-W02 prefix0/prefix2 and FOCUS-N01/SHEET-N01.711Mac units and typecheck pass. Original failures, exact owned cleanup, stable signer/grants and deliberate unknown-effect tradeoff remain explicit. [Evidence and limits](native-partial-typing93.md). No full Mac/source admission, Mac19/66 closure, Bookworm browser acceptance or paid score. Fresh archive qualification pending.


## SET459 — Publish independently qualified native partial-typing safety

OpenSky 0.2.43 selects driver 9efa30f021 after fresh Bookworm 39897260360 archive and application verification. 52 codepoints at the typing deadline become 1,000 saved before following input starts; queued cancellation dispatches nothing. Exact ASCII/Unicode replacement paste, partial-effect truthfulness, process rebind, GTK4 counters and relative capture pass under bounded grants; all owned supervisors exit unforced. 724 Linux units, 275 embedded SDK, 3 TLS owners, three-platform driver 39897258015 and SDK main 39897255783 pass. Direct Mac TYPE-N07 background/foreground × prefix 0/2, TYPE-W02 prefix0/2 and FOCUS/SHEET remain the eight case acceptance scope, with 711 Mac units and typecheck. The original unsafe retry-count failures and background WebKit no-op assertion stay retained. Compiled TypeScript runtime is unchanged; package verification does not imply new GUI coverage. Stable signer/grants and exact cleanup preserved. Mac19/66, sandboxed Bookworm Chrome, Windows GUI and paid-source admission remain unresolved. No benchmark arms or score rows. [Evidence](native-partial-typing93.md).


## SET460 — Port upstream Mac enumeration and bundled-host maintenance

Candidate13505413d preserves contributor authorship from upstream88b4b63f/2d5d5d64. Background target facts and post-action polling skip Space snapshots while sharing the same enumeration options; public Space-aware output stays intact. WindowServer health recognizes arbitrary app-bundle paths, retaining the runtime1002 check and OpenSky bundle owner. Local inline-editor/attached-sheet ancestry and the complete typing implementation remain unchanged.711Mac and1203whole-core tests pass; restoring the old health policy makes the existing owner fail. Ten actual Mac window/focus/sheet/native/WebKit cases pass, with exact cleanup and stable signer/grants. Generic embedded-host permissions and comparative speed are not established. [Evidence and scope](upstream-mac-maintenance94.md). Fresh cross-platform/Bookworm qualification pending;0.2.43 stays published. Mac19/66 remain open, no paid-source admission or score change.


## SET461 — Publish qualified upstream Mac maintenance

OpenSky 0.2.44 selects driver 13505413d after independent fresh Bookworm39949487173 archive/application verification and successful driver39949483593/SDK-main39949478938 checks. The contributor-authored Space-free hot paths and bundled-host diagnostic retain fork target helpers and byte-identical typing safeguards. Ten direct Mac GUI cases, 711 Mac tests, 1,203 whole-core tests and the old-policy health mutation are recorded separately from generic embedded-host acceptance. 724 Linux units, 275 embedded SDK and 3 TLS owners pass; bounded native/Stop/drain/rebind/GTK4/capture effects and unforced cleanup are independently observed. Stable signer/grants and original Calendar remain intact. No comparative resource improvement, full Mac/source admission, Mac19/66 closure or sandboxed Bookworm Chrome claim. No new paid arms or score rows. [Evidence and credits](upstream-mac-maintenance94.md).


## SET462 — Separate MPX/Xorg maintenance from TigerVNC foreground acceptance

Upstream d51eb65f popup routing requires real Xorg hotplug and writable /dev/uinput; it cannot establish Halo TigerVNC behavior. No driver port, device access or sandbox bypass is introduced. Extend the existing optional GTK4 application owner after its original three button effects: observe an owned popover, require background keyboard refusal with unchanged popup/text, close via the native facade foreground key path, and type/save exact Unicode through one explicitly foreground driver call. Exact PID/window grants and unforced supervisor cleanup are retained. Fixture/workflow syntax passes; real TigerVNC application qualification is pending. This is not a verified defect, an MPX test or new production acceptance. No paid arm or score row.


### SET462 application evidence — first popup attempt

Run [40014360466](https://github.com/tanishqkancharla/opensky/actions/runs/40014360466) on SDK `a5cc4945bee09737d70456eb564b9afe73fecf4a`, driver `13505413d11c40cc91092df5c0bcb7e2cfc3e289`: all three original counters passed; the popup visibly mapped, background Escape refused with `background_unavailable` without changing it, and explicitly foreground Escape closed it with zero item activations. The later text-entry ref click returned `effect: unverifiable` and did **not** focus the field. The driver observation reported apparent window-relative child bounds as desktop coordinates, producing off-screen entries; its AT-SPI `activate` action did not focus the entry. Raw toolkit extents were not captured, so the responsible transform is not isolated. This remains an unsupported ref-click/focus outcome, with the failed assertion and four unforced cleanup receipts retained. No typing was dispatched in that attempt.

The next independent owner uses one explicit foreground Tab after Escape, requiring independently sampled entry focus before any typing. This qualifies keyboard navigation if it passes; it does not repair or establish GTK4 text-entry ref clicks, coordinate bounds, pointer input or MPX. No uncertain input is replayed.


### SET462 qualified keyboard scope

[Run 40014806980](https://github.com/tanishqkancharla/opensky/actions/runs/40014806980), SDK `e4ec8490582758c6eea600eba03f7379dda035a7`, reuses the byte-verified released driver `13505413d11c40cc91092df5c0bcb7e2cfc3e289`. Both original three-button owners pass. The owned popup maps, background Escape refuses without changing it, foreground Escape closes it, foreground Tab focuses the entry, and exactly one foreground typing request produces the independently sampled and saved 49-byte Unicode payload. Four screenshots and all four unforced popup supervisor exits verify effects and cleanup. Existing bounded native paste/partial/Stop/drain/strict/rebind consumers pass, including 52 codepoints at a 500ms deadline becoming 1,000 saved before the following action; 724 Linux tests and 275 embedded SDK owners remain passing. Archive reuse is not a new binary build.

The original entry-click failure remains open as [issue #76](https://github.com/tanishqkancharla/opensky/issues/76); a keyboard control does not repair it. No driver/SDK runtime changes or release are needed for this test-only addition. No MPX, Xorg hotplug, sandboxed Bookworm browser, Mac19/66, full-source paid admission or performance improvement claim. No paid arms or score rows. [Exact calls, grants and evidence](linux-popup95.md).


## SET463 — Raw exact-entry geometry before changing GTK4 delivery

Issue #76 is a real entry-focus failure, while its coordinate cause remains unisolated. On the candidate branch only, preserve the original button and popup operations, record raw read-only AT-SPI Screen/Window extents and states for the exact owned PID, capture exact X11 geometry, and dispatch one fresh indexed entry click. If actual focus stays absent, retain that failure with no typing or keyboard fallback. All helper calls are bounded and the existing process supervisor remains authoritative. This candidate diagnostic does not replace the passing main popup keyboard owner or claim a fix. No driver or permission change, input replay, paid arm or scored task.


SET463 raw reproduction 40041483029 on SDK58825609/driver13505413 confirms that GTK4 4.8.3 reports entry Screen and Window as the same `(29,192,342,32)`, while the exact mapped X11 window is at `(426,288)` with GTK shadow inset `(14,12)`. Buttons and entry carry Visible but omit Showing; the top frame carries Showing. One fresh indexed entry click still does not focus, and no typing/fallback is sent. Four unforced cleanup receipts retained.

The driver candidate rejects a purported Screen answer that equals Window under a proven nonzero GTK/X11 origin, reuses the Window query, and applies the same coordinate policy to snapshot/cached bounds and inverse ownership tests. A missing Showing bit permits a foreground pointer only when the point lies inside the same PID/window and GTK's bounded hit test proves the exact observed object/descendant; unknown/mismatch/redirect cannot grant this exception. Existing stale identity, foreground authorization and no-replay checks remain. Native origin `(0,0)` cannot be inferred from coordinate equality and retains the existing Screen policy; non-GTK/Wayland behavior remains unchanged. Actual fixed-driver effects and regression checks pending.


SET463 candidate review tightens the missing-Showing exception to require a fresh Visible state as well as exact point ownership inside the same PID/window. Hidden or unresponsive objects, unknown hits, siblings and redirects cannot grant it. Superseded first candidate CI is retained/cancelled before qualification; no result is relabeled as acceptance.


SET463 regression ownership: retain the original three-button owner and main popup keyboard control. Add a separate optional `entry_probe` that records raw geometry, requires actual field focus after one fresh ref click (bounded observation wait, never repeated input), then verifies that an obsolete closed-popup token refuses with `stale_element_token` without changing focus/text/counters/activation count. Only after those assertions may one Unicode typing request run. The shared helper remains private fixture code; existing default/release lanes are unchanged. New probe syntax passes; fixed-driver application acceptance is pending.


SET463 build receipt: exact driver4c30d7de compiles and passes 725 Linux tests/three TLS owners. Candidate archive81720a73 and ELFa0582314 match source4c30d7de/build SDK74ad843b and Bookworm ABI. Authorize only these exact candidate bytes for the next fresh consumer; desktop acceptance remains pending. The separate entry/stale owner reuses these bytes instead of recompiling unchanged Rust. It preserves the original popup keyboard control and cannot grant production/paid/browser acceptance.


SET463 first fixed-driver run40042196272 corrects the entry's screen frame to `(469,492,342,32)` but still fails actual entry focus: the bounded point proof does not establish a pointer route, so the original `activate` action is used. This remains a failed application result despite 725 passing Linux units. Preserve all four unforced cleanup receipts and zero typing.

Remove the speculative missing-Showing pointer exception entirely. Preserve the strict pointer gate. An explicitly foreground, single left ref click without usable pointer placement focuses an exact native Editable/Focusable/Visible object through Component.GrabFocus instead of its activate/submit action. Web/background actions and other click shapes are unchanged. Once focus is dispatched, missing acknowledgement/readback reports uncertainty and never falls through to activation or a second input route. A private fixture activation counter verifies that focusing/typing does not submit the field. Replace the false off-screen diagnosis with an unconfirmed-visibility note; actual screenshots remain authoritative. New candidate actual focus/Unicode/stale-ref/activation effects pending.


SET463 focus timeout guard: track the real focus dispatch phase outside the bounded future. If the outer action budget expires after GrabFocus started, return an unverified focus receipt and observe before further input; never label it no-input or fall through to activate. The guard changes no successful input sequence. Candidate remains unqualified until source-pinned native effects pass.


SET463 semantic limitation retained: run40043776187 on driver8c0f148c and run40043907707 on final driver096490a1 still fail the semantic entry-focus assertion. Component.GrabFocus is dispatched but the actual entry remains unfocused; text and new activation counter stay empty/zero, no typing follows. Do not relabel these tests green, weaken Showing, grant an unknown pointer, or close #76 as fully resolved. The original keyboard control remains passing.

Add a separate source-qualified pixel entry owner using the public SDK CuaDriverClient: fresh get_window_state returns a real PNG/capture_id and corrected field screenshot frame; one explicitly foreground coordinate click binds to that exact capture/session/PID/window. Require actual focus with zero activation, consumed-capture refusal (`capture_not_found`), same-session stale closed-popup refusal (`stale_element_token`), one exact 49-byte Unicode typing request, and unforced cleanup. This runs in a fresh fixture without any preceding uncertain semantic click. It verifies an explicit supported route, not a fallback/replay or semantic-ref acceptance. Actual pixel effects pending.


SET463 qualified scope: final driver096490a1 / SDK e79e1ebb, consumer40045288833, verifies capture-bound explicitly foreground XTest entry, actual focus, consumed-capture/same-session stale-popup refusals, one exact49-byte Unicode input and zero activation. Original counters/keyboard/paste/partial/Stop/drain/rebind/capture owners pass; semantic ref focus still fails in40043907707 and #76 remains open.725Linux/275embedded/3TLS pass. Stable-signed local Mac read-only capture/health retains grants; Mac implementation files are unchanged, with no new input/full acceptance. Stage0.2.45; package/publication pending. [Calls, environment, grants and limits](gtk4-entry96.md).

## SET464 — Current agent guidance must follow verified paste capabilities

The packaged text-input guide falsely said the current Linux registry lacked native_paste, and the main skill incorrectly promised conditional clipboard restoration, contradicting current capability/application receipts. Correct only these active instructions: query current capabilities, support plaintext with explicit foreground/clipboard-write/exact-readable-focused-editable preconditions, and do not restore Linux prior content. Absent tools still refuse before input; no typing substitution. Add the verified GTK4 screenshot/foreground choice without turning one toolkit failure into a global rule. Skill structure/routing stay unchanged. No model-agent performance improvement is inferred; real current-source paste/clipboard receipts and skill/package validation are separate evidence.


## SET465 — Separate unsupported toolkit focus from a driver focus guarantee

GTK4 source review after the retained #76 failure finds that the pinned4.8.3 Component.GrabFocus method unconditionally returns D-Bus NotSupported. This explains a plausible failure boundary without replaying input: the upstream implementation cannot focus a widget through that method. Exact Debian patched-source identity and the original wire reply are not captured, so this remains source evidence consistent with the observed application failure, not new runtime acceptance or a complete causal trace. Document the distinction in the current GTK4 route contract; preserve the failed semantic assertion, conservative unknown effects, working separately chosen capture-bound foreground pixel route, and open #76. No runtime/input/permission change or new paid arm. If needed, the next distinct diagnostic is one exact method-error capture on a fresh owned fixture; repeated unchanged semantic clicks add no evidence. [Pinned source and limits](gtk4-entry96.md#why-the-gtk4-semantic-focus-route-remains-unsupported).


## SET466 — Capture one exact toolkit focus reply instead of repeating an unchanged click

The #76 source diagnosis does not include the tested Debian binary's method reply. Add an optional, independent owned GTK4 protocol diagnostic: resolve the accessibility-bus connection's Unix PID through the bus daemon, find one labelled native entry inside that exact application, call Component.GrabFocus once, and retain the exact remote error plus five fresh application-state samples. Require unchanged focus/text/popup/counters and record installed GTK package/library identities. This is not SDK focus acceptance or an input fallback. Reuse the approved source/hash-pinned released driver archive; existing native consumers, failed semantic assertion and session cleanup remain unchanged. Default lanes are unaffected. Actual protocol outcome pending.


SET466 first run40159835001 stopped before any focus request (methodRequests0), because the raw D-Bus GetRoleName uses GTK vocabulary while the first lookup assumed libatspi's display names. All four supervisors exited unforced and existing native/embedded consumers passed. Preserve the failure. Select the unique exact-application label plus advertised Component and EditableText interfaces instead of the display-role string, and retain bounded raw names/roles for inspection. The corrected fresh diagnostic still allows only one method request and requires unchanged independent app state; actual reply pending.


SET466 verified: fresh consumer40160142461 on corrected harness7c33e876 reuses unchanged source096 driver bytes. The exact GTK connection/label/Component/EditableText target returns org.freedesktop.DBus.Error.NotSupported to one direct GrabFocus request (0.69ms). Five fresh application samples retain unfocused/empty/zero-activation state; all four supervisors exit unforced. GTK4.8.3+ds-2+deb12u1 and installed library hash83fef9e0 are retained. Existing embedded/native/Stop/drain/rebind consumers pass. This verifies toolkit capability only; original SDK semantic failure, missing original wire reply and open#76 remain. No product runtime, release asset, Mac signer/grant, paid arm or score change. [Evidence and reproduction](gtk4-focus-protocol99.md).


## SET467 — Inspect exact point ownership without repeating unsupported focus

After the fresh Debian GTK4 GrabFocus NotSupported reply, further input would repeat a known unsupported route. Add a separate optional read-only mode to the existing exact-application protocol owner: collect entry Screen/Window bounds, Contains at its Window-coordinate center, a bounded same-application GetAccessibleAtPoint chain, native window geometry and five unchanged app-state samples. The mode makes zero focus/input requests, preserves the existing focus-capability owner/default lanes and cannot grant SDK point/focus acceptance or relax Showing/stale/foreground gates. Reuse the approved unchanged driver archive. Actual point-query result pending; unknown/null/error is retained as evidence, never treated as point ownership.


SET467 verified in40174593340 on harnessfdb55619/unchanged released096 driver: entry Window and Screen bounds29,192,342,32; Contains at200,208 is true, but one top-level GetAccessibleAtPoint returns null and no exact target is on the hit chain. Five app samples remain unchanged, with zero focus/input requests and four unforced exits. Existing consumer gates pass. This captures a toolkit proof gap, not SDK pointer/focus support or the complete cause of the older internal driver decision. Do not weaken Showing/ownership gates or repeat unsupported focus. A separate possible driver correction is to preserve authoritative NotSupported as actionable refusal while retaining uncertainty on missing/timeout replies; it is not implemented by this diagnostic. [Evidence and limits](gtk4-point-protocol100.md).


## SET468 — Preserve an authoritative unsupported widget-focus reply

The Linux foreground ref-click route discards Component.GrabFocus's error, polls for a focus readback, and can return an ordinary unverified result after GTK4 explicitly rejected the method. Driver candidate `5f5c17bbc2a9f8c6260d151ec734b86fab164ae8` preserves only the exact remote D-Bus `org.freedesktop.DBus.Error.NotSupported` as `native_focus_unavailable`. Local Unsupported, transport failures, missing replies and timeouts remain uncertain. No second route, pointer fallback, activation action or input replay is added. Authorized window activation may already have occurred; the refusal cannot promise rollback or no desktop effects. An unrelated confirming window change cannot promote the refused widget action into verified input. Existing exact-target, stale-observation and pointer ownership gates remain.

The new independent SDK owner starts a fresh GTK4 fixture, sends exactly one freshly observed foreground ref click, requires the exact refusal, captures five independent application samples and before/after screenshots, and checks empty saved text, unchanged focus/counters/popup and zero text/key/fallback calls. Its bounded grant excludes typing and keyboard tools. Run40191634139 first exercises the owner against the unchanged released096 archive as a deliberate before/mutation test; the old SDK call returned normally while five fresh samples stayed unfocused/empty/zero-activation. The owner failed at its exact-code assertion and all four supervisors exited unforced. Candidate Linux728/platform,345/driver,68/contract and1162/core units pass. The existing semantic-positive entry owner remains separate and failed, and the working independently chosen capture-bound pixel route remains separate. This correction does not add GTK4 semantic focus support or close#76. Linux build/application qualification and release are pending; no paid arm or score change.


SET468 qualified: run40191882567 on SDK/build0b1d73ae and exact driver5f5c17bb passes the fresh SDK negative owner: native_focus_unavailable preserves the exact toolkit NotSupported, five independent samples remain unfocused/empty/zero-activation, and before/after screenshot hashes match. One foreground ref click, no fallback/replay, SDK detach and four unforced exits. Existing275 embedded, native paste/partial/Stop/drain/rebind, GTK buttons/keyboard and separately chosen capture-bound pixel entry/refusals pass; pixel Unicode saves exactly49bytes with zero submission.728 Linux and3TLS owners pass. Three-platform builds/whole unit suites pass; no new non-Linux desktop acceptance. The old096 before/mutation owner remains deliberately failed and the original semantic-positive focus limitation remains open#76. Stage0.2.46 with exact archive6f391ff3/ELF6030faa7; release/package publication separate. [Contract and evidence](gtk4-focus-refusal101.md).


## SET469 — Cache static tool contracts rather than regenerating every schema

Upstream [trycua/cua#5977](https://github.com/trycua/cua/pull/5977), authored by Georgios Konstantopoulos, caches the compiled manifest and shared ActionResult schema once per process while keeping the public owned-copy APIs. Port the original commit with authorship and source trailer preserved. This removes repeated schemars work during tool lookup without changing tools or their payloads. The fork's existing validator/index caches remain.

On exact same-profile Mac release binaries (base5f5c17bb, candidate9b44434c), seven randomized-order metadata-only MCP pairs measure median startup-to-first-list64.12ms versus10.52ms (83.6% lower locally). All66 tool definitions are byte-equivalent after canonical JSON encoding, SHA256ba65b82eed202e5c41433c31cd6c4edfc30cc56e52b43fd287795f63806e46b7. Existing68 contract/1159 Mac core units pass before and after. All17 isolated processes exit unforced; only initialize/tools-list are sent, with zero tools/call. This is a bounded protocol/startup measurement, not an agent-parity score, application-input acceptance or a universal latency promise. Installed Mac driver/signing/grants unchanged; no paid arms. Cross-platform and packaged-native qualification pending.


SET469 qualified: all three platform public CLI/MCP exports match base5f exactly; whole platform/contract/core/driver suites pass in40320069274. Source-pinned Bookworm archiveed7cb28f/ELF5054ba89 and fresh consumer40320077687 pass275 embedded plus existing native paste/partial/Stop/drain/rebind/GTK4 positive input and explicit refusal owners; all owned supervisors exit unforced. Stable-signed Mac source9b retains signer/grants and actual250/50ms settings, with exact original Calendar read-only capture/WindowServer health. No new input/full Mac/Windows GUI/Wayland/browser sandbox or paid-agent acceptance. Stage0.2.47; package/publication verified separately. [Evidence and limits](manifest-cache102.md).

## Upstream agent runtime

### UP-01 — Fork-specific startup and verbose observations (contract-confirmed)

The previous runtime required a private identity command even when the
upstream driver supported the desired operation. A plain shell binding also
needed another explicit observation. The new driver path checks the upstream
version and local tool schemas. The agent binding emits one bounded text view,
then returns diffs. Doctor reports setup and permission gaps. Existing exact
browser credentials can be used without profile preparation. The npm package
no longer exports the fork binary manifest.

Evidence comes from test/driver-install.test.ts, test/cli.test.ts and
test/agent*.test.ts. The installed macOS 0.52.0 binary passed offline discovery.
The 0.82.1 source informed the contracts. No live GUI speedup, new platform
acceptance or browser launch coverage is claimed. A 120-row fixture enforces
a character budget for one edit. The tradeoff is that ambiguous windows need
an explicit ID and truncated views may require a query. Historical fork
build workflows and old SDK features such as native_paste still need review.

### UP-02 — Strict REPL hook availability (contract-confirmed)

Bun 1.4.2 passed the finite VM microtask probe but threw when the evaluator
first installed V8 promise hooks. Strict setup now exercises the actual
promise-context dependency before admitting a cell. The isolated strict
runtime probe reports unsupported on this host. Use Node for strict evaluation.
This does not change ordinary trusted REPL execution.

### UP-03 — Live upstream CLI and compact observations (live-confirmed, macOS)

The 0.82.1 CLI rejected the old call --raw flag. Its permissions status
command also rejected --socket and would otherwise have checked the installed
0.52.0 app. Use the default structured call output and route explicit-socket
checks through check_permissions. The installed CLI and MCP probes and
SkyBench's two-stage selection exercised these paths. See the
[benchmark](live-gui-benchmark.md) and driver-install and window-state tests.

Three indistinguishable system buttons produced six spurious diff rows
after a single click. Retain visually identical duplicates at the same
source position only for diff rendering. Reject their old numeric handles
until a full refresh. This is deliberately conservative when identity is
unavailable. See test/agent-observation.test.ts. No new Linux, Windows or
screenshot acceptance is implied.

### UP-04 — Separating test infrastructure from task failures (macOS)

The initial exec pilot could not process tool approvals. The measured
controller uses per-call requests on Codex app-server. Early guard code
rejected valid raw getApp({pid,windowId}) calls and shorthand run_steps
batches. test/live-scope.test.ts now covers both and mismatched targets.
The test application also removed its own status control when advancing a
screen. The receipt proved that the input had succeeded while observation
could not confirm it. SkyBench now retains that control. Affected runs and
reruns are separated in the [benchmark](live-gui-benchmark.md). Raw events
remain local because they contain host metadata.

### UP-05 — Token-only Calculator clicks in the CLI fixture

**Contract-confirmed.** The old fixture accepted a token-only click without
updating Calculator. The fixture now resolves tokens from the current snapshot
and changes a separate display row. The CLI test checks the returned diff.
Historical SDK tests import their private runtime from `evals/legacy`.
The live benchmark still imports the packaged agent. The existing live results
predate this refactor.

### UP-06 — Retire the fork test runtime

**Contract-confirmed.** Even after the package stopped shipping the old SDK,
the persistent REPL test constructed it. The test now uses the public agent
and a small token-only CLI fixture. The active suite covers the upstream
runtime and SkyBench scope rules. Fork-specific evaluation tools, their
dependencies and CI jobs are retired. This removes their historical platform
coverage. For the old SDK, suites and CI definitions, use commit 56a5582.
The replacement Node jobs use fixtures and cannot establish live GUI support.

### UP-07 — Recovered tool errors in SkyBench summaries

**Live-confirmed.** During the post-refactor form trial the native provider
rejected indexed typing on macOS. The agent recovered and verified Cedar.
The proxy trace recorded the error while the app-server result exposed plain
text. The summary originally counted zero errors. It now joins serial requests
to proxy replies by ID, counts a failed call once across both layers and uses
both the receipt and UI status for printed pass counts. The new matrix records
one native form error. Historical summaries retain their original accounting.

### UP-08 — Separate model latency from SDK timing

**Live-confirmed.** OpenSky agent wall time dropped by 2.07 s per task while
tool time dropped by only 0.09 s. The paired SkyBench runner now compares
the same calls and exact text across two SDK builds, alternating order with
fresh app processes. All 22 pairs passed. The balanced 12 pairs differed
by +0.83 ms on average. Ten additional route pairs showed a possible
+7.1 ms increase, concentrated in the first bind. This check omits inference
and cannot measure model token consumption. See the
[report](live-gui-benchmark.md#paired-sdk-measurements).

### UP-09 — macOS permission identity

**Boundary-confirmed.** Standalone CuaDriver.app owns both its onboarding
and system permission requests. The OpenSky host now starts the unmodified
upstream driver with `--embedded` and a dedicated socket. On macOS with
0.82.1, doctor reported host attribution and the responsible bundle
`dev.opensky.desktop`. The setup window and icon were visually checked.
Both grants were off. This verifies attribution before consent, leaving
the system prompt appearance and post-grant desktop actions unverified.
Explicit driver and socket overrides still select standalone operation.

### UP-10 — Let the client orchestrate desktop calls

A code-mode client using the REPL had to manage a second evaluator and
parse outlines to filter controls. The stdio MCP server keeps bindings per
connection and exposes structured controls on request. Clients must retain
handles and explicitly observe after input. The upstream connection still
uses `mcp --legacy-mcp` for the full driver tool set (369bc5d).

**Fixture-confirmed.** Pi 1.10 discovered nine tools and its code mode
returned a Calculator display diff after a scripted click. SDK tests cover
stale controls, isolation, tab routing, images and session cleanup.
**Live-confirmed.** A scripted MCP client completed the choice, form and
route tasks in SkyBench on macOS with Cua Driver 0.82.1. This checks
native behavior only. It measures neither model cost nor agent speed.

### UP-11 — Compare Pi code mode at the model boundary

**Live-confirmed.** A code-mode tool invocation can contain several desktop
requests. Counting each as a model call inflates the interaction count.
The proxy records both levels. Pi executed 14 scoped MCP requests in eight
model tool calls on three verified SkyBench tasks. The grader now checks
the final answer alongside the receipt and visible status. Raw Cua Driver
explicitly selects its full MCP surface. The REPL stale-view retry and
native indexed typing error remain in the [results](live-gui-benchmark.md).
Pi used the shared Codex inference host because no Pi provider was signed
in. Standalone Pi latency and prompt size remain unmeasured.

### UP-12 — Separate standalone Pi usage from embedded code mode

The embedded comparison measures Pi's sandbox inside the Codex host.
The standalone runner starts Pi in JSON mode with its own subscription
profile, writes a temporary fixture-only MCP configuration and counts
completed assistant messages. Counting streaming updates would duplicate
usage. The parser rejects model changes and incomplete sessions.

**Contract-confirmed.** Synthetic event tests check cache accounting,
model identity and incomplete responses. **Live-confirmed baselines.**
All [nine fresh Codex-hosted trials](../evals/live/standalone.json)
passed with upstream 0.82.1. The native form recovered from an unsupported
indexed typing request. These baselines alone establish no Pi CLI result.

### UP-13 — Account for nested Pi tool events

**Live-confirmed.** The first standalone selection completed but grading
stopped on Pi's nested MCP completion events. The parser now checks parent
IDs and counts only outer script durations. After a regression test, all
three fresh standalone trials passed. A separate prompt experiment reduced
turns and returned text on average while increasing generated tokens.
The [report](live-gui-benchmark.md) keeps the two blocks separate. Pi and
Codex host differences prevent attributing the token gap to OpenSky alone.

### UP-14 — Send batching guidance during MCP initialization

The original standalone experiment added batching advice to the task.
OpenSky now supplies it at connection time. The stdio contract checks
ordering, error handling, reference refresh and compact output. Pi traces
record whether code-mode discovery returned the hint. The prompt flag
still refers exclusively to an extra user instruction.

**Boundary-confirmed.** All three discovery responses contained the hint
in a diagnostic block on a locked VM. The windows were listed but their
accessibility trees were empty. No task produced a receipt (0/3). SkyBench
now checks the macOS lock flag before launching each trial. We also
clarified that list_windows returns windows after Pi tried to read state
from its result. The locked runs cannot measure batching performance.
