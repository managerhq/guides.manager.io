---
title: Bounced and reversed payments
navTitle: Bounced payments
description: What to do when a customer's cheque is returned unpaid or the bank takes back a deposit you had already recorded.
order: 7
---
You recorded a receipt from a customer. Then the cheque is returned unpaid, or the bank reverses the deposit. The customer still owes you, and your books must say so.

Which of three fixes to use depends on one question: **did the money ever appear on your bank statement?**

| What happened at the bank | What to do in Manager |
|---|---|
| Nothing yet. The cheque will be presented again | Leave the receipt pending |
| Nothing. The cheque is worthless and never reached your statement | Delete the receipt |
| The deposit appeared on the statement and was then taken back | Record the reversal as a payment |

## Leave it pending

Use this when the problem is temporary and the bank will accept the cheque again.

Edit the receipt, set `Cleared` to `On a later date` and leave the date empty. The receipt is now `Pending`. When the cheque finally goes through, enter the date.

This only works for a bank account with `Can have pending transactions` ticked. See [Bank and cash accounts](/banking/bank-accounts/).

## Delete the receipt

A cheque that was never honoured is the same as no payment at all. If it never appeared on your bank statement, delete the receipt. The invoice goes back to unpaid.

::: warning Not for a cash sale
If the receipt was a cash sale, with no sales invoice behind it, the receipt is the only record of the sale and of any stock that left. Deleting it deletes the sale. Reverse it instead, as described below.
:::

## Record the reversal

If the bank recorded the deposit and then took it back, your statement shows two lines: money in and money out. Your books need both, or the account will not [reconcile](/banking/reconciliation/).

Keep the original receipt. Record a payment for the money that left:

| Field | What to enter |
|---|---|
| `Date` | The date the bank reversed the deposit |
| `Paid from` | The bank account |
| `Payee` | `Customer`, and choose the customer |
| `Account` | `Accounts receivable`, then the customer, then the same invoice the receipt was applied to |
| Amount | The amount of the cheque |
| `Description` | For example "Cheque 1234 returned unpaid" |

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable (the customer) | 550.00 | |
| Cash & cash equivalents (the bank account) | | 550.00 |

The invoice is unpaid again and shows as overdue if its due date has passed.

If you import bank statements, the reversal arrives by itself as an uncategorized payment. Categorize it the same way.

### If there was no invoice

For a cash sale, there is no invoice to reopen and maybe no customer record. Create the customer, then record the payment to `Accounts receivable` and the customer, with no invoice. The sale and the stock movement stay as they were, and the customer now owes you the money.

When they pay properly, record a receipt to `Accounts receivable` and the customer. If they never do, write the balance off as a bad debt: see [Journal entries](/accountants/journal-entries/#write-off-a-bad-debt).

## The bank's fee

A fee the bank charges you for the returned cheque is a separate payment: `Payee` the bank, account your bank charges expense account.

If you pass the fee on to the customer, issue a separate sales invoice for it. Do not add it to the reversal.
