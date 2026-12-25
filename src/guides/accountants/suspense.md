---
title: The Suspense account
description: What Suspense is, the things that put amounts into it, and how to clear it.
order: 6
---
`Suspense` is where Manager puts an amount when it does not know where the amount belongs. It lets you save unfinished work without the books going out of balance.

It appears on the `Summary` tab, under `Equity`, only when it has a balance. **A finished set of books has no Suspense line.**

You cannot create, rename, move or delete `Suspense`, and it is not listed in the chart of accounts. Wherever a form shows `Suspense` in grey in an empty account field, that is where the amount will go until you choose something.

## What puts amounts into Suspense

| Cause | How to fix it |
|---|---|
| A line on a receipt, payment or invoice has no `Account` and no `Item` | Open the document and choose the account |
| Imported bank transactions that are not categorized yet | Categorize them: see [Import bank statements](/banking/import-bank-statements/) |
| A line uses a control account but the sub-account is missing, for example `Accounts receivable` with no customer or `Fixed assets, at cost` with no asset | Choose the customer, supplier, asset, employee or other sub-account |
| A journal entry whose debits and credits differ | Correct the entry |
| A receipt or payment with `Fixed total` ticked, where the lines do not add up to the total | Fix the lines or the total |
| A receipt or payment with no bank account chosen | Choose the account |
| A non-inventory item that has no account set | Set the account on the item under `Settings` → `Non-inventory Items` |
| A payslip item that has no account set | Set the account under `Settings` → `Payslip Items` |
| An expense claim with nothing chosen in `Paid by` | Open the claim and choose who paid |

## Clear it

1. On the `Summary` tab, click the `Suspense` balance.
2. Manager lists every transaction that contributes to it.
3. Open each one with `Edit` and complete it.

When the last one is fixed, the line disappears.

::: warning Do not clear Suspense with a journal entry
A journal entry that moves the balance somewhere else makes the line go away and leaves every faulty transaction as it was. The balance sheet and the profit and loss statement are then both wrong, and the problems are much harder to find. Fix the transactions themselves.
:::

::: tip Many at once
If dozens of transactions are in Suspense for the same reason, for example hundreds of imported bank lines, do not fix them one at a time. Use [bank rules](/banking/bank-rules/) for imported lines, or `Batch Update` for anything else. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
:::

## Should I ever post to Suspense on purpose?

Sometimes, briefly. If money arrives and you do not yet know what it is for, recording it with no account is better than guessing: it will sit in `Suspense` where you cannot forget it. Go back and fix it once you know.

Do not use it as a permanent home for anything, and clear it before you produce reports for a tax return or for your accountant.
