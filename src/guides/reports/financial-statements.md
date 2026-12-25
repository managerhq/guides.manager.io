---
title: Financial statements
description: Create a profit and loss statement, balance sheet, cash flow statement and statement of changes in equity, with comparative columns.
order: 2
---
The financial statements are the reports you give to owners, banks and tax authorities. They are on the `Reports` tab under `Financial Statements`.

## How reports work in Manager

Reports are saved, like documents.

1. Click a report name. You see the reports of that kind you have created before.
2. Click `New Report`.
3. Fill in the form and click `Create`.

The report is worked out fresh each time you open it, so it always reflects your current data. To make this year's version, open last year's, click `Clone` and change the dates.

Every figure in a report can be clicked to see the transactions behind it. From a report you can `Print`, make a `PDF`, `Email` it, or `Copy to clipboard` to paste into a spreadsheet.

## Options most reports share

| Option | What it does |
|---|---|
| `Title`, `Description` | The heading on the report |
| Columns | One or more periods. See below |
| `Accounting method` | `Accrual basis` or `Cash basis`. See [Profit is not cash](/concepts/profit-vs-cash/) |
| `Rounding` | Rounds figures, for example to whole units or thousands |
| `Groups to collapse` | Shows a group of accounts as a single line |
| `Show account codes` | Shows codes beside account names |
| `Exclude zero balances` | Leaves out empty accounts |
| `Footer` | Text at the bottom |

## Comparative columns

A report can have several columns. Each column has its own dates and, on some reports, its own division.

Click `Add comparative column` to add one. Uses:

| You want | Columns |
|---|---|
| This year against last year | Two columns with each year's dates |
| Month by month | Twelve columns, one per month |
| Branch by branch | One column per [division](/accountants/divisions-and-projects/), same dates |
| Actual and cumulative | One column for the month, one for the year to date |

## Profit and Loss Statement

Income less expenses for a period. Each column has `From` and `To` dates, an optional name and an optional division.

Its layout, including subtotals such as gross profit, comes from the profit and loss side of your [chart of accounts](/accountants/chart-of-accounts/).

Reading it:

| Line | Question it answers |
|---|---|
| Sales less cost of sales = gross profit | Do you sell for more than the goods cost you? |
| Gross profit less operating expenses | Does that margin cover the cost of running the business? |
| `Net profit (loss)` | What is left |

`Profit and Loss Statement by Group` shows the detail of one group, useful when the main report has that group collapsed.

## Balance Sheet

Assets, liabilities and equity on a date. Each column has a single `Date`.

`Layout` controls the arrangement:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` includes all profit up to the report date. There is no separate "current year earnings" line: for that breakdown use the Statement of Changes in Equity.

`Balance Sheet by Group` shows the detail of one group.

## Cash Flow Statement

Explains why the bank balance changed over a period, in three sections:

| Section | Typical contents |
|---|---|
| Operating activities | Money from customers, money to suppliers and staff, tax |
| Investing activities | Buying and selling equipment and investments |
| Financing activities | Loans received and repaid, owners' contributions and drawings |

It comes in two forms: `Direct method`, listing cash received and paid, and `Indirect method`, starting from profit and adjusting for items that are not cash.

Which section an account's movements fall in is set on the account, in the `Cash Flow Statement` field. Groups for the statement are made at `Settings` → `Cash Flow Statement Groups`.

## Statement of Changes in Equity

For each equity account over a period: balance at the beginning, movements, balance at the end. For `Retained earnings` it shows the profit or loss for the period as its own line. This is where you see the year's profit separately from earlier years'.

## Trial Balance and the general ledger

Under `General Ledger`:

| Report | Shows |
|---|---|
| `Trial Balance` | Every account with its debit or credit balance. Total debits equal total credits |
| `General Ledger Summary` | For each account: opening balance, debits, credits, closing balance |
| `General Ledger Transactions` | Every posting, for all accounts or one |

These are what an accountant or auditor will ask for.

## Budgets

Under `Forecasts`:

1. Create a forecast at `Settings` → `Forecasts` with expected amounts for your income and expense accounts.
2. `Forecast Profit & Loss Statement` shows the projection.
3. `Profit and Loss Statement (Actual vs Budget)` compares what happened with what you planned.

## Sharing statements

Give reports clear titles and include the period. If you send the same pack every month, keep one saved report of each kind and clone it each month.
