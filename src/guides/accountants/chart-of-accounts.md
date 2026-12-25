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

`Assets` and `Liabilities` cannot be renamed. `Equity` can: click `Edit` beside it to call it, for example, "Members' funds" for a club or "Accumulated funds" for a charity.

## Plan before you build

The chart decides what your reports can tell you, so spend a few minutes on it before entering transactions.

- **Start from the forms you must file.** If your tax return asks for motor expenses and travel separately, make them separate accounts. It is far easier to post to accounts that match the form than to split one account at the deadline.
- **Think about what you will want to compare.** Make one account for each figure you want to see month against month or year against year. Do not collect detail you will never use.
- **Make accounts that last.** An account that has transactions cannot be deleted. "Events" is a good account. "2026 charity dinner" is not: it will still be on your statements years later. Use a [project](/accountants/divisions-and-projects/) for one-off jobs, and never make an account per customer.
- **Write down what goes where.** One line per account, saying which transactions belong in it, helps whoever does the books after you.

::: tip Try it in a test business
Create a second business, build the chart there and enter a handful of typical transactions. Look at `Summary` and the reports. Throwing away a test business is easier than reorganising real books.
:::

## Add an income or expense account

1. On the `Profit and Loss Statement` side click `New Account`.
2. Fill in the form and click `Create`.

| Field | What it does |
|---|---|
| `Name` | What the account is called on screen and in reports |
| `Code` | Optional. If you use codes, the account shows as "Code - Name" in lists |
| `Group` | Which group it sits in. An account with no group is shown under `Uncategorized` |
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

::: warning Do not make your own "Accounts receivable"
If you create a plain account with that name, Manager cannot tie sales invoices to customers, age what is owed, or apply a deposit or overpayment to an invoice. The same goes for a home-made "Accounts payable". Add a customer or a supplier and the real account appears.
:::

## Accounts Manager adds for you

When you start using a feature, the accounts it needs appear in the chart. You can rename them, give them a code and move them to another group. You cannot delete them while the feature is in use. A renamed built-in account still shows its original name, struck through, beside the new one on this screen, so you can always tell what it is. Examples:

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

::: tip Arrange built-in accounts in advance
A built-in account only appears once its feature has a record. To place, rename and code it before you start, add one record now: a bank account, a customer, a fixed asset. The account appears and you can arrange it.
:::

## Put things in order

Use the arrows on each row to move accounts and groups. The order here is the order on `Summary` and on the financial statements. Common practice is assets from most to least liquid (bank, receivables, inventory, fixed assets) and liabilities from soonest to latest due.

## Changing the chart later

- **Renaming or moving** an account is safe at any time. Reports for earlier periods use the new name and place, because the ledger is worked out fresh each time.
- **Merging** two accounts: there is no merge button. Use `Batch Recode` on the tabs that hold transactions, or a search-and-recode, to move transactions from one account to the other, then delete the empty one. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
- **Deleting** an account works only when nothing uses it. Otherwise mark it `Inactive`.

## Ready-made charts

If you would rather not start from nothing, look under `Extensions` on the top bar. There is a chart of accounts builder, and some country packs include a chart. See [Extensions](/customize/extensions/).
