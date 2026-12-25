---
title: Themes and footers
description: Change how invoices and other documents look, and add text such as bank details and terms to the bottom.
order: 2
---
Three things control how a printed document looks:

| What | Controls | Effort |
|---|---|---|
| Business details | Your name, address and logo at the top | A minute |
| Footers | Text at the bottom: payment details, terms, notes | A few minutes |
| Themes | The whole layout | More. Needs HTML, or help |

Most businesses need only the first two.

## Business details

`Settings` → `Business Details`. Enter your name and address, and add your logo in `Image`. They appear on every document.

## Footers

A footer is a block of text printed at the bottom of a document. Typical footers:

- Bank account details for payment
- Payment terms and late fee policy
- A thank-you note
- Legal text your country requires on invoices

### Create a footer

1. Go to `Settings` → `Footers`.
2. Choose the kind of document: sales invoices, sales quotes, purchase orders, payslips and so on. Each kind has its own list.
3. Click `New Footer`.
4. Enter a `Name` for your own reference and the `Content`.

`Content` can be plain text or HTML. The form lists merge tags you can insert: placeholders that are replaced with values from the document when it is printed.

Plain text keeps its line breaks. HTML gives you control over the look:

| You want | Content |
|---|---|
| Terms in small grey print | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| An empty box for a signature | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Use a footer for text that is the same on every document, such as bank details and terms. Use a [custom field](/customize/custom-fields/) for something that changes from one document to the next. Put formatted text in a footer, not in a description or a text custom field: those are printed as typed, so HTML there shows up as code.

### Use a footer

On a document, choose it in the `Footers` field. You can choose more than one: they are printed one after another.


To have a footer on every new document of that kind, set it in `Form Defaults` on the tab: open `Sales Invoices`, click `Form Defaults`, choose the footer, click `Update`.

### Images in footers

To include an image, such as a signature or a payment QR code, it must be embedded in the footer's HTML as a Base64 `<img>` tag.

## Titles

Every document type has a `Custom title` checkbox. Tick it to replace the default heading: "Tax Invoice" instead of "Invoice", "Pro forma" for a quote.

## Themes

A theme replaces the standard layout of documents with your own design.

### Get a ready-made theme

Open `Extensions` on the top bar and look for the themes extension. It offers designs you can install without writing anything. See [Extensions](/customize/extensions/).

### Create your own

1. Go to `Settings` → `Themes` and click `New Theme`.
2. Give it a `Name`.
3. `Template` holds the design. A new theme starts with a working skeleton.

A theme is a complete HTML page with its own styles and script. When a document is shown, the page loads the document's data and lays it out. The skeleton's comments describe the data and suggest handing the skeleton to an AI assistant along with a description of the design you want, which is a practical way to get a theme without learning HTML.

Themes from older versions, written in the Liquid template language (recognisable by tags such as `{{ business.name }}`), still work, but new themes should use the current format.

### Apply a theme

- On one document: tick `Custom theme` and choose it.
- On every new document of a kind: set it in `Form Defaults` on that tab.

A theme has no preview of its own. Keep a document that uses the theme open in a second tab and refresh it after each change.

## What appears on the document

Many things on a printed document are controlled by checkboxes on the document itself, not by the theme:

| Checkbox | Effect |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Shows those columns |
| `Show tax amount column` | Shows tax per line |
| `Show item images` | Shows the item's picture on each line |
| `Hide` → `Due date`, `Balance due` | Leaves those out |
| `Total amount in base currency` | Adds a total in your own currency on foreign-currency invoices |
| `Hide item name on printed documents` (on the item) | Prints only the item code |

Set the ones you always want in `Form Defaults`.

Date and number formats come from `Settings` → `Date & Number Format`.
