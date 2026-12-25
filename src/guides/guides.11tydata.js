// Settings shared by all guides: src/guides/inventory/quantities.md becomes /inventory/quantities/
// and belongs to the section "inventory" (src/_data/sections.json).
// "key" is the address of the guide without a language; translations share it (see src/translations).
export default {
  layout: "guide.njk",
  tags: "guide",
  lang: "en",
  permalink: (data) => `${data.page.filePathStem.replace(/^\/guides/, "")}/`,
  eleventyComputed: {
    section: (data) => data.page.filePathStem.split("/")[2],
    key: (data) => `${data.page.filePathStem.replace(/^\/guides/, "")}/`,
  },
};
