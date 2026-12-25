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

An invoice marked `Closed invoice` no longer generates fees.

You can also enter a fee by hand: `New Late Payment Fee`, then the `Date`, `Customer`, `Sales Invoice` and `Amount`.

### What it does

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable (the customer, on that invoice) | 15.00 | |
| Late payment fees (income) | | 15.00 |

The invoice's balance due goes up by the fee.

## Early payment discounts

An early payment discount is an offer: pay within so many days and pay less.

### Offer it

On the invoice, tick `Early payment discount`. Enter the discount as a percentage or an amount, and the number of days in `If paid within`.

The offer is printed on the invoice. Nothing changes in your accounts yet, because you do not know whether the customer will take it.

### When the customer takes it

The customer pays the reduced amount in time. Record the receipt for what you actually received.

The invoice now has a small balance left: the discount. Manager notices that the invoice was paid within the discount period and lists it as a pending discount on the `Credit Notes` tab. Open the pending list, tick the invoice and click `New Credit Note`. The credit note clears the remaining balance and reduces your income by the discount.

### When the customer pays late

They owe the full amount. If they paid the reduced amount anyway, the invoice stays partly unpaid. Chase the difference or issue a credit note for it by hand.
