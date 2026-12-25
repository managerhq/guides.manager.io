// Translated guides: src/translations/de/inventory/quantities.md becomes /de/inventory/quantities/.
// A translation carries only title, description, navTitle and sourceHash in its front matter;
// order and widgets always come from the English guide, so they cannot drift apart.
import fs from "node:fs";
import matter from "gray-matter";

const cache = new Map();
function english(key) {
  if (!cache.has(key)) {
    const file = `src/guides${key.replace(/\/$/, "")}.md`;
    cache.set(key, fs.existsSync(file) ? matter(fs.readFileSync(file, "utf8")).data : {});
  }
  return cache.get(key);
}
const parts = (data) => data.page.filePathStem.split("/"); // ["", "translations", "de", "inventory", "quantities"]
const key = (data) => `/${parts(data).slice(3).join("/")}/`;

export default {
  layout: "guide.njk",
  tags: "guide",
  permalink: (data) => `/${parts(data).slice(2).join("/")}/`,
  eleventyComputed: {
    lang: (data) => parts(data)[2],
    section: (data) => parts(data)[3],
    key,
    order: (data) => english(key(data)).order,
    widgets: (data) => english(key(data)).widgets,
  },
};
