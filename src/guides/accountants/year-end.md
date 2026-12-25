---
title: Year-end and retained earnings
navTitle: Year-end
description: Manager has no closing entry. How retained earnings works, what to do at the end of a financial year, and a checklist.
order: 7
---
In many accounting systems you "close the year": a process moves the year's profit into retained earnings and resets income and expense accounts to zero. Manager has no such process, because it does not need one.

## How it works

Every amount posted to an income or expense account is also counted, at the same moment, in `Retained earnings` on the balance sheet.

So:

- **The balance sheet always includes profit to date.** On any date, `Retained earnings` is all profit and loss ever recorded up to that date, plus anything posted to `Retained earnings` directly.
- **The profit and loss statement just adds up a date range.** For 1 January to 31 December it shows that year. A new year starts at zero because you ask for different dates.

::: owner
Think of a car. The odometer shows every kilometre ever driven: that is retained earnings. The trip meter shows kilometres since you last chose to start counting: that is the profit and loss statement. Starting a new year is pressing the trip meter button. Nothing happens to the odometer.
:::

On the `Summary` tab, `Net profit (loss)` on the right is already inside `Retained earnings` on the left.

## What "rolling over" means in Manager

One thing: change the dates you look at.

1. On the `Summary` tab click `Edit`.
2. Tick `Show balances for specified period`.
3. Set `From` to the first day of the new financial year.
4. Click `Update`.

For reports, create a new report, or clone last year's and change its dates.

## Seeing the year's profit separately from earlier years

The balance sheet shows one `Retained earnings` figure. To see how it is made up, use `Reports` → `Statement of Changes in Equity`. For retained earnings it shows the balance at the beginning of the period, the profit or loss for the period, other movements, and the balance at the end.

## Moving profit to the owners

What happens to profit depends on the kind of business. None of this is automatic.

| Business | What usually happens | How |
|---|---|---|
| Sole trader | Profit belongs to the owner. Many leave it in `Retained earnings`; some move it to the owner's capital account | Journal entry: debit `Retained earnings`, credit `Capital Accounts` → owner |
| Partnership | Profit is shared between partners according to the agreement | Journal entry: debit `Retained earnings`, credit each partner's capital account |
| Company | Profit stays in `Retained earnings` until a dividend is declared | Journal entry: debit `Retained earnings`, credit a "Dividends payable" account |

Worked examples are in [Journal entries](/accountants/journal-entries/).

## A simpler set-up for sole traders

If you are the only owner, all of the profit is yours and so is everything in `Retained earnings`. You can then do without capital accounts and year-end transfers altogether.

1. Go to `Settings` → `Chart of Accounts`, click `Edit` beside `Retained earnings` and rename it, for example to "Owner's equity".
2. When you put money into the business, record the receipt against that account. When you take money out, record the payment against it.
3. Give those lines a consistent description, such as "Drawings" and "Funds introduced".

The balance sheet then has a single equity line. To see how much you have drawn this year, create a `Statement of Changes in Equity` for the year: movements on the account are totalled by description, so all lines described "Drawings" appear as one figure beside the year's profit.

This suits a business with one owner only. With partners or shareholders you need to know each person's share, which is what [capital accounts](/assets/capital-accounts/) are for.

## Year-end checklist

| Step | Guide |
|---|---|
| Reconcile every bank account to its statement at the year-end date | [Bank reconciliation](/banking/reconciliation/) |
| Clear `Suspense` and uncategorized bank transactions | [The Suspense account](/accountants/suspense/) |
| Review `Aged Receivables`. Write off debts that will not be paid | [Customers](/sales/customers/) |
| Review `Aged Payables`. Check for supplier invoices not yet entered | [Suppliers](/purchases/suppliers/) |
| Count stock. Write off shortages. Run `Inventory Cost Correction` | [Inventory costing](/inventory/costing/) |
| Enter depreciation for the year | [Fixed assets and depreciation](/assets/fixed-assets/) |
| Enter accruals and prepayments | [Journal entries](/accountants/journal-entries/) |
| Enter exchange rates for the year-end date, if you have foreign currencies | [Set up currencies](/currencies/setup/) |
| Check `Tax payable` against your tax returns | [Tax reports](/tax/tax-reports/) |
| Produce the profit and loss statement, balance sheet and trial balance | [Financial statements](/reports/financial-statements/) |
| Make a backup and keep it | [Back up and restore](/admin/backup/) |
| Set the lock date to the year-end date | [Lock date](/accountants/lock-date/) |
| Move the `Summary` period to the new year | Above |
