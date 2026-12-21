import assert from "node:assert/strict";
import { test } from "node:test";
import { bindTab } from "../src/agent-tab.js";

const target = { targetId: "browser", tabId: "tab" };
const ids = { target_id: "browser", tab_id: "tab" };

function fixture() {
  const calls: unknown[] = [];
  const snapshot = {
    status: "ok", mode: "snapshot", ...ids,
    snapshot: { id: "p4", format: "semantic_v2", complete: true },
    refs: [
      { ref: "p4:2", role: "textbox", name: "Query", actions: ["type"] },
      { ref: "p4:3", role: "button", name: "Search", actions: ["click"] },
    ],
    outline: "- heading Results",
  };
  const driver = { async call(tool: string, args = {}) {
    calls.push([tool, args]);
    return { structured: tool === "get_browser_state" ? snapshot : { status: "ok", ...ids }, text:"", raw:{} };
  } };
  return { driver, snapshot, calls };
}

test("binding observes without launching and uses only explicitly scoped browser actions", async () => {
  const { driver, calls } = fixture();
  const emitted: string[] = [];
  const tab = await bindTab(driver, target, {emit: text => emitted.push(text)});
  assert.deepEqual(emitted, [tab.state]);
  assert.match(tab.state, /p4:2 textbox Query/);
  assert.match(tab.state, /heading Results/);
  await tab.typeText("p4:2", "Hello");
  await assert.rejects(tab.click("p4:3"), /stale/i);
  await tab.getAXState({query:"Search", emit:false});
  await tab.click("p4:3", {inputRoute:"dom_event"});
  assert.equal(emitted.length, 1);
  const read = { ...ids, snapshot_format:"semantic_v2", include_screenshot:false };
  assert.deepEqual(calls, [
    ["get_browser_state", read],
    ["browser_type", {...ids, ref:"p4:2", text:"Hello", mode:"insert_text"}],
    ["get_browser_state", {...read, query:"Search"}],
    ["browser_click", {...ids, ref:"p4:3", input_route:"dom_event"}],
  ]);
});

test("navigation and failed observations invalidate references without fallback", async () => {
  const { driver, snapshot, calls } = fixture();
  const tab = await bindTab(driver, target);
  await assert.rejects(tab.click("p4:2"), /click/);
  await assert.rejects(tab.goto("javascript:alert(1)"), /http/);
  await tab.goto("https://example.org/");
  assert.deepEqual(calls[1], ["browser_navigate", {...ids, url:"https://example.org/"}]);
  await assert.rejects(tab.click("p4:3"), /stale/i);
  await tab.getAXState();
  snapshot.tab_id = "other";
  await assert.rejects(tab.getAXState(), /exact/i);
  await assert.rejects(tab.click("p4:3"), /stale/i);
  assert.equal(calls.length, 4);
});

test("only displayed, unique, current action refs are usable", async () => {
  const { driver, snapshot, calls } = fixture();
  const tab = await bindTab(driver, target, {maxChars:40});
  assert.ok(tab.state.length <= 40);
  assert.match(tab.state, /truncated/);
  await assert.rejects(tab.click("p4:3"), /stale/i);
  assert.equal(calls.length, 1);
  snapshot.refs[1].ref = "p4:2";
  await assert.rejects(tab.getAXState(), /duplicate/i);
  snapshot.refs[1].ref = "p3:1";
  await assert.rejects(tab.getAXState(), /ref/i);
});

test("refusals invalidate refs and never trigger a different input route", async () => {
  const { driver, calls } = fixture();
  const tab = await bindTab({
    async call(tool, args) {
      const result = await driver.call(tool, args);
      return tool === "browser_click" ? { ...result, structured: {effect:"refused"} } : result;
    },
  }, target);
  await assert.rejects(tab.click("p4:3"), /refused/);
  await assert.rejects(tab.click("p4:3"), /stale/i);
  assert.equal(calls.length, 2);
});

test("the public agent emits only on bind unless explicitly requested", async () => {
  const { createAgent } = await import("../src/index.js");
  const { driver } = fixture();
  const logs: string[] = [];
  const agent = createAgent({ driver, emit: text => logs.push(text) });
  const tab = await agent.getTab(target);
  const first = tab.state;
  await tab.getAXState();
  assert.deepEqual(logs, [first]);
  await agent.close();
  await assert.rejects(tab.getAXState(), /closed/);
});
