# Manager.io guides

Guides for Manager.io accounting software, published at `guides.manager.io`. Static website built with [Eleventy](https://www.11ty.dev/) and Tailwind CSS, deployed to GitHub Pages. It is set up the same way as the main website (`www.manager.io`).

## Commands

```
npm install      # once
npm start        # local preview at http://localhost:8080, rebuilds on change
npm run build    # writes the site to _site/
```

Pushing to `main` builds and deploys the site (`.github/workflows/pages.yml`).

## Adding a guide

Add a Markdown file to `src/guides/`. `src/guides/sales-invoices.md` becomes `/sales-invoices/` and is listed on the home page.

```
---
title: Sales invoices
description: One sentence shown on the home page and to search engines.
---
The text of the guide. Start with a paragraph; use `##` for headings.
```

## Where things are

| Path | What it holds |
|---|---|
| `src/guides/*.md` | The guides, one file each |
| `src/guides/guides.11tydata.js` | Settings shared by all guides (layout and address) |
| `src/index.njk` | Home page, which lists the guides |
| `src/_includes/` | Layout, header, footer and the guide page |
| `src/_data/site.json` | Site name and addresses |
| `public/` | Files copied to the site as they are |
| `eleventy.config.js` | Build configuration |

Tailwind runs after each Eleventy build and reads the generated HTML, so any class used in a page is picked up automatically.
