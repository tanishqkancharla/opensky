#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { inspect } from "node:util";
import { pathToFileURL } from "node:url";

import { AsyncRepl, startInteractiveRepl } from "./async-repl.js";
import { CuaDriverClient } from "./driver.js";
import { homeDir } from "./platform.js";
import { evalOnServer, jsonSafe, ReplServer, serverAlive, type ReplEvalResponse } from "./repl-server.js";
import { createOpenSky } from "./opensky.js";
import { createAgent } from "./agent.js";
import { createCua } from "./cua.js";
import { installSkill, skillDestinations, uninstallSkill } from "./skill-install.js";

const HELP = `opensky — async Node REPL for computer-use

Usage:
  opensky                     Start an interactive async REPL with cua preloaded
  opensky repl                Same as above
  opensky eval <code>         Evaluate async JavaScript (top-level await)
  opensky -e <code>           Same as eval
  opensky run <file>          Run a .js file as an async script
  opensky serve              Start a persistent REPL server for multi-turn eval
  opensky stop               Stop the persistent REPL server
  opensky doctor             Check Cua Driver setup and start its daemon if needed
  opensky skill install      Copy the opensky skill into agent skill directories
  opensky skill add           Alias for skill install
  opensky skill uninstall    Remove installed opensky skill copies

Options:
  --json                  Print eval or doctor results as JSON
  --no-serve              Do not reuse a running persistent REPL
  --global, -g            Install into user agent skill directories instead of this project
  --home <dir>            Override OPENSKY_HOME (default ~/.opensky)
  --driver <path>        Path to the desktop helper binary
  --socket <path>        Path to an existing desktop-helper socket
  --transport <cli|mcp>  Local driver transport (macOS persistent sessions default to mcp, otherwise cli)
  --help, -h              Show this help
  --version               Show version

Environment:
  OPENSKY_HOME                      session/screenshot/repl state directory (mode 0700)
  OPENSKY_SESSION                    helper session label (default unique per runtime)
  OPENSKY_REPL_TOKEN                 token for opensky serve (generated into repl.json)
  OPENSKY_DRIVER                    override helper binary path
  OPENSKY_DRIVER_BINARY             select a Cua Driver build (identity checked)
  CUA_DRIVER_PATH                   upstream binary override
  OPENSKY_DRIVER_APP_PATH           select a macOS Cua Driver app bundle
  OPENSKY_DRIVER_SOCKET             connect to an existing Cua Driver socket

First run:
  Install upstream Cua Driver from https://github.com/trycua/cua/tree/main/libs/cua-driver
  opensky doctor             # check readiness without requesting permissions
  opensky serve              # keep running in a separate terminal
  opensky eval 'await cua.listWindows()'
  opensky eval 'var app = await cua.getApp("App Name")'  # prints initial outline
  opensky eval 'await app.getAXState()'
  opensky stop
`;

async function main(argv = process.argv.slice(2)): Promise<number> {
  const { command, args, flags } = parseArgs(argv);
  if (flags.help) {
    process.stdout.write(`${HELP}\n`);
    return 0;
  }
  if (flags.version) {
    process.stdout.write(`${await readVersion()}\n`);
    return 0;
  }

  switch (command) {
    case "help":
      process.stdout.write(`${HELP}\n`);
      return 0;
    case "repl":
    case undefined:
    case "":
      if (args.length === 0) {
        return runRepl(flags);
      }
      return runEval(args.join(" "), flags);
    case "eval":
    case "e":
    case "-e":
      return runEval(args.join(" "), flags);
    case "run":
      return runFile(args[0], flags);
    case "serve":
      return runServe(flags);
    case "stop":
      return runStop(flags);
    case "doctor":
      return runDoctor(flags);
    case "skill":
      return runSkill(args, flags);
    default:
      if (command.startsWith("-")) {
        return runEval(argv.filter((item) => item !== "--json" && item !== "--no-serve").join(" "), flags);
      }
      process.stderr.write(`Unknown command: ${command}\n\n${HELP}\n`);
      return 1;
  }
}

async function runEval(code: string, flags: Flags): Promise<number> {
  const source = code.trim() || (await readStdin());
  if (!source.trim()) {
    process.stderr.write("opensky eval requires code or stdin\n");
    return 1;
  }
  let opensky: ReturnType<typeof createOpenSky> | undefined;
  let response: ReplEvalResponse;
  try {
    const home = homeDir(flags.home);
    if (!flags.noServe && (await serverAlive(home))) {
      if (flags.transport !== undefined) {
        throw new Error("An existing REPL owns its transport. Use --no-serve with --transport for a separate runtime; no existing server was changed.");
      }
      response = await evalOnServer(source, { homeDir: home });
    } else {
      const context = createContext(flags);
      opensky = context.opensky;
      const repl = new AsyncRepl({ context: { opensky, ...context.extra }, bindings: context.bindings, awaitTimeoutMs: null });
      const result = await repl.evaluate(source);
      response = { ok: true, value: result.value, logs: result.logs };
    }
  } catch (error) {
    const logs = error && typeof error === "object" && "logs" in error ? (error as { logs: string[] }).logs : [];
    response = { ok: false, logs, error: error instanceof Error ? error.message : String(error) };
  }
  try {
    await opensky?.close();
  } catch (error) {
    // Preserve real cleanup failures in the same result, without a second
    // uncaught stack trace that obscures the original evaluation error.
    const cleanup = error instanceof Error ? error.message : String(error);
    response = { ...response, ok: false, error: response.error ? `${response.error}\nCleanup failed: ${cleanup}` : `Cleanup failed: ${cleanup}` };
  }
  return printEval(response.ok, response.value, response.logs, response.error, flags);
}

async function runFile(file: string | undefined, flags: Flags): Promise<number> {
  if (!file) {
    process.stderr.write("opensky run requires a file path\n");
    return 1;
  }
  const source = await readFile(file, "utf8");
  return runEval(source, { ...flags, noServe: true });
}

async function runRepl(flags: Flags): Promise<number> {
  const { opensky, extra, bindings } = createContext(flags, true);
  const server = startInteractiveRepl({
    context: { opensky, ...extra }, bindings,
    prompt: "opensky> ",
  });
  return new Promise((resolve) => {
    server.on("exit", () => void opensky.close().finally(() => resolve(0)));
  });
}

async function runServe(flags: Flags): Promise<number> {
  const home = homeDir(flags.home);
  const { opensky, extra, bindings } = createContext(flags, true);
  const repl = new AsyncRepl({ context: { opensky, ...extra }, bindings, allowNodeApis: false, awaitTimeoutMs: null });
  const server = new ReplServer(repl, home);
  const info = await server.start();
  process.stdout.write(
    `opensky REPL server listening on 127.0.0.1:${info.port} (pid ${info.pid})\nAuth token stored in ${join(home, "repl.json")} (mode 0600)\n`,
  );
  const shutdown = async () => {
    await Promise.all([server.stop(), opensky.close()]);
    process.exit(0);
  };
  process.on("SIGINT", () => void shutdown());
  process.on("SIGTERM", () => void shutdown());
  return new Promise(() => undefined);
}

async function runStop(flags: Flags): Promise<number> {
  const home = homeDir(flags.home);
  const alive = await serverAlive(home);
  if (!alive) {
    process.stdout.write("opensky REPL server is not running\n");
    return 0;
  }
  const { readServerInfo } = await import("./repl-server.js");
  const info = await readServerInfo(home);
  if (info) {
    try {
      process.kill(info.pid, "SIGTERM");
    } catch {
      // already gone
    }
  }
  process.stdout.write("stopped opensky REPL server\n");
  return 0;
}

async function runDoctor(flags: Flags): Promise<number> {
  const driver = new CuaDriverClient({
    binaryPath: flags.driver,
    socket: flags.socket ?? process.env.OPENSKY_DRIVER_SOCKET ?? process.env.CUA_DRIVER_SOCKET,
    autoStart: true,
  });
  let binary: string | undefined;
  let helperError: string | undefined;
  let status = { running: false, text: "unchecked" };
  let permissions: Record<string, unknown> | null = null;
  try {
    binary = await driver.ensureHelper();
    await driver.ensureDaemon();
    status = await driver.status();
    if (process.platform === "darwin") permissions = await driver.permissionStatus();
  } catch (error) {
    helperError = error instanceof Error ? error.message : String(error);
  }

  const home = homeDir(flags.home);
  const repl = await serverAlive(home);
  const needsPermissions = process.platform === "darwin" &&
    (permissions?.accessibility !== true || permissions?.screen_recording !== true);
  const ready = !!binary && status.running && !helperError && !needsPermissions;
  const next = !binary
    ? "Install upstream Cua Driver from https://github.com/trycua/cua/tree/main/libs/cua-driver or specify --driver <path>. Run opensky doctor again."
    : helperError || !status.running
      ? "Check cua-driver status and the configured socket, then run opensky doctor again."
      : needsPermissions
        ? "Check cua-driver permissions status. For missing Accessibility or Screen Recording, run cua-driver permissions grant, relaunch CuaDriver.app and rerun opensky doctor."
        : repl ? "Run opensky eval 'await cua.listWindows()'." : "Run opensky serve, then opensky eval 'await cua.listWindows()' in another terminal.";
  const report = {
    ready,
    target: process.platform,
    desktopHelper: binary ?? null,
    helperRunning: status.running,
    helperStatus: status.text,
    permissions,
    openskyHome: home,
    replServer: repl,
    ...(helperError ? { error: helperError } : {}),
    next,
  };
  if (flags.json) {
    process.stdout.write(JSON.stringify(report) + "\n");
  } else {
    process.stdout.write(`Cua Driver ${ready ? "ready" : "needs setup"}${binary ? " (" + binary + ")" : ""}\n`);
    if (helperError) process.stderr.write(helperError + "\n");
    process.stdout.write(next + "\n");
  }
  return ready ? 0 : 1;
}

async function runSkill(args: string[], flags: Flags): Promise<number> {
  const action = args[0] ?? "install";
  const options = {
    global: Boolean(flags.global),
    cwd: process.cwd(),
  };
  if (action === "install" || action === "add") {
    const result = await installSkill(options);
    process.stdout.write(`Installed opensky skill from ${result.source}\n`);
    for (const destination of result.destinations) {
      process.stdout.write(`  ${destination}\n`);
    }
    process.stdout.write(
      [
        "",
        "You can also add the skill with the Agent Skills CLI:",
        "  npx skills add . --skill opensky",
        "  npx skills add . --skill opensky -g",
        "",
      ].join("\n"),
    );
    return 0;
  }
  if (action === "uninstall" || action === "remove") {
    const removed = await uninstallSkill(options);
    process.stdout.write("Removed:\n");
    for (const destination of removed) process.stdout.write(`  ${destination}\n`);
    return 0;
  }
  if (action === "paths") {
    for (const destination of skillDestinations(options)) process.stdout.write(`${destination}\n`);
    return 0;
  }
  process.stderr.write(`Unknown skill command: ${action}\n`);
  return 1;
}

function createContext(flags: Flags, persistent = false) {
  const opensky = createOpenSky({
    homeDir: flags.home,
    session: process.env.OPENSKY_SESSION,
    transport: flags.transport ?? (persistent && process.platform === "darwin" ? "mcp" : "cli"),
    driverOptions: {
      allowExistingBrowserProfiles: false,
      binaryPath: flags.driver,
      socket: flags.socket ?? process.env.OPENSKY_DRIVER_SOCKET ?? process.env.CUA_DRIVER_SOCKET,
      autoStart: process.env.OPENSKY_AUTOSTART !== "0",
    },
  });
  const extra = {
    legacyCua: createCua(opensky),
    driver: opensky.driver,
    sleep: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
    state: {},
    readFile,
    pathToFileURL,
  };
  const bindings = (emit: (text: string) => void) => ({
    cua: createAgent({driver: opensky.driver, emit}),
  });
  return { opensky, extra, bindings };
}

function printEval(
  ok: boolean,
  value: unknown,
  logs: string[],
  error: string | undefined,
  flags: Flags,
): number {
  if (flags.json) {
    process.stdout.write(`${JSON.stringify({ ok, value: jsonSafe(value), error, logs }, null, 2)}\n`);
    return ok ? 0 : 1;
  }
  for (const line of logs) process.stdout.write(`${line}\n`);
  if (!ok) {
    process.stderr.write(`${error ?? "eval failed"}\n`);
    return 1;
  }
  if (value !== undefined) {
    process.stdout.write(`${typeof value === "string" ? value : inspect(value, { depth: 6, colors: false })}\n`);
  }
  return 0;
}

interface Flags {
  json: boolean;
  noServe: boolean;
  global: boolean;
  help: boolean;
  version: boolean;
  home?: string;
  driver?: string;
  socket?: string;
  transport?: "cli" | "mcp";
}

function parseArgs(argv: string[]): { command?: string; args: string[]; flags: Flags } {
  const flags: Flags = { json: false, noServe: false, global: false, help: false, version: false };
  const positional: string[] = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--json") flags.json = true;
    else if (arg === "--no-serve") flags.noServe = true;
    else if (arg === "--global" || arg === "-g") flags.global = true;
    else if (arg === "--help" || arg === "-h") flags.help = true;
    else if (arg === "--version") flags.version = true;
    else if (arg === "--home" || arg === "--driver" || arg === "--socket") {
      const value = argv[++i];
      if (!value || value.startsWith("-")) throw new Error(`${arg} requires a path argument`);
      if (arg === "--home") flags.home = value;
      else if (arg === "--driver") flags.driver = value;
      else flags.socket = value;
    }
    else if (arg === "--transport") {
      const transport = argv[++i];
      if (transport !== "cli" && transport !== "mcp") throw new Error("--transport requires cli or mcp");
      flags.transport = transport;
    }
    else if (arg === "-e" || arg === "--eval") {
      positional.push("eval", argv[++i] ?? "");
    } else {
      positional.push(arg);
    }
  }
  return { command: positional[0], args: positional.slice(1), flags };
}

async function readStdin(): Promise<string> {
  if (process.stdin.isTTY) return "";
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString("utf8");
}

async function readVersion(): Promise<string> {
  try {
    const url = new URL("../package.json", import.meta.url);
    const pkg = JSON.parse(await readFile(url, "utf8")) as { version: string };
    return pkg.version;
  } catch {
    return "0.0.0";
  }
}

void main().then(
  (code) => {
    if (code !== undefined && Number.isFinite(code)) process.exitCode = code;
  },
  (error) => {
    process.stderr.write(`${error instanceof Error ? error.stack ?? error.message : String(error)}\n`);
    process.exitCode = 1;
  },
);

export { main };
