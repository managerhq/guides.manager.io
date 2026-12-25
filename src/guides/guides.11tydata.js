// Settings shared by all guides: src/guides/sales-invoices.md becomes /sales-invoices/.
export default {
  layout: "guide.njk",
  tags: "guide",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
