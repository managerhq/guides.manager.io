---
title: Custom reports and advanced queries
navTitle: Custom reports
description: Build your own report from the ledger, or your own view of any list, by choosing columns, filters, sorting and grouping.
order: 4
---
When no built-in report answers your question, Manager has two tools that let you design your own. They share the same four building blocks:

| Block | Decides |
|---|---|
| `Select` | Which columns to show |
| `Where` | Which rows to include |
| `Order by` | How to sort |
| `Group by` | What to total by |

`Select` is always there. The other three are checkboxes: tick one to add its lines.

| | Custom reports | Advanced queries |
|---|---|---|
| Work on | General ledger transactions: every posting in the business | The rows of one tab, such as sales invoices or customers |
| Found at | `Reports` → `Custom Reports` | The dropdown beside `Search` on any list |
| Good for | "Expenses by supplier", "sales by project and month" | "Unpaid invoices over 1,000", "customers in one city" |

## Advanced queries

An advanced query is a saved view of a list.

### Create one

1. Open the tab, for example `Sales Invoices`.
2. Open the dropdown beside the `Search` box and click `New Advanced Query`.
3. Give it a `Name`.
4. In `Select`, choose the columns.
5. Optionally add conditions, sorting and grouping.
6. Click `Create`.

The query is saved for that tab. Pick it from the same dropdown whenever you need it.

### Conditions

Each condition compares a column with a value: equal to, contains, greater than, is empty and so on. All conditions must be true for a row to be shown.

### Grouping

Group by a column to get one row per value. Numeric columns are totalled.

### Examples

| Tab | Query | Setup |
|---|---|---|
| `Sales Invoices` | Overdue by customer | Where `Status` is `Overdue`. Group by `Customer`. Select `Customer`, `Balance due` |
| `Sales Invoices` | This month's invoices | Where `Issue date` is within the month. Order by `Issue date` |
| `Payments` | Payments to one payee | Where `Payee` contains the name |
| `Inventory Items` | Items to reorder | Where `Qty to order` is greater than 0. Select `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Customers over their limit | Where `Available credit` is less than 0 |

Custom fields can be used as columns, conditions and groups. That is the main reason to add them: see [Custom fields](/customize/custom-fields/).

Use `Copy to clipboard` to take the result into a spreadsheet.

## Custom reports

A custom report queries the general ledger: every debit and credit Manager derives from your documents.

### Create one

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Enter a `Name` and the period in `From` and `To`.
3. Choose the `Accounting method`.
4. Build the query with `Select`, and optionally conditions, order and grouping.
5. Click `Create`.

Each `Select` line becomes a column. Type a shorter heading for it in `Alias` if the field name is long. With `Group by` ticked you can also tick `Groups to collapse`, which shows each group as a single total line.

### What you can ask

Each ledger posting knows its date, account, amount, the document it came from, and where relevant the customer, supplier, inventory item, project, division and tax code. So you can ask things like:

| Question | Group by | Where |
|---|---|---|
| Expenses by supplier | Supplier | Account is in your expense groups |
| Sales by project | Project | Account is your sales account |
| Spending by division and account | Division, account | – |

Start with a small selection and a short period, look at the result, then refine.

Two things catch people out:

- **Rows are postings, not documents.** One sales invoice for an inventory item posts to receivables, sales, tax, inventory and cost of sales, so without a condition it appears several times. Add a `Where` condition on the account to keep the postings you want.
- **Conditions are joined by "and".** A posting must pass every one. There is no "or": to get "this or that", exclude everything else instead.

To make a variation of a report, open it with `View`, click `Clone` and change the copy.

## When to use which

| You want | Use |
|---|---|
| A different set of columns on a list | `Edit columns`: see [Lists and bulk tools](/customize/lists-and-bulk-tools/) |
| A filtered or totalled list of documents | An advanced query |
| Totals of account movements by some dimension | A custom report |
| Standard statements | The [built-in reports](/reports/all-reports/) |
