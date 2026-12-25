---
title: Divisions and projects
description: Two ways to see profit for part of the business. Divisions for permanent parts such as branches, projects for jobs with a beginning and an end.
order: 9
---
One set of books can still answer "how is the Sydney branch doing?" or "did we make money on the Smith renovation?". Manager has two tools for this.

| | Divisions | Projects |
|---|---|---|
| For | Permanent parts of the business: branches, departments, funds, product lines | Jobs with a start and an end: a building contract, an event, a client engagement |
| Tracks | Income, expenses, and also assets and liabilities | Income and expenses only |
| Set up at | `Settings` → `Divisions` | The `Projects` tab |
| Gives you | A profit and loss statement and a balance sheet per division, side by side | A profit figure per project |

You can use both at once.

## Divisions

### Create them

`Settings` → `Divisions` → `New Division`. Enter a `Name` and optionally a `Code`.

When a division closes, edit it and tick `Inactive`. It is no longer offered on new transactions and stays in reports for earlier periods.

### Tag transactions

Once a division exists, a `Division` field appears in two kinds of place.

**On lines of transactions**, when the account on the line is an income or expense account, a balance sheet account you created, or `Retained earnings`. You choose the division for that line.

**On records**, for things that belong to one division as a whole. You set the division once on the record and every transaction for it follows:

- bank and cash accounts
- customers and suppliers
- employees
- fixed and intangible assets
- inventory items
- capital accounts and special accounts
- expense claim payers

A record with no division belongs to the business as a whole. Its balance appears on statements for the whole business and not in any division's column.

To share one cost between divisions, enter it on several lines, one per division, each with its part of the amount.

::: tip Adding divisions to an existing business
You do not need to start again. Create the divisions, then edit each bank account, customer, supplier, asset and other record and choose its division. Their earlier transactions follow.
:::

### When divisions deal with each other

If one division's bank account pays another division's expense, the first division has lent the second money. Manager keeps each division in balance by posting the difference to an account called `Interdivisional loan`. It shows on a division's balance sheet and nets to zero across the whole business.

### Report by division

On the `Profit and Loss Statement`, `Balance Sheet` and `Trial Balance`, each column can be set to a division. Add a column per division to compare them side by side, and leave `Division` empty in one more column to show the whole business. See [Financial statements](/reports/financial-statements/).

A division's column contains only what is tagged with that division. Untagged income and expenses appear in the whole-business column alone, so the division columns may not add up to it.

`Reports` → `Division Exception Report` finds what you forgot to tag. For a period, it lists the income and expense accounts that have amounts with no division. Click an amount to see the transactions, and open each with `Edit` to add the division. The report can only tell you that a division is missing, not that the one chosen is right.

## Projects

### Create them

Switch on the `Projects` tab with `Customize`. Click `New Project` and enter a `Name`.

### Tag transactions

A `Project` field appears on lines of receipts, payments, sales and purchase invoices, credit and debit notes, journal entries, expense claims, payslips, inventory write-offs and purchase orders. It is offered when the line is income or an expense. Lines that only move money between balance sheet accounts, such as paying an invoice, are not tagged. The income or expense was already tagged on the invoice, and tagging the payment as well would count it twice.

Do not add accounts to your chart of accounts for a project. Projects end, and accounts stay on your statements for good.

### Read the Projects tab

| Column | Meaning |
|---|---|
| `Income` | Income tagged to the project |
| `Expenses` | Expenses tagged to the project |
| `Profit` | Income less expenses. Click it for a profit statement for the project |
| `Purchase Orders` | Purchase orders for the project that have not been invoiced yet: costs you have committed to |
| `Revised profit` | Profit less those commitments |

When a project is finished, tick `Inactive` on it. It disappears from lists and keeps its history.

## Which should I use?

- If you would ever want a **balance sheet** for it, or it will exist as long as the business does: a division.
- If it ends, and you only want to know whether it made money: a project.
- If you only want to label things, for example which salesperson made a sale, use a [custom field](/customize/custom-fields/) instead.
