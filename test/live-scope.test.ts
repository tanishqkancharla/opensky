import assert from "node:assert/strict";
import test from "node:test";
import { checkProgram } from "../evals/live/scope.mjs";

test("the same exact raw fixture can be bound by name or driver-issued window identity", () => {
  for (const target of [
    '"SkyBench"',
    "{pid:33,windowId:99}",
    '{"pid":33,"window_id":99}',
  ]) {
    checkProgram(
      `const app = await cua.getApp(${target}); return await app.getState()`,
      true,
      33,
      99,
    );
  }
});

test("the GUI harness rejects mismatched, partial and computed fixture identities", () => {
  for (const target of [
    '"Other"',
    "{pid:33}",
    "{pid:33,windowId:100}",
    "{pid:44,windowId:99}",
    '{pid:33, windowId:99, app:"Other"}',
    "{pid:33, windowId:99, window_id:100}",
    "{pid:33,windowId:x}",
  ]) {
    assert.throws(() =>
      checkProgram(`await cua.getApp(${target})`, true, 33, 99),
    );
  }
});

test("upstream batch shorthand inherits only the matching fixture", async () => {
  const { fixtureBatch } = await import("../evals/live/scope.mjs");
  const batch = {
    pid: 33,
    window_id: 99,
    steps: [{ click: { element_token: "s00000020:3" } }],
    observe: { include_screenshot: false },
  };
  assert.ok(fixtureBatch(batch, 33, 99));
  assert.ok(!fixtureBatch(batch, 33, 88));
  assert.ok(
    !fixtureBatch({ ...batch, steps: [{ click: { window_id: 123 } }] }, 33, 99),
  );
  assert.ok(
    !fixtureBatch(
      { ...batch, steps: [{ tool: "click", args: { app: "Other" } }] },
      33,
      99,
    ),
  );
  assert.ok(
    !fixtureBatch(
      { ...batch, steps: [{ launch_app: { app: "Other" } }] },
      33,
      99,
    ),
  );
});
