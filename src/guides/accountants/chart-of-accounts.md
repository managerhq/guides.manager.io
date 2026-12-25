---
title: Chart of accounts
description: How to build your list of accounts. Groups, subtotals, the accounts Manager adds by itself, and how the layout drives your reports.
order: 2
---
The chart of accounts is the list of accounts your transactions are sorted into. In Manager it is also the layout of your `Summary` tab, your balance sheet and your profit and loss statement: the order you set here is the order they are shown in.

Open it at `Settings` → `Chart of Accounts`.

## Two sides

The screen has two panels.

| Panel | Contains | Buttons |
|---|---|---|
| `Balance Sheet` | Three fixed headings: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Your income and expense groups and accounts | `New Group`, `New Account`, `New Total` |

Each row has an `Edit` button and arrows for moving it up or down.

There is no "account type" to choose. An account is an asset because you put it under `Assets`. It is an expense because you put it in an expense group.

## Add an income or expense account

1. On the `Profit and Loss Statement` side click `New Account`.
2. Fill in the form and click `Create`.

| Field | What it does |
|---|---|
| `Name` | What the account is called on screen and in reports |
| `Code` | Optional. If you use codes, the account shows as "Code - Name" in lists |
| `Group` | Which group it sits in |
| `Cash Flow Statement` | Whether movements count as operating, investing or financing activities |
| `Autofill` → `Line description` | Text put on a line when this account is chosen |
| `Autofill` → `Tax Code` | Tax code put on a line when this account is chosen. Shown once you have a tax code |
| `Inactive` | Hides the account from lists without touching its history |

::: tip Start with few accounts
Create an account when you would want to see its total on a report. "Motor vehicle expenses" is useful. A separate account for each vehicle rarely is: use [projects or divisions](/accountants/divisions-and-projects/) or a custom field for that.
:::

## Groups and totals on the profit and loss side

Groups collect accounts under a heading with a subtotal. When you create a group you say whether it is an `Income group`, an `Expense group`, or a `Subgroup of` another group.

`New Total` adds a running total line between groups. That is how you get a multi-step statement:

| Line | Kind |
|---|---|
| Sales | Income group |
| Cost of sales | Expense group |
| **Gross profit** | Total |
| Operating expenses | Expense group |
| **Operating profit** | Total |
| Other income | Income group |
| Finance costs | Expense group |
| **Net profit (loss)** | The final total, always there. You can rename it |

## Add a balance sheet account

Click `New Account` on the `Balance Sheet` side. The fields are the same. Use your own balance sheet accounts for things Manager has no dedicated feature for, such as a loan, prepaid expenses, accrued expenses or a deposit paid.

Use `New Group` to make headings such as "Current assets" and "Non-current assets". Groups can sit inside groups.

Before you create a balance sheet account, check that Manager does not already have a feature for it:

| For | Use this instead of a plain account |
|---|---|
| Bank accounts, cash, credit cards | The `Bank and Cash Accounts` tab |
| Money customers owe | `Customers` and `Sales Invoices` |
| Money you owe suppliers | `Suppliers` and `Purchase Invoices` |
| Equipment and vehicles | `Fixed Assets` |
| Stock | `Inventory Items` |
| Owners' contributions and drawings | `Capital Accounts` |
| Many loans or deposits of the same kind | `Special Accounts` |
| Wages owed to staff | `Employees` and `Payslips` |

Each of those keeps a balance per bank account, customer, asset or person, which a plain account cannot.

## Accounts Manager adds for you

When you start using a feature, the accounts it needs appear in the chart. You can rename them, give them a code and move them to another group. You cannot delete them while the feature is in use. Examples:

| Account | Appears when |
|---|---|
| `Retained earnings` | Always |
| `Cash & cash equivalents` | You add a bank or cash account |
| `Accounts receivable` | You add a customer |
| `Accounts payable` | You add a supplier |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | You add an inventory item |
| `Tax payable` | You add a tax code with a rate |
| `Employee clearing account` | You add an employee |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | You add a fixed asset |
| `Capital Accounts` | You add a capital account |
| `Foreign exchange gains (losses)` | You add a foreign currency |

The complete list is in [Built-in accounts](/reference/built-in-accounts/).

## Put things in order

Use the arrows on each row to move accounts and groups. The order here is the order on `Summary` and on the financial statements. Common practice is assets from most to least liquid (bank, receivables, inventory, fixed assets) and liabilities from soonest to latest due.

## Changing the chart later

- **Renaming or moving** an account is safe at any time. Reports for earlier periods use the new name and place, because the ledger is worked out fresh each time.
- **Merging** two accounts: there is no merge button. Use `Batch Recode` on the tabs that hold transactions, or a search-and-recode, to move transactions from one account to the other, then delete the empty one. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
- **Deleting** an account works only when nothing uses it. Otherwise mark it `Inactive`.

## Ready-made charts

If you would rather not start from nothing, look under `Extensions` on the top bar. There is a chart of accounts builder, and some country packs include a chart. See [Extensions](/customize/extensions/).
