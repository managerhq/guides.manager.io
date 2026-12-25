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
| `Status` | Starts as `Uninvoiced`. Leave it alone: invoicing changes it for you |

Billable time is a record of work to charge for. It is not a time clock: it has no start and stop times and does not feed payslips.

To record who did the work or what kind of work it was, add [custom fields](/customize/custom-fields/) to billable time, for example a staff member's name or a list of service types. They can show as columns on the tab, where you can search and sort by them.

### Invoice it

1. Open the `Customers` tab. The `Uninvoiced` column shows the value of time not yet billed for each customer.
2. Click the amount. Manager lists the entries.
3. Tick the ones to bill and click `New Sales Invoice`.

Manager creates an invoice with a line for each entry and changes those entries to `Invoiced`. Each entry now shows the invoice it went on.

The invoice is an ordinary invoice. `Edit` it to add other lines, change a price or give a discount before you send it. Start from the `Uninvoiced` list and add the other lines afterwards: there is no button on an invoice to pull time in.

### Charging less than you recorded

| When | What to do |
|---|---|
| Before invoicing, you will never bill it | Edit the entry and set `Status` to `Written-off` |
| Before invoicing, you will bill part of it | Edit the entry and reduce the time or the rate |
| While invoicing | Edit the new invoice and lower the price or enter a `Discount` on the line |
| After invoicing | A [credit note](/sales/credit-notes/) with a line to `Billable time - invoiced`, with the invoice chosen. If the customer simply cannot pay, write the debt off instead: see [Journal entries](/accountants/journal-entries/) |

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

If you change the price on the invoice, only the `Billable time - invoiced` line changes. The reversal is always for the recorded 300. Invoice the time at 250 and income ends up at 250: the 300 recognised earlier, less 300 reversed, plus 250 invoiced.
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

You can do the same on a journal entry line. A [debit note](/purchases/debit-notes/) from the supplier for a cost you had made billable goes to `Billable expenses` and the same customer too. It shows as a negative amount to pass on.

::: note Tax on the cost
- **Tax you can claim back** (VAT or GST on your purchases): use the tax code on the purchase line as usual. The tax goes to your tax account and only the net cost becomes billable.
- **Tax you cannot claim back**: use no tax code and enter the full price. The tax is part of the cost you pass on.
:::

### Invoice it

It appears in the same `Uninvoiced` column on the `Customers` tab, alongside billable time. Click the amount, tick the expenses, and click `New Sales Invoice`.

::: accountant
On invoicing, the invoice line credits `Billable expenses - invoiced` (income) and the original cost is released from the `Billable expenses` asset to `Billable expenses - cost` (expense). The profit and loss statement then shows the recharge and its cost on separate lines.
:::

If the list includes a negative amount from a debit note, tick it together with the cost it relates to. Otherwise you bill the customer the full cost and keep the supplier's credit.

### Mark-up and mark-down

The invoice line starts at the cost. Change the price on the invoice if you add a margin or decide to absorb part of the cost. Only the amount going to `Billable expenses - invoiced` changes. The amount released to `Billable expenses - cost` is always what you paid, so the difference between the two accounts is your profit or loss on recharges.

::: example
You paid 350 for materials for a customer and invoice them at 400. `Billable expenses - invoiced` shows 400, `Billable expenses - cost` shows 350, and profit is 50.
:::

### A cost you will not recover

| When | What to do |
|---|---|
| Before invoicing | Edit the payment or purchase invoice and change the account on the line from `Billable expenses` to an ordinary expense account. It becomes your own expense |
| While invoicing | Lower the price or enter a `Discount` on the invoice line. A 100% discount gives the cost away |
| After invoicing | A [credit note](/sales/credit-notes/) with a line to `Billable expenses - invoiced`. This reduces what the customer owes and leaves the cost as it was. You cannot choose `Billable expenses` itself on a credit note |

### Putting a cost on an invoice by hand

The `Uninvoiced` list is the safe route. If you type the recharge on an invoice yourself, choose `Billable expenses - invoiced` as the account on the line. Then tell Manager which cost it belongs to:

- **The cost was already recorded.** Edit the payment or purchase invoice. On the `Billable expenses` line, change `Invoice` from `Uninvoiced` to that sales invoice.
- **The cost comes later.** When you record it, choose `Billable expenses`, the customer, and that sales invoice in `Invoice`.

::: warning
If you skip this, the cost stays in `Billable expenses` as if it were still to be billed. Your assets and your profit are both overstated until you link it.
:::
