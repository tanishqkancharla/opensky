import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("the npm package ships onboarding and no fork-specific driver assets", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.exports["./driver-assets.json"], undefined);
  assert.ok(!pkg.files.includes("driver-source.json"));
  assert.ok(!pkg.files.includes("driver-assets.json"));
  assert.ok(pkg.files.includes("docs/target-api.md"));
});
