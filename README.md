# guides.manager.io

Guides for [Manager.io](https://www.manager.io) accounting software. A static site built with
[Eleventy](https://www.11ty.dev) and [Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`.

## Develop

```
npm install
npm start        # local server with live reload
npm run build    # one-off build into _site/
```

## Layout

| Path | Contents |
|---|---|
| `src/guides/<section>/<slug>.md` | One guide per file. Published at `/<section>/<slug>/` |
| `src/_data/sections.json` | The sections, in display order, with title, icon and description |
| `src/_data/site.json` | Site name and external links |
| `src/_includes/` | Layouts and partials (`layout`, `guide`, `sidebar`, `header`, `footer`, `icons`) |
| `src/index.njk`, `src/section.njk` | Home page and one index page per section |
| `src/css/input.css` | Tailwind entry point and the styles for guide content, boxes and widgets |
| `public/` | Copied as is. `public/js/site.js` (menu, search, table of contents), `public/js/widgets/` (interactive examples) |
| `eleventy.config.js` | Markdown setup, collections, filters, Tailwind build step |

## Write a guide

Create `src/guides/<section>/<slug>.md`:

```
---
title: Sales invoices
description: One sentence. Shown in lists, search results and llms.txt.
order: 2
navTitle: Optional shorter title for the sidebar
widgets: [allocation]
---
Opening paragraph, then `##` sections.
```

- The folder is the section. `order` sorts guides inside it.
- Quote `title` or `description` if it contains a colon followed by a space.
- Templating is off in guides, so braces are plain text.
- Link to other guides as `[text](/section/slug/)`.

### Conventions

- Plain, second-person prose. One idea per sentence.
- Anything the reader sees on screen (buttons, tabs, fields, account names) goes in backticks,
  spelled and capitalised exactly as in the software: `` `New Sales Invoice` ``. They render as chips.
- Postings are shown as tables with `Account`, `Debit`, `Credit` columns.
- Every interactive example has a static table or worked example beside it that says the same thing,
  so the page works without JavaScript and in the Markdown versions.

### Boxes

```
::: tip Optional title
Body, in Markdown.
:::
```

Kinds: `note`, `tip`, `warning`, `example`, `owner` (for business owners), `accountant` (for readers
who know double-entry), `manager` (how Manager differs from other software).

### Interactive examples

Put `<div data-widget="name"></div>` in the guide and list the script in the front matter:
`widgets: [file-name]`. The layout then loads `public/js/widgets/kit.js` and
`public/js/widgets/<file-name>.js`.

A widget registers itself with `Kit.widget("name", function (root) { ... })` and builds its interface with
the helpers in `kit.js` (`Kit.h`, `Kit.frame`, `Kit.numberField`, `Kit.select`, `Kit.money`). No
dependencies, no build step.

An example should open with the bare idea and let the reader add complexity. `Kit.levels(["the basics",
"part payments", ...], onChange)` returns `{ element, level() }`: put `element` at the top of the body and
show only the controls and figures that belong to the current level. The text around the example should
say what the simple version shows and what can be added.

| Widget | Script | Used in |
|---|---|---|
| `ledger` | `ledger.js` | Accounting in ten minutes |
| `dc-rule`, `dc-quiz` | `debit-credit.js` | Debits and credits |
| `cash-accrual` | `cash-accrual.js` | Profit is not cash |
| `reconciliation` | `reconciliation.js` | Bank reconciliation |
| `allocation` | `allocation.js` | Getting paid |
| `inventory-qty` | `inventory-qty.js` | The quantities Manager tracks |
| `average-cost` | `average-cost.js` | Inventory costing |
| `depreciation` | `depreciation.js` | Fixed assets |
| `tax` | `tax.js` | Tax on transactions |
| `currency` | `currency.js` | How multi-currency works |

## Output for AI agents

The build also writes machine-readable versions of the content:

| URL | Contents |
|---|---|
| `/llms.txt` | Index of every guide with its description |
| `/llms-full.txt` | All guides in one Markdown file |
| `/<section>/<slug>/index.md` | Each guide as Markdown, with boxes turned into quotes and widgets removed |
| `/search.json` | The index used by the site search |
| `/sitemap.xml` | Sitemap |

## Deploy

Pushing to `main` builds and deploys. In the repository settings, Pages must use **GitHub Actions** as
its source. For the custom domain, set `guides.manager.io` under Pages and point a DNS `CNAME` record for
`guides` at `managerhq.github.io`.
