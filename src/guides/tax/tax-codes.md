---
title: Tax codes
description: Set up sales tax, VAT or GST. Rates, compound taxes, reverse charge, and the account tax collects in.
order: 1
---
If you charge sales tax, VAT or GST, or can claim back the tax on what you buy, you tell Manager about it with tax codes. A tax code is a named rate that you put on a line of a transaction. Manager then works out the tax and keeps a running total of what you owe the tax authority.

If you are not registered for any such tax, skip this section. With no tax codes, the tax fields do not appear.

::: tip Check for a ready-made setup first
Open `Extensions` on the top bar. Many countries have a pack that creates the right tax codes, and sometimes tax return reports, for you. See [Extensions](/customize/extensions/).
:::

## How tax works in your books

Tax you charge customers is not your income. You collect it for the government. Tax you pay suppliers, if you can claim it, is not your expense. Both go to one balance sheet account, `Tax payable`:

- Tax on sales increases what you owe.
- Tax on purchases decreases it.
- The balance is what you must pay the tax authority, or what they must refund you.

## Create a tax code

Go to `Settings` → `Tax Codes` and click `New Tax Code`.

| Field | What to enter |
|---|---|
| `Name` | What you will see when choosing it, for example "GST 10%" or "VAT 20% standard" |
| `Label` | Optional. What is printed on documents instead of the name |
| Tax rate | `Zero (0%)`, `Pass-through (100%)` or `Custom %` |
| `Rate` | For `Custom %`: the percentage |
| `Account` | Where the tax goes. Leave it as `Tax payable` unless you need separate accounts |
| `Reverse charged` | See below |
| `Custom sales invoice title`, `Custom credit note title` | If invoices using this code must be headed "Tax Invoice", for example |
| `Inactive` | Hides a code you no longer use |

### Which codes do I need?

Create one for each treatment that your tax return asks you to report separately. A typical set:

| Code | Rate | For |
|---|---|---|
| Standard rate | Your country's rate | Most sales and purchases |
| Reduced rate | A lower rate | Goods and services taxed at a reduced rate |
| Zero rated | `Zero (0%)` | Taxable at 0%, such as exports. Still reported |
| Exempt | `Zero (0%)` | Exempt supplies, if your return asks for their total |

A zero-rate code calculates no tax, but the transaction appears in tax reports. A line with no tax code at all is left out of tax reports. That is the difference between "taxable at 0%" and "nothing to do with tax".

## Multiple rates in one code

Some places charge two taxes on the same sale, such as a federal and a state tax. Choose `Custom %`, then `Multiple rates`, and add a line for each component with its `Name`, `Rate` and `Account`. The rates add up, and reports show each component.

## Pass-through (100%)

With `Pass-through (100%)` the whole line amount is tax. Use it when you pay tax by itself with no net amount, such as import VAT paid to customs or to a freight agent.

## Reverse charge

Under a reverse charge you buy something without being charged tax and must account for the tax yourself, as if you were both seller and buyer. It is common for services bought from abroad.

Tick `Reverse charged` on a `Custom %` code. Manager then calculates the tax and posts it twice, once as tax owed and once as tax claimable. The two cancel in `Tax payable`, the amount you pay the supplier is unchanged, and both figures appear in your tax reports.

## Separate tax accounts

By default every code posts to `Tax payable`. If you need separate balances, for instance for two different taxes paid to two authorities, create liability accounts in your [chart of accounts](/accountants/chart-of-accounts/) and choose them in `Account` on the tax code.

## Make tax codes fill themselves in

You rarely want to choose a tax code by hand on every line.

| Set the default on | Where | Effect |
|---|---|---|
| An account | `Settings` → `Chart of Accounts` → the account → `Autofill` → `Tax Code` | Choosing the account on a line fills in the code |
| An inventory or non-inventory item | The item → `Autofill` → `Tax Code` | Choosing the item fills in the code |

## Changing a rate

When the government changes a rate, **create a new tax code** for the new rate and mark the old one `Inactive`. Do not edit the rate on the existing code: that would recalculate the tax on every past transaction that used it.

## Next

- [Tax on transactions](/tax/tax-on-transactions/): inclusive and exclusive amounts.
- [Tax reports](/tax/tax-reports/): the figures for your return, and paying the tax.
