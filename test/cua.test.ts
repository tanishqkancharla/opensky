import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { after, describe, it } from "node:test";

import { createCua, CuaTargetClosedError, CuaUnsupportedError } from "../evals/legacy/cua.js";
import type { AppState, BrowserTabInventoryEntry, OpenSky } from "../evals/legacy/types.js";

class FakeOpenSky {
  calls: Array<{ method: string; args: unknown }> = [];
  private sequence = 0;
  screenshotUrl = "";
  apps = [{ id: "com.example", displayName: "Example" }];
  discoveredTabs: BrowserTabInventoryEntry[] = [];

  async list_apps() { this.calls.push({ method: "list_apps", args: {} }); return this.apps; }
  async list_browser_tabs(args: Record<string, unknown>) {
    this.calls.push({ method: "list_browser_tabs", args });
    return this.discoveredTabs;
  }
  async get_app_state(args: Record<string, unknown>): Promise<AppState> {
    this.calls.push({ method: "get_app_state", args });
    const handle = String(args.app).startsWith("tgt_") ? String(args.app) : "tgt_app";
    return state(handle, `state:${handle}`, Boolean(args.includeScreenshot) ? this.screenshotUrl : undefined);
  }
  async open_target(args: Record<string, unknown>): Promise<AppState> {
    this.calls.push({ method: "open_target", args });
    const handle = `tgt_tab_${++this.sequence}`;
    return state(handle, `opened:${handle}`, undefined, String((args.targets as string[])[0]));
  }
  async attach_browser(args: Record<string, unknown>): Promise<AppState> {
    this.calls.push({ method: "attach_browser", args });
    const attached = state(`tgt_tab_${++this.sequence}`, "attached", undefined, "https://existing.example/");
    attached.browserConnection = { providerTabId: "provider-existing" };
    return attached;
  }
  async navigate(args: Record<string, unknown>): Promise<AppState> {
    this.calls.push({ method: "navigate", args });
    const url = typeof args.url === "string" ? args.url : `https://${String(args.action)}.example/`;
    return state(String(args.app), `navigated:${url}`, undefined, url);
  }
  async close_target(args: unknown) { this.calls.push({ method: "close_target", args }); }
  async click(args: unknown) { this.calls.push({ method: "click", args }); }
  async bring_to_front(args: unknown) { this.calls.push({ method: "bring_to_front", args }); }
  async drag(args: unknown) { this.calls.push({ method: "drag", args }); }
  async paste(args: unknown) { this.calls.push({ method: "paste", args }); }
  async press_key(args: unknown) { this.calls.push({ method: "press_key", args }); }
  async scroll(args: unknown) { this.calls.push({ method: "scroll", args }); }
  async select_text(args: unknown) { this.calls.push({ method: "select_text", args }); }
  async set_value(args: unknown) { this.calls.push({ method: "set_value", args }); }
  async type_text(args: unknown) { this.calls.push({ method: "type_text", args }); }
  async perform_secondary_action(args: unknown) { this.calls.push({ method: "perform_secondary_action", args }); }
}

describe("native-style cua facade", () => {
  it("keeps Mac named-app ambient keyboard context separate from indexed control actions", async () => {
    const fake = Object.assign(new FakeOpenSky(), {target: "mac"});
    const app = await createCua(fake as unknown as OpenSky).getApp("Example");
    fake.calls = [];
    await app.pressKey("Enter"); await app.typeText("domain"); await app.click(7);
    assert.deepEqual(fake.calls, [
      {method:"press_key",args:{app:"tgt_app",key:"Enter",scope:"app",window_change_timeout_ms:250}},
      {method:"type_text",args:{app:"tgt_app",text:"domain",scope:"app",window_change_timeout_ms:50}},
      {method:"click",args:{app:"tgt_app",element_index:7,mouse_button:undefined,click_count:undefined,window_change_timeout_ms:250}},
    ]);
  });

  it("keeps an opaque document CUA handle exact for observations and ambient keys", async () => {
    const fake = Object.assign(new FakeOpenSky(), {target: "mac"});
    const app = await createCua(fake as unknown as OpenSky).getApp("tgt_document");
    await app.getAXState(); await app.pressKey("Enter"); await app.typeText("exact");
    assert.ok(fake.calls.every(call => !(call.args as Record<string,unknown>).scope));
    assert.ok(fake.calls.every(call => (call.args as Record<string,unknown>).app === "tgt_document"));
  });

  it("opens a blank tab with an omitted URL and retains explicit provider settings", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    await cua.createBrowserTab("chrome", undefined, { sessionName: "  Parity  " });
    await cua.createBrowserTab("chrome");
    assert.deepEqual(fake.calls.filter(call => call.method === "open_target").map(call => call.args), [
      { app: "Google Chrome", targets: ["about:blank"], includeScreenshot: false, sessionName: "Parity" },
      { app: "Google Chrome", targets: ["about:blank"], includeScreenshot: false, sessionName: "Parity" },
    ]);
    await assert.rejects(() => cua.createBrowserTab("chrome", ""), /requires a URL/);
    await assert.rejects(() => cua.createBrowserTab("chrome", null as never), /URL must be a string/);
    await cua.createBrowserTab("chrome", undefined, { visible: false, sessionName: "Headless" });
    assert.deepEqual(fake.calls.at(-1), { method: "open_target", args: {
      app: "Google Chrome", targets: ["about:blank"], includeScreenshot: false,
      sessionName: "Headless", browserVisible: false,
    } });
    await cua.createBrowserTab("chrome");
    assert.equal((fake.calls.at(-1)!.args as { sessionName: string }).sessionName, "Headless");
  });

  it("emits browser documentation on first selection only, including aliases", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [{ id: "com.google.chrome", displayName: "Google Chrome" }];
    const emitted: unknown[] = [];
    const cua = createCua(fake as unknown as OpenSky, { emit: value => emitted.push(value) });
    const [browser] = await Promise.all([cua.getBrowser({ id: "chrome" }), cua.getBrowser({ id: "Google Chrome" })]);
    await cua.getBrowser({ id: "Google Chrome" });
    await cua.getBrowser();
    assert.equal(emitted.length, 1);
    assert.match(await browser.documentation(), /OpenSky browser/);
    assert.equal(emitted.length, 1, "explicit documentation returns text for the caller to display");
  });

  it("attaches an existing exact browser tab without granting close ownership", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.attachBrowserTab("chrome", {
      pid: 4242,
      windowId: 99,
      providerTabId: "provider-existing",
      sessionName: "Current Chrome",
      emit: false,
    });

    assert.deepEqual(fake.calls[0], { method: "attach_browser", args: {
      app: "Google Chrome",
      pid: 4242,
      windowId: 99,
      providerTabId: "provider-existing",
      sessionName: "Current Chrome",
      includeScreenshot: false,
    } });
    assert.equal((await cua.listTabs({ emit: false }))[0]?.providerTabId, "provider-existing");
    const before = fake.calls.length;
    await assert.rejects(() => tab.close(), /belongs to the user/);
    assert.equal(fake.calls.length, before);
  });

  it("requires a fresh full observation after ambiguous navigation failure", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.createBrowserTab("chrome", "https://example.com");
    fake.navigate = async () => { throw new Error("observation failed after navigation"); };
    await assert.rejects(() => tab.goto("https://next.example"), /observation failed/);
    await tab.getAXState();
    assert.deepEqual(fake.calls.at(-1)?.args, { app: tab.id, disableDiff: true, includeScreenshot: false });
    await tab.getAXState();
    assert.deepEqual(fake.calls.at(-1)?.args, { app: tab.id, disableDiff: undefined, includeScreenshot: false });
  });

  it("does not let an overlapping read clear a newer navigation's full-state requirement", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.createBrowserTab("chrome", "https://example.com");
    await tab.goto("https://one.example");
    const original = fake.get_app_state.bind(fake);
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    fake.get_app_state = async args => { await original(args); await gate; return state(tab.id, "old", undefined, "https://one.example/"); };
    const reading = tab.getAXState();
    await tab.goto("https://two.example");
    release();
    await reading;
    assert.equal((await cua.listTabs({ emit: false }))[0]?.url, "https://two.example", "an older observation must not overwrite newer tab metadata");
    fake.get_app_state = original;
    await tab.getAXState();
    assert.deepEqual(fake.calls.at(-1)?.args, { app: tab.id, disableDiff: true, includeScreenshot: false });
  });
  it("forwards emitted continuations and rejects mixed observation modes before dispatch", async () => {
    const fake = new FakeOpenSky();
    const tab = await createCua(fake as unknown as OpenSky).createBrowserTab("chrome", "https://example.com");
    await tab.goto("https://next.example");
    await tab.getAXState({ continuation: "context-token" });
    assert.deepEqual(fake.calls.at(-1), { method: "get_app_state", args: {
      app: "tgt_tab_1", disableDiff: undefined, includeScreenshot: false, continuation: "context-token",
    } });
    const before = fake.calls.length;
    await assert.rejects(() => tab.getAXState({ query: "x", continuation: "context-token" }), /cannot be combined/);
    await assert.rejects(() => tab.getAXState({ context: 1, continuation: "context-token" }), /cannot be combined/);
    await assert.rejects(() => tab.getAXStateAndScreenshot({ continuation: "context-token" }), /cannot be combined/);
    assert.equal(fake.calls.length, before);
  });
  it("forwards context explicitly instead of consuming a pending navigation state", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.createBrowserTab("chrome", "https://example.com");
    await tab.goto("https://next.example");
    await tab.getAXState({ context: 4 });
    assert.deepEqual(fake.calls.at(-1), {
      method: "get_app_state", args: { app: "tgt_tab_1", disableDiff: undefined, includeScreenshot: false, context_element_index: 4 },
    });
    const before = fake.calls.length;
    await assert.rejects(() => tab.getAXState({ query: "x", context: 4 }), /cannot be combined/);
    await assert.rejects(() => tab.getAXStateAndScreenshot({ context: 4 }), /cannot be combined/);
    assert.equal(fake.calls.length, before);
    await tab.getAXState();
    assert.equal(fake.calls.length, before + 1, "historical navigation state was superseded");
  });
  it("rejects browser argument mistakes before discovery or target creation", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [{ id: "com.google.chrome", displayName: "Google Chrome" }];
    const cua = createCua(fake as unknown as OpenSky);
    for (const options of ["chrome", null, [], { browser: "chrome" }, { id: 42 }, { url: false }, { url: "https://example.com", extra: undefined }]) {
      await assert.rejects(() => cua.getBrowser(options as never), /Invalid params/);
    }
    await assert.rejects(() => Reflect.apply(cua.getBrowser, cua, [{ id: "chrome" }, "extra"]), /Invalid params/);
    for (const options of ["eval", null, [], { visible: "yes" }, { sessionName: 42 }, { url: "https://example.com" }]) {
      await assert.rejects(() => cua.createBrowserTab("chrome", "https://example.com", options as never), /Invalid params/);
    }
    assert.deepEqual(fake.calls, [], "invalid calls must not discover apps or create targets");
    const browser = await cua.getBrowser({ id: "chrome" });
    const before = fake.calls.length;
    for (const args of [["https://example.com"], [{}], [undefined]]) {
      await assert.rejects(() => Reflect.apply(browser.tabs.new, browser.tabs, args), /takes no arguments.*createBrowserTab/);
    }
    assert.equal(fake.calls.length, before);
    assert.match(await browser.documentation(), /tabs\.new\(\).*about:blank/);
    assert.match(await browser.documentation(), /getBrowser\(\{id\?, url\?\}\)/);
  });

  it("binds app actions to the exact handle and translates camelCase arguments", async () => {
    const fake = new FakeOpenSky();
    const emitted: unknown[] = [];
    const cua = createCua(fake as unknown as OpenSky, { emit: (value) => emitted.push(value) });
    const app = await cua.getApp("Example");
    assert.deepEqual(fake.calls[0], {
      method: "get_app_state",
      args: { app: "Example", scope: "app", disableDiff: true, includeScreenshot: false },
    });
    await app.click(7, { mouseButton: "right", clickCount: 1 });
    await app.scroll([10, 20], "down", 2);
    await app.selectText(8, "needle", { prefix: "pre", suffix: "post", selectionType: "cursor_after" });
    await app.performSecondaryAction(9, "Show Menu");

    assert.deepEqual(fake.calls.slice(1), [
      { method: "click", args: { app: "tgt_app", element_index: 7, mouse_button: "right", click_count: 1 } },
      { method: "scroll", args: { app: "tgt_app", x: 10, y: 20, direction: "down", pages: 2 } },
      { method: "select_text", args: { app: "tgt_app", element_index: 8, text: "needle", prefix: "pre", suffix: "post", selection_type: "cursor_after" } },
      { method: "perform_secondary_action", args: { app: "tgt_app", element_index: 9, action: "Show Menu" } },
    ]);
    assert.match(String(emitted[0]), /Native app handle API/);
    assert.match(String(emitted[0]), /selectionType is "text" \| "cursor_before" \| "cursor_after" \(default text\)/);
    assert.deepEqual(emitted.slice(1), ["state:tgt_app"]);
  });

  it("keeps sibling tabs distinct and fails a closed handle before legacy dispatch", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const first = await cua.createBrowserTab("chrome", "https://one.example/");
    const second = await cua.createBrowserTab("chrome", "https://two.example/");
    assert.notEqual(first.id, second.id);
    await first.close();
    const callsAfterClose = fake.calls.length;
    await assert.rejects(() => first.click(1), CuaTargetClosedError);
    assert.equal(fake.calls.length, callsAfterClose);
    assert.deepEqual((await cua.listTabs()).map((tab) => tab.id), [second.id]);
  });

  it("provides owned browser lifecycle and exact history navigation", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.createBrowserTab("chrome", "https://start.example/", { sessionName: "eval" });
    await tab.goto("https://next.example/");
    await tab.back();
    await tab.forward();
    await tab.reload();
    assert.deepEqual(fake.calls.filter((call) => call.method === "navigate").map((call) => call.args), [
      { app: tab.id, url: "https://next.example/", includeScreenshot: false },
      { app: tab.id, action: "back", includeScreenshot: false },
      { app: tab.id, action: "forward", includeScreenshot: false },
      { app: tab.id, action: "reload", includeScreenshot: false },
    ]);
    const callsBeforeSettledObservation = fake.calls.length;
    assert.equal(await tab.getAXState({ emit: false }), `state:${tab.id}`);
    assert.equal(fake.calls.length, callsBeforeSettledObservation + 1, "navigation must not serve a cached observation");
    assert.deepEqual(fake.calls.at(-1)?.args, { app: tab.id, disableDiff: true, includeScreenshot: false }, "first visible state cannot diff against an unseen navigation snapshot");
    await tab.goto("https://action-after-navigation.example/");
    await tab.pressKey("Return");
    const callsBeforeFreshObservation = fake.calls.length;
    await tab.getAXState({ emit: false });
    assert.equal(fake.calls.length, callsBeforeFreshObservation + 1, "an intervening mutation must invalidate the pending navigation state");
    const state = await cua.getState({ emit: false });
    assert.equal(state.browsers[0]?.id, "chrome");
    assert.equal(state.browsers[0]?.tabs[0]?.id, tab.id);
    assert.equal((await cua.getTab(tab.id, { emit: false })).id, tab.id);
    assert.deepEqual(fake.calls.at(-1), {
      method: "get_app_state",
      args: { app: tab.id, disableDiff: true, includeScreenshot: false },
    });
  });

  it("discovers installed browser providers before any tab is owned", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [
      { id: "/Applications/Microsoft Edge.app", displayName: "Microsoft Edge" },
      { id: "com.google.Chrome", displayName: "Google Chrome" },
      { id: "com.example", displayName: "Example" },
    ];
    const emitted: unknown[] = [];
    const cua = createCua(fake as unknown as OpenSky, { emit: (value) => emitted.push(value) });

    assert.deepEqual(await cua.listBrowsers({ emit: false }), [
      { id: "edge", name: "Microsoft Edge", family: "chromium", type: "cdp", profileName: undefined },
      { id: "chrome", name: "Google Chrome", family: "chromium", type: "cdp", profileName: undefined },
    ]);
    const state = await cua.getState({ emit: false });
    assert.deepEqual(state.browsers.map(({ id, tabs }) => ({ id, tabs })), [
      { id: "edge", tabs: [] },
      { id: "chrome", tabs: [] },
    ]);
    assert.equal((await cua.getBrowser()).browserId, "chrome", "Chrome should be the default provider when both are installed");
    assert.match(String(emitted.at(-1)), /OpenSky browser "chrome"/);
  });

  it("selects browser providers by explicit id or normalized URL without requiring an owned tab", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [{ id: "com.microsoft.edgemac", displayName: "Microsoft Edge" }];
    const cua = createCua(fake as unknown as OpenSky);

    assert.equal((await cua.getBrowser({ id: "Microsoft Edge", url: "example.com" })).browserId, "edge", "an explicit provider takes precedence after the URL hint is validated");
    assert.equal((await cua.getBrowser({ url: "example.com" })).browserId, "edge");
    await assert.rejects(() => cua.getBrowser({ id: "chrome" }), /not installed or available/);
    await assert.rejects(() => cua.getBrowser({ id: "edge", url: "not a URL" }), /getBrowser/);
    await assert.rejects(() => cua.getBrowser({ url: "" }), /getBrowser/);
    await assert.rejects(() => cua.getBrowser({ url: "file:\/\/\/tmp\/example" }), /getBrowser/);
  });

  it("uses a normalized URL to recover the provider of an exact owned tab", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [
      { id: "com.google.Chrome", displayName: "Google Chrome" },
      { id: "com.microsoft.edgemac", displayName: "Microsoft Edge" },
    ];
    const cua = createCua(fake as unknown as OpenSky);
    await cua.createBrowserTab("edge", "example.com");

    assert.equal((await cua.getBrowser({ url: "example.com" })).browserId, "edge");
  });

  it("recognizes each supported provider identifier without relying on its display name", async () => {
    const cases = [
      { app: { id: "com.google.Chrome", displayName: "Other" }, browserId: "chrome" },
      { app: { id: "/Applications/Google Chrome.app", displayName: "Other" }, browserId: "chrome" },
      { app: { id: "other", displayName: "Google Chrome" }, browserId: "chrome" },
      { app: { id: "com.microsoft.edgemac", displayName: "Other" }, browserId: "edge" },
      { app: { id: "/Applications/Microsoft Edge.app", displayName: "Other" }, browserId: "edge" },
      { app: { id: "other", displayName: "Microsoft Edge" }, browserId: "edge" },
    ] as const;
    for (const { app, browserId } of cases) {
      const fake = new FakeOpenSky();
      fake.apps = [app];
      const cua = createCua(fake as unknown as OpenSky);
      assert.deepEqual((await cua.listBrowsers({ emit: false })).map((browser) => browser.id), [browserId]);
    }

    const unrelated = new FakeOpenSky();
    unrelated.apps = [{ id: "/Applications/Chrome Remote Desktop.app", displayName: "Chromium Helper" }];
    const cua = createCua(unrelated as unknown as OpenSky);
    assert.deepEqual(await cua.listBrowsers({ emit: false }), []);
    await assert.rejects(() => cua.getBrowser(), /no supported installed browser provider/);
  });

  it("keeps an owned provider discoverable when the installed-app catalog omits it", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const tab = await cua.createBrowserTab("chrome", "https://example.com/");

    assert.deepEqual((await cua.getState({ emit: false })).browsers.map((browser) => browser.id), ["chrome"]);
    assert.equal((await cua.getBrowser({ id: "chrome" })).browserId, "chrome");
    await tab.close();
    await assert.rejects(() => cua.getBrowser({ id: "chrome" }), /not installed or available/);
  });

  it("labels populated and empty state inventories as provider-discovered", async () => {
    const fake = new FakeOpenSky();
    const emitted: unknown[] = [];
    const cua = createCua(fake as unknown as OpenSky, { emit: (value) => emitted.push(value) });
    const before = await cua.getState();
    assert.equal(before.tabInventoryScope, "provider-discovered");
    assert.deepEqual(before.browsers, []);
    assert.equal((emitted.at(-1) as typeof before).tabInventoryScope, "provider-discovered");
    const tab = await cua.createBrowserTab("chrome", "https://example.com/");
    const during = await cua.getState();
    assert.equal(during.tabInventoryScope, "provider-discovered");
    assert.equal(during.browsers[0]?.tabs[0]?.id, tab.id);
    await tab.close();
    const after = await cua.getState();
    assert.equal(after.tabInventoryScope, "provider-discovered");
    assert.deepEqual(after.browsers, []);
  });

  it("discovers existing provider tabs through listTabs and keeps them actionable but user-owned", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [{ id: "com.google.Chrome", displayName: "Google Chrome", isRunning: true }];
    fake.discoveredTabs = [
      {
        targetHandle: "tgt_existing_one",
        providerTabId: "provider-one",
        pid: 4242,
        windowId: 91,
        title: "One",
        url: "https://one.example/",
        active: false,
        owned: false,
      },
      {
        targetHandle: "tgt_existing_two",
        providerTabId: "provider-two",
        pid: 4242,
        windowId: 91,
        title: "Two",
        url: "https://two.example/",
        active: true,
        owned: false,
      },
    ];
    const cua = createCua(fake as unknown as OpenSky);

    const first = await cua.listTabs({ browser: "chrome", emit: false });
    assert.deepEqual(first.map(tab => ({ id: tab.id, providerTabId: tab.providerTabId, active: tab.active, owned: tab.owned })), [
      { id: "tgt_existing_one", providerTabId: "provider-one", active: false, owned: false },
      { id: "tgt_existing_two", providerTabId: "provider-two", active: true, owned: false },
    ]);
    const browser = await cua.getBrowser({ id: "chrome" });
    assert.equal((await browser.tabs.selected())?.id, "tgt_existing_two");
    const tab = await cua.getTab("tgt_existing_two", { browser: "chrome", emit: false });
    await tab.goto("https://next.example/");
    assert.equal((fake.calls.find(call => call.method === "navigate")?.args as { app: string }).app, "tgt_existing_two");
    await assert.rejects(() => tab.close(), /belongs to the user/);

    fake.discoveredTabs = [{ ...fake.discoveredTabs[1]!, title: "Two updated", active: true }];
    const refreshed = await cua.listTabs({ browser: "chrome", emit: false });
    assert.deepEqual(refreshed.map(item => [item.id, item.title]), [["tgt_existing_two", "Two updated"]]);

    fake.apps = [{ id: "com.google.Chrome", displayName: "Google Chrome", isRunning: false }];
    assert.deepEqual(await cua.listTabs({ browser: "chrome", emit: false }), []);
  });

  it("matches the current bound browser.tabs lifecycle and session naming ergonomics", async () => {
    const fake = new FakeOpenSky();
    fake.apps = [{ id: "com.google.Chrome", displayName: "Google Chrome" }];
    const cua = createCua(fake as unknown as OpenSky);
    const browser = await cua.getBrowser({ id: "chrome" });

    assert.equal(await browser.tabs.selected(), undefined);
    await browser.nameSession("  evaluator  ");
    assert.equal((await cua.listBrowsers({ emit: false }))[0]?.profileName, "evaluator");
    await assert.rejects(() => browser.nameSession("   "), /must contain non-whitespace text/);

    const tab = await browser.tabs.new();
    assert.deepEqual(fake.calls.find((call) => call.method === "open_target")?.args, {
      app: "Google Chrome",
      targets: ["about:blank"],
      includeScreenshot: false,
      sessionName: "evaluator",
    });
    assert.equal((await browser.tabs.selected())?.id, tab.id);
    assert.deepEqual((await browser.tabs.list()).map(({ id, browserId, url }) => ({ id, browserId, url })), [
      { id: tab.id, browserId: "chrome", url: "about:blank" },
    ]);
    assert.equal((await browser.tabs.get(tab.id)).id, tab.id);
    const second = await browser.tabs.new();
    assert.equal(await browser.tabs.selected(), undefined, "selection is unprovable across two isolated owned browser sessions");
    await second.close();
    assert.equal((await browser.tabs.selected())?.id, tab.id);
    await tab.close();
    assert.equal(await browser.tabs.selected(), undefined);
  });

  it("matches native observation defaults and returns screenshot bytes", async () => {
    const fake = new FakeOpenSky();
    const dir = await mkdtemp(join(tmpdir(), "opensky-cua-facade-"));
    after(() => rm(dir, { recursive: true, force: true }));
    const screenshot = join(dir, "screen.png");
    await writeFile(screenshot, Buffer.from([137, 80, 78, 71]));
    fake.screenshotUrl = pathToFileURL(screenshot).href;
    const cua = createCua(fake as unknown as OpenSky);
    const app = await cua.getApp("Example");
    await app.getAXState({ disableDiffing: true, emit: false });
    await app.getAXState({ query: "needle", emit: false });
    const bytes = await app.getScreenshot({ emit: false });
    const combined = await app.getAXStateAndScreenshot({ disableDiffing: true, emit: false });
    assert.deepEqual([...bytes], [137, 80, 78, 71]);
    assert.deepEqual([...combined.screenshot!], [137, 80, 78, 71]);
    assert.deepEqual(fake.calls.filter((call) => call.method === "get_app_state").slice(1).map((call) => call.args), [
      { app: "tgt_app", scope: "app", disableDiff: true, includeScreenshot: false },
      { app: "tgt_app", scope: "app", disableDiff: undefined, includeScreenshot: false, query: "needle" },
      { app: "tgt_app", scope: "app", disableDiff: undefined, includeScreenshot: true, includeAccessibilityTree: false },
      { app: "tgt_app", scope: "app", disableDiff: true, includeScreenshot: true },
    ]);
  });

  it("throws precise unsupported errors without no-ops or fallback dispatch", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    await assert.rejects(() => cua.createBrowserTab("iab", "https://example.com"), CuaUnsupportedError);
    const normalized = await cua.createBrowserTab("chrome", "example.com");
    assert.deepEqual(fake.calls.at(-1), {
      method: "open_target",
      args: { app: "Google Chrome", targets: ["https://example.com/"], includeScreenshot: false },
    });
    await normalized.close();
    const tab = await cua.createBrowserTab("chrome", "https://example.com");
    const before = fake.calls.length;
    await assert.rejects(() => tab.markDeliverable(), /no host callback was configured/);
    await assert.rejects(() => tab.markHandoff(), /no host callback was configured/);
    assert.equal(fake.calls.length, before);
  });
});

function state(handle: string, text: string, screenshotUrl?: string, url?: string): AppState {
  return {
    app: "Example",
    targetHandle: handle as `tgt_${string}`,
    text,
    screenshot: screenshotUrl ? { url: screenshotUrl, format: "png" } : null,
    target: url ? {
      handle: handle as `tgt_${string}`,
      requested: [url],
      resourceKind: "url",
      requestDispatch: "sent",
      window: { id: 1, source: "launch_result", correlation: "new_since_request" },
      document: { freshness: "current", url, requestRelation: "exact" },
      tab: { status: "verified", url, title: url },
    } : undefined,
  };
}


describe("Remaining verified campaign contracts", () => {
it("uses current app scope only for ambient Mac app keyboard calls",async()=>{
    for(const target of ["mac","linux","win"]){
      const fake=Object.assign(new FakeOpenSky(),{target});const cua=createCua(fake as unknown as OpenSky);
      const app=await cua.getApp("Example");
      await app.pressKey("super+n");await app.typeText("new");await app.pressKey("Return",2);
      const exact=await cua.getApp("tgt_exact");await exact.pressKey("super+n");await exact.typeText("fixed");
      const calls=fake.calls.filter(c=>c.method==="press_key"||c.method==="type_text");
      assert.deepEqual(calls.map(c=>(c.args as {scope?:string}).scope),[target==="mac"?"app":undefined,target==="mac"?"app":undefined,undefined,undefined,undefined]);
    }
  });

it("uses foreground for Mac native image clicks and indexed double-clicks, preserving explicit delivery", async () => {
    const directory = await mkdtemp(join(tmpdir(), "cua-pointer-routing-"));
    after(() => rm(directory, { recursive: true, force: true }));
    const path = join(directory, "image.png");
    await writeFile(path, Buffer.from([137,80,78,71,13,10,26,10]));
    for (const target of ["mac", "linux", "win"] as const) {
      const fake = new FakeOpenSky() as FakeOpenSky & {target: string};
      fake.target = target;
      const original = fake.get_app_state.bind(fake);
      let typed = false;
      fake.get_app_state = async args => {
        const result = await original(args);
        if (args.includeScreenshot) result.screenshot = {url: pathToFileURL(path).href,width:100,height:100,format:"png",
          ...(typed ? {coordinateSpace:"viewport_css_px" as const} : {})};
        return result;
      };
      const app = await createCua(fake as unknown as OpenSky).getApp("Example");
      await app.getScreenshot({emit:false});await app.click([20,30]);
      const mode = (fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode;
      assert.equal(mode,target === "mac" ? "foreground" : undefined);
      await app.click(2);
      assert.equal((fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode,undefined);
      await app.click(2, {clickCount:2});
      assert.equal((fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode,target === "mac" ? "foreground" : undefined);
      await app.click(2, {clickCount:2,deliveryMode:"background"});
      assert.equal((fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode,"background");
      typed = true;await app.getScreenshot({emit:false});await app.click([20,30]);
      assert.equal((fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode,undefined);
      await app.getAXState({emit:false});await app.click([20,30]);
      assert.equal((fake.calls.at(-1)!.args as {delivery_mode?:string}).delivery_mode,undefined);
    }
  });

it("retains context-menu focus only for fresh native Mac pixel right-clicks, and stops on uncertain activation", async () => {
    const directory = await mkdtemp(join(tmpdir(), "cua-menu-routing-"));
    try {
      const path = join(directory, "image.png"); await writeFile(path, Buffer.from([137,80,78,71,13,10,26,10]));
      for (const platform of ["mac", "linux", "win"] as const) {
        const fake = Object.assign(new FakeOpenSky(), {target: platform});
        const original = fake.get_app_state.bind(fake); let typed = false;
        fake.get_app_state = async args => {const result = await original(args);
          if (args.includeScreenshot) result.screenshot = {url:pathToFileURL(path).href,width:100,height:100,format:"png",
            ...(typed ? {coordinateSpace:"viewport_css_px" as const} : {})}; return result;};
        const app = await createCua(fake as unknown as OpenSky).getApp("Example");
        await app.getScreenshot({emit:false}); await app.click([20,30], {mouseButton:"r"});
        const actions = fake.calls.filter(c=>c.method==="click" || c.method==="bring_to_front");
        assert.deepEqual(actions.map(c=>c.method), platform==="mac" ? ["bring_to_front","click"] : ["click"]);
        assert.equal((actions.at(-1)!.args as {delivery_mode?:string}).delivery_mode,platform==="mac" ? "foreground" : undefined);
        fake.calls=[]; await app.click(2, {mouseButton:"right"});
        typed=true; await app.getScreenshot({emit:false}); await app.click([20,30], {mouseButton:"right"});
        await app.getAXState({emit:false}); await app.click([20,30], {mouseButton:"right"});
        assert.equal(fake.calls.some(c=>c.method==="bring_to_front"),false);
        if(platform==="mac") {
          typed=false; await app.getScreenshot({emit:false}); fake.calls=[];
          fake.bring_to_front=async()=>{throw Error("Activation uncertain; observe before retrying");};
          await assert.rejects(app.click([20,30], {mouseButton:"right"}), /Activation uncertain/);
          assert.equal(fake.calls.some(c=>c.method==="click"),false);
        }
      }
    } finally {await rm(directory,{recursive:true,force:true});}
  });

it("bounds auxiliary Mac key/text/value/click/secondary observation without changing non-Mac calls", async () => {
    for (const target of ["mac", "linux"]) {
      const fake=Object.assign(new FakeOpenSky(),{target});
      const cua=createCua(fake as unknown as OpenSky,{emit:()=>{}});
      const app=await cua.getApp("Example");await app.pressKey("super+l");await app.click(2);await app.setValue(2,"Replacement");await app.typeText("Typed");await app.performSecondaryAction(2,"press");
      for(const call of fake.calls.filter(c=>c.method==="press_key"||c.method==="click"||c.method==="set_value"||c.method==="type_text"||c.method==="perform_secondary_action")){
        const args=call.args as Record<string,unknown>;
        assert.equal(args.window_change_timeout_ms,target==="mac"?(["type_text","set_value"].includes(call.method)?50:250):undefined);
        assert.equal(args.app,"tgt_app");
        if(call.method==="set_value")assert.equal(args.allow_scripted_rename,target==="mac"?false:undefined);
      }
    }
  });

it("emits bounded app guidance once after a successful binding, preserving every state and driver call", async () => {
    const fake = new FakeOpenSky();
    const original = fake.get_app_state.bind(fake);
    fake.get_app_state = async args => {
      if (args.app === "Missing") {
        fake.calls.push({ method: "get_app_state", args });
        throw new Error("Missing app");
      }
      return original(args);
    };
    const emitted: unknown[] = [];
    const cua = createCua(fake as unknown as OpenSky, { emit: value => emitted.push(value) });
    await assert.rejects(cua.getApp("Missing"), /Missing app/);
    assert.deepEqual(emitted, []);
    await cua.getApp("Example");
    await cua.getApp("Other");
    assert.equal(emitted.length, 3);
    assert.match(String(emitted[0]), /getAXState\(\{disableDiffing\?, emit\?\}\)/);
    assert.ok(String(emitted[0]).length < 1200);
    assert.deepEqual(emitted.slice(1), ["state:tgt_app", "state:tgt_app"]);
    assert.deepEqual(fake.calls.map(call => call.method), ["get_app_state", "get_app_state", "get_app_state"]);
  });

it("keeps explicitly addressed app handles exact across observations", async () => {
    const fake = new FakeOpenSky();
    const cua = createCua(fake as unknown as OpenSky);
    const app = await cua.getApp("tgt_document");
    await app.getAXState({ emit: false });
    await cua.target("tgt_other_document").getAXState({ emit: false });
    const observations = fake.calls.filter(call => call.method === "get_app_state");
    assert.deepEqual(observations.map(call => (call.args as Record<string, unknown>).app),
      ["tgt_document", "tgt_document", "tgt_other_document"]);
    assert.ok(observations.every(call => !("scope" in (call.args as Record<string, unknown>))),
      "exact handles must never acquire app scope and follow another focused document");
  });
});
