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

The `Search` box hides rows that do not contain what you type. It looks in the text of every column shown: names, references, descriptions, amounts. A line under the list tells you how many rows are hidden, with a link to clear the search.

How it matches:

- Type several words to narrow the result. A row must contain all of them, in any order: "bob ware" and "ware bob" both find "Bob's Hardware".
- Parts of words match, and upper and lower case make no difference.
- Numbers and dates are matched as text. "55" finds invoice 55, and also a balance of 1,550.00.
- Quotation marks are not special. Leave them out.
- The whole list is searched, not just the page you are on.
- Only columns that are shown are searched. To search by something else, add its column with `Edit columns` first.
- Column totals at the bottom change to the total of the rows found.

::: example
A customer asks about something they bought in early 2015. On `Sales Invoices`, search for their name and "2015" together to see only those invoices.
:::

## Sort

Click a column heading to sort the list by that column. Click it again to reverse the order.

Sorting and searching work together: sort first and then search, or the other way round, and both stay in effect. `Copy to clipboard` and the batch operations use the list as you have narrowed it.

## Step through records

When you open a record with `View` from a list, arrows at the top right of the view screen take you to the first, previous, next and last record of that list, without going back to it. Between the arrows you see where you are, for example 5 / 51.

The arrows follow the list as it was when you left it, including your search and sort order. Search for a customer on `Sales Invoices`, open the first invoice, and step through only that customer's invoices.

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

Things to know:

- `Form Defaults` is on lists of records as well as documents: `Customers`, `Suppliers`, `Inventory Items` and so on.
- A date cannot be a default. New records start with today's date.
- `Clone` and `Copy to` carry over the content of the original document, which then takes the place of the defaults.

### Reference numbers

The `Reference` field on a document takes any text: your own number, a cheque number, the supplier's invoice number. Tick `Automatic reference` instead and Manager fills in the number when you click `Create`.

The automatic number is one more than the highest number already used on that kind of document. To find the highest, Manager looks only at the digits in each existing reference and ignores letters and punctuation.

::: warning Prefixes and automatic numbers do not mix
If your last invoice was typed in as "INV2018-45", Manager reads it as 201845, and the next automatic number is 201846. Use plain numbers on any kind of document that you number automatically.
:::

Each kind of document has its own sequence. You can number sales invoices automatically and still type suppliers' own numbers on purchase invoices.

To start a sequence at a particular number, type that number on the first document and tick `Automatic reference` from the second one on.

## Copy to clipboard

`Copy to clipboard` copies the list as it is shown, with your columns, search and sorting, so you can paste it into a spreadsheet. This is how you export from Manager. It works on every list and every report.

## Batch Operations

The `Batch Operations` dropdown offers:

| Operation | Does |
|---|---|
| `Batch Create` | Creates many records from spreadsheet rows |
| `Batch Update` | Changes many existing records from spreadsheet rows |
| `Batch Recode` | Changes one field to the same value on many records. For moving receipt and payment lines to another account, see `Find & recode` in [Receipts and payments](/banking/receipts-and-payments/) |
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
- Not sure what a column expects? Create one record by hand with everything filled in, then open `Batch Update` and copy it out. That row is your model.
- Keep the heading row exactly as Manager gave it.
- Try three rows first.
- Dates and numbers should be in the format set under `Settings` → `Date & Number Format`.

### Batch Update

The same round trip, starting from existing data.

1. Choose `Batch Update`. Narrow the list first with `Search` or an advanced query if you only want some records.
2. `Copy to clipboard` copies the records with all their fields, including a key column that identifies each record.
3. Paste into a spreadsheet and change what you need. **Do not change or delete the key column**, and keep all the other columns, even those you are not changing. You may delete the rows you do not want to change.
4. Copy everything back, `Next`, review, `Batch Update`.

Typical uses: new selling prices for all items; a control account for many customers; ticking `Also acts as delivery note` on every past invoice.

`Batch Update` cannot add records, because a new row has no key. Use `Batch Create` for those.

### Batch Recode

Sets one field to one value on every record you select. Typical use: moving transactions from one account to another when you merge two accounts.

### Batch Delete

Tick the records and confirm. Records protected by the [lock date](/accountants/lock-date/), and records that other records depend on, cannot be deleted.

Typical uses: removing a bank statement that was imported twice or into the wrong account, and clearing out sample records. Use `Search` first so that only the rows you mean to delete are listed.

### Batch View

Shows the selected documents one after another on a single page. Print the page to print them all: a month's invoices, a pay run's payslips, the day's delivery notes. To get one PDF of the lot, print and choose your computer's "Save as PDF" printer.

::: example
A customer has stopped paying. On `Sales Invoices`, search for their name, choose `Batch View`, tick the overdue invoices, and print one set of copies to send with your reminder.
:::

## Clone and Copy to

On a document's view screen:

- `Clone` starts a new document of the same kind with the same content.
- `Copy to` starts a document of another kind from it: quote to order, order to invoice, invoice to credit note, invoice to receipt, any document to a recurring transaction.

Neither saves anything until you click `Create`, so you can change the new document first.

A clone copies everything except the reference. The reference starts empty, or as `Automatic reference` if that is your form default, so a clone never repeats the original's number. Check the date before you save.

`Copy to` lists only kinds of document whose tab is switched on. When items are copied from a sales document to a purchase document, or the other way, check the prices and accounts on the new document.

Reports have `Clone` too. It copies the report's settings, not its figures: clone last period's report and change the dates.

## Arithmetic in number fields

Number fields on forms, such as `Qty`, `Unit price` and `Amount`, accept a calculation in place of a number. Type `3*12.5`, `1200/12` or `(40+25)*2` and Manager uses the result. Use `+`, `-`, `*`, `/` and brackets, and no equals sign.

Totals on the form update as you type. If the calculation is not complete or not valid, the field is marked as an error until you fix it. Only the result is saved: when you edit the record later you see the number, not the calculation.

## Attachments

On the view screen of a document, and of records such as customers, suppliers and inventory items, you can attach files
: a scanned bill, a signed contract, a photo of a receipt.

- To add one, click `New Attachment` at the bottom of the view screen and choose the file, or drag the file onto that area.
- Click an attachment's name to open it. Removing it from the record does not touch the original file on your computer.
- `Attachments` at the top right of the business lists every attached file with the record it belongs to. Use `Edit` there to rename one.
- When you [email](/customize/email/) a document, you can send its attachments with it.

Attached files are stored apart from the rest of your business data. Tick `Attachments` when you make a [backup](/admin/backup/), or they are left out.

## Folders

Some files do not belong to any one transaction: the year's tax return, a lease, an insurance policy. A folder is a place to attach them.

Switch on the `Folders` tab with `Customize`, click `New Folder` and give it a `Description`, such as "2025 tax documents". Then open the folder with `View` and attach files as on any other record.

A folder has no effect on your accounts. To record more about each folder, add a [custom field](/customize/custom-fields/) placed on folders and show it as a column.

