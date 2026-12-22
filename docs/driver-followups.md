> **Historical report.** For the current upstream runtime, see the [OpenSky guides](README.md).

# Deferred driver and backend work

The 2026-09-06 rename makes OpenSky Driver the exclusive native backend.
Native implementation now belongs in the `tanishqkancharla/cua` fork under
`libs/cua-driver`; SDK integration and consumer tests remain in OpenSky.
The table records the broader acceptance work; partial implementations and exact
validation results are recorded below. Renaming alone did not fix these gaps.
Historical evidence IDs refer to [harness-friction.md](harness-friction.md).
Historical failures were not rerun or reclassified as passes here.

Scope correction (2026-09-06): OpenSky targets standalone SDK consumers. Codex
in-app browsers and Codex deliverable/handoff lifecycle are not parity gaps.
Driver-owned headless standalone Chromium is covered independently from any
in-app browser. Consumer-style SDK E2E tests are in
[../e2e/README.md](../e2e/README.md), with real-fixture prerequisites and pending
cases stated separately.

## Driver/backend requirements

New real LibreOffice observations (2026-09-07; runtime `aa31c70ee`):

- **Save dialog visibility (SET-023):** the SDK's original document window
  remains bound when LibreOffice opens a separate format-confirmation window.
  OpenSky reports no AX changes although independent native AX sees the dialog.
  Supply verified auxiliary-window/modal relationships and corresponding
  observation/input authority. Acceptance: save an edited DOCX through the
  public SDK, observe and confirm its format dialog, verify saved content, and
  preserve unrelated sibling documents. Do not infer ownership from same PID
  or a new window alone. The native-style app facade now follows the verified
  frontmost window within its bound PID on observation, fixing the observed
  app-level save workflow in TypeScript (SET-025). Explicit document-handle
  modal correlation, especially cross-process panels, still needs this work.
- **Fresh running-app discovery (SET-022):** driver `list_apps` omitted a
  visible running workspace LibreOffice instance that `list_windows` found.
  The no-overlay daemon did not run AppKit's main event loop, leaving
  NSWorkspace inventory stale. Commit `ac1352062` runs that loop without an
  overlay. Real public-SDK launch/quit discovery tests passed again against the
  exact source-stamped candidate (SET-060). Broader nonstandard-installation GUI
  targeting remains pending candidate permissions; inventory success does not
  certify Accessibility input or screenshots.

| Gap | Required capability | Acceptance before claiming parity |
| --- | --- | --- |
| Native paste, including formatted and multiline text (LIB-009) | One exact-target compound paste operation that saves all clipboard formats, writes the requested text/HTML, dispatches paste, and conditionally restores only if the clipboard still belongs to that operation. Report ambiguous delivery without replay. | Actual editable app: text, Markdown and HTML; preserved unrelated clipboard formats; concurrent user clipboard write; wrong-focus/window tests; no duplicate paste after a failed receipt. |
| Browser paste (LIB-009/014) | Exact-tab paste with actual paste semantics, format negotiation, and page-scoped input. Computer documents Markdown as source text and no browser clipboard restoration. Do not silently implement paste with typing. | Textarea/contenteditable and a paste-event listener: multiline values, HTML, Markdown source, event delivery and exact-tab isolation. |
| Complete existing-browser inventory and provider identity (LIB-014) | Automatic enumeration now binds each exact ordinary window of matching Chrome/Edge processes, returns every CDP page as a stable session-scoped provider tab ID, reconciles open/closed tabs, and preserves user-owned cleanup protection. | Contract coverage passes for multi-window discovery, stable refresh, exact action routing, selected state, disappearance, and borrowed-close refusal. Real disposable-desktop acceptance is still required for two profiles, duplicate titles/URLs, selected-tab changes, close/reopen, and cleanup that leaves user tabs open. |
| macOS/Linux trusted coordinate scroll (DRV-002) | Exact-tab trusted scrolling without silently activating a different window; preserve the underlying rejection when the platform refuses it. | A real canvas/custom scroller after a same-tab screenshot; movement visible in fresh state; background/Space changes, stale mapping and sibling isolation. |
| Semantic collection/context and text fidelity (LIB-015/021/022/023/024) | Retain required AX properties, text, source identity, order and qualifiers before projection. Supply bounded context/continuation with correct omissions and lifetime. Report readiness/change epochs if the source can prove them. | Repeat the declared generic article/list/table and separated-match probes against the exact driver build; test delayed content and virtualized lists without claiming completeness from an unchanged subset. The integrated query-context implementation passed the three collection cases in SDK run 34162512013; broader continuation/virtualization acceptance remains separate. |
| Exact action refusal details (DRV-003/005) | Preserve inner error code, reason and structured payload through the driver, CLI and MCP projection. A TypeScript parser cannot reconstruct discarded details. | Actual refused input with matching inner and public diagnostics; unknown delivery must never be automatically replayed. Existing TypeScript MCP support stays opt-in until its separate acceptance is complete. |
| Finder/Desktop and Safari/WebKit (DRV-001/SET-007) | Address Finder's nonordinary Desktop/file surface and prove exact Safari/WebKit page/window identity and input authority. | Open the requested resource, verify identity from fresh state, act on it, and clean up only proven-owned targets. |
| Native text selection/range actions (LIB-007/008) | Atomic exact-element selection/range updates when the current targeted-key route cannot deliver correct semantics or bounded latency. | Unicode, multiline and repeated-text disambiguation; cursor-before/after; background focus; visible control/selection change rather than a nominal acknowledgment. |
| Auxiliary windows and lifecycle (CLN-001/006) | Prove request-correlated sheets/panels/windows and expose exact cooperative close plus durable ownership receipts where missing. Cross-process TypeScript state transactions are a separate host concern. | Multiple windows, save sheets, interrupted close, crashes and concurrent runtimes; no broad close hotkeys or guessed sibling adoption. |
| Windows/Linux parity (SET-007) | Equivalent per-platform identity, AX/input, screenshot and cleanup contracts. | Real provisioned Windows/Linux runs; macOS fixtures do not certify these platforms. |

Fresh macOS evidence: `evals/runs/five-checkpoint-strike-opensky-1` selected a long LibreOffice paragraph through the public CUA SDK. The character-by-character fallback exceeded 60 seconds and poisoned the REPL. The later evaluator alias rejection leaves that whole attempt invalid, but does not erase this observed selection failure (SET-037). Atomic range selection and bounded cancellation/recovery remain pending.

## Host integration, not automatically a driver rewrite

These also prevent complete Computer parity, but assigning them all to the native
driver would be misleading:

- **File/remote image URLs**: `nodeRepl.emitImage` needs an authorized host asset
  resolver. The strict evaluator currently accepts in-memory bytes/data URLs and
  keeps filesystem/network access unavailable.
- **Optional browser APIs**: capabilities, clipboard inventory, read-only page
  evaluation, locators, dialogs, exports, user-tab claiming and browser history
  need actual provider implementations. Inventory/capability APIs should advertise
  only supported operations, not fabricated objects.
- **Approval mediation and real-driver CI** (SET-004/005): a host/runner must supply
  consent handling and a provisioned, permissioned desktop. The fork now provides remote Linux/Windows desktop harnesses and three-OS
  build/unit CI (SET-012). The user subsequently authorized local macOS GUI testing; its results must be
  recorded separately from hosted build/unit checks. No tests or API stubs substitute for that deployment.
- **Concurrent state persistence** (CLN-006): locking/versioned transactions belong
  in the TypeScript session store; native ownership receipts and crash recovery
  are separate requirements. The current pass preserves the existing limitation.

For each later capability, record the exact driver/host revision, a failing
baseline, the corrected fresh state, and exact cleanup evidence. Keep contract
fixtures, live controlled probes and model evaluations separately labeled.

## First SDK desktop evidence (2026-09-07)

[Run 34159847059](https://github.com/tanishqkancharla/opensky/actions/runs/34159847059)
exposed the same trusted-coordinate-scroll gap on Linux: standalone trusted CDP
input can activate the window, so the driver refuses it under the background
contract. The positive SCROLL-B01 case remains failing; Xvfb configuration does
not itself implement a valid delivery route.

STALE-B01 additionally found that CDP retained a detached control and the shared
DOM click path still called its handler. OpenSky Driver candidate `59bdc18e0`
checks node attachment in the same JS turn as dispatch and reports stale refs
without clicking. [SDK run 34160341420](https://github.com/tanishqkancharla/opensky/actions/runs/34160341420)
passed STALE-B01 against that exact build with zero discarded/replacement/sibling
activations, a real retire action, and exact owned-tab cleanup. SCROLL-B01
remained failing.
This narrow fix does not complete the other capabilities in the table.

## Subsequent implementation evidence (2026-09-07)

- Native opening now has a candidate fix for TextEdit restoring unrelated
  same-named documents: optional exact AXDocument URLs in the driver inventory,
  canonical file matching and independent ownership verification in the SDK.
  OPEN-N01 covers opening/closing the requested file with a same-named sibling.
  OPEN-N01 passed on macOS 15.7.9 with SDK `5f42f0c` and driver runtime code
  `aa31c70ee`, including exact close and a surviving readable sibling. See
  SET-017 in the friction ledger. Native selection and paste remain separate
  unresolved workflows; stable development signing is tracked in SET-018.

- Browser text/HTML/Markdown paste is implemented through the exact driver editor
  and passed all three real SDK cases in [34163189757](https://github.com/tanishqkancharla/opensky/actions/runs/34163189757).
  Native clipboard transactions, concurrent clipboard interference, and sibling
  tab paste isolation still require their separate acceptance cases.
- Query-context integration passed list/article/table context, and the same run
  passed Unicode/text and delayed-content observations (9/10 browser cases).
- Driver `f089f489a021c19ef84f5c75530ca589c82bc5ac` adds trusted mouse wheel gestures
  without the explicit focus activation in CDP dispatchMouseEvent. SCROLL-B01 passed
  visible movement and independent X11 foreground-focus history in
  [34164047110](https://github.com/tanishqkancharla/opensky/actions/runs/34164047110).
  Other platforms, Spaces, stale mappings and sibling scrollers remain separate.
- That driver preserves CLI tool-error envelopes and nonzero exit status. The SDK
  also detects partial activation from older flattened replies, verified against
  the retained real TextEdit target.
- macOS `38c05be79d0bfc7ae03d57ccb82ca6319998c736` adds exact focused/main AX window
  candidates when AppKit omits them from AXWindows. The three-OS build/unit matrix
  passed; real SDK validation awaits reauthorization of the rebuilt Mac app.


## Current macOS native range and paste evidence (2026-09-13)

SDK `595250e3a61624ffef8bf7a07d886fb392ec0f01` with driver `03d6078ff0f29acbdd1a1417d7fd34b7b110ffd0` passed five real native-selection cases and a multiline-paste regression. Selection matches live AX text, rejects ambiguity including overlapping candidates, writes one UTF-16 range/caret, and verifies exact focused-target readback. The real long-document case selected beyond a2,000-character Unicode prefix without per-character keyboard input. All six workflows verified saved files and owned-process/document cleanup. See [current validation](macos-current-validation.md).

The native paste policy on macOS is explicitly `leave`, matching the browser behavior and avoiding a racy clipboard restoration. Plaintext up to16KiB is supported for controls exposing the required AX value/range; formatted native paste and broader clipboard-interference cases remain outside this acceptance. These targeted local results do not complete the canonical release matrix, other native apps/platforms, auxiliary-window ownership, or real multi-profile existing-tab acceptance above.

The Linux Unicode mapping-lifetime correction now has four passing real SDK
checks, including a controlled application stall and the committed TYPE-L03
regression. Driver `cfe578ba53afce435486694bcb0048e81f2d9a34` subsequently passed
265 canonical Linux/Windows desktop cases, both source-installer checks, and
three-platform builds. The release binary also has passing evidence for all ten
Linux SDK cases across a baseline run and a focused workflow correction; the
three initial configuration failures remain recorded. Canonical macOS GUI
validation and unsupported ping clients remain outside this acceptance. See
[Unicode resilience validation](linux-unicode-resilience.md).
