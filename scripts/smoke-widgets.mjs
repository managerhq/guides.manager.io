// Loads each interactive example in jsdom, uses every control a few times, and reports errors.
//   node scripts/smoke-widgets.mjs [widgets folder, default public/js/widgets]
// Exits with 1 if any example fails.
import { JSDOM } from "jsdom";
import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2] || "public/js/widgets";
const kit = readFileSync(dir + "/kit.js", "utf8");
let failed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".js") && f !== "kit.js")) {
  const source = readFileSync(dir + "/" + file, "utf8");
  const names = [...source.matchAll(/Kit\.widget\("([^"]+)"/g)].map((m) => m[1]);
  for (const name of names) {
    const errors = [];
    const dom = new JSDOM(`<body><div data-widget="${name}"></div></body>`, { runScripts: "outside-only" });
    dom.window.console.error = (e) => errors.push(String(e && e.stack || e));
    dom.window.addEventListener("error", (e) => errors.push(e.message));
    try {
      dom.window.eval(kit); dom.window.eval(source); await new Promise((r) => setTimeout(r, 30));
      const root = dom.window.document.querySelector("[data-widget]");
      if (!root.querySelector(".widget-body")) errors.push("did not render");
      for (let round = 0; round < 40; round++) {
        const controls = [...root.querySelectorAll("button:not([disabled]), input[type=checkbox], input[type=range], select")];
        if (!controls.length) break;
        const c = controls[(round * 7 + 3) % controls.length];
        if (c.tagName === "BUTTON") c.click();
        else if (c.type === "checkbox") { c.checked = !c.checked; c.dispatchEvent(new dom.window.Event("change")); }
        else if (c.type === "range") { c.value = c.max; c.dispatchEvent(new dom.window.Event("input")); }
        else { c.selectedIndex = (c.selectedIndex + 1) % c.options.length; c.dispatchEvent(new dom.window.Event("change")); }
      }
      if (/NaN|undefined/.test(root.textContent)) errors.push("NaN/undefined in output: " + root.textContent.match(/.{30}(NaN|undefined).{30}/)?.[0]);
    } catch (e) { errors.push(e.stack); }
    if (errors.length) { failed++; console.log("FAIL", name, "\n ", errors.slice(0, 3).join("\n  ")); } else console.log("ok  ", name);
  }
}
process.exit(failed ? 1 : 0);
