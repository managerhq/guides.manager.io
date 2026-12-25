import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { HtmlBasePlugin } from "@11ty/eleventy";

const run = promisify(execFile);

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is built with --pathprefix
  // (needed only while it is served from username.github.io/repository/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addWatchTarget("./tailwind.config.js");

  // Guides in the order of their titles.
  eleventyConfig.addCollection("guides", (collection) =>
    collection.getFilteredByTag("guide").sort((a, b) => a.data.title.localeCompare(b.data.title)));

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
