---
title: Billable time and billable expenses
navTitle: Billable time and expenses
description: Record hours worked and costs paid on a customer's behalf as you go, and invoice them later in one step.
order: 8
---
If you charge by the hour, or pay costs for a client and bill them on, you need a place to collect those amounts until you invoice. Manager has one for each.

## Billable time

### Set it up

Switch on `Billable Time` with `Customize`. If a customer has a usual hourly rate, enter it on the customer under `Autofill` → `Billable Time` → `Hourly rate`.

### Record time

Open `Billable Time` and click `New Billable Time`.

| Field | What to enter |
|---|---|
| `Date` | The day the work was done |
| `Customer` | Who it was for |
| `Description` | What was done. This becomes the text on the invoice line |
| `Hourly rate` | Filled in from the customer |
| `Hours`, `Minutes` | Time spent |
| `Status` | Starts as `Uninvoiced` |

### Invoice it

1. Open the `Customers` tab. The `Uninvoiced` column shows the value of time not yet billed for each customer.
2. Click the amount. Manager lists the entries.
3. Tick the ones to bill and click `New Sales Invoice`.

Manager creates an invoice with a line for each entry and changes those entries to `Invoiced`.

### Statuses

| Status | Meaning |
|---|---|
| `Uninvoiced` | Recorded and waiting to be billed |
| `Invoiced` | On a sales invoice |
| `Written-off` | Will not be billed. Edit the entry, set the status and the date you gave up on it |

### What it does to your accounts

::: accountant
Billable time is recognised as income when the work is done, not when it is invoiced.

When an entry of 300 is recorded:

| Account | Debit | Credit |
|---|--:|--:|
| Billable time (asset) | 300.00 | |
| Billable time - movement (income) | | 300.00 |

When it is invoiced, that entry reverses on the invoice date and the invoice line credits `Billable time - invoiced`:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 300.00 | |
| Billable time - invoiced (income) | | 300.00 |
| Billable time - movement (income) | 300.00 | |
| Billable time (asset) | | 300.00 |

Net income over the two steps is 300, recognised when the work was done. `Billable time` on the balance sheet is your unbilled work in progress. A write-off reverses the first entry on the write-off date.
:::

In plain words: unbilled time shows as an asset on your `Summary` tab and already counts as income.

`Reports` → `Billable Time Summary` gives totals by customer.

## Billable expenses

A billable expense is a cost you pay for a customer and will charge back to them: a courier, a filing fee, materials for their job.

### Set it up

Go to `Settings` → `Billable Expenses` and tick `Enabled`. Manager adds the account `Billable expenses`.

### Record one

When you record the payment, purchase invoice or expense claim for the cost, choose `Billable expenses` as the account on the line and then choose the `Customer`.

The cost is not an expense of yours at this point. It sits on the balance sheet as something to recover.

### Invoice it

It appears in the same `Uninvoiced` column on the `Customers` tab, alongside billable time. Click the amount, tick the expenses, and click `New Sales Invoice`.

::: accountant
On invoicing, the invoice line credits `Billable expenses - invoiced` (income) and the original cost is released from the `Billable expenses` asset to `Billable expenses - cost` (expense). The profit and loss statement then shows the recharge and its cost on separate lines.
:::

### Mark-up

The invoice line starts at the cost. Change the price on the invoice if you add a margin.
