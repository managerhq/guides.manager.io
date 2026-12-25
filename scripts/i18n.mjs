// Tools for the translated guides. Run from the repository root:
//
//   node scripts/i18n.mjs sync <path to Manager source>   refresh i18n/labels.json and i18n/manager/*.json
//   node scripts/i18n.mjs glossary <lang> [guide ...]     print the Manager terms a translator must use
//   node scripts/i18n.mjs term <lang> "English" ...       look up single terms (exact, then containing the words)
//   node scripts/i18n.mjs status <lang>                   list guides that are missing or out of date
//   node scripts/i18n.mjs check <lang>                    compare the structure of each translation with its source
//   node scripts/i18n.mjs stamp <lang>                    write sourceHash into translations that lack it
//
// How translation works is described in README.md under "Languages".
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const guidesDir = path.join(root, "src", "guides");
const translationsDir = path.join(root, "src", "translations");
const [command, ...args] = process.argv.slice(2);

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const walk = (dir) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);
const guides = () => walk(guidesDir).map((file) => path.relative(guidesDir, file).replace(/\\/g, "/")).sort();
export const hash = (text) => crypto.createHash("sha1").update(text.replace(/\r\n/g, "\n")).digest("hex").slice(0, 12);
const split = (text) => { const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/); return m ? { front: m[1], body: m[2] } : { front: "", body: text }; };
const withoutFences = (text) => text.replace(/^```[\s\S]*?^```/gm, "");
// `single backticks` are on-screen names; ``double backticks`` are literal text (file names and the like).
const codeIn = (text) => [...withoutFences(text).matchAll(/(`+)([^`\n]+)\1/g)].map((m) => m[1] + m[2]);
const labelsIn = (text) => codeIn(text).filter((code) => !code.startsWith("``")).map((code) => code.slice(1));

function loadTerms(lang) {
  const labels = JSON.parse(read(path.join(root, "i18n", "labels.json")));
  const file = path.join(root, "i18n", "manager", `${lang}.json`);
  if (!fs.existsSync(file)) throw new Error(`No Manager translation for "${lang}" in i18n/manager/`);
  return { labels, strings: JSON.parse(read(file)).strings };
}

if (command === "sync") {
  const manager = args[0];
  if (!manager) throw new Error("Give the path to the Manager source.");
  const source = read(path.join(manager, "ManagerServer", "Globalization", "Strings.cs"));
  const labels = {};
  for (const m of source.matchAll(/public static string (\w+) => Get\(nameof\(\w+\)\) \?\? "((?:[^"\\]|\\.)*)"/g)) {
    const english = m[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    if (!(english in labels)) labels[english] = m[1];
  }
  fs.mkdirSync(path.join(root, "i18n", "manager"), { recursive: true });
  fs.writeFileSync(path.join(root, "i18n", "labels.json"), JSON.stringify(labels, null, 1) + "\n");
  const dir = path.join(manager, "ManagerServer", "Assets", "Translations");
  let count = 0;
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
    fs.writeFileSync(path.join(root, "i18n", "manager", name), JSON.stringify(JSON.parse(read(path.join(dir, name))), null, 1) + "\n");
    count++;
  }
  console.log(`${Object.keys(labels).length} labels, ${count} languages.`);
}

else if (command === "glossary") {
  const [lang, ...only] = args;
  const { labels, strings } = loadTerms(lang);
  const files = only.length ? only : guides();
  const out = {};
  for (const file of files) for (const label of labelsIn(read(path.join(guidesDir, file)))) {
    const key = labels[label];
    if (key && strings[key] && strings[key] !== label) out[label] = strings[key];
  }
  console.log(JSON.stringify(Object.fromEntries(Object.entries(out).sort()), null, 1));
}

else if (command === "term") {
  const [lang, ...terms] = args;
  const { labels, strings } = loadTerms(lang);
  for (const term of terms) {
    const exact = Object.keys(labels).filter((english) => english.toLowerCase() === term.toLowerCase());
    const near = exact.length ? exact : Object.keys(labels).filter((english) => english.toLowerCase().includes(term.toLowerCase())).slice(0, 12);
    if (!near.length) console.log(term + "  →  (not a Manager term)");
    for (const english of near) console.log(english + "  →  " + (strings[labels[english]] ?? "(no translation)"));
  }
}

else if (command === "status") {
  const [lang] = args;
  const missing = [], stale = [], current = [];
  for (const file of guides()) {
    const target = path.join(translationsDir, lang, file);
    if (!fs.existsSync(target)) { missing.push(file); continue; }
    const stamp = (split(read(target)).front.match(/^sourceHash:\s*"?([0-9a-f]+)"?/m) || [])[1];
    (stamp === hash(read(path.join(guidesDir, file))) ? current : stale).push(file);
  }
  console.log(`${lang}: ${current.length} current, ${stale.length} out of date, ${missing.length} missing`);
  for (const file of stale) console.log("  out of date  " + file);
  for (const file of missing) console.log("  missing      " + file);
}

else if (command === "stamp") {
  const [lang] = args;
  for (const file of guides()) {
    const target = path.join(translationsDir, lang, file);
    if (!fs.existsSync(target)) continue;
    const text = read(target);
    const { front, body } = split(text);
    if (/^sourceHash:/m.test(front)) continue;
    fs.writeFileSync(target, `---\n${front}\nsourceHash: "${hash(read(path.join(guidesDir, file)))}"\n---\n${body}`);
    console.log("stamped " + file);
  }
}

else if (command === "check") {
  // A translation must keep the skeleton of its source: the same labels, links, examples, boxes,
  // headings, tables and code blocks. Anything else is a sign that something was dropped or invented.
  const [lang] = args;
  const shape = (text) => {
    const body = split(text).body;
    const plain = withoutFences(body);
    return {
      labels: codeIn(body).sort().join("\u0001"),
      links: [...plain.matchAll(/\]\((\/[^)\s]*|https?:[^)\s]*)\)/g)].map((m) => m[1]).sort().join(" "),
      widgets: [...plain.matchAll(/data-widget="([^"]+)"/g)].map((m) => m[1]).join(" "),
      boxes: [...plain.matchAll(/^:::[ \t]*(\w+)/gm)].map((m) => m[1]).join(" "),
      headings: [...plain.matchAll(/^(#{2,4}) /gm)].map((m) => m[1].length).join(""),
      tableRows: (plain.match(/^\|.*\|[ \t]*$/gm) || []).length,
      tableCells: (plain.match(/^\|.*\|[ \t]*$/gm) || []).map((row) => row.split("|").length).join(","),
      fences: [...body.matchAll(/^```[\s\S]*?^```/gm)].map((m) => m[0]).join("\n"),
      listItems: (plain.match(/^[ \t]*(?:[-*]|\d+\.) /gm) || []).length,
    };
  };
  let bad = 0, checked = 0;
  for (const file of guides()) {
    const target = path.join(translationsDir, lang, file);
    if (!fs.existsSync(target)) continue;
    checked++;
    const source = read(path.join(guidesDir, file)), translation = read(target);
    const a = shape(source), b = shape(translation);
    const problems = Object.keys(a).filter((key) => a[key] !== b[key]);
    const front = split(translation).front;
    for (const field of ["title", "description"]) if (!new RegExp(`^${field}:\\s*\\S`, "m").test(front)) problems.push(`front matter: ${field}`);
    if (new RegExp(`^navTitle:`, "m").test(split(source).front) && !/^navTitle:/m.test(front)) problems.push("front matter: navTitle");
    if (/^(order|widgets|layout|permalink|tags):/m.test(front)) problems.push("front matter: order/widgets must not be copied");
    if (problems.length) {
      bad++;
      console.log(`${file}: ${problems.join(", ")}`);
      if (problems.includes("labels")) {
        const want = a.labels.split("\u0001"), got = b.labels.split("\u0001");
        const count = (list) => list.reduce((m, x) => (m[x] = (m[x] || 0) + 1, m), {});
        const cw = count(want), cg = count(got);
        const diff = [...new Set([...want, ...got])].filter((x) => cw[x] !== cg[x]).slice(0, 8).map((x) => `"${x}" ${cw[x] || 0}→${cg[x] || 0}`);
        console.log("    labels: " + diff.join("; "));
      }
    }
  }
  console.log(`${lang}: ${checked} checked, ${bad} with differences`);
  process.exitCode = bad ? 1 : 0;
}

else if (command) console.log("Unknown command. See the top of scripts/i18n.mjs.");
