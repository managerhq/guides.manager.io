---
title: Late fees and early payment discounts
description: Charge customers who pay late, and reward the ones who pay early.
order: 7
---
## Late payment fees

A late payment fee is an extra charge on an overdue invoice. In Manager it is a small document of its own that adds to what the customer owes on that invoice.

### Set it up

1. Switch on the `Late Payment Fees` tab with `Customize`.
2. On each invoice that should attract fees, tick `Late payment fees` and enter the monthly percentage. To have it on every new invoice, set it in `Form Defaults` for sales invoices.

### Charge the fees

Manager does not add fees silently. It works out which are due and asks you.

1. Open the `Late Payment Fees` tab. If fees are due, Manager shows a notice with the number pending.
2. Open the pending list. Each row is an overdue invoice with the fee Manager has calculated.
3. Tick the ones you want to charge and click `New Late Payment Fee`.

How the fee is calculated:

- The first fee falls due the day after the invoice's due date.
- Each later fee falls due one month after the previous one.
- The amount is the invoice's balance due at that time multiplied by the monthly percentage.

::: example Fees compound
An invoice for 100.00 charges 1.5% a month. The day after it falls due, Manager proposes a fee of 1.50 and the balance due becomes 101.50. A month later it is still unpaid, so the next fee is 1.5% of 101.50, which is 1.52. Each fee is worked out on what is owed including earlier fees.
:::

Details worth knowing:

- **One fee per invoice at a time.** If an invoice is several months behind, the pending list shows only its next fee. Create it and the list shows the following one. Repeat until nothing is pending. This is needed because each fee depends on the one before.
- **Short months.** "One month later" keeps to the calendar. A fee dated 31 October is followed by 30 November, then 30 December.
- **The clock runs from the latest fee on the invoice**, including one you entered by hand. A manual fee dated today pushes the next automatic one a month from today.
- **A paid invoice attracts nothing more.** Fees stop when the balance due reaches zero.
- An invoice marked `Closed invoice` no longer generates fees.

::: tip Settling for less
If you agree a smaller fee to get an old invoice paid, delete the fees already charged on the `Late Payment Fees` tab, enter the agreed amount as one fee by hand, and untick `Late payment fees` on the invoice so no more are proposed.
:::

You can also enter a fee by hand: `New Late Payment Fee`, then the `Date`, `Customer`, `Sales Invoice` and `Amount`.

### What it does

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable (the customer, on that invoice) | 15.00 | |
| Late payment fees (income) | | 15.00 |

The invoice's balance due goes up by the fee. The `Late payment fees` income account is added to your chart of accounts by Manager. You can rename it or move it to another group under `Settings` → `Chart of Accounts`.

## Early payment discounts

An early payment discount is an offer: pay within so many days and pay less.

### Offer it

On the invoice, tick `Early payment discount`. Enter the discount as a percentage or an amount, and the number of days in `If paid within`.

The offer is printed on the invoice. Nothing changes in your accounts yet, because you do not know whether the customer will take it.

The days count from the invoice's issue date. A percentage is taken of the invoice total, tax included.

This is not the same thing as the `Discount` column on the lines. A line discount lowers the price for everyone, at once. An early payment discount is conditional and covers the whole invoice.

### When the customer takes it

The customer pays the reduced amount in time. Record the receipt for what you actually received.

The invoice now has a small balance left: the discount. Manager notices that the invoice was paid within the discount period and lists it as a pending discount on the `Credit Notes` tab. Open the pending list, tick the invoice and click `New Credit Note`. The credit note clears the remaining balance and reduces your income by the discount.

To qualify, the customer must have paid everything except the discount by the deadline. A smaller part payment does not earn it.

::: example
An invoice for 300.00 plus 10% tax totals 330.00 and offers 5% if paid within 10 days. The discount is 16.50.

The customer pays 313.50 on day 8. You record a receipt of 313.50 against the invoice, which leaves 16.50 due. Manager lists the invoice as a pending discount. `New Credit Note` creates this:

| Account | Debit | Credit |
|---|--:|--:|
| Sales | 15.00 | |
| Tax payable | 1.50 | |
| Accounts receivable (the customer, on that invoice) | | 16.50 |

The invoice is now `Paid in full`.
:::

The credit note is dated the day you create it. It uses the same accounts and tax codes as the invoice lines and spreads the discount across them in proportion, so both income and tax go down.

::: warning Tax on the discount
In most places an early payment discount reduces the taxable price, which is what the credit note does. In some, tax stays due on the full price. If that applies to you, edit the credit note and remove the tax code from its lines, so the whole discount comes off income. Ask your accountant which rule applies.
:::

### When the customer pays late

They owe the full amount. If they paid the reduced amount anyway, the invoice stays partly unpaid. Chase the difference or issue a credit note for it by hand.
