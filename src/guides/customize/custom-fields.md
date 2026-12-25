---
title: Custom fields
description: "Add your own fields to forms: a purchase order number on invoices, a tax ID on customers, a serial number on line items."
order: 1
---
Manager's forms hold the fields every business needs. Custom fields let you add the ones only yours needs.

Examples:

- A "PO number" on sales invoices
- A "Tax ID" on customers and suppliers
- A "Salesperson" dropdown on sales invoices, to report sales by person
- A "Serial number" on each line of an invoice
- A "Warranty expiry" date on fixed assets
- A product photo on inventory items

## Create a custom field

Go to `Settings` → `Custom Fields`. Fields are organised by kind:

| Kind | Holds | Example |
|---|---|---|
| `Text Custom Fields` | A single line, a paragraph, or a choice from a dropdown list | PO number, notes, salesperson |
| `Number Custom Fields` | A number | Weight, hours |
| `Date Custom Fields` | A date | Warranty expiry |
| `Checkbox Custom Fields` | Yes or no | "Signed contract received" |
| `Multiple Value Custom Fields` | Several choices from a list | Tags |
| `Image Custom Fields` | A picture | Product photo, signature |

Open the kind you want and click `New Custom Field`.

| Setting | What it does |
|---|---|
| `Name` | The label on the form |
| `Placement` | Which forms the field appears on. One field can be placed on several: a "Tax ID" field on both customers and suppliers |
| `Position` | A number. Fields with lower numbers come first |
| `Description` | Help text shown under the field |
| `Show custom field on printed documents` | Prints the field on the document |
| `Show at the top of printed documents` | Prints it near the top instead of the bottom |
| `Exclude from copying or cloning` | The value is not carried over when a document is cloned or copied to another type |
| `Inactive` | Hides the field without losing the values already entered |

Text fields also let you choose the type (single line, paragraph, dropdown list) and, for a dropdown, the options, one per line.

## Where fields can be placed

On the business details; on bank accounts, customers, suppliers, employees, inventory items, non-inventory items, fixed and intangible assets, capital and special accounts, tax codes and folders; and on nearly every kind of document.

For sales quotes, orders, invoices, credit notes, delivery notes, debit notes, goods receipts and inventory transfers you can place a field either on the document as a whole or on **each line**.

## What you can do with a custom field

| Use | How |
|---|---|
| Show it as a column in a list | `Edit columns` on the tab |
| Search by it | The `Search` box looks in it |
| Filter and total by it | An [advanced query](/reports/custom-reports/) |
| Print it on documents | `Show custom field on printed documents`, or put it in a [footer or theme](/customize/themes-and-footers/) |
| Give it a default value | `Form Defaults` on the tab |
| Report sales by it | `Reports` → `Sales Invoice Totals by Custom Field` |
| Fill it in for many records at once | `Batch Update`: see [Lists and bulk tools](/customize/lists-and-bulk-tools/) |

## Custom fields on customers flow to their documents

A field on the customer, such as their tax ID, can be printed on their invoices through a footer or theme, so you enter it once.

## Number fields on lines

A number custom field placed on lines shows a total at the bottom of the column on the printed document. Tick `Hide total amount` on the field if a total makes no sense, as for a "Width" field.

## Custom field, project, division or account?

| You want to | Use |
|---|---|
| Record extra information, and perhaps filter by it | A custom field |
| See profit for a job | A [project](/accountants/divisions-and-projects/) |
| See a profit and loss statement and balance sheet for a branch | A [division](/accountants/divisions-and-projects/) |
| See a total on the financial statements | An account |

## Older businesses

Businesses created long ago may have their fields under `Settings` → `Obsolete Features` → `Classic Custom Fields`. New fields should be created under `Custom Fields`.
