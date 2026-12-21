import { parse } from "acorn";
const methods = new Set([
  "getApp",
  "getAXState",
  "click",
  "typeText",
  "pressKey",
  "getState",
  "query",
  "waitFor",
  "verify",
]);
export function checkProgram(code, script, pid, windowId) {
  const tree = parse(code, {
    ecmaVersion: "latest",
    allowAwaitOutsideFunction: true,
    allowReturnOutsideFunction: script,
  });
  function check(n) {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) return n.forEach(check);
    if (
      ![
        "Program",
        "VariableDeclaration",
        "VariableDeclarator",
        "Identifier",
        "ExpressionStatement",
        "AwaitExpression",
        "CallExpression",
        "MemberExpression",
        "ObjectExpression",
        "Property",
        "Literal",
        "ReturnStatement",
        "ArrayExpression",
      ].includes(n.type)
    )
      throw Error("Use simple awaited app calls");
    if (
      n.type === "MemberExpression" &&
      (n.computed || !methods.has(n.property.name))
    )
      throw Error("Only fixture methods");
    if (n.type === "CallExpression") {
      const c = n.callee;
      if (c.type !== "MemberExpression" || c.object.type !== "Identifier")
        throw Error("Use direct app calls");
      if (c.property.name === "getApp") {
        const [target] = n.arguments;
        const props = target?.properties ?? [];
        const exact =
          script &&
          target?.type === "ObjectExpression" &&
          props.length === 2 &&
          props.some(
            (p) =>
              (p.key?.name ?? p.key?.value) === "pid" && p.value.value === pid,
          ) &&
          props.some(
            (p) =>
              ["windowId", "window_id"].includes(p.key?.name ?? p.key?.value) &&
              p.value.value === windowId,
          );
        if (
          n.arguments.length !== 1 ||
          !(target?.value === "SkyBench" || exact)
        )
          throw Error("Bind SkyBench only");
      }
      if (
        c.property.name === "pressKey" &&
        !["Return", "Tab", "Enter", "return", "tab"].includes(
          n.arguments[0]?.value,
        )
      )
        throw Error("Unsupported key");
    }
    if (
      n.type === "Property" &&
      (n.computed ||
        n.kind !== "init" ||
        ![
          "name",
          "role",
          "nth",
          "disableDiffing",
          "include_screenshot",
          "includeScreenshot",
          "query",
          "text",
          "element_token",
          "pid",
          "windowId",
          "window_id",
        ].includes(n.key.name ?? n.key.value))
    )
      throw Error("Unsupported option");
    Object.values(n).forEach(check);
  }
  check(tree);
}

// Upstream 0.82.1 supports inherited targets and all three step spellings.
export function fixtureBatch(batch, pid, id) {
  const actions = ["click", "type_text", "press_key"];
  function local(obj) {
    return (
      obj &&
      typeof obj === "object" &&
      !obj.target &&
      !obj.scope &&
      !obj.window &&
      !obj.screenshot_out_file &&
      !obj.debug_image_out &&
      (!obj.app || obj.app === "SkyBench") &&
      (obj.pid == null || obj.pid === pid) &&
      (obj.window_id == null || obj.window_id === id)
    );
  }
  if (
    !local(batch) ||
    !Array.isArray(batch.steps) ||
    !local(batch.observe ?? {})
  )
    return false;
  return batch.steps.every((step) => {
    if (!local(step)) return false;
    const tool = step.tool ?? actions.find((k) => k in step);
    if (!actions.includes(tool)) return false;
    const args = step.args ?? step[tool] ?? step;
    if (!local(args) || (step.args && step[tool])) return false;
    if (
      Object.keys(step).some(
        (k) =>
          k !== tool &&
          ![
            "args",
            "tool",
            "pid",
            "window_id",
            "wait_for",
            "expect",
            "timeout_ms",
            "app",
            "role",
            "name",
            "element_token",
            "text",
            "key",
            "delivery_mode",
            "count",
          ].includes(k),
      )
    )
      return false;
    if (
      tool === "press_key" &&
      (args.modifiers?.length ||
        !["return", "tab", "enter"].includes(args.key?.toLowerCase()))
    )
      return false;
    return (
      ((args.pid ?? step.pid ?? batch.pid) === pid &&
        (args.window_id ?? step.window_id ?? batch.window_id) === id) ||
      (args.app ?? step.app ?? batch.app) === "SkyBench"
    );
  });
}
