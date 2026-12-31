import fs from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import anchor from "markdown-it-anchor";
import container from "markdown-it-container";

const run = promisify(execFile);

const slugify = (text) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plain = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
  .replace(/\s+/g, " ").trim();

const json = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const languages = json("src/_data/languages.json");
const home = (lang) => (!lang || lang === "en" ? "/" : `/${lang}/`);

// Site text per language, English filling the gaps (same rule as src/_data/ui.js).
const uiEnglish = json("i18n/ui/en.json");
const ui = (lang) => (lang && lang !== "en" && fs.existsSync(`i18n/ui/${lang}.json`) ? json(`i18n/ui/${lang}.json`) : uiEnglish);

// Boxes written in Markdown as  ::: tip Optional title  ...  :::  The default titles are in i18n/ui/<lang>.json.
const boxes = uiEnglish.boxes;
const boxTitle = (name, lang) => ui(lang).boxes?.[name] || boxes[name];

// Names of things on screen. The guides write them in English inside backticks; on a translated page
// each is replaced by the wording Manager itself uses in that language (i18n/manager/<lang>.json,
// downloaded from translations.manager.io by "node scripts/i18n.mjs sync", which "npm run build" runs first). A label Manager has no translation for stays in English.
const labelKeys = json("i18n/labels.json");
const managerStrings = new Map();
// Text of the interactive examples (i18n/widgets/<lang>.json, English to translation). A guide that quotes a
// button of an example in backticks shows it the way the example does.
const widgetText = new Map();
function widgetStrings(lang) {
  const file = `i18n/widgets/${lang}.json`;
  if (!widgetText.has(lang)) widgetText.set(lang, fs.existsSync(file) ? json(file) : {});
  return widgetText.get(lang);
}
function label(english, lang) {
  if (!lang || lang === "en") return null;
  if (!(english in labelKeys)) {
    // A list of labels such as "View, Create, Update" is translated part by part.
    const parts = english.split(", ");
    if (parts.length > 1 && parts.every((part) => part in labelKeys)) return parts.map((part) => label(part, lang) ?? part).join(", ");
    // "Days" where Manager only has "days": the same word, capitalised the way the guide wrote it.
    const lower = english[0].toLowerCase() + english.slice(1);
    if (lower !== english && lower in labelKeys) {
      const local = label(lower, lang);
      return local ? local[0].toUpperCase() + local.slice(1) : null;
    }
    return widgetStrings(lang)[english] || null;
  }
  if (!managerStrings.has(lang)) {
    const file = `i18n/manager/${lang}.json`;
    managerStrings.set(lang, fs.existsSync(file) ? json(file).strings : {});
  }
  // Some of Manager's strings carry invisible direction marks or stray spaces; they are not part of the label.
  const translated = managerStrings.get(lang)[labelKeys[english]]?.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/\s+/g, " ").trim();
  // A string with control characters in it is corrupted in Manager itself; the English label is clearer than garbage.
  if (translated && /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(translated)) return null;
  return translated && translated !== english ? translated : null;
}
const localizeLabels = (source, lang) => (!lang || lang === "en" ? source : source.split(/(^```[\s\S]*?^```)/m)
  .map((part, i) => (i % 2 ? part : part.replace(/(?<!`)`([^`\n]+)`(?!`)/g, (all, text) => "`" + (label(text, lang) ?? text) + "`"))).join(""));

// Markdown source of a guide as plain Markdown: labels in Manager's wording, boxes as quotes. The
// interactive examples go, unless the reader of the Markdown can run them (scripts/archive.mjs).
export const portable = (source, lang, examples = false) => localizeLabels(String(source ?? ""), lang)
  .replace(/<div data-widget="[^"]*"[^>]*><\/div>\n?/g, (placeholder) => (examples ? placeholder : ""))
  .replace(/^:::[ \t]*(\w+)[ \t]*(.*)$/gm, (line, name, title) => (boxes[name] ? `> **${title || boxTitle(name, lang)}**` : line))
  .replace(/^:::\s*$/gm, "")
  .trim();

// Which guides exist in which language, to point links at the translation when there is one.
const translated = (lang, key) => fs.existsSync(`src/translations/${lang}${key.replace(/\/$/, "")}.md`);

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is built with --pathprefix
  // (needed only while it is served from username.github.io/repository/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addWatchTarget("./public/js/");
  eleventyConfig.addWatchTarget("./tailwind.config.js");
  eleventyConfig.addWatchTarget("./i18n/");

  const markdown = markdownIt({ html: true, linkify: false, typographer: true })
    .use(anchor, { slugify, level: [2, 3], tabIndex: false });
  for (const name of Object.keys(boxes)) {
    markdown.use(container, name, {
      render(tokens, index, options, env) {
        const token = tokens[index];
        if (token.nesting !== 1) return "</div></div>\n";
        const title = token.info.trim().slice(name.length).trim() || boxTitle(name, env?.lang);
        return `<div class="box box-${name}"><div class="box-title">${markdown.utils.escapeHtml(title)}</div><div class="box-body">\n`;
      },
    });
  }
  // Wide tables scroll inside their own box instead of stretching the page.
  markdown.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
  markdown.renderer.rules.table_close = () => "</table></div>\n";

  // On a translated page: labels in Manager's wording (the English stays as a tooltip), links to the
  // translated guide where one exists, and the same heading ids as the English page so that
  // "#anchors" work in every language and in every script.
  const renderCode = markdown.renderer.rules.code_inline;
  markdown.renderer.rules.code_inline = (tokens, index, options, env, self) => {
    const token = tokens[index];
    const local = token.markup === "`" ? label(token.content, env?.lang) : null; // ``double backticks`` are literal
    if (local) { token.attrSet("title", token.content); token.content = local; }
    return renderCode(tokens, index, options, env, self);
  };
  const englishIds = new Map();
  const headingIds = (key) => {
    if (!englishIds.has(key)) {
      const file = `src/guides${key.replace(/\/$/, "")}.md`;
      const body = fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/^---[\s\S]*?\n---\r?\n/, "") : "";
      englishIds.set(key, markdown.parse(body, { lang: "en" }).filter((t) => t.type === "heading_open" && t.attrGet("id")).map((t) => t.attrGet("id")));
    }
    return englishIds.get(key);
  };
  markdown.core.ruler.push("localize", (state) => {
    const lang = state.env?.lang;
    if (!lang || lang === "en") return;
    const ids = state.env.key ? headingIds(state.env.key) : [];
    const rtl = languages.find((language) => language.code === lang)?.dir === "rtl";
    let heading = 0;
    for (const [index, token] of state.tokens.entries()) {
      if (token.type === "heading_open" && (token.tag === "h2" || token.tag === "h3")) {
        // Alphabet headings ("## A") order an English list; a translated list is not in that order, so they go.
        if (/^[A-Z]$/.test(state.tokens[index + 1]?.content ?? "")) token.attrJoin("class", "hidden");
        const id = ids[heading++];
        if (id) token.attrSet("id", id);
        else if (!token.attrGet("id")) token.attrSet("id", `section-${heading}`);
      }
      for (const child of token.children ?? []) {
        // "Settings → Tax Codes" reads from the right in a right-to-left language, so the arrow turns round.
        if (rtl && child.type === "text") child.content = child.content.replace(/→/g, "←");
        if (child.type !== "link_open") continue;
        const href = child.attrGet("href") ?? "";
        const match = href.match(/^(\/[a-z0-9-]+\/[a-z0-9-]+\/)(#.*)?$/);
        if (match && translated(lang, match[1])) child.attrSet("href", `/${lang}${href}`);
      }
    }
  });
  eleventyConfig.setLibrary("md", markdown);
  eleventyConfig.addGlobalData("lang", "en");

  // Guides in reading order: by section (src/_data/sections.json), then by "order", then by title.
  eleventyConfig.addCollection("guides", (collection) => {
    const sections = collection.getAll()[0]?.data.sections ?? [];
    const position = (slug) => { const i = sections.findIndex((s) => s.slug === slug); return i < 0 ? 999 : i; };
    return collection.getFilteredByTag("guide").sort((a, b) =>
      position(a.data.section) - position(b.data.section)
      || (a.data.order ?? 999) - (b.data.order ?? 999)
      || a.data.title.localeCompare(b.data.title));
  });

  eleventyConfig.addFilter("inSection", (guides, slug) => guides.filter((guide) => guide.data.section === slug));
  // The guides as a reader of one language sees them: the translation where there is one, otherwise the English guide.
  // Both filters below run on every page, so the guides are indexed once per build rather than searched each time.
  const indexes = new WeakMap();
  const indexOf = (guides) => {
    let index = indexes.get(guides);
    if (!index) {
      index = { byLang: new Map(), inLang: new Map() };
      for (const guide of guides) {
        const { lang, key } = guide.data;
        if (!index.byLang.has(lang)) index.byLang.set(lang, { list: [], first: new Map(), last: new Map() });
        const entry = index.byLang.get(lang);
        entry.list.push(guide);
        if (!entry.first.has(key)) entry.first.set(key, guide);
        entry.last.set(key, guide);
      }
      indexes.set(guides, index);
    }
    return index;
  };
  eleventyConfig.addFilter("inLang", (guides, lang) => {
    const index = indexOf(guides);
    const code = lang || "en";
    if (!index.inLang.has(code)) {
      const english = index.byLang.get("en")?.list ?? [];
      const local = index.byLang.get(code)?.last;
      index.inLang.set(code, code === "en" || !local ? [...english] : english.map((guide) => local.get(guide.data.key) ?? guide));
    }
    return index.inLang.get(code);
  });
  eleventyConfig.addFilter("home", home);
  // The same page in every language: [{ code, native, dir, url, exists }]. A guide that has no
  // translation yet points at that language's home page and is marked exists: false.
  eleventyConfig.addFilter("alternates", (guides, key, isGuide) => languages.map((language) => {
    if (!isGuide) return { ...language, url: home(language.code) + String(key ?? "/").replace(/^\//, ""), exists: true };
    const guide = indexOf(guides).byLang.get(language.code)?.first.get(key);
    return { ...language, url: guide ? guide.url : home(language.code), exists: Boolean(guide) };
  }));
  eleventyConfig.addFilter("fill", (text, values) => String(text ?? "").replace(/\{(\w+)\}/g, (all, name) => values?.[name] ?? all));
  eleventyConfig.addFilter("language", (code) => languages.find((language) => language.code === code) ?? languages[0]);
  eleventyConfig.addFilter("neighbour", (guides, url, step) => {
    const index = guides.findIndex((guide) => guide.url === url);
    return index < 0 ? null : guides[index + step] ?? null;
  });
  // The h2 headings of a rendered guide, for "On this page".
  eleventyConfig.addFilter("toc", (html) =>
    [...String(html ?? "").matchAll(/<h2\b(?![^>]*class="hidden")[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: plain(m[2]) })));
  eleventyConfig.addFilter("plain", (html) => plain(String(html ?? "")));
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value).replace(/</g, "\\u003c"));
  // Markdown source of a guide without the bits that only make sense in a browser.
  eleventyConfig.addFilter("portable", (source, lang) => portable(source, lang));

  // Tailwind scans the generated HTML, so it runs after every Eleventy build.
  eleventyConfig.on("eleventy.after", async ({ runMode }) => {
    // Text of the interactive examples: one small script per language, empty when nothing is translated yet.
    fs.mkdirSync("_site/js/widgets/i18n", { recursive: true });
    for (const { code } of languages) {
      if (code === "en") continue;
      fs.writeFileSync("_site/js/widgets/i18n/" + code + ".js", "window.KitStrings = " + JSON.stringify(widgetStrings(code)) + ";\n");
    }
    await run(process.execPath, [
      "node_modules/tailwindcss/lib/cli.js",
      "-i", "src/css/input.css",
      "-o", "_site/style.css",
      "--minify",
    ]);
    // Every language's guides as Markdown in one zip (scripts/archive.mjs). Not while serving locally:
    // nothing on the site links to it, and it would slow every rebuild.
    if (runMode === "build") await (await import("./scripts/archive.mjs")).archive("_site", portable);
  });

  return {
    dir: { input: "src", output: "_site" },
    // Guides are plain Markdown: braces in them are text, not template code.
    markdownTemplateEngine: false,
  };
}
