---
title: Debit notes
description: Record a reduction in what you owe a supplier, for returns, overcharges and rebates.
order: 5
---
A debit note is the purchases-side twin of a credit note. It reduces what you owe a supplier and reduces the expense or stock you recorded.

Suppliers usually call the document they send you a "credit note", because from their side it is one. In Manager you enter it as a debit note.

Use one when:

- you return goods to the supplier,
- the supplier overcharged and corrects it, or
- the supplier gives you a rebate after invoicing.

Switch on `Debit Notes` with `Customize`.

## Create a debit note

From the purchase invoice: `Copy to` → `New Debit Note`. Remove the lines that are not affected and adjust the rest.

Or click `New Debit Note`.

| Field | What to enter |
|---|---|
| `Issue date` | The date on the supplier's credit |
| `Reference` | The supplier's document number |
| `Supplier` | Who it is from |
| `Purchase Invoice` | The invoice it relates to, or leave on `Automatic` |
| Lines | The same items or accounts as the invoice, with the quantities and prices being reversed |
| `Also acts as goods receipt` | For returned inventory items: the goods leave your stock with this debit note |

Enter positive numbers.

## What it does

A debit note for 100 plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts payable (the supplier) | 110.00 | |
| The expense account, or Inventory on hand | | 100.00 |
| Tax payable | | 10.00 |

- If the invoice is unpaid, its balance drops.
- If you had already paid, the supplier owes you. Their status becomes `Overpaid`. The credit is used by their next invoice.

## Getting money back

If the supplier refunds you instead of leaving a credit:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, and choose them.
3. Line: `Accounts payable` → the supplier. Amount: the refund.
