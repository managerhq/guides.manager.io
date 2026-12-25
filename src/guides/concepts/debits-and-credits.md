---
title: Debits and credits
description: What the two words mean, one rule that covers every case, and a quiz to make it stick.
order: 2
widgets: [debit-credit]
---
Debit and credit are the two sides of every entry. People find them confusing because everyday language uses the words differently ("we credited your account" sounds like good news). In bookkeeping they carry no good or bad meaning. They are only **left** and **right**.

## The rule

An entry lists accounts and puts an amount on the debit side or the credit side of each. The total of the debits must equal the total of the credits.

Which side makes an account grow depends on the kind of account:

| Kind of account | Goes up with a | Goes down with a |
|---|---|---|
| Asset | Debit | Credit |
| Expense | Debit | Credit |
| Liability | Credit | Debit |
| Equity | Credit | Debit |
| Income | Credit | Debit |

One way to hold it in your head: **assets and expenses are where money went, so they sit on the debit side. Liabilities, equity and income are where money came from, so they sit on the credit side.**

<div data-widget="dc-rule"></div>

## Where the rule comes from

The table is not arbitrary. Start from the accounting equation:

Assets = Liabilities + Equity

Profit belongs to the owners, so until it is counted into equity, income adds to the right side and expenses take away from it:

Assets = Liabilities + Equity + Income − Expenses

Move expenses to the other side:

**Assets + Expenses = Liabilities + Equity + Income**

The kinds of account on the left go up with a debit, which means "left". The kinds on the right go up with a credit, which means "right". Because every entry has equal debits and credits, the two sides stay equal after every transaction.

## Reading an entry

Here is a sale of 1,200 on credit, as an entry:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 1,200.00 | |
| Sales | | 1,200.00 |

Read it as: "The customer owes us 1,200 more (an asset went up, so debit). We earned 1,200 (income went up, so credit)."

And the customer paying:

| Account | Debit | Credit |
|---|--:|--:|
| Cash & cash equivalents | 1,200.00 | |
| Accounts receivable | | 1,200.00 |

"The bank balance went up (debit an asset). The customer no longer owes us (credit an asset to bring it down)."

## Why your bank statement seems backwards

Your bank statement shows money you deposit as a credit. Your books show it as a debit. Both are right. The statement is written from the bank's side: your deposit is money the bank owes you, a liability for the bank, and liabilities go up with a credit. In your books the same money is an asset.

## Practise

Ten everyday events. For each, choose the account that is debited and the account that is credited.

<div data-widget="dc-quiz"></div>

## Do I need this to use Manager?

For everyday work, no. When you record a payment for rent, Manager knows the bank account goes down and the expense goes up. You pick the account, and it works out the sides.

You do need it in three places:

- **Journal entries**, where you type debits and credits yourself. See [Journal entries](/accountants/journal-entries/).
- **Starting balances** for some accounts, where Manager asks whether the balance is a debit or a credit. Assets are debits. Liabilities and equity are credits.
- **Reading the ledger.** Click any figure on the `Summary` tab and Manager lists the transactions behind it with `Debit` and `Credit` columns.

::: tip A quick check
If you are unsure which side an amount belongs on, ask what happened to the bank account, because that one is easy: money in is a debit, money out is a credit. The other account takes the opposite side.
:::
