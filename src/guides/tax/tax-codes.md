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

Each component is calculated on the line amount by itself. If one tax is charged on top of another, enter the effective rate for that component.

If the components are paid to different authorities, or on different dates, give each component its own liability account. `Summary` then shows what you owe each authority, and you pay each one with a payment to its own account.

::: example State, county and transit tax
A sale is taxed 4% by the state, 1.5% by the county and 0.75% by a transit district. One code, "Sales tax 6.25%", has three components, posting to "State sales tax payable", "County sales tax payable" and "Transit tax payable".

Sales delivered outside the county do not carry the county tax. For those, create a second code, "Sales tax 4.75%", with only the state and transit components, posting to the same two accounts.
:::

Create one code for each combination of components that can apply. When the rate of one component changes, create new codes with the new rate and keep the same accounts.

## Pass-through (100%)

With `Pass-through (100%)` the whole line amount is tax. Use it when you pay tax by itself with no net amount, such as import VAT paid to customs or to a freight agent.

## Reverse charge

Under a reverse charge you buy something without being charged tax and must account for the tax yourself, as if you were both seller and buyer. It is common for services bought from abroad.

Tick `Reverse charged` on a `Custom %` code. Manager then calculates the tax and posts it twice, once as tax owed and once as tax claimable. The two cancel in `Tax payable`, the amount you pay the supplier is unchanged, and both figures appear in your tax reports.

::: example Software bought from abroad for 1,000, with a 5% reverse charge
| Account | Debit | Credit |
|---|--:|--:|
| Computer expenses | 1,000.00 | |
| Tax payable | 50.00 | |
| Tax payable | | 50.00 |
| Accounts payable | | 1,000.00 |

You pay the supplier 1,000. The 50 is reported both as tax on sales and as tax on purchases for this code.
:::

A zero-rate code would leave the same balance, but tax returns usually ask for both figures. That is what a reverse charge code is for.

## Flat rate schemes

Under a flat rate scheme you charge customers the standard rate but pay the tax authority a lower percentage, and you do not claim tax on purchases. The difference is yours to keep as income.

Set this up as a `Multiple rates` code with two components:

| Component | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| The tax the customer sees | For example "GST" | 10 | Your tax account |
| The part you keep | Leave empty | -3 | The same tax account |

The customer is charged 10%. Only 7% stays in the tax account. The other 3% is added to the income account on the line.

::: example A sale of 100 under this code
| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 110.00 | |
| Sales | | 103.00 |
| Tax payable | | 7.00 |
:::

Both components are worked out on the amount before tax. If your scheme states its percentage as a share of the total including tax, convert it first. Under such a scheme, do not use a tax code on purchases: enter them with the tax included in the cost.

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

An inactive code is no longer offered when you choose a tax code on a line. Past transactions keep it, and you can untick `Inactive` if the code comes back into use. A code that has been used cannot be deleted. Renaming the old code, for example to "GST 10% (until 2025)", makes old reports easier to read.

## Next

- [Tax on transactions](/tax/tax-on-transactions/): inclusive and exclusive amounts.
- [Tax reports](/tax/tax-reports/): the figures for your return, and paying the tax.
