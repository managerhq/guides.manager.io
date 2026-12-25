---
title: Transfers between accounts
description: Move money between your own bank and cash accounts without it looking like income or an expense.
order: 6
---
Moving money from one of your accounts to another does not make the business richer or poorer. It must not appear as income in one account and an expense in the other. Manager has a document for it: the inter account transfer.

Typical transfers:

- Banking the cash from the till
- Topping up petty cash
- Moving money to a savings account
- Paying off a credit card
- Moving funds between a foreign-currency account and your main account

## Record a transfer

Switch on `Inter Account Transfers` with `Customize`. Open it and click `New Inter Account Transfer`.

| Field | What to enter |
|---|---|
| `Date` | The day the money moved |
| `Reference` | Optional |
| `Description` | Optional |
| `Paid from` | The account the money left |
| `Amount` | How much |
| `Received in` | The account the money went to |

If either account can have pending transactions, each side has its own `Cleared` field, because the money may leave one bank on Monday and reach the other on Wednesday.

Click `Create`. One account goes down and the other goes up by the same amount.

A transfer does not appear on the `Receipts` or `Payments` tabs. You see it on the `Inter Account Transfers` tab and in the transactions of each of the two accounts.

Recording a transfer does not move any money. You still have to make the transfer at the bank, or carry the cash.

## Transfers between currencies

If the two accounts are in different currencies, a second `Amount` appears next to `Received in`. Enter what left the first account and what arrived in the second. The exchange rate the bank gave you is implied by the two amounts.

If both accounts are in foreign currencies, different from each other, an `Exchange rate` field also appears so Manager can value the transfer in your base currency. See [Foreign currency transactions](/currencies/transactions/).

## Transfers and imported bank statements

When you import statements for both accounts, a transfer shows up twice: as a payment in one account's statement and as a receipt in the other's. If you categorized one as an expense and the other as income, both would be wrong.

Categorize both to the account `Inter Account Transfers` and, on each, pick the other bank account:

| Imported line | Account | Then choose |
|---|---|---|
| Payment of 2,000 out of the main account | `Inter Account Transfers` | Savings account |
| Receipt of 2,000 into the savings account | `Inter Account Transfers` | Main account |

The two cancel each other. `Inter Account Transfers` is a clearing account: money passes through it and it should end at zero.

If you only import statements for one of the two accounts, record the transfer as an inter account transfer by hand instead and skip the imported line, or the other account will never receive its side.

::: warning A balance on Inter Account Transfers
If `Inter Account Transfers` shows a balance on the `Summary` tab, one side of a transfer is missing: a payment was categorized there and the matching receipt was not, or the amounts differ. Click the balance to see the transactions and find the unmatched one.
:::

A [bank rule](/banking/bank-rules/) can do this for you. For example: description contains `TRANSFER TO SAVINGS`, account `Inter Account Transfers`.
