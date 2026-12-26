---
title: Purchase invoices
description: Enter the bills suppliers send you, so that the expense counts on the right date and you know what you owe.
order: 2
---
A purchase invoice is a bill from a supplier that you will pay later. You do not create it: the supplier does. You enter it into Manager so that your books show the expense and the debt.

::: note Paid on the spot? You do not need a purchase invoice
If you pay at the time you buy, there is no debt to record. Enter a payment instead and choose the expense account or the item on its line: see [Choosing the account](/banking/receipts-and-payments/#choosing-the-account). The exception is a purchase with withholding tax, which must be an invoice even if it is paid at once.
:::

Switch on `Suppliers` and `Purchase Invoices` with `Customize`.

## Enter a purchase invoice

Open `Purchase Invoices` and click `New Purchase Invoice`.

| Field | What to enter |
|---|---|
| `Issue date` | The date printed on the supplier's invoice |
| `Due date` | `Immediate`, `Net` a number of days, or `By` a date |
| `Reference` | The supplier's invoice number |
| `Supplier` | Who it is from |
| `Purchase Quote`, `Purchase Order` | Optional links |
| `Description` | Optional |

The lines:

| Column | What to enter |
|---|---|
| `Item` | An inventory item or non-inventory item, if you use them. Non-inventory items work for purchases too: give one a purchase account and price under `Settings` → `Non-inventory Items`, for something you buy regularly, and choosing it fills in the line |
| `Account` | What the purchase was: an expense account, or an asset such as `Fixed assets, at cost` |
| `Description` | Optional detail |
| `Qty`, `Unit price` | Quantity and price each |
| `Discount` | If the discount column is on |
| `Tax Code` | The tax on the line, if you can claim it back |
| `Project`, `Division` | If you use them |

Options below the lines:

| Option | What it does |
|---|---|
| `Amounts are tax inclusive` | The prices you typed include tax |
| `Freight-in` | Adds shipping and similar costs to the cost of the inventory items on the invoice. See [Inventory costing](/inventory/costing/). If the shipping is billed by someone other than the supplier of the goods, see [Freight billed by someone else](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | If you must withhold tax when paying this supplier |
| `Also acts as goods receipt` | For inventory items: the goods arrived with this invoice. See [The quantities Manager tracks](/inventory/quantities/) |
| `Closed invoice` | Hides the invoice from lists where you choose an invoice |

Click `Create`.

::: warning Supplier numbers or your own, not both
`Reference` can hold the supplier's invoice number, or you can tick `Automatic reference` and let Manager number the invoices. Automatic numbering takes the highest number already used and adds one, so a single supplier invoice number such as 884213 makes the next automatic number 884214. Choose one method and keep to it.
:::

For a bill like one you entered before, open the earlier invoice and click `Clone`. If you raised a purchase order, open it and use `Copy to` → `New Purchase Invoice`. See [Purchase quotes, orders and goods receipts](/purchases/purchase-orders/).

::: tip Attach the original
After saving, attach a scan or photo of the supplier's invoice from the view screen. You will always be able to find it, and your accountant can see it without asking.
:::

## What it does to your accounts

A bill for 500 of repairs plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Repairs and maintenance | 500.00 | |
| Tax payable | 50.00 | |
| Accounts payable (the supplier) | | 550.00 |

The tax you paid reduces what you owe the tax authority, which is why it is a debit to `Tax payable`.

If a line has an inventory item, the amount goes to `Inventory on hand` instead of an expense. It becomes an expense when the goods are sold.

## What to choose as the account

| The bill is for | Account |
|---|---|
| A running cost: rent, power, phone, repairs | The expense account |
| Goods for resale that you track as stock | Choose the inventory item on the line |
| Equipment, vehicles, furniture | `Fixed assets, at cost`, then the asset. Create the asset first on the `Fixed Assets` tab |
| Something you will charge on to a customer | `Billable expenses`, then the customer. See [Billable time and expenses](/sales/billable-time/) |
| A cost covering future months, such as annual insurance | A "Prepaid expenses" asset account, released month by month with a [journal entry](/accountants/journal-entries/) |

## Statuses

The same as for sales invoices, from your side:

| Status | Meaning |
|---|---|
| `Coming due` | Unpaid, not yet due |
| `Overdue` | Unpaid, past the due date |
| `Paid in full` | Nothing left to pay |
| `Overpaid` | You paid more than the invoice total |

Paying is covered in [Paying suppliers](/purchases/paying-suppliers/).

### An invoice that shows Overpaid

`Overpaid` on an invoice means more has been set against it than its total. Click the invoice's `Balance due` to see every transaction applied to it. The cause is usually one of these:

| Cause | Fix |
|---|---|
| The payment was typed with the wrong amount | Edit the payment |
| The payment was applied to the wrong invoice | Edit the payment and choose the right invoice |
| You really did pay too much | Edit the payment and split it in two lines: one for the invoice total with the invoice chosen, one for the excess with `Invoice` left on `Automatic`. The excess goes to the supplier's other unpaid invoices, oldest due date first, or waits as a credit for the next one |
| A debit note arrived after the invoice was paid | Either get a refund and record the receipt against the invoice, or edit the debit note and clear its `Purchase Invoice` field so that the credit is held for the next invoice |

Tell the supplier which you want: a refund, or the credit kept on your account.

## When your total differs from the supplier's by a cent

Manager works out discount and tax line by line and rounds each line. Some suppliers add up the lines first and then apply the discount or tax once. The two methods can differ by a cent or two.

::: example
Two lines of 11.55 and 24.59 with a 3% discount.

- Line by line: 11.20 + 23.85 = **35.05**
- On the total: 36.14 × 0.97 = 35.0558, rounded to **35.06**
:::

Your invoice must match the supplier's, or their statement and your `Accounts payable` will never agree. Do not use a percentage discount in this case. Either:

- type the discounted prices in `Unit price` and add the missing cent to one of them, or
- switch the `Discount` column to `Exact amount` and enter discounts that add up to the supplier's figure.

Which line takes the cent does not matter.

If the difference comes from tax, tick `Amounts are tax inclusive` and enter the tax-inclusive prices from the supplier's invoice.

## Bills that repeat

Rent, subscriptions and leases can be set up as recurring purchase invoices under `Settings` → `Recurring Transactions`. See [Recurring transactions](/customize/recurring-transactions/).

## Entering many bills quickly

`Batch Create` on the `Purchase Invoices` tab lets you paste rows from a spreadsheet. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
