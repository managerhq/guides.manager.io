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

// Boxes written in Markdown as  ::: tip Optional title  ...  :::
const boxes = {
  note: "Note",
  tip: "Tip",
  warning: "Careful",
  example: "Example",
  accountant: "For accountants",
  owner: "In plain words",
  manager: "In Manager",
};

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is built with --pathprefix
  // (needed only while it is served from username.github.io/repository/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addWatchTarget("./public/js/");
  eleventyConfig.addWatchTarget("./tailwind.config.js");

  const markdown = markdownIt({ html: true, linkify: false, typographer: true })
    .use(anchor, { slugify, level: [2, 3], tabIndex: false });
  for (const [name, label] of Object.entries(boxes)) {
    markdown.use(container, name, {
      render(tokens, index) {
        const token = tokens[index];
        if (token.nesting !== 1) return "</div></div>\n";
        const title = token.info.trim().slice(name.length).trim() || label;
        return `<div class="box box-${name}"><div class="box-title">${markdown.utils.escapeHtml(title)}</div><div class="box-body">\n`;
      },
    });
  }
  // Wide tables scroll inside their own box instead of stretching the page.
  markdown.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
  markdown.renderer.rules.table_close = () => "</table></div>\n";
  eleventyConfig.setLibrary("md", markdown);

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
  eleventyConfig.addFilter("neighbour", (guides, url, step) => {
    const index = guides.findIndex((guide) => guide.url === url);
    return index < 0 ? null : guides[index + step] ?? null;
  });
  // The h2 headings of a rendered guide, for "On this page".
  eleventyConfig.addFilter("toc", (html) =>
    [...String(html ?? "").matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: plain(m[2]) })));
  eleventyConfig.addFilter("plain", (html) => plain(String(html ?? "")));
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value).replace(/</g, "\\u003c"));
  // Markdown source of a guide without the bits that only make sense in a browser.
  eleventyConfig.addFilter("portable", (source) => String(source ?? "")
    .replace(/<div data-widget="[^"]*"[^>]*><\/div>\n?/g, "")
    .replace(/^:::[ \t]*(\w+)[ \t]*(.*)$/gm, (line, name, title) => (boxes[name] ? `> **${title || boxes[name]}**` : line))
    .replace(/^:::\s*$/gm, "")
    .trim());

  // Tailwind scans the generated HTML, so it runs after every Eleventy build.
  eleventyConfig.on("eleventy.after", async () => {
    await run(process.execPath, [
      "node_modules/tailwindcss/lib/cli.js",
      "-i", "src/css/input.css",
      "-o", "_site/style.css",
      "--minify",
    ]);
  });

  return {
    dir: { input: "src", output: "_site" },
    // Guides are plain Markdown: braces in them are text, not template code.
    markdownTemplateEngine: false,
  };
}
