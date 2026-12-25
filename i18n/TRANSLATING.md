# Translating the guides

This is the brief for whoever translates guides, human or AI. The mechanics are in `README.md` under
"Languages"; this file is about what a good translation is.

## What to produce

For each English guide `src/guides/<section>/<slug>.md`, write `src/translations/<lang>/<section>/<slug>.md`.

Front matter of a translation has only these fields (quote every value with double quotes):

```
---
title: "…"            translated
description: "…"      translated
navTitle: "…"         translated; only if the English guide has navTitle
---
```

Do not copy `order` or `widgets`: they are taken from the English guide. `sourceHash` is added afterwards by
`node scripts/i18n.mjs stamp <lang>`; do not write it by hand.

## Rules that are checked by a script

`node scripts/i18n.mjs check <lang>` compares each translation with its source and fails on any difference in:

1. **Backticked text.** Everything inside `` `backticks` `` stays exactly as in the English guide, character for
   character, the same number of times. Most of it is on-screen wording of Manager (`Sales Invoices`,
   `New Receipt`); the website replaces it with Manager's own wording in the reader's language when the page is
   built. So the reader sees the translated label, and you must make your sentence fit it: run
   `node scripts/i18n.mjs glossary <lang> <section>/<slug>.md` to see what each label will become, and choose
   articles, gender, case and word order to suit the translated label, treated as a quoted name.
   Text in ``` ``double backticks`` ``` is literal (a folder or file name) and is never replaced; keep it too.
2. **Links.** `[text](/section/slug/)`: translate the text, never the address or its `#anchor`.
3. **Interactive examples.** Lines like `<div data-widget="ledger"></div>` stay as they are.
4. **Boxes.** `::: tip`, `::: warning` and so on: the keyword stays English. A title after the keyword
   (`::: example A sales invoice template`) is translated. The closing `:::` stays.
5. **Headings, lists and tables.** Same number and level of headings, same number of list items, same number of
   table rows and columns, in the same order. Keep the `|---|--:|` alignment rows as they are.
   A paragraph that begins with a number and a full stop ("1. Oktober …") is a list item to Markdown: reword
   it so the line starts with a word.
6. **Code blocks** between ``` fences stay exactly as they are.

## Rules that need judgement

- **Use Manager's terminology outside backticks too.** Account names in posting tables, tab names in running
  text, words like "receipt", "payment", "sales invoice", "credit note", "inventory item", "tax code": use the
  word Manager uses in this language. Look terms up with
  `node scripts/i18n.mjs term <lang> "Accounts receivable" "Credit note"`. The full list is
  `i18n/manager/<lang>.json` (keys are in `i18n/labels.json`). Use each term consistently throughout.
- **Translate meaning, not words.** Write the way a good accountant who is a native speaker would explain it to
  a business owner: plain, direct, short sentences. Keep the second person. Use the polite or neutral form of
  address that software documentation in the language normally uses.
- **Accounting vocabulary** that Manager does not define (debit, credit, accrual basis, depreciation, control
  account, trial balance, retained earnings…): use the standard term of the accounting profession in the
  language, not a literal translation.
- **Do not add, drop or soften anything.** No translator's notes, no extra explanations, no localisation of the
  examples: keep the names (Northwind Traders, Blue Harbour Café), amounts, currencies and dates as they are.
  Keep numbers in the format of the source (1,200.00), because the screens and interactive examples show them
  that way.
- **Leave untranslated:** Manager, Manager.io, file names, commands, URLs, currency codes, invoice references,
  HTML tags.
- **Quoted button texts of the interactive examples** (text in "double quotes" such as "+ Add") are translated;
  the interactive examples themselves are translated separately, with the same wording where possible.
- **Typography:** use the quotation marks and punctuation of the language. No em dashes used as an English-style aside; where the grammar of the language itself calls for a dash (Russian «Счёт — это …»), use it. Keep `→` between menu
  steps.
- **Right-to-left languages:** write normally; the site sets the direction and turns the `→` between menu
  steps round. Do not add direction marks. Manager mirrors its whole screen in these languages, so mirror every
  screen position: "top right" becomes top left, the tabs are down the right side, and on the `Summary` screen
  the balance sheet is on the right. Debit is the right-hand side and credit the left.

## Before you finish

Run the check for your language and fix every difference it reports for your files:

```
node scripts/i18n.mjs check <lang>
```
