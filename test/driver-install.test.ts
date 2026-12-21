import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mkdtemp, mkdir, symlink, rm, writeFile, realpath } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname, delimiter } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

import { appBundleForDriver, CuaDriverClient } from "../src/driver.js";

describe("desktop helper auto-install", () => {
  it("does not download when autoInstall is false", async () => {
    const driver = new CuaDriverClient({
      autoInstall: false,
      autoStart: false,
      binaryPath: "/tmp/opensky-missing-helper",
    });
    await assert.rejects(driver.ensureHelper(), /Cua Driver is not installed/);
  });

  it("does not download when an explicit --driver path is missing", async () => {
    const driver = new CuaDriverClient({
      autoStart: false,
      binaryPath: "/tmp/opensky-missing-helper",
    });
    await assert.rejects(driver.ensureHelper(), /Cua Driver is not installed/);
  });

  it("honors binary aliases and their explicit precedence without executing a helper", async () => {
    const env = {
      OPENSKY_DRIVER_BINARY: process.execPath,
      CUA_DRIVER_BINARY: "/tmp/opensky-missing-cua-helper",
      CUA_DRIVER_PATH: "/tmp/opensky-missing-legacy-helper",
      OPENSKY_DRIVER: "/tmp/opensky-missing-opensky-helper",
    };
    assert.equal(await new CuaDriverClient({ env }).resolveBinary(), process.execPath);
    assert.equal(await new CuaDriverClient({ env, binaryPath: "/tmp/opensky-missing-helper" }).resolveBinary(), null);
    assert.equal(await new CuaDriverClient({ env: { CUA_DRIVER_PATH: "/missing", OPENSKY_DRIVER: process.execPath } }).resolveBinary(), process.execPath);
    assert.equal(await new CuaDriverClient({ env: { OPENSKY_DRIVER: process.execPath } }).resolveBinary(), process.execPath);
  });

  it("never falls back or downloads when an environment-selected helper is missing", async () => {
    for (const key of ["OPENSKY_DRIVER_BINARY", "CUA_DRIVER_BINARY", "CUA_DRIVER_PATH", "OPENSKY_DRIVER"]) {
      const env = { ...process.env };
      delete env.OPENSKY_DRIVER_BINARY;
      delete env.CUA_DRIVER_BINARY;
      delete env.CUA_DRIVER_PATH;
      delete env.OPENSKY_DRIVER;
      env[key] = "/tmp/opensky-missing-helper";
      const driver = new CuaDriverClient({ env });
      assert.equal(await driver.resolveBinary(), null);
      await assert.rejects(driver.ensureHelper(), /Cua Driver is not installed/);
    }
  });

  it("rejects another real executable before status or session operations", async () => {
    const driver = new CuaDriverClient({ binaryPath: process.execPath, autoStart: false });
    await assert.rejects(driver.ensureHelper(), /is not Cua Driver/);
    await assert.rejects(driver.status(), /is not Cua Driver/);
    await assert.rejects(driver.permissionStatus(), /is not Cua Driver/);
  });

  it("discovers an upstream CuaDriver.app without a binary override", async () => {
    const root = await mkdtemp(join(tmpdir(), "opensky-upstream-"));
    try {
      const appPath = join(root, "CuaDriver.app");
      const binary = join(appPath, "Contents", "MacOS", "cua-driver");
      await mkdir(dirname(binary), { recursive: true });
      await symlink(fileURLToPath(new URL("./fixtures/mcp-driver-fixture.mjs", import.meta.url)), binary);
      assert.equal(await new CuaDriverClient({ appPath, env: { PATH: process.env.PATH } }).ensureHelper(), binary);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("accepts the upstream version and tool descriptions", async () => {
    const binaryPath = fileURLToPath(new URL("./fixtures/mcp-driver-fixture.mjs", import.meta.url));
    const driver = new CuaDriverClient({ binaryPath, autoStart: false });
    assert.equal(await driver.ensureHelper(), binaryPath);
    assert.equal((await driver.status()).running, true);
  });

  it("uses the OpenSky socket override ahead of the legacy environment alias", async () => {
    const binaryPath = fileURLToPath(new URL("./fixtures/mcp-driver-fixture.mjs", import.meta.url));
    const driver = new CuaDriverClient({ binaryPath, autoStart: false, env: {
      ...process.env,
      OPENSKY_DRIVER_SOCKET: "/tmp/opensky-selected.sock",
      CUA_DRIVER_SOCKET: "/tmp/upstream-unused.sock",
      EXPECT_STATUS_ARGS: JSON.stringify(["--socket", "/tmp/opensky-selected.sock", "status"]),
    } });
    assert.equal((await driver.status()).running, true);
    assert.equal((await driver.permissionStatus())?.name, "check_permissions");
  });

  it("does not fall back when an explicit Cua app bundle is missing", async () => {
    const driver = new CuaDriverClient({ appPath: "/missing/CuaDriver.app", env: { PATH: process.env.PATH } });
    assert.equal(await driver.resolveBinary(), null);
    await assert.rejects(driver.ensureHelper(), /Cua Driver is not installed/);
  });

  it("derives the app only from the selected binary's resolved Contents/MacOS ancestry", async () => {
    const root = await mkdtemp(join(tmpdir(), "opensky-bundle-resolution-"));
    try {
      const app = join(root, "Custom Driver.app");
      const executable = join(app, "Contents", "MacOS", "custom-driver");
      await mkdir(join(app, "Contents", "MacOS"), { recursive: true });
      await writeFile(executable, "path-resolution fixture; never executed");
      const link = join(root, "driver-link");
      await symlink(executable, link);
      assert.equal(await appBundleForDriver(link), await realpath(app));
      assert.equal(await appBundleForDriver(process.execPath), undefined);
      assert.equal(await appBundleForDriver(join(root, "missing")), undefined);
      const nested = join(app, "Contents", "MacOS", "nested", "driver");
      await mkdir(nested, { recursive: true });
      assert.equal(await appBundleForDriver(nested), undefined);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("passes the selected PATH through LaunchServices and supplies Mac system tools when absent", async () => {
    if (process.platform !== "darwin") return;
    const root = await mkdtemp(join(tmpdir(), "opensky-launch-path-"));
    try {
      const app = join(root, "Driver.app");
      const binary = join(app, "Contents", "MacOS", "cua-driver");
      await mkdir(dirname(binary), { recursive: true });
      await writeFile(binary, "inert launcher fixture");
      for (const [env, expected] of [
        [{}, [join(homedir(), ".local", "bin"), "/usr/bin", "/bin", "/usr/sbin", "/sbin"].join(delimiter)],
        [{ PATH: "/explicit/restricted" }, [join(homedir(), ".local", "bin"), "/explicit/restricted"].join(delimiter)],
      ] as const) {
        const launches: Array<{ command: string; args: string[] }> = [];
        let checks = 0;
        const driver = new CuaDriverClient({ binaryPath: binary, env });
        driver.ensureHelper = driver.requireBinary = async () => binary;
        driver.status = async () => ({ running: ++checks > 1, text: "fixture" });
        // This boundary is inert: never open a real bundle or launch a daemon.
        Object.defineProperty(driver, "exec", { value: async (command: string, args: string[]) => {
          launches.push({ command, args }); return { code: 0, stdout: "", stderr: "" };
        } });
        await driver.ensureDaemon();
        assert.deepEqual(launches, [{ command: "/usr/bin/open", args: [
          "-g", await realpath(app), "--env", "PATH=" + expected,
          "--args", "serve", "--no-overlay",
        ] }]);
      }
    } finally { await rm(root, { recursive: true, force: true }); }
  });

});
