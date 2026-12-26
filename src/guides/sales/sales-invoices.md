---
title: Sales invoices
description: Create an invoice, understand every option on the form, and read invoice statuses.
order: 2
---
A sales invoice tells a customer what they owe you and by when. In your books it does two things on its issue date: it records the income, and it records that the customer owes you.

::: note Paid on the spot? You do not need an invoice
An invoice is for a customer who pays later. If the customer pays at the time of the sale, record a receipt instead and choose your sales account or the item on its line: see [A cash sale](/banking/receipts-and-payments/#a-cash-sale). The exception is a sale with withholding tax, which must be an invoice even if it is paid at once.
:::

Switch on `Customers` and `Sales Invoices` with `Customize`.

## Create an invoice

Open `Sales Invoices` and click `New Sales Invoice`.

### The top of the form

| Field | What to enter |
|---|---|
| `Issue date` | The date of the invoice. Income counts from this date |
| `Due date` | `Immediate`, `Net` a number of days after the issue date, or `By` a fixed date |
| `Reference` | The invoice number. Tick `Automatic reference` and Manager uses the next number after the highest one already used. Only the digits of existing references are read, so avoid prefixes such as INV- with automatic numbering: see [Lists and bulk tools](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Who you are invoicing. Their payment terms and billing address are filled in |
| `Sales Quote`, `Sales Order` | Optional links to the quote or order this invoice came from. Shown after you choose a customer |
| `Billing address` | From the customer. You can change it for this invoice |
| `Exchange rate` | Only for customers in a foreign currency |
| `Description` | Optional heading for the whole invoice |

### The lines

| Column | What to enter |
|---|---|
| `Item` | An inventory item, non-inventory item or kit. Choosing one fills in the description, price, account and tax code |
| `Account` | The income account for the line. Filled in if you chose an item |
| `Description` | What you are charging for |
| `Qty` | Quantity |
| `Unit price` | Price for one |
| `Discount` | Shown if you switch the discount column on. A percentage or an amount |
| `Tax Code` | Shown once you have tax codes |
| `Project`, `Division` | Shown if you use them |

Line total = `Qty` × `Unit price` − `Discount`. Click `Add line` for more.

A discount entered in the `Discount` column is not posted to an account of its own. It makes the line smaller, so less income is recorded, exactly as if you had typed a lower price. If you want to see discounts given as a figure in your accounts, add a separate line instead: choose an account such as "Discounts given", describe the discount and enter it as a negative `Unit price`.

You do not need items. For a simple business, type a description, choose your sales account and enter a price. Items save typing when you sell the same things repeatedly: see [Non-inventory items](#non-inventory-items) below.

### The options

Below the lines is a list of checkboxes. Each switches a feature on for this invoice.

| Option | What it does |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Shows those columns |
| `Amounts are tax inclusive` | The prices you typed already include tax. Unticked, tax is added on top |
| `Rounding` | Rounds the invoice total. The difference goes to `Rounding expense` |
| `Withholding tax` | For customers who must withhold tax when paying you. See [Withholding tax](/tax/withholding-tax/) |
| `Early payment discount` | Offers a discount if paid within a number of days |
| `Late payment fees` | Charges a monthly percentage if paid late. See [Late fees and early payment discounts](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | For foreign-currency invoices, also prints the total in your own currency |
| `Custom title` | Replaces the word "Invoice" at the top, for example with "Tax Invoice" |
| `Custom theme` | Uses a different layout. See [Themes and footers](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Leaves those off the printed invoice |
| `Show item images`, `Show tax amount column` | Adds them to the printed invoice |
| `Also acts as delivery note` | For invoices with inventory items: the goods leave your stock with this invoice. See [The quantities Manager tracks](/inventory/quantities/) |
| `Footers` | Text at the bottom, such as bank details |
| `Closed invoice` | On existing invoices. Hides the invoice from lists where you choose an invoice |

Click `Create`. You see the finished invoice.

::: tip Set it once
If you tick the same options on every invoice, set them as defaults. On the `Sales Invoices` list click `Form Defaults`, fill in the form the way a new invoice should start, and click `Update`. Automatic numbering, payment terms and footers are the usual ones. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
:::

## Start from an existing document

You rarely need to type an invoice from scratch.

| Starting point | How |
|---|---|
| An earlier invoice for the same thing | Open it and click `Clone` |
| A quote, order or delivery note | Open it, `Copy to` → `New Sales Invoice`. See [Quotes and orders](/sales/quotes-and-orders/) |
| A purchase invoice for goods you are selling on | Open it, `Copy to` → `New Sales Invoice`. The lines come across at your sales prices. Choose the customer |
| Billable time and expenses | From the `Uninvoiced` column on the `Customers` tab. See [Billable time and expenses](/sales/billable-time/) |

::: tip Bring an old price up to date
A cloned or copied invoice carries the prices of the document it came from. If you have changed an item's price since then, clear the `Item` field on the line and choose the same item again. Manager fills in the item's current price, along with its usual description, quantity and tax code, so check those afterwards. This works on every form that has items.
:::

## Send it

From the invoice's view screen:

- `Print` prints it.
- `PDF` downloads it.
- `Email` sends it as a PDF attachment, once [email](/customize/email/) is set up.

## What the invoice does to your accounts

An invoice of 1,000 plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable (the customer) | 1,100.00 | |
| Sales | | 1,000.00 |
| Tax payable | | 100.00 |

If the lines contain inventory items, the cost of those goods moves from `Inventory on hand` to `Inventory - cost` on the same date. See [Inventory costing](/inventory/costing/).

## Statuses

The `Status` column tells you where each invoice stands.

| Status | Meaning |
|---|---|
| `Coming due` | Unpaid, and the due date has not passed |
| `Overdue` | Unpaid, and the due date has passed |
| `Paid in full` | Nothing left to pay |
| `Overpaid` | More has been received against the invoice than its total |

`Balance due` shows what is still unpaid. Click it to see the payments and credits applied to the invoice. `Days to Due Date` and `Days overdue` help you sort by urgency.

Recording payment is covered in [Getting paid](/sales/getting-paid/).

## Changing or cancelling an invoice

- **A mistake, before the customer has acted on it:** `Edit` the invoice and correct it.
- **The customer already has it:** leave the invoice and issue a [credit note](/sales/credit-notes/), so that your records and theirs show the same documents.
- **Created by mistake:** `Edit`, then `Delete`. An invoice with a payment against it cannot be deleted until the payment is changed.

If the invoice is dated in a locked period, see [Lock date](/accountants/lock-date/).

## Non-inventory items

If you bill the same services repeatedly, create them once under `Settings` → `Non-inventory Items`. Each has a name, a default description, a sales price, an income account and a tax code. Choosing the item on a line fills in all of them.

A non-inventory item has no stock quantity and no cost. For goods you hold in stock, use [inventory items](/inventory/basics/).

## Invoices that repeat

For a customer you bill the same amount every month, set up a recurring sales invoice under `Settings` → `Recurring Transactions`, or open an existing invoice and use `Copy to` → `New Recurring Sales Invoice`. See [Recurring transactions](/customize/recurring-transactions/).

## Useful reports

| Report | Shows |
|---|---|
| `Aged Receivables` | Unpaid invoices by age |
| `Sales Invoice Totals by Customer` | Who you sold most to in a period |
| `Sales Invoice Totals by Item` | What you sold most of |
| `Sales Invoice Totals by Custom Field` | Sales grouped by a field of your own, such as salesperson |

The three totals reports count sales invoices only. A sale recorded as a receipt with no invoice is not in them, so their totals can be lower than your sales accounts.

`Sales Invoice Totals by Custom Field` can group by a custom field on the invoice, on the invoice line, on the customer, on the inventory item or on the non-inventory item. That covers most questions: sales by salesperson (a field on the invoice), by country (a field on the customer), by brand (a field on the item). Sales where the field is empty are left out of the report. See [Custom fields](/customize/custom-fields/).
