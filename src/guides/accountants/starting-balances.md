---
title: Starting balances
description: How to bring an existing business into Manager. Choosing a start date and entering what you had and owed on that day.
order: 4
---
A brand new business has nothing to bring in: skip this guide. A business that already exists has bank balances, unpaid invoices, stock, equipment and debts on the day it starts using Manager. Those are its starting balances.

## Choose a start date

Pick the day from which every transaction will be entered in Manager. The first day of a financial year is the easiest, because you can take the figures from last year's closing balance sheet. The first day of any month also works.

Your starting balances are the balances **at the end of the day before**.

Manager has no field for the start date. Starting balances are simply placed before every dated transaction. You keep to your start date by not entering ordinary transactions dated before it.

## Where starting balances are entered

Go to `Settings` → `Starting Balances`. The screen lists a section for each kind of account that can have one. Open a section and click `New Starting Balance`.

| Section | What you enter |
|---|---|
| `Bank and Cash Accounts` | The account and its `Cleared balance`: the balance on the bank statement at the start |
| `Sales Invoices` | For an invoice that was partly paid before the start: the invoice and the `Partial payment` |
| `Purchase Invoices` | The same, for supplier invoices |
| `Inventory Items` | Quantities and `Average cost` for each item |
| `Fixed Assets` | `Acquisition cost` and `Accumulated depreciation` for each asset |
| `Intangible Assets` | Acquisition cost and accumulated amortization |
| `Investments` | Quantity and `Market price` |
| `Employees` | Whether the balance is a `Debit` or `Credit`, and the amount |
| `Capital Accounts` | `Debit` or `Credit`, and the amount |
| `Special Accounts` | `Debit` or `Credit`, and the amount |
| `Balance Sheet Accounts` | For accounts you created yourself: `Debit` or `Credit`, and the amount |
| `Exchange Rates` | The rate for each foreign currency at the start |

Income and expense accounts have no starting balances. They start from zero.

::: tip Debit or credit?
Assets are debits. Liabilities and equity are credits. So a loan you owe is a credit. Wages you owe an employee are a credit. Money an employee owes you is a debit.
:::

## Bank accounts

Enter the balance shown on the bank statement at the end of the day before your start date, in `Cleared balance`.

If cheques you had written or deposits you had made were not yet on the statement, enter each as an ordinary payment or receipt, dated when it was written, and leave it pending. See [Bank reconciliation](/banking/reconciliation/).

To check, look at the `Bank and Cash Accounts` tab. `Cleared balance` should equal the statement, and `Actual balance` should equal the balance in your old books, with `Pending deposits` and `Pending withdrawals` making up the difference.

## Customers and suppliers

There is no single "opening balance" for a customer. Manager needs to know which invoices are unpaid, so that payments can be matched and statements and ageing reports are right.

1. For each invoice that was unpaid at the start, create it in the `Sales Invoices` tab with its **original** issue date, due date and reference.
2. If an invoice had been partly paid, go to `Settings` → `Starting Balances` → `Sales Invoices`, click `New Starting Balance`, choose the invoice and enter the amount already received in `Partial payment`.

Do the same for suppliers with `Purchase Invoices`.

A customer who had paid you in advance, or whom you owed a refund, is entered as a credit note.

::: warning Old invoices and this year's profit
An invoice dated before your start date carries its income on that earlier date. If your `Summary` tab shows all time, that income is included in the profit figure. Set the Summary period to your current financial year to leave it out: on the `Summary` tab click `Edit`, tick `Show balances for specified period` and set the dates. See [The Summary tab](/reports/summary/).
:::

## Inventory

For each item, in `Settings` → `Starting Balances` → `Inventory Items`:

1. Choose the `Inventory Item`.
2. Tick `Qty on hand` and enter the quantity at each location.
3. If you had bought goods that had not arrived, tick `Qty to receive` and enter them by supplier. If you had sold goods you had not handed over, tick `Qty to deliver` and enter them by customer.
4. Enter the `Average cost` per unit. Manager shows the `Qty owned` and `Total cost`.

Then add a unit cost for the item so that your first sales pick up a cost: see [Inventory costing](/inventory/costing/).

::: warning Old invoices move stock too
An unpaid invoice that you enter with its original date still counts its inventory items. An old sales invoice takes its units out of stock, and an old purchase invoice puts its units into stock, on top of the starting balance. So the starting quantity for an item is the quantity **before** those invoices:

- add the units on old unpaid sales invoices to what you counted, and
- leave out the units on old unpaid purchase invoices.

If the goods had already been handed over or received, tick `Also acts as delivery note` or `Also acts as goods receipt` on the old invoice. Then check that `Qty on hand` on the `Inventory Items` tab equals what was really on the shelf at your start date.
:::

## Fixed assets

Create each asset on the `Fixed Assets` tab first. Then under `Starting Balances` → `Fixed Assets` enter its original `Acquisition cost` and the `Accumulated depreciation` up to the start date. The difference is its book value.

## Everything else on the balance sheet

Loans, tax owed, accrued expenses, prepayments: create the account in the chart of accounts, then enter its balance under `Balance Sheet Accounts`.

For `Tax payable`, the simplest approach is to enter what you owed the tax authority at the start as a credit on that account.

## How it balances

Each starting balance posts its other side to `Retained earnings` automatically. You never enter a balancing figure and nothing is "out of balance" while you are part-way through.

When you have entered everything, `Retained earnings` equals assets minus liabilities minus owners' capital at the start, which is what it should be.

## Check your work

1. Open `Reports` → `Balance Sheet`, create a report dated the day before your start date.
2. Compare it line by line with the closing balance sheet from your old system.
3. Compare the total of `Accounts receivable` with your old list of unpaid customer invoices, and `Accounts payable` with unpaid supplier invoices.

If `Retained earnings` differs from the old system, something is missing or entered on the wrong side, or the old balance sheet did not balance. Find the cause and fix that starting balance. Do not post an adjustment to `Retained earnings` to force the figures to agree: that hides the error and leaves another account wrong.

## If your old system can export a trial balance

Use it as your checklist. Every balance sheet line on it must end up in Manager through one of the sections above. Profit and loss lines on a year-end trial balance are already inside retained earnings and are not entered.

If you start part-way through a year and want this year's income and expenses to date in Manager, either enter the transactions since the year began, or post one journal entry dated the day before your start date with the year-to-date totals of each income and expense account, balanced against `Retained earnings`.
