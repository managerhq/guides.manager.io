// The guides of every language as Markdown in one zip (/manager-guides-markdown.zip), for a program that
// shows the guides itself, such as Manager. The build runs this after the site is written
// (eleventy.config.js). On its own:
//   node scripts/archive.mjs [site folder, default _site]
//
// In the zip:
//   README.md                      how to show the guides and run the interactive examples
//   languages.json                 [{ code, name, native, dir }], English first
//   <lang>/index.json              that language's contents, in reading order:
//                                  { sections: [{ slug, title, description, guides: [{ slug, title, description, file, translated, widgets? }] }] }
//   <lang>/<section>/<slug>.md     a guide: "# Title", then the text as in /<lang>/<section>/<slug>/index.md on
//                                  the site (names of things on screen as Manager shows them in that
//                                  language, boxes as quotes), with the interactive examples left in as
//                                  <div data-widget="name"></div>
//   widgets/                       what runs the interactive examples: kit.js and one script per example
//                                  (public/js/widgets), their text per language (i18n/<lang>.js) and
//                                  widgets.css, a style sheet that touches nothing outside an example
// English is in en/ like any other language. A guide not translated yet is there in English ("translated":
// false), so every language has every guide. Links between guides are written "/<section>/<slug>/" in
// every language, optionally with "#heading".
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwind from "tailwindcss";
import siteStyle from "../tailwind.config.js";

export const archiveName = "manager-guides-markdown.zip";

// A zip file: every entry deflated, names in UTF-8. Enough for any unzip program; no dependency needed.
function zip(entries) {
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [];
  const directory = [];
  let offset = 0;
  for (const [name, data] of entries) {
    const file = Buffer.from(name, "utf8");
    const packed = zlib.deflateRawSync(data, { level: 9 });
    const fields = Buffer.alloc(26); // the part that the local header and the directory entry share
    fields.writeUInt16LE(20, 0);          // version needed
    fields.writeUInt16LE(0x0800, 2);      // names are UTF-8
    fields.writeUInt16LE(8, 4);           // deflate
    fields.writeUInt16LE(time, 6);
    fields.writeUInt16LE(date, 8);
    fields.writeUInt32LE(zlib.crc32(data), 10);
    fields.writeUInt32LE(packed.length, 14);
    fields.writeUInt32LE(data.length, 18);
    fields.writeUInt16LE(file.length, 22);
    const local = Buffer.alloc(4);
    local.writeUInt32LE(0x04034b50);
    parts.push(local, fields, file, packed);
    const central = Buffer.alloc(6);
    central.writeUInt32LE(0x02014b50);
    central.writeUInt16LE(20, 4);         // version made by
    const rest = Buffer.alloc(14);        // comment length, disk, attributes: all zero
    rest.writeUInt32LE(offset, 10);
    directory.push(central, fields, rest, file);
    offset += 30 + file.length + packed.length;
  }
  const size = directory.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(size, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...directory, end]);
}

// Style sheet for the interactive examples alone. On the site they are styled by style.css, which also
// resets and styles the whole page; a program that shows the guides has its own page. This one is built
// from the classes the examples use and the rules for them in src/css/input.css, and every rule is tied
// to [data-widget]: nothing outside an example changes, and the rules outrank the page's plain element
// rules (such as "button" or "td") inside one. All rules gain the same weight, so their order of
// precedence among themselves is as on the site.
async function examplesStyle() {
  const source = fs.readFileSync("src/css/input.css", "utf8");
  const marker = "/* ---------- Interactive examples ---------- */";
  if (!source.includes(marker)) throw new Error(`src/css/input.css has no "${marker}" section`);
  const input = "@tailwind base;\n@tailwind utilities;\n" + source.slice(source.indexOf(marker));
  const scope = (root) => root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    const selectors = rule.selectors.filter((selector) => !selector.includes(".guide")).flatMap((selector) => {
      // The example itself: <div data-widget="…" class="widget">.
      if (/\.widget(?![\w-])/.test(selector)) return [selector.replace(/\.widget(?![\w-])/, "[data-widget].widget")];
      // Rules for the page as a whole apply to the example as a whole.
      if (/^(html|body|:host|:root)$/.test(selector)) return ["[data-widget]"];
      if (selector === "*") return ["[data-widget]", "[data-widget] *"];
      return ["[data-widget] " + selector];
    });
    if (selectors.length) rule.selectors = [...new Set(selectors)];
    else rule.remove();
  });
  const config = { content: ["./public/js/widgets/*.js"], safelist: siteStyle.safelist };
  const result = await postcss([tailwind(config), scope]).process(input, { from: "src/css/input.css" });
  return result.css;
}

const readme = `# Manager.io Guides as Markdown

The guides of https://guides.manager.io in every language, for a program that shows them itself.

- \`languages.json\`: the languages, English first: code, name, name in the language itself, direction (\`ltr\` or \`rtl\`).
- \`<lang>/index.json\`: the sections of that language and their guides, in reading order, with titles and
  descriptions. \`file\` is the guide's Markdown file within \`<lang>/\`. A guide marked \`"translated": false\`
  has no translation yet and is in English.
- \`<lang>/<section>/<slug>.md\`: a guide. It starts with its title as \`# Title\`.

## Showing a guide

- Links between guides are written \`/<section>/<slug>/\`, sometimes with \`#heading\`, in every language. They
  lead to \`<lang>/<section>/<slug>.md\` of the language being read. The two other links that start with \`/\`
  (\`/llms.txt\` and \`/llms-full.txt\`) are files of the site.
- A heading anchor is the English heading in lower case with every run of other characters turned into a
  hyphen, in every language: the n-th h2 or h3 of a translated guide has the anchor of the n-th h2 or h3 of the
  English guide.
- Text in single backticks is the name of something on screen, already in the wording Manager uses in that
  language. Text in double backticks or in a code block is literal.
- A box is a quote whose first line is its title in bold.
- Tables are GitHub-style tables. A column of figures is right-aligned.

## Interactive examples

Some guides have examples the reader can change. Such a guide lists \`widgets\` in \`index.json\`, and its Markdown
has a line of HTML for each example where it belongs:

    <div data-widget="ledger"></div>

To run them, keep that element when turning the Markdown into HTML, and load on the page, in this order:

1. \`widgets/widgets.css\`
2. \`widgets/i18n/<lang>.js\`, except for English: the text of the examples in that language
3. \`widgets/kit.js\`
4. \`widgets/<name>.js\` for each name in the guide's \`widgets\`

Each script fills its elements when the page has loaded, or at once if it already has. For a guide put on the
page later, add the element first and then load the scripts of step 4 (a script only fills elements that are
on the page when it runs).

\`widgets.css\` changes nothing outside \`[data-widget]\` elements. It sizes things in \`rem\`, and reads the
direction of the text from a \`dir="rtl"\` attribute on an element around the example.

Without the scripts the element is empty and shows nothing; every example has a table or a worked example
beside it in the text that says the same thing.
`;

export async function archive(site = "_site", portable) {
  const json = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
  const languages = json("src/_data/languages.json");
  const sections = json("src/_data/sections.json");
  const english = json("i18n/ui/en.json").sections;
  const entries = [["README.md", Buffer.from(readme)], ["languages.json", Buffer.from(JSON.stringify(languages, null, 1))]];

  // The interactive examples: scripts as on the site, the text per language, and their own style sheet.
  for (const file of fs.readdirSync("public/js/widgets").filter((name) => name.endsWith(".js"))) {
    entries.push(["widgets/" + file, fs.readFileSync("public/js/widgets/" + file)]);
  }
  entries.push(["widgets/widgets.css", Buffer.from(await examplesStyle())]);

  // A guide's text and the examples it uses come from its source: the site's own Markdown has no examples.
  const frontMatter = /^---[\s\S]*?\n---\r?\n/;
  const text = (file) => fs.readFileSync(file, "utf8").replace(frontMatter, "");
  const examples = (key) => {
    const list = fs.readFileSync(`src/guides/${key}.md`, "utf8").match(frontMatter)?.[0].match(/^widgets:\s*\[(.*)\]/m)?.[1];
    return list ? list.split(",").map((name) => name.trim()).filter(Boolean) : null;
  };
  for (const { code } of languages) {
    const prefix = code === "en" ? "" : code + "/";
    // The search index lists a language's guides in reading order, in English where there is no translation.
    const index = path.join(site, prefix, "search.json");
    if (!fs.existsSync(index)) continue;
    const local = fs.existsSync(`i18n/ui/${code}.json`) ? json(`i18n/ui/${code}.json`).sections ?? {} : {};
    const contents = sections.map(({ slug }) => ({
      slug,
      title: local[slug]?.title || english[slug].title,
      description: local[slug]?.description || english[slug].description,
      guides: [],
    }));
    for (const guide of json(index)) {
      // "/de/sales/sales-invoices/", or "/sales/sales-invoices/" when the guide exists only in English.
      const [section, slug] = guide.url.split("/").filter(Boolean).slice(-2);
      const file = `${section}/${slug}.md`;
      const translation = `src/translations/${code}/${file}`;
      const translated = code === "en" || fs.existsSync(translation);
      const widgets = examples(`${section}/${slug}`);
      contents.find((item) => item.slug === section).guides.push({
        slug, title: guide.title, description: guide.description, file, translated, ...(widgets && { widgets }),
      });
      const body = portable(text(code !== "en" && translated ? translation : `src/guides/${file}`), translated ? code : "en", true);
      entries.push([`${code}/${file}`, Buffer.from(`# ${guide.title}\n\n${body}\n`)]);
    }
    const strings = path.join(site, "js/widgets/i18n", code + ".js");
    if (fs.existsSync(strings)) entries.push([`widgets/i18n/${code}.js`, fs.readFileSync(strings)]);
    entries.push([`${code}/index.json`, Buffer.from(JSON.stringify({ sections: contents }, null, 1))]);
  }
  const data = zip(entries);
  fs.writeFileSync(path.join(site, archiveName), data);
  return data.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { portable } = await import("../eleventy.config.js");
  console.log(`${archiveName}: ${(await archive(process.argv[2], portable) / 1048576).toFixed(1)} MB`);
}
