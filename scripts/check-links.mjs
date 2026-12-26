// Checks every internal link and in-page anchor in the built site. Build first (npm run build), then:
//   node scripts/check-links.mjs [site folder, default _site]
// Exits with 1 if any link is broken.
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "_site";
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith(".html")) pages.push(p);
  }
})(root);

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...fs.readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

let links = 0;
const broken = [];
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|data:|\/\/|javascript:)/.test(url)) continue;
    links++;
    const [rawPath, hash] = url.split("#");
    const p = rawPath.split("?")[0];
    let target = page;
    if (p !== "") {
      target = p.startsWith("/") ? path.join(root, decodeURI(p)) : path.join(path.dirname(page), decodeURI(p));
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    }
    if (!fs.existsSync(target)) { broken.push(page + " -> " + url); continue; }
    if (hash && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(hash))) broken.push(page + " -> " + url + " (anchor)");
  }
}
console.log(`${pages.length} pages, ${links} links, ${broken.length} broken`);
if (broken.length) console.log(broken.slice(0, 50).join("\n"));
process.exit(broken.length ? 1 : 0);
