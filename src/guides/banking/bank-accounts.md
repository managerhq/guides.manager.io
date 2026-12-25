---
title: Bank and cash accounts
description: Add your bank accounts, cash tills and credit cards, and understand the balances Manager shows for each.
order: 1
---
A bank or cash account in Manager is any place the business keeps money: a current account, a savings account, a cash till, petty cash, a payment service such as PayPal, or a credit card. Manager treats them all the same way.

Switch on the `Bank and Cash Accounts` tab with `Customize` if you have not already.

## Add an account

1. Open `Bank and Cash Accounts` and click `New Bank or Cash Account`.
2. Fill in the form and click `Create`.

| Field | What to enter |
|---|---|
| `Name` | What you call the account, for example "ANZ business account" or "Shop till" |
| `Code` | Optional short code |
| `Currency` | Only shown if you have foreign currencies. Leave empty for your base currency |
| `Division` | Only shown if you use divisions |
| `Control account` | Only shown if you created custom control accounts for bank accounts. Use it to show a credit card as a liability: see [Control accounts](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Tick to record the IBAN |
| `Can have pending transactions` | Tick for accounts where a payment can be recorded before the bank processes it. Explained below |
| `Credit limit` | Tick to record an overdraft or card limit |
| `Inactive` | Hides a closed account from lists |

A new account has a zero balance. To enter the money already in it, go to `Settings` → `Starting Balances` → `Bank and Cash Accounts`. See [Starting balances](/accountants/starting-balances/).

Adding your first account creates two accounts in your chart of accounts: `Cash & cash equivalents`, which totals all your bank and cash accounts on the balance sheet, and `Inter Account Transfers`, explained in [Transfers between accounts](/banking/transfers/).

## Money in, money out

Three tabs record movements in a bank or cash account:

| Tab | Records |
|---|---|
| `Receipts` | Money received |
| `Payments` | Money paid |
| `Inter Account Transfers` | Money moved from one of your accounts to another |

See [Receipts and payments](/banking/receipts-and-payments/).

## The columns

| Column | Meaning |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Imported transactions that still need an account. Click the number to deal with them |
| `Cleared balance` | The total of transactions the bank has processed. This should match your bank statement |
| `Pending deposits` | Money you have recorded as received that the bank has not processed yet |
| `Pending withdrawals` | Payments you have recorded that the bank has not processed yet |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. What the account will hold once everything goes through. This is the balance in your books |
| `Last Bank Reconciliation` | The date of the latest reconciliation for the account |

Use `Edit columns` to choose which are shown.

## Pending and cleared

Some transactions take time. You write a cheque on the 28th and the supplier banks it on the 4th. You take card payments on Friday and the money reaches your account on Monday.

If `Can have pending transactions` is ticked on the account, each receipt, payment and transfer for it has a `Cleared` field:

| Choice | Meaning |
|---|---|
| `On the same date` | The bank processed it on the transaction date |
| `On a later date` | Enter the date it appeared on the bank statement. Leave the date empty while you are still waiting: the transaction is then `Pending` |

In your books the transaction counts from its own date. For matching the bank statement it counts from its cleared date. That difference is what makes [bank reconciliation](/banking/reconciliation/) work.

For a cash till, leave `Can have pending transactions` unticked. Cash is never pending.

## Cash accounts

Create a cash account for each place you hold physical cash: "Shop till", "Petty cash". Record cash sales as receipts into the till, and banking the takings as an inter account transfer from the till to the bank account.

Count the cash regularly and compare it with the balance in Manager. If they differ, record a payment (cash short) or receipt (cash over) against an account such as "Cash over and short".

## Credit cards

A credit card is a bank account with a negative balance.

1. Create a custom control account for bank accounts under liabilities, called for example "Credit cards". See [Control accounts](/accountants/control-accounts/).
2. Add the card as a bank account and choose that control account.
3. Record each purchase as a payment from the card.
4. Record paying the card bill as an inter account transfer from your bank account to the card.

## Import statements instead of typing

If your bank lets you download statements, you can import them and categorize the lines, instead of entering each receipt and payment by hand. See [Import bank statements](/banking/import-bank-statements/).
