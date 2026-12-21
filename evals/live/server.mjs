// MCP scope guard and timing recorder for a single disposable SkyBench process.
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { readFileSync, appendFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { checkProgram, fixtureBatch } from "./scope.mjs";
import { createAgent, AsyncRepl } from "../../dist/index.js";
const { ARM, DRIVER, SOCKET, NATIVE, TRACE, FIX_PID, FIX_WINDOW } = process.env;
const pid = Number(FIX_PID),
  window_id = Number(FIX_WINDOW);
const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
const reply = (m, result) => send({ jsonrpc: "2.0", id: m.id, result });
const trace = (data) =>
  appendFileSync(TRACE, JSON.stringify({ ts: Date.now(), ...data }) + "\n");
const rawTools = [
  "list_windows",
  "get_window_state",
  "click",
  "type_text",
  "press_key",
  "run_steps",
  "run_script",
];
const help =
  "Persistent JS. First cell: var app = await cua.getApp('SkyBench') emits initial outline. Use await app.click(index or {role,name}), app.typeText(text), app.pressKey(key). End action cells with await app.getAXState() to see the diff. Await each method. Refresh before another indexed click. Only SkyBench.";
const js = {
  name: "js",
  description: help,
  inputSchema: {
    type: "object",
    properties: { code: { type: "string" } },
    required: ["code"],
  },
};
function scoped(tool, a) {
  if (!rawTools.includes(tool)) return false;
  if (tool === "run_script") {
    checkProgram(a.script, true, pid, window_id);
    return true;
  }
  if (tool === "run_steps") return fixtureBatch(a, pid, window_id);
  if (tool === "list_windows")
    return a.app === "SkyBench" && (!a.pid || a.pid === pid);
  const t = a.target ?? a;
  return (
    t.pid === pid &&
    t.window_id === window_id &&
    !a.screenshot_out_file &&
    !a.debug_image_out &&
    !a.scope &&
    !a.target?.display_id &&
    (tool !== "press_key" ||
      (!a.modifiers?.length &&
        ["return", "tab", "enter"].includes(a.key.toLowerCase())))
  );
}
const piTools = ["list_windows", "bind", "observe", "click", "type_text", "press_key", "release"];
function fixtureOnly(name, a) {
  if (!piTools.includes(name)) return false;
  if (name === "list_windows") return a.app === "SkyBench";
  if (name === "bind") {
    if (a.tab || (a.app !== undefined && a.app !== "SkyBench") ||
        (a.windowId !== undefined && a.windowId !== window_id)) return false;
    if (a.app === "SkyBench" && a.windowId === undefined) {
      delete a.app;
      a.windowId = window_id;
    }
    return a.windowId === window_id;
  }
  return name !== "press_key" || /^(return|tab|enter)$/i.test(a.key);
}
let child, repl, cua, pi;
if (ARM === "pi") {
  const { codeMode } = await import("./pi.mjs");
  pi = await codeMode({ DRIVER, SOCKET, TRACE, FIX_PID, FIX_WINDOW });
} else if (ARM === "sky") {
  const bindings = (emit) => ({
    cua: (cua = createAgent({
      emit,
      transport: "mcp",
      driverOptions: { socket: SOCKET, binaryPath: DRIVER, autoStart: false },
    })),
  });
  repl = new AsyncRepl({ bindings, allowNodeApis: false });
} else {
  let cfg;
  if (ARM === "native") {
    cfg = JSON.parse(readFileSync(NATIVE)).mcpServers.cua_repl;
  } else if (ARM === "mcp") {
    const cli = fileURLToPath(new URL("../../dist/cli.js", import.meta.url));
    cfg = {
      command: process.execPath,
      args: [cli, "mcp", "--transport", "mcp", "--driver", DRIVER, "--socket", SOCKET],
      env: { OPENSKY_AUTOSTART: "0" },
    };
  } else if (ARM === "raw") {
    cfg = { command: DRIVER, args: ["--socket", SOCKET, "mcp", "--legacy-mcp"] };
  } else throw Error("Unknown benchmark arm");
  const allowed = ARM === "native" ? ["js"] : ARM === "mcp" ? piTools : rawTools;
  child = spawn(cfg.command, cfg.args, {
    env: { ...process.env, ...cfg.env },
    stdio: ["pipe", "pipe", "inherit"],
  });
  const methodsById = new Map();
  child.on("exit", (code) => process.exit(code ?? 1));
  createInterface({ input: child.stdout }).on("line", (line) => {
    const m = JSON.parse(line);
    const method = m.method ? undefined : methodsById.get(m.id);
    if (method === "tools/list" && m.result?.tools) {
      m.result.tools = m.result.tools.filter((t) => allowed.includes(t.name));
      trace({ tools: m.result.tools.map((t) => t.name) });
    }
    if (method === "tools/call")
      trace({
        done: m.id,
        error: m.error?.message ?? m.result?.isError,
        preview: m.result?.content?.[0]?.text?.slice(0, 160),
      });
    send(m);
  });
  child.forward = (m) => {
    if (m.method) methodsById.set(m.id, m.method);
    child.stdin.write(JSON.stringify(m) + "\n");
  };
}
for await (const line of createInterface({ input: process.stdin })) {
  const m = JSON.parse(line);
  try {
    if (m.method === "tools/call") {
      const { name, arguments: a } = m.params;
      trace({ call: m.id, name, args: a });
      if (pi) {
        if (name !== "codemode") throw Error("Use codemode");
        const result = await pi.execute(String(m.id), a);
        trace({ done: m.id, error: result.isError });
        reply(m, result);
        continue;
      }
      if (ARM === "mcp") {
        if (!fixtureOnly(name, a)) throw Error("SkyBench only");
      } else if (ARM === "raw") {
        if (!scoped(name, a))
          throw Error(
            "Scope: list_windows with app SkyBench. Use exact pid and window_id on every window call.",
          );
      } else if (a.code) checkProgram(a.code);
      else if (!a.completion_summary) throw Error("Provide code");
    }
    if (child) {
      child.forward(m);
      continue;
    }
    if (m.method === "initialize")
      reply(m, {
        protocolVersion: m.params.protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: "opensky", version: "1" },
      });
    else if (m.method === "tools/list") reply(m, { tools: [pi?.schema ?? js] });
    else if (m.method === "tools/call") {
      const { value, logs } = await repl.evaluate(m.params.arguments.code);
      const text =
        [...logs, typeof value === "string" ? value : ""]
          .filter(Boolean)
          .join("\n") || "OK";
      trace({ done: m.id, preview: text.slice(0, 160) });
      reply(m, { content: [{ type: "text", text }] });
    } else if (m.id != null) reply(m, {});
  } catch (e) {
    trace({ done: m.id, error: e.message });
    reply(m, { isError: true, content: [{ type: "text", text: e.message }] });
  }
}
child?.stdin.end();
await cua?.close();
if (pi) { pi.close(); process.exit(0); }
