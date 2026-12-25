---
title: Lists and bulk tools
description: Choose columns, set defaults for new records, export to a spreadsheet, and create, change or delete many records at once.
order: 5
---
Four small buttons at the bottom right of every list do a lot of work: `Edit columns`, `Form Defaults`, `Batch Operations` and `Copy to clipboard`.

## Edit columns

Each list can show many more columns than it does at first.

1. Click `Edit columns`.
2. Tick the columns to show. Drag to change their order.
3. Click `Update`.

Custom fields are offered as columns. So is a `Timestamp` column showing when each record was last changed.

The choice is saved for that tab.

## Search

The `Search` box hides rows that do not contain what you type. It looks in all the text of each row: names, references, descriptions, amounts. A line under the list tells you how many rows are hidden, with a link to clear the search.

For more precise filters, use an [advanced query](/reports/custom-reports/).

## Form Defaults

`Form Defaults` sets what a new record on that tab starts with. Click it, fill in the form the way a new record should look, and click `Update`. `Reset` clears the defaults.

The most useful defaults:

| Tab | Default |
|---|---|
| `Sales Invoices` | `Automatic reference` ticked; your usual `Due date` terms; a footer with payment details; `Also acts as delivery note` if you do not use delivery notes |
| `Purchase Invoices` | `Also acts as goods receipt` if you do not use goods receipts |
| `Sales Quotes` | `Automatic reference`; `Valid for` days |
| `Receipts`, `Payments` | Your main bank account |
| Any document | A `Custom theme`; values for custom fields |

Defaults affect new records only. To change existing ones, use `Batch Update`.

## Copy to clipboard

`Copy to clipboard` copies the list as it is shown, with your columns, search and sorting, so you can paste it into a spreadsheet. This is how you export from Manager. It works on every list and every report.

## Batch Operations

The `Batch Operations` dropdown offers:

| Operation | Does |
|---|---|
| `Batch Create` | Creates many records from spreadsheet rows |
| `Batch Update` | Changes many existing records from spreadsheet rows |
| `Batch Recode` | Changes one field to the same value on many records |
| `Batch Delete` | Deletes the records you tick |
| `Batch View` | Shows many documents on one page, for printing |

::: warning Back up first
Batch operations change a lot at once and there is no single undo. Make a [backup](/admin/backup/) before a large batch.
:::

### Batch Create

Use it to import customers, suppliers, inventory items, opening invoices, or anything else you have in a spreadsheet.

1. On the tab, choose `Batch Operations` → `Batch Create`.
2. Click `Copy to clipboard`. This copies the **column headings** Manager expects.
3. Paste into a spreadsheet. You get one heading per field.
4. Fill in a row per record. Leave columns you do not need empty.
5. Select the headings and your rows, copy them, and paste into the box in Manager.
6. Click `Next`. Manager shows what it understood.
7. Check it, then click `Batch Create`.

Tips:

- Where a column refers to another record, such as the customer on an invoice, you can type the record's **name or code**.
- Keep the heading row exactly as Manager gave it.
- Try three rows first.
- Dates and numbers should be in the format set under `Settings` → `Date & Number Format`.

### Batch Update

The same round trip, starting from existing data.

1. Choose `Batch Update`. Narrow the list first with `Search` or an advanced query if you only want some records.
2. `Copy to clipboard` copies the records with all their fields, including a key column that identifies each record.
3. Paste into a spreadsheet and change what you need. **Do not change or delete the key column.**
4. Copy everything back, `Next`, review, `Batch Update`.

Typical uses: new selling prices for all items; a control account for many customers; ticking `Also acts as delivery note` on every past invoice.

### Batch Recode

Sets one field to one value on every record you select. Typical use: moving transactions from one account to another when you merge two accounts.

### Batch Delete

Tick the records and confirm. Records protected by the [lock date](/accountants/lock-date/), and records that other records depend on, cannot be deleted.

### Batch View

Shows the selected documents one after another on a single page. Print the page to print them all: a month's invoices, a pay run's payslips.

## Clone and Copy to

On a document's view screen:

- `Clone` starts a new document of the same kind with the same content.
- `Copy to` starts a document of another kind from it: quote to order, order to invoice, invoice to credit note, invoice to receipt, any document to a recurring transaction.

## Attachments

On any record's view screen you can attach files: a scanned bill, a signed contract, a photo of a receipt. `Attachments` at the top right of the business lists all of them.

## Folders

The `Folders` tab lets you group related records under a name of your choosing.
