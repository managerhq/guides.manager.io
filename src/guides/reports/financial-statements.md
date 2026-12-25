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

What Manager saves is the report's definition: its dates, title, columns and options. It does not save the figures. Two things follow:

- Deleting a saved report loses nothing. You can create it again and get the same figures, because the transactions are untouched.
- You can set a report up for the whole year on the first day of the year. Each time you open it, it shows the year so far.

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

## Statements from figures you already have

Sometimes you need a statement for a period that was never entered in Manager: a bank asks for last year's profit and loss, or you want earlier years as comparative columns. If you know the totals, for example from a spreadsheet, you do not have to enter every transaction.

1. Create one journal entry dated the last day of the period.
2. Credit each income account with its total for the period and debit each expense account with its total.
3. Balance the entry against `Retained earnings`: a debit if the period made a profit.
4. Create the `Profit and Loss Statement` for that period. Repeat for each earlier period and add them as comparative columns.

The balance sheet is not affected, because profit is part of `Retained earnings` anyway. See [Journal entries](/accountants/journal-entries/).

## Budgets and forecasts

Under `Forecasts` on the `Reports` tab there are two reports. They work differently.

### Budget

A budget is a plan for one period that you compare with what really happened. It is typed into the report itself.

1. Click `Profit and Loss Statement (Actual vs Budget)`, then `New Report`.
2. Enter `From` and `To`, choose the `Accounting method`, and a `Division` if the budget is for one division.
3. Add a line for each income and expense account you are budgeting, with its `Amount` for the period. Enter income as a positive number and expenses as negative numbers.
4. Optionally tick `Exclude zero balances` and `Round decimals`. Click `Create`.

The report shows actual and budgeted figures side by side for that period. One report holds one budget. For a budget per month, create the first, then `Clone` it for each following month and change the dates and amounts.

Build your [chart of accounts](/accountants/chart-of-accounts/) first: you can only budget for accounts that exist.

### Forecast

A forecast projects income and expenses into the future from a starting amount and a growth rate.

1. Go to `Settings` → `Forecasts` and click `New Forecast`.
2. Enter the `Date` of the first forecast amount and choose how often it repeats in `Repeat`, from `Every day` to `Every year`, or `Never` for a single amount.
3. If it repeats, enter `Growth`: the percentage by which each amount is larger than the one before. Use a negative figure for a decline.
4. Add a line for each account with its starting `Amount`. Income is positive, expenses are negative.
5. Go to `Reports` → `Forecast Profit & Loss Statement` → `New Report` and add a column for each period you want to see. This report appears once you have a forecast.

::: example
A forecast dated 1 April, `Every month`, `Growth` 5%, with sales of 10,000, gives 10,000 in April, 10,500 in May and 11,025 in June.
:::

Things to know:

- **Every forecast counts in every forecast report.** You cannot choose which ones a report uses. Tick `Inactive` on a forecast to leave it out.
- You can use that to your advantage. Make one forecast for income growing at 5% and another for expenses growing at 2%, and the report combines them.
- Match `Repeat` to the columns you intend to report. For monthly columns, enter monthly amounts repeating `Every month`.

When you are happy with a forecast, type its figures into a budget report to track actual results against it.

## Sharing statements

Give reports clear titles and include the period. If you send the same pack every month, keep one saved report of each kind and clone it each month.
