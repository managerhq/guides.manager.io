// Settings shared by all guides: src/guides/inventory/quantities.md becomes /inventory/quantities/
// and belongs to the section "inventory" (src/_data/sections.json).
export default {
  layout: "guide.njk",
  tags: "guide",
  permalink: (data) => `${data.page.filePathStem.replace(/^\/guides/, "")}/`,
  eleventyComputed: {
    section: (data) => data.page.filePathStem.split("/")[2],
  },
};
