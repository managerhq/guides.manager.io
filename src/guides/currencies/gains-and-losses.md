---
title: Currency gains and losses
description: Where the figure in Foreign exchange gains (losses) comes from, realized versus unrealized, and how to check it.
order: 4
---
If you hold foreign balances, your profit and loss statement has a line called `Foreign exchange gains (losses)`. You never post to it. This page explains how Manager arrives at it.

## The calculation

Every time a report is produced for a date, Manager does this for each foreign-currency bank account, customer, supplier, employee and special account:

1. Add up the balance in the **foreign currency** up to the report date.
2. Add up what that balance is recorded at in **base currency**, using the rate each transaction was entered at.
3. Convert the foreign balance at the **closing rate**: the latest exchange rate on or before the report date.
4. The difference between 3 and 2 is the gain or loss.

The balance sheet shows the balance at the closing-rate value. The gain or loss goes to `Foreign exchange gains (losses)`.

For a period, the profit and loss statement shows the **change** in that figure between the day before the period starts and the day it ends.

::: example
A euro bank account holds 5,000 EUR. The euros arrived when the rate was 1.08, so the books carry them at 5,400 USD.

| Report date | Closing rate | Value on balance sheet | Gain (loss) to date |
|---|--:|--:|--:|
| 31 March | 1.10 | 5,500 | 100 |
| 30 April | 1.07 | 5,350 | (50) |

The profit and loss statement for April shows a loss of 150: the movement from +100 to −50.
:::

## Realized and unrealized

| | Meaning |
|---|---|
| **Unrealized** | The balance is still open. The gain exists on paper and will change with the next rate |
| **Realized** | The balance has been settled or converted. The gain is final |

The profit and loss statement does **not** separate the two. `Foreign exchange gains (losses)` is the total.

To see the realized part, use `Reports` → `Realized Currency Gains and Losses`. It lists settlements with their `Acquisition cost`, `Settlement amount` and `Realized Gain`. The unrealized part is the profit and loss figure less this report's total.

::: accountant
The realized report pools all balances **per currency**, not per account, and costs each reduction of the pool at the pool's average rate. A transfer between two accounts in the same foreign currency is therefore not a realization. If your tax rules require a different method, such as first in, first out by invoice, calculate it outside Manager.
:::

## The rate that matters most: the closing rate

The balance sheet value of every foreign balance depends on the latest exchange rate on or before the report date. If your last euro rate is from January and you run a June balance sheet, euros are valued at January's rate.

Before producing period-end reports, enter the rate for the period-end date. See [Set up currencies](/currencies/setup/).

If there is no rate at all, Manager falls back to the starting exchange rate, and if there is none of those either, to 1.

## Why the figure changes when I change nothing

Because it is recalculated every time. Adding a new exchange rate changes the closing rate for every report dated on or after it. That is intended: it is how balances stay at current value.

Reports for a past period do not change unless you add or edit a rate dated within or before that period, or edit transactions in it. Use the [lock date](/accountants/lock-date/) to prevent that.

## Checking a balance

1. On `Summary`, click the control account, for example `Accounts receivable`.
2. Click the foreign customer's balance.
3. The transaction list shows each amount in the customer's currency and in base currency, and the revaluation as its own line.

A foreign balance of zero with a base balance that is not zero is normal: that base amount is the realized gain or loss on the settled transactions.

## Common problems

| Symptom | Likely cause |
|---|---|
| A huge gain or loss | No exchange rate for the currency (so 1 was used), a rate entered upside down, or a document saved with a wrong rate |
| An invoice paid in full still shows a small balance | The receipt had no currency amount, so the table rate was used. Edit the receipt and enter the foreign amount |
| A foreign bank account's balance in Manager differs from the bank's | Compare in the **foreign** currency. The base value will never match anything the bank shows |
| Gains appear on an account you think is in base currency | Its `Currency` field is set. Check the record |

## Do I ever post a revaluation journal?

No. And do not post one "to be safe": Manager would still apply its own revaluation and the gain would be counted twice.
