import { test } from "node:test";
import assert from "node:assert/strict";
import { AgentObservation } from "../src/agent-observation.js";

const save = { element_index: 7, role: "AXButton", label: "Save", element_token: "a:7" };
const field = { element_index: 9, role: "AXTextField", label: "Title", value: "Draft", element_token: "a:9" };

test("compact observations keep public references across reindexing but dispatch fresh tokens", () => {
  const view = new AgentObservation();
  const initial = view.update({ elements: [save, field] });
  assert.equal(initial, "7 button Save\n9 textfield Title = Draft");
  const moved = { ...save, element_index: 13, element_token: "b:13" };
  const edited = { ...field, value: "Done", focused: true, element_token: "b:9" };
  assert.equal(view.update({ elements: [moved, edited] }), "~ 9 textfield Title = Done [focused]");
  assert.equal(view.resolve(7), "b:13");
  assert.equal(view.resolve({ role: "button", name: "save" }), "b:13");
  assert.equal(view.update({ elements: [moved, edited] }), "No change");
  assert.match(view.update({ elements: [moved, edited] }, { disableDiffing: true }), /^7 button Save/);
});

test("replacement, removal, invalidation and bad reads revoke old indices", () => {
  const view = new AgentObservation();
  view.update({ elements: [save] });
  const other = { ...save, label: "Delete", element_token: "b:7" };
  const diff = view.update({ elements: [other] });
  assert.match(diff, /- 7/);
  assert.match(diff, /\+ 8 button Delete/);
  assert.throws(() => view.resolve(7), /stale/i);
  view.invalidate();
  assert.throws(() => view.resolve(8), /stale/i);
  assert.match(view.update({ elements: [save] }), /^9 button Save/);
  assert.throws(() => view.update({ tree_markdown: "no elements" }), /elements/);
  assert.throws(() => view.resolve(9), /stale/i);
});

test("semantic targeting is exact, requires disambiguation and respects driver order", () => {
  const view = new AgentObservation();
  view.update({ elements: [save, { ...save, element_index: 1, element_token: "a:1" }] });
  assert.throws(() => view.resolve({ name: "Save" }), /ambiguous/i);
  assert.throws(() => view.resolve({ name: "Sav" }), /no match/i);
  assert.throws(() => view.resolve({}), /role|name/);
  assert.equal(view.resolve({ role: "AXButton", nth: 1 }), "a:1");
});

test("output bounds do not hide changes permanently or silently retarget omitted rows", () => {
  const view = new AgentObservation({ maxChars: 80 });
  const elements = [save, { ...field, value: "x".repeat(300) }, { ...save, element_index: 10, label: "Extra", element_token: "a:10" }];
  const output = view.update({ elements });
  assert.ok(output.length <= 80);
  assert.match(output, /truncated/i);
  assert.throws(() => view.resolve(10), /stale/i);
  assert.match(view.update({ elements }), /truncated/i);
  assert.match(view.update({ elements: [save], truncated: true }), /truncated/i);
});

test("tokenless, duplicate and changed-identity rows cannot dispatch stale input", () => {
  const view = new AgentObservation();
  view.update({ elements: [{ ...save, native_object_id: "old" }] });
  view.update({ elements: [{ ...save, native_object_id: "new", element_token: "b:7" }] });
  assert.throws(() => view.resolve(7), /stale/i);
  assert.throws(() => view.update({ elements: [save, save] }), /duplicate/i);
  view.update({ elements: [{ ...save, element_token: undefined }] });
  assert.throws(() => view.resolve({name:"Save"}), /token/i);
});

test("unchanged duplicate chrome does not flood diffs or expose stale indices", () => {
  const view = new AgentObservation();
  const elements = [1,2,3].map(element_index => ({role:"AXButton",element_index,element_token:"s:"+element_index}));
  view.update({elements});
  assert.equal(view.update({elements}), "No change");
  assert.throws(() => view.resolve(1), /stale/i);
});
