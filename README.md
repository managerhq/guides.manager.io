# guides.manager.io

Guides for [Manager.io](https://www.manager.io) accounting software. A static site built with
[Eleventy](https://www.11ty.dev) and [Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`.

## Develop

```
npm install
npm start        # local server with live reload
npm run build    # one-off build into _site/
npm test         # after a build: smoke test of the interactive examples, then a check of every internal link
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
- A literal name that is not on-screen wording but could be mistaken for it (the `Users` folder on disk)
  goes in double backticks, ``` ``Users`` ```, so that translated pages leave it alone.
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

## Languages

English is the source. Other languages are listed in `src/_data/languages.json` and live at `/<code>/…`
with the same addresses otherwise (`/de/sales/sales-invoices/`). A guide with no translation yet is shown in
English inside the translated site, so a language can go live before it is complete.

| Path | Contents |
|---|---|
| `src/translations/<code>/<section>/<slug>.md` | A translated guide. Front matter: `title`, `description`, `navTitle`, `sourceHash` only |
| `i18n/ui/<code>.json` | Text of the site itself: header, footer, home page, section names, box titles |
| `i18n/widgets/<code>.json` | Text of the interactive examples: `{ "English": "translation" }`. The build turns it into `/js/widgets/i18n/<code>.js` |
| `i18n/manager/<code>.json`, `i18n/labels.json` | Manager's own translations and the key of each English label. Not in this repository: downloaded from https://translations.manager.io by `sync`, which every build runs first |
| `i18n/widget-strings.json` | Every English string the interactive examples use, extracted by `scripts/widget-strings.mjs` |
| `i18n/TRANSLATING.md` | The brief for translators |

**Terminology comes from Manager.** A translated guide keeps on-screen names in English inside backticks,
exactly as the English guide has them. When the page is built, each is replaced by the wording Manager uses in
that language, and the English stays as a tooltip. So a guide can never disagree with the screen, and when
Manager's translation changes, the next build updates every guide.

The terms are downloaded from https://translations.manager.io: `translations.zip` (every language) and
`en.json` (the English labels and their keys).
`npm run build` and `npm start` do this first; the `i18n.mjs` commands fetch only when nothing has been
fetched yet, so run `sync` to refresh them between builds.

Headings in a translated guide get the same ids as in the English guide (by position), so `#anchor` links
work in every language. Links between guides are written as in English (`/section/slug/`) and are pointed at
the translation when one exists.

```
node scripts/i18n.mjs sync                           # fetch Manager's terms now (the build does this itself)
node scripts/i18n.mjs status de                       # which guides are missing or out of date
node scripts/i18n.mjs glossary de sales/customers.md  # the terms a translator of that guide must use
node scripts/i18n.mjs term de "Credit note"           # look up one term
node scripts/i18n.mjs check de                        # translation has the same labels, links, tables… as its source
node scripts/i18n.mjs stamp de                        # record which version of the source a new translation was made from
node scripts/widget-strings.mjs                       # refresh the list of strings in the interactive examples
```

When an English guide changes, `status` reports its translations as out of date (the `sourceHash` in the
translation no longer matches). Re-translate, remove the old `sourceHash` line and run `stamp`.

To add a language: add it to `src/_data/languages.json` (code as in `i18n/manager`, `dir` `ltr` or `rtl`),
create `i18n/ui/<code>.json` and `i18n/widgets/<code>.json`, and translate the guides.

## Output for AI agents

The build also writes machine-readable versions of the content:

| URL | Contents |
|---|---|
| `/llms.txt` | Index of every guide with its description |
| `/llms-full.txt` | All guides in one Markdown file |
| `/<section>/<slug>/index.md` | Each guide as Markdown, with boxes turned into quotes and widgets removed |
| `/search.json` | The index used by the site search |
| `/sitemap.xml` | Sitemap |

## Markdown archive

The build also writes `/manager-guides-markdown.zip`: the guides of every language as Markdown, with the
interactive examples, for a program that shows them itself, such as Manager. No page links to it.

| In the zip | Contents |
|---|---|
| `README.md` | How to show the guides and run the examples, for whoever embeds them |
| `languages.json` | The languages: code, name, own name, direction |
| `<lang>/index.json` | Sections and their guides in reading order, with titles and descriptions in that language, and the examples each guide uses (`widgets`) |
| `<lang>/<section>/<slug>.md` | A guide: its title, then the text of its `index.md` on the site with each example left in as `<div data-widget="name"></div>` |
| `widgets/` | The scripts of the examples (`public/js/widgets`), their text per language (`i18n/<lang>.js`) and `widgets.css` |

English is in `en/`. A guide not translated yet is included in English and marked `"translated": false`. Links
between guides are written `/<section>/<slug>/` in every language.

`widgets.css` is a style sheet for the examples alone, built from the classes they use and from the
"Interactive examples" part of `src/css/input.css`. Every rule in it is tied to `[data-widget]`, so it changes
nothing else on the page that embeds it. A change to the examples or to that part of the style sheet reaches the
zip with the next build.

`scripts/archive.mjs` makes the zip from the sources and the finished site in `_site/`. `npm run build` runs it;
`npm start` does not.

## Deploy

Pushing to `main` builds and deploys. In the repository settings, Pages must use **GitHub Actions** as
its source. For the custom domain, set `guides.manager.io` under Pages and point a DNS `CNAME` record for
`guides` at `managerhq.github.io`.
