import { bindTab } from "./agent-tab.js";
import { AgentObservation, type AgentSelector } from "./agent-observation.js";
import { AsyncLifecycle } from "./async-lifecycle.js";
import { asRecord, type CuaDriverOptions } from "./driver.js";
import { invalidParams, OpenSkyError } from "./errors.js";
import { parseXdotoolKey, toMacDriverKey } from "./keys.js";
import { createOpenSky } from "./opensky.js";
import { detectTarget } from "./platform.js";
import type { DriverClient } from "./types.js";

type Driver = Pick<DriverClient, "call">;
export interface AgentOptions {
  driver?: Driver;
  driverOptions?: Omit<CuaDriverOptions, "session">;
  transport?: "cli" | "mcp";
  maxChars?: number;
  /** Binding emits its initial state once. Subsequent reads return text directly. */
  emit?: (text: string) => void;
}

export interface AgentWindow {
  windowId: number;
  pid: number;
  app: string;
  title: string;
}

async function windows(driver: Driver, app?: string): Promise<AgentWindow[]> {
  const { structured } = await driver.call("list_windows", app ? { app } : {});
  const items = Array.isArray(structured) ? structured : asRecord(structured)?.windows;
  if (!Array.isArray(items)) throw new OpenSkyError("Invalid window inventory", "invalid_snapshot");
  return items.flatMap(w => {
    if (!w || w.kind === "window_sharing_indicator" || !Number.isSafeInteger(w.pid) ||
        !Number.isSafeInteger(w.window_id)) return [];
    const name = String(w.app_name ?? w.app ?? "");
    if (app && name.toLowerCase() !== app.toLowerCase()) return [];
    return [{windowId:w.window_id, pid:w.pid, app:name, title:String(w.title ?? "")}];
  });
}

function bindWindow(driver: Driver, window: AgentWindow, options: AgentOptions) {
  const {pid, windowId: window_id} = window;
  const target = { pid, window_id };
  const observation = new AgentObservation(options);
  let state = "";
  let query: string | undefined;
  let actionable = false;
  let busy = false;

  async function exclusive<T>(operation: () => Promise<T>): Promise<T> {
    if (busy) throw invalidParams("Await the pending window operation first");
    busy = true;
    actionable = false;
    try { return await operation(); }
    finally { busy = false; }
  }

  async function read(screenshot: boolean, filter?: string) {
    const result = await driver.call("get_window_state", {
      ...target, include_screenshot:screenshot, include_accessibility_tree:!screenshot,
      ...(!screenshot && { tree_format: "elements" }),
      ...(filter && { query: filter }),
    });
    const data = asRecord(result.structured);
    if ((data?.pid !== undefined && data.pid !== pid) ||
        (data?.window_id !== undefined && data.window_id !== window_id)) {
      throw new OpenSkyError("Window changed. Bind again.", "target_changed");
    }
    return result;
  }
  function getAXState(opts: { disableDiffing?: boolean; query?: string } = {}) {
    return exclusive(async () => {
      const filter = opts.query?.trim() || undefined;
      try {
        const result = await read(false, filter);
        state = observation.update(result.structured, {
          disableDiffing: opts.disableDiffing || query !== filter,
        });
        query = filter;
        actionable = true;
        return state;
      } catch (error) {
        observation.invalidate();
        throw error;
      }
    });
  }

  return {
    window,
    get state() { return state; },
    getAXState,
    getScreenshot(): Promise<Uint8Array> {
      return exclusive(async () => {
        observation.invalidate();
        const content = asRecord((await read(true)).raw)?.content;
        const image = Array.isArray(content) && content.find(item => item?.type === "image");
        if (!image?.data) throw new OpenSkyError("No screenshot returned", "screenshot_unavailable");
        return Buffer.from(image.data, "base64");
      });
    },
    async click(on: number | AgentSelector) {
      if (!actionable) throw new OpenSkyError("Stale view. Call getAXState() first.", "stale_element");
      const element_token = observation.resolve(on);
      await exclusive(() => driver.call("click", { ...target, element_token }));
    },
    async typeText(text: string) {
      await exclusive(() => driver.call("type_text", { ...target, text }));
    },
    async pressKey(key: string) {
      const platform = detectTarget();
      const parsed = parseXdotoolKey(key, platform);
      const keys = platform === "mac" ? toMacDriverKey(parsed) : parsed;
      await exclusive(() => driver.call("press_key", { ...target, ...keys }));
    },
  };
}

export function createAgent(options: AgentOptions = {}) {
  if (options.driver && (options.driverOptions || options.transport)) {
    throw invalidParams("Injected drivers own their transport");
  }
  const owner = options.driver ? undefined : createOpenSky({
    transport: options.transport ?? (detectTarget() === "mac" ? "mcp" : "cli"),
    driverOptions: {allowExistingBrowserProfiles:false, ...options.driverOptions},
  });
  const source = options.driver ?? owner!.driver;
  const lifecycle = new AsyncLifecycle("Agent", async () => owner?.close());
  const driver: Driver = {
    async call(tool, args) { return lifecycle.run(tool, () => source.call(tool, args)); },
  };
  return {
    listWindows: () => windows(driver),
    getTab: (target: { targetId: string; tabId: string }) => bindTab(driver, target, options),
    async getApp(ref: string | {windowId:number}) {
      if (typeof ref === "string" && !ref.trim()) throw invalidParams("Expected an app name");
      const matches = typeof ref === "string"
        ? await windows(driver, ref.trim())
        : (await windows(driver)).filter(w => w.windowId === ref.windowId);
      if (matches.length !== 1) {
        throw new OpenSkyError(
          (matches.length ? "Multiple windows." : "No matching window.") +
          " Use listWindows() and getApp({windowId}).", "window_unresolved");
      }
      const app = bindWindow(driver, matches[0], options);
      const text = await app.getAXState();
      options.emit?.(text);
      return app;
    },
    close: () => lifecycle.close(),
  };
}
