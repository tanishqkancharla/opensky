import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

import { AsyncRepl } from "../src/async-repl.js";
import { ReplServer } from "../src/repl-server.js";

import { makeHarness } from "./harness.ts";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));

describe("opensky CLI", () => {
  it("prints help and version", async () => {
    const help = await runCli(["--help"]);
    assert.equal(help.code, 0);
    assert.match(help.stdout, /async Node REPL/);
    assert.match(help.stdout, /Cua Driver/);
    assert.match(help.stdout, /opensky doctor/);
    assert.doesNotMatch(help.stdout, /OpenSky Driver/);
    const version = await runCli(["--version"]);
    assert.equal(version.code, 0);
    assert.match(version.stdout, /\d+\.\d+\.\d+/);
  });

  it("explains how to install upstream when doctor cannot find the driver", async (t) => {
    const home = await mkdtemp(join(tmpdir(), "opensky-doctor-"));
    t.after(() => rm(home, { recursive: true, force: true }));
    const result = await runCli(["doctor", "--json", "--home", home, "--driver", join(home, "missing")]);
    assert.equal(result.code, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.helperRunning, false);
    assert.match(report.next, /github.com\/trycua\/cua/);
    assert.doesNotMatch(result.stdout, /tanishqkancharla|OpenSky Driver/);
  });

  it("checks upstream health without requesting permissions or opening an app", { skip: process.platform === "win32" }, async (t) => {
    const home = await mkdtemp(join(tmpdir(), "opensky-doctor-"));
    t.after(() => rm(home, { recursive: true, force: true }));
    const binary = join(home, "cua-driver");
    await writeFile(binary, `#!/bin/sh
echo "$*" >> "$0.calls"
case "$*" in
  --version) echo "cua-driver 0.82.1";;
  describe*) echo 'input_schema: {"properties":{}}';;
  status) echo running;;
  "permissions status --json") if [ -f "$0.blocked" ]; then echo '{"accessibility":false,"screen_recording":true}'; exit 0; fi; echo '{"accessibility":true,"screen_recording":true}';;
  *) exit 2;;
esac
`, { mode: 0o700 });
    const args = ["doctor", "--home", home, "--driver", binary, "--json"];
    const result = await runCli(args, { env: { CUA_DRIVER_SOCKET: "", OPENSKY_DRIVER_SOCKET: "" } });
    assert.equal(result.code, 0, result.stderr + result.stdout);
    const report = JSON.parse(result.stdout);
    assert.equal(report.helperRunning, true);
    assert.match(report.next, /opensky serve/);
    if (process.platform === "darwin") {
      await writeFile(binary + ".blocked", "");
      const blocked = await runCli(args, { env: { CUA_DRIVER_SOCKET: "", OPENSKY_DRIVER_SOCKET: "" } });
      assert.equal(blocked.code, 1);
      assert.match(JSON.parse(blocked.stdout).next, /permissions grant/);
    }
    assert.doesNotMatch(await readFile(binary + ".calls", "utf8"), /permissions grant|launch_app/);
  });

  it("emits exactly one compact outline when binding an app in a cell", async () => {
    const harness = await makeHarness();
    const result = await runCli(["eval", "--json", "--driver", harness.driverPath,
      'var app = await cua.getApp("Calculator")'], {env:harness.env});
    const payload = JSON.parse(result.stdout);
    assert.equal(result.code, 0, result.stdout);
    assert.equal(payload.logs.length, 1);
    assert.match(payload.logs[0], /0 window Calculator/);
    assert.doesNotMatch(result.stdout, /element_token|screenshot|snapshotId/);
  });

  it("evals opensky.list_apps through the mock driver", async () => {
    const harness = await makeHarness();
    const result = await runCli(["eval", "--json", "await opensky.list_apps()"], {
      env: {
        ...harness.env,
        CUA_DRIVER_PATH: harness.driverPath,
        OPENSKY_HOME: join(harness.dir, "home"),
        OPENSKY_AUTOSTART: "0",
      },
    });
    assert.equal(result.code, 0, result.stderr);
    const payload = JSON.parse(result.stdout) as { ok: boolean; value: Array<{ displayName?: string }> };
    assert.equal(payload.ok, true);
    assert.ok(payload.value.some((app) => app.displayName === "Calculator"));
  });

  it("evaluates pure JavaScript without resolving an unused explicit driver", async () => {
    const home = await mkdtemp(join(tmpdir(), "opensky-cli-unused-driver-"));
    try {
      const result = await runCli([
        "eval", "--no-serve", "--json", "--home", home,
        "--driver", join(home, "missing-opensky-driver"), "return 1",
      ]);
      assert.equal(result.code, 0, `${result.stderr}\n${result.stdout}`);
      assert.equal(result.stderr, "");
      assert.deepEqual(JSON.parse(result.stdout), { ok: true, value: 1, logs: [] });
    } finally {
      await rm(home, { recursive: true, force: true });
    }
  });

  it("runs a full calculator click loop in one eval", async () => {
    const harness = await makeHarness();
    const code = `
      const before = await opensky.get_app_state({ app: "Calculator", disableDiff: true });
      await opensky.click({ app: "Calculator", element_index: 13, mouse_button: 0 });
      const after = await opensky.get_app_state({ app: "Calculator" });
      return { before: before.text, after: after.text, shot: before.screenshot.url };
    `;
    const result = await runCli(["eval", "--json", code], {
      env: {
        ...harness.env,
        CUA_DRIVER_PATH: harness.driverPath,
        OPENSKY_HOME: join(harness.dir, "home"),
        OPENSKY_AUTOSTART: "0",
      },
    });
    assert.equal(result.code, 0, `${result.stderr}\n${result.stdout}`);
    const payload = JSON.parse(result.stdout) as {
      ok: boolean;
      value: { before: string; after: string; shot: string };
    };
    assert.equal(payload.ok, true);
    assert.match(payload.value.before, /\[13]/);
    assert.match(payload.value.after, /diff from the previous accessibility tree/);
    assert.doesNotMatch(payload.value.after, /No accessibility changes/);
    assert.ok(payload.value.shot.startsWith("file:"));
  });

  it("evals Date/Number globals and TextEdit document selection", async () => {
    const harness = await makeHarness();
    const env = {
      ...harness.env,
      CUA_DRIVER_PATH: harness.driverPath,
      OPENSKY_HOME: join(harness.dir, "home"),
      OPENSKY_AUTOSTART: "0",
    };
    const globals = await runCli(["eval", "--json", "return { n: Number('2'), t: typeof Date }"], { env });
    assert.equal(globals.code, 0, globals.stderr);
    const globalPayload = JSON.parse(globals.stdout) as { ok: boolean; value: { n: number; t: string } };
    assert.equal(globalPayload.ok, true);
    assert.equal(globalPayload.value.n, 2);
    assert.equal(globalPayload.value.t, "function");

    const textEdit = await runCli(
      ["eval", "--json", 'return await opensky.get_app_state({ app: "TextEdit", disableDiff: true })'],
      { env },
    );
    assert.equal(textEdit.code, 0, textEdit.stderr);
    const state = JSON.parse(textEdit.stdout) as {
      ok: boolean;
      value: { app: string; text: string; screenshot: { width?: number; height?: number } };
    };
    assert.equal(state.ok, true);
    assert.match(state.value.app, /TextEdit/);
    assert.match(state.value.text, /AXTextArea/);
  });

  it("rejects missing path flag values before selecting another home", async () => {
    for (const flag of ["--home", "--driver", "--socket"]) {
      for (const args of [["eval", "return 1", flag], ["eval", flag, "--json", "return 1"]]) {
        const result = await runCli(args);
        assert.equal(result.code, 1);
        assert.match(result.stderr, new RegExp(`${flag} requires`));
        assert.equal(result.stdout, "");
      }
    }
  });

  it("prints one JSON envelope with identical local and persistent outcomes", async () => {
    const home = await mkdtemp(join(tmpdir(), "opensky-cli-json-"));
    const server = new ReplServer(new AsyncRepl({ allowNodeApis: false, awaitTimeoutMs: null }), home);
    await server.start();
    try {
      for (const code of ["return undefined", "return 1n", "const x = {}; x.self = x; return x", "console.log('hello'); return 2", "console.log('before'); throw new Error('failure')"]) {
        const local = await runCli(["eval", "--no-serve", "--json", "--home", home, code]);
        const persistent = await runCli(["eval", "--json", "--home", home, code]);
        assert.equal(local.code, persistent.code, code);
        assert.deepEqual(JSON.parse(local.stdout), JSON.parse(persistent.stdout), code);
        assert.equal(local.stderr, "");
        assert.equal(persistent.stderr, "");
      }
    } finally { await server.stop(); await rm(home, { recursive: true, force: true }); }
  });

  it("reports a missing driver once without a cleanup stack trace", async () => {
    const home = await mkdtemp(join(tmpdir(), "opensky-cli-missing-driver-"));
    try {
      const result = await runCli(["eval", "--no-serve", "--json", "--home", home, "--driver", join(home, "absent"), "await cua.listWindows()"]);
      assert.equal(result.code, 1);
      assert.equal(result.stderr, "");
      const payload = JSON.parse(result.stdout);
      assert.equal(payload.ok, false);
      assert.match(payload.error, /driver|helper/i);
    } finally { await rm(home, { recursive: true, force: true }); }
  });

  it("installs the skill into a temp project", async () => {
    const harness = await makeHarness();
    const cwd = join(harness.dir, "proj");
    await mkdir(cwd, { recursive: true });
    const result = await runCli(["skill", "add"], { cwd, env: harness.env });
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /Installed opensky skill/);
    const skill = await readFile(join(cwd, ".cursor", "skills", "opensky", "SKILL.md"), "utf8");
    assert.match(skill, /name: opensky/);
    assert.match(skill, /opensky eval/);
    assert.match(skill, /app.click\(\{ role:/);
    assert.ok(skill.length < 3000, "Keep onboarding instructions compact");
    assert.doesNotMatch(skill, /getApp\(.*; await app.getAXState/);
  });
});

function runCli(args: string[], options: { cwd?: string; env?: NodeJS.ProcessEnv } = {}) {
  return new Promise<{ code: number; stdout: string; stderr: string }>((resolve, reject) => {
    const child = spawn(process.execPath, ["--import", import.meta.resolve("tsx"), cli, ...args], {
      cwd: options.cwd ?? process.cwd(),
      env: { ...process.env, ...(options.env ?? {}) },
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 10_000,
      killSignal: "SIGKILL",
    });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk: string) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk: string) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code: code ?? 1, stdout, stderr }));
  });
}
