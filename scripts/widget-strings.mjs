// Collects every English sentence the interactive examples show, so they can be translated.
// Reads public/js/widgets/*.js, finds the first argument of each Kit.t("…") call (t("…") inside kit.js)
// and writes the sorted unique list to i18n/widget-strings.json.
//   node scripts/widget-strings.mjs
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const widgets = join(root, "public", "js", "widgets");
const target = join(root, "i18n", "widget-strings.json");

const literal = '"((?:[^"\\\\\\n]|\\\\.)*)"';
const inWidget = new RegExp("\\bKit\\.t\\(\\s*" + literal, "g");
const inKit = new RegExp("(?<![\\w.$])t\\(\\s*" + literal, "g");

const found = new Set();
for (const file of readdirSync(widgets).filter((name) => name.endsWith(".js")).sort()) {
  // Comment lines are skipped: they hold examples, not strings that are shown.
  const source = readFileSync(join(widgets, file), "utf8").split(/\r?\n/).filter((line) => !/^\s*\/\//.test(line)).join("\n");
  for (const pattern of file === "kit.js" ? [inWidget, inKit] : [inWidget]) {
    for (const match of source.matchAll(pattern)) found.add(JSON.parse('"' + match[1].replace(/\\'/g, "'") + '"'));
  }
}

const strings = [...found].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(strings, null, 2) + "\n");
console.log(strings.length + " strings written to " + target);
