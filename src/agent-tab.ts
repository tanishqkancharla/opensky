import { invalidParams, OpenSkyError } from "./errors.js";
import type { DriverClient } from "./types.js";

export interface AgentTab {
  readonly state: string;
  getAXState(options?: { emit?: boolean; query?: string }): Promise<string>;
  click(ref: string, options?: { inputRoute?: "trusted" | "dom_event" }): Promise<void>;
  typeText(ref: string, text: string): Promise<void>;
  goto(url: string): Promise<void>;
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? value as Record<string, unknown> : {};
}

/** Attach to existing driver credentials. No preparation, launch, focus or close. */
export async function bindTab(
  driver: Pick<DriverClient, "call">,
  target: { targetId: string; tabId: string },
  options: { maxChars?: number; emit?: (text: string) => void } = {},
): Promise<AgentTab> {
  const ids = { target_id: target.targetId, tab_id: target.tabId };
  const limit = options.maxChars ?? 6000;
  if (!ids.target_id?.trim() || !ids.tab_id?.trim()) throw invalidParams("Expected exact targetId and tabId");
  if (!Number.isSafeInteger(limit) || limit < 32) throw invalidParams("maxChars must be an integer of at least 32");

  let state = "";
  let refs = new Map<string, string[]>();
  let busy = false;

  async function call(tool: string, args: Record<string, unknown>) {
    if (busy) throw invalidParams("Await the pending tab operation first");
    busy = true;
    refs.clear();
    state = "";
    try {
      const result = record((await driver.call(tool, { ...ids, ...args })).structured);
      if (result.effect === "refused" || result.status === "refused") {
        const reason = record(result.error ?? result.refusal).code;
        throw new OpenSkyError(`${tool} refused`, typeof reason === "string" ? reason : "browser_refused");
      }
      if (result.effect === "partial" || result.effect === "suspected_noop") {
        throw new OpenSkyError(`${tool} returned ${result.effect}. Observe again before retrying.`, result.effect);
      }
      if ((result.status !== undefined && result.status !== "ok") ||
          (result.target_id !== undefined && result.target_id !== ids.target_id) ||
          (result.tab_id !== undefined && result.tab_id !== ids.tab_id)) {
        throw new OpenSkyError("Cannot confirm exact browser target. Observe again before retrying.", "browser_target_mismatch");
      }
      return result;
    } finally {
      busy = false;
    }
  }

  function requireAction(ref: string, action: string) {
    const actions = refs.get(ref);
    if (!actions) throw new OpenSkyError("Stale or unseen browser ref. Read the tab again.", "stale_element");
    if (!actions.includes(action)) throw invalidParams(`Ref does not support ${action}`);
  }

  const tab: AgentTab = {
    get state() { return state; },
    async getAXState({ emit = false, query } = {}) {
      const result = await call("get_browser_state", {
        snapshot_format: "semantic_v2", include_screenshot: false, ...(query ? { query } : {}),
      });
      const snapshot = record(result.snapshot);
      if (result.status !== "ok" || result.mode !== "snapshot" ||
          result.target_id !== ids.target_id || result.tab_id !== ids.tab_id ||
          snapshot.format !== "semantic_v2" || typeof snapshot.id !== "string" || !snapshot.id ||
          !Array.isArray(result.refs)) {
        throw new OpenSkyError("Expected an exact semantic tab snapshot", "invalid_snapshot");
      }
      const seen = new Set<string>();
      const rows: { ref: string; actions: string[]; line: string }[] = [];
      for (const entry of result.refs) {
        const { ref, actions, role, name, value } = record(entry);
        if (typeof ref !== "string" || !ref.startsWith(snapshot.id + ":") ||
            !/^\d+$/.test(ref.slice(snapshot.id.length + 1)) || seen.has(ref)) {
          throw new OpenSkyError("Invalid or duplicate browser ref", "invalid_snapshot");
        }
        seen.add(ref);
        if (!Array.isArray(actions)) continue;
        const allowed = actions.filter(action => action === "click" || action === "type");
        if (!allowed.length) continue;
        const line = [ref, role, name, value, `[${allowed.join(" ")}]`]
          .filter(item => typeof item === "string" && item).join(" ").replace(/\s+/g, " ");
        rows.push({ref, actions: allowed, line});
      }
      const outline = typeof result.outline === "string" ? result.outline : "";
      const full = [...rows.map(row => row.line), outline].filter(Boolean).join("\n") || "Empty page";
      const marker = "\n[truncated]";
      const partial = snapshot.complete === false || full.length > limit;
      const budget = partial ? limit - marker.length : limit;
      let length = 0;
      const visible = new Map<string, string[]>();
      for (const row of rows) {
        length += row.line.length;
        if (length > budget) break;
        visible.set(row.ref, row.actions);
        length++;
      }
      state = full.slice(0, budget) + (partial ? marker : "");
      refs = visible;
      if (emit) options.emit?.(state);
      return state;
    },
    async click(ref, {inputRoute = "trusted"} = {}) {
      requireAction(ref, "click");
      await call("browser_click", {ref, input_route: inputRoute});
    },
    async typeText(ref, text) {
      requireAction(ref, "type");
      await call("browser_type", {ref, text, mode:"insert_text"});
    },
    async goto(url) {
      if (!URL.canParse(url) || !["http:", "https:"].includes(new URL(url).protocol)) {
        throw invalidParams("Use an absolute http or https URL");
      }
      await call("browser_navigate", {url});
    },
  };

  await tab.getAXState({emit:true});
  return tab;
}
