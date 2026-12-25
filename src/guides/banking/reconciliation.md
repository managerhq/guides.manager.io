---
title: Bank reconciliation
description: Prove that your records agree with the bank statement, and find the difference when they do not.
order: 5
widgets: [reconciliation]
---
Reconciling means checking that the balance in Manager agrees with the balance on your bank statement on the same date. It catches missing transactions, duplicates, wrong amounts and transactions in the wrong account. Do it for every account, every time a statement arrives.

## The idea

Your books and the bank's records describe the same account, with one difference: **timing**. You record a payment the day you make it. The bank records it the day it is processed.

Manager handles this with the cleared date on each transaction (see [Bank and cash accounts](/banking/bank-accounts/)):

- **Cleared balance on a date** = everything the bank had processed by that date. This is the number that must equal the statement.
- **Pending** transactions are in your books but not yet on a statement.

Practise on the example below. It starts with one thing wrong in the books. Once you have fixed it, use the "+ Add" button at the top to try a mistyped amount, and then a cheque the bank has not processed yet.

<div data-widget="reconciliation"></div>

## Reconcile an account

Switch on the `Bank Reconciliations` tab with `Customize`.

1. Open `Bank Reconciliations` and click `New Bank Reconciliation`.
2. Enter:
   - `Date`: the closing date of the bank statement.
   - `Bank account`: the account.
   - `Statement balance`: the closing balance printed on the statement.
3. Click `Create`.

Manager compares the statement balance with the total of all transactions in the account that had cleared on or before that date.

| `Status` | Meaning |
|---|---|
| `Reconciled` | The two agree. You are done |
| `Not reconciled` | They differ. The `Discrepancy` column shows by how much |

There is no ticking off of individual lines. If the totals agree on the statement date, the account is reconciled.

Click `View` on a reconciliation to see the working, which you can print for your records:

| Line | Meaning |
|---|---|
| `Closing balance as per bank statement` | The figure you entered |
| `Pending deposit`, `Pending withdrawal` | One line for each transaction in your books by that date that the bank had not yet processed |
| `Adjusted closing balance as per bank statement` | The statement balance after those pending items |
| `Closing balance as per balance sheet` | The balance of the account in your books on that date |
| `Discrepancy` | The difference between the last two. Zero when reconciled |

## Find a discrepancy

Click the `Discrepancy` amount. Manager walks you through the check:

1. It shows the closing balance you entered, and the one from the reconciliation before it if there is one. Make sure you typed them correctly.
2. It lists transactions that are still pending. Check whether any of them had in fact reached the bank by the statement date. If so, click `Edit` and enter the cleared date.
3. It lists the cleared transactions since the previous reconciliation, with `New Receipt` and `New Payment` buttons for lines that are missing. The net movement of these transactions must equal the difference between the two closing balances.

Compare the list with the statement.

| What you find | Fix |
|---|---|
| A line on the statement that is not in Manager | Enter the missing receipt or payment. Bank fees and interest are the usual suspects |
| A transaction in Manager that is not on the statement | If it has not reached the bank yet, edit it and set `Cleared` to `On a later date` with no date, so it is pending. If it should not exist, delete it |
| The same transaction twice | Delete one |
| A different amount | Correct the amount in Manager |
| Right amount, wrong account | Edit the transaction and choose the right bank account |
| A cleared date after the statement date, or before it, when the statement says otherwise | Correct the cleared date |

Useful tricks:

- **The discrepancy equals one transaction's amount:** that transaction is missing or duplicated.
- **The discrepancy is twice a transaction's amount:** a receipt was entered as a payment or the other way round.
- **The discrepancy is divisible by 9:** two digits were swapped, for example 540 typed as 450.
- **The list is long:** Manager offers to take a closing balance for a date in the middle of the period. Read that day's balance off your statement and enter it. The half that agrees is now reconciled, and you only check the other half. Repeat, and you are soon looking at a few days instead of a month.
- **The discrepancy has existed since an earlier statement:** reconcile the earlier date first. Work forward from the last date that reconciled.

Once you have fixed the cause, the status changes to `Reconciled` by itself. You do not need to edit the reconciliation.

## Cheques and deposits in transit

A cheque written on 28 June that the bank processes on 3 July is correct in both places:

- In your books the money left on 28 June. The June profit and loss and the 30 June balance sheet include it.
- On the 30 June statement it does not appear. Its cleared date is 3 July, so the 30 June reconciliation leaves it out.

That is why the account needs `Can have pending transactions` ticked: it gives each transaction a cleared date separate from its own date.

## How often

Monthly at least, for every bank account and credit card. If you import statements weekly, checking `Cleared balance` against the bank's balance takes seconds each time.

## After reconciling

The `Bank and Cash Accounts` tab shows the date in `Last Bank Reconciliation`. When a whole period is reconciled and checked, consider setting the [lock date](/accountants/lock-date/).
