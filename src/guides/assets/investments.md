---
title: Investments
description: Record shares and other securities the business holds, and show them at market value.
order: 5
---
The `Investments` tab is for securities the business owns: shares, units in funds, bonds. Manager tracks the quantity of each and shows them on the balance sheet at their market value.

It is not for term deposits or savings accounts, which are [bank accounts](/banking/bank-accounts/), or for the business's own equipment, which is a [fixed asset](/assets/fixed-assets/).

## Set up

1. Switch on `Investments` with `Customize`.
2. Click `New Investment`. Enter a `Name` and optionally a `Code`, such as the ticker symbol.

Two accounts appear: `Investments` (asset) and `Investment gains (losses)` (income).

## Buy

Record a payment.

1. Switch on the quantity column: tick `Column` → `Qty`.
2. On the line choose the account `Investments` and then the investment.
3. Enter the `Qty` bought and the price.

## Sell

Record a receipt the same way: the account `Investments`, the investment, the `Qty` sold and the price. Enter the quantity as a positive number. A payment adds units to your holding and a receipt takes them out.

## Brokerage and other fees

A fee on a sale reduces the money you receive. Add it to the receipt as a second line, to an expense account such as "Brokerage fees", with a **negative** amount.

::: example
You sell 10 shares at 75.00 and the broker keeps 15.00. The receipt has a line of 10 shares at 75.00 to `Investments`, and a line of −15.00 to "Brokerage fees". The total, 735.00, is what reaches your bank account.
:::

A fee on a purchase is a second, positive line on the payment. Whether it goes to an expense account or is added to the cost of the investment, by posting it to `Investments` → the investment, depends on your tax and accounting rules. Ask your accountant.

## Market prices

Go to `Settings` → `Investment Market Prices` and click `New Investment Market Price`. Enter the `Date`, the `Investment` and the price per unit. If the price is quoted in a foreign currency, choose the currency.

Add a price whenever you want the valuation refreshed: at each month-end or year-end, for example.

## How investments are valued

The balance sheet shows each investment at **quantity × the latest market price** on or before the report date.

The difference between that value and what you paid goes to `Investment gains (losses)` on the profit and loss statement. As with foreign currencies, Manager works this out each time a report runs. You never post a revaluation.

The `Investments` tab shows `Qty`, `Market price` and `Market value` for each.

::: example
You buy 100 shares at 20.00: cost 2,000. At year-end the market price is 23.00.

- Balance sheet: `Investments` 2,300.
- Profit and loss: `Investment gains (losses)` 300.

Next year you sell all 100 at 22.00 and receive 2,200. That year shows a loss of 100. Over the two years the gain is 200, which is what you actually made.
:::

`Reports` → `Realized investment gains (losses)` shows the part of the gains that came from actual sales.

Until a market price dated on or before the report date exists for an investment, it is carried at what you paid for it.

## Dividends and interest

Record a receipt to an income account such as "Dividend income". It does not change the quantity or value of the investment.
