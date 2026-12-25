---
title: Profit is not cash
description: Why a profitable business can run out of money, what accrual and cash basis mean, and how Manager lets you see both.
order: 4
widgets: [cash-accrual]
---
New business owners often look at the bank balance to judge how the business is doing. It is the wrong number for that. A business can be profitable and short of cash, or losing money with a healthy bank balance.

## Why the two differ

Four things move cash without touching profit, or profit without touching cash:

| Event | Cash | Profit |
|---|---|---|
| You invoice a customer who pays next month | No change yet | Goes up now |
| A supplier bills you and you pay next month | No change yet | Goes down now |
| You buy equipment or stock | Goes down now | No change yet (it becomes an expense later, as depreciation or when the stock is sold) |
| You take a loan, repay a loan, or the owner adds or takes money | Changes | Never changes |

## Two ways to count

**Accrual basis** counts income when you earn it (the invoice date) and expenses when you incur them (the bill date). This is how accountants measure performance, and it is how Manager keeps your books.

**Cash basis** counts income when the money arrives and expenses when the money leaves. Some tax authorities let small businesses report this way.

The example below is the same business counted both ways. It starts with one invoice: change the month it is issued and the month it is paid. Then use the "+ Add" button at the top to add part payments, and after that a supplier bill and rent.

<div data-widget="cash-accrual"></div>

## The same example in a table

A customer is invoiced 4,000 in January, pays half in February and the rest in March. A supplier bill of 1,500 is dated January and paid in February. Rent is 500 a month.

| Month | Accrual: income | Accrual: expenses | Accrual: profit | Cash: income | Cash: expenses | Cash: profit |
|---|--:|--:|--:|--:|--:|--:|
| January | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| February | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| March | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

The totals agree. Only the timing differs.

## In Manager you choose per report

You never tell Manager "this business is cash basis". You always enter invoices on the date they were issued and receipts on the date the money arrived. Then, on each report, you choose an `Accounting method`: `Accrual basis` or `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` and the tax reports all have this option.
- The `Summary` tab has a checkbox, `Show balances on cash basis`, in its `Edit` form.

Under cash basis Manager counts each invoice in proportion to how much of it has been paid. An invoice that is half paid shows half of its income and half of its tax. Unpaid invoices drop out of `Accounts receivable` and `Accounts payable`.

::: tip Which should I use?
Use accrual basis to run the business: it tells you whether you are really making money. Use cash basis only where your tax rules ask for it. If you are unsure which applies to you, ask your accountant or tax authority.
:::

## Watching cash

To see where cash went, use these:

- The `Bank and Cash Accounts` tab shows the balance of each account.
- The `Cash Flow Statement` report explains the change in cash over a period, split into operating, investing and financing activities.
- The `Aged Receivables` report shows who owes you money and for how long. Unpaid invoices are profit you cannot spend yet.

More in [Financial statements](/reports/financial-statements/).
