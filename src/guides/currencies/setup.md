---
title: Set up currencies
description: Set the base currency, add foreign currencies and enter exchange rates.
order: 2
---
Currency settings are at `Settings` → `Currencies`. There are three parts: `Base Currency`, `Foreign Currencies` and `Exchange Rates`.

## Base currency

The currency your books and reports are in. Usually the currency of the country you operate and pay tax in.

Open `Base Currency` and fill in:

| Field | Example |
|---|---|
| `Code` | USD |
| `Name` | US dollar |
| Symbol before the amount | $ |
| Symbol after the amount | (empty) |
| Decimal places | 2 |

::: warning Set it once
Choose the base currency before you enter transactions and do not change it afterwards. Changing the code or the decimal places later does not convert any amounts.
:::

## Foreign currencies

Open `Foreign Currencies` and click `New Foreign Currency` for each currency you deal in. The fields are the same as for the base currency.

Mark a currency `Inactive` when you stop using it.

Adding the first foreign currency creates the account `Foreign exchange gains (losses)` and makes currency fields appear on bank accounts, customers, suppliers, employees and special accounts.

## Exchange rates

Open `Exchange Rates` and click `New Exchange Rate`.

| Field | What to enter |
|---|---|
| `Date` | The date the rate applies from |
| `Currency` | The foreign currency |
| `Exchange rate` | How many units of base currency one unit of the foreign currency is worth |

The form reads, for example, `1 EUR = [ ] USD`. If you have the rate the other way round, use the button beside the field to flip it, so that it reads `1 USD = [ ] EUR`.

### How rates are used

- A rate applies **from its date until the next rate** you enter for that currency. You do not need a rate for every day.
- When a document needs a rate, Manager takes the most recent one on or before the document's date.
- When a report values a foreign balance, it takes the most recent one on or before the report date.

### How often to enter rates

| Your situation | Enter rates |
|---|---|
| A handful of foreign transactions a year | On the date of each transaction, and at year-end |
| Regular foreign trade | At least monthly, at month-end |
| Foreign bank balances that matter to your results | Whenever you produce reports |

Always enter a rate for your **year-end date**, so the balance sheet values foreign balances at the closing rate.

::: warning A missing rate means 1
If Manager finds no rate at all for a currency, it uses 1: one euro is counted as one dollar. Nothing warns you. If a foreign balance looks wildly wrong, check that the currency has exchange rates.
:::

### Fetching rates

Go to `Settings` → `Web Services` and enable the exchange rate service. A refresh button then appears beside exchange rate fields, which fetches the rate for that date.

### Checking the rates on documents

Each document keeps the rate it was saved with. The `Exchange Rates` list has a `Transactions` column showing how many transactions fall in each rate's period. Click it to compare each transaction's own rate with the rate in the table, and to update them in bulk if you entered rates late.

## Mark who and what is in a foreign currency

On each of these, choose the currency in the `Currency` field:

- [Bank and cash accounts](/banking/bank-accounts/)
- [Customers](/sales/customers/)
- [Suppliers](/purchases/suppliers/)
- [Employees](/payroll/employees/)
- [Special accounts](/assets/special-accounts/)

Leave it empty for base currency.

::: warning Choose the currency before the first transaction
Set a customer's, supplier's or bank account's currency when you create it. Changing it later reinterprets every existing amount for that record as being in the new currency.
:::

A customer who is invoiced in two currencies needs two customer records, one per currency.

## Starting balances

If you start with foreign balances, enter the rate for each currency under `Settings` → `Starting Balances` → `Exchange Rates`. It converts foreign starting balances and is the rate used until you enter a dated one. See [Starting balances](/accountants/starting-balances/).
