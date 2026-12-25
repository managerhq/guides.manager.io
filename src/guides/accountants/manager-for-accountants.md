---
title: Manager for accountants
description: What is different about Manager if you already know double-entry. The ledger, control accounts, year-end and the things that will surprise you.
order: 1
---
If you have used other accounting packages, most of Manager will feel familiar. A few design decisions are different enough that they are worth knowing before you start. This page lists them and links to the detail.

## The ledger is derived, not stored

Manager stores documents: receipts, payments, invoices, payslips, journal entries. It does not store general ledger postings. The ledger is generated from the documents whenever a figure is needed.

Consequences:

- **No posting step, no batches, no unposted state.** A saved document is in the ledger.
- **Edits re-post history.** Changing an old invoice, the account behind an inventory item, a customer's control account or a tax code's rate changes the ledger for every affected transaction, on the original dates.
- **Deletion leaves no reversing entry.** The audit trail is the `History` screen, which records every create, update and delete with before and after values, not a chain of reversals.
- **Period integrity is your job.** Use the [lock date](/accountants/lock-date/) once a period is reported.

## There is no year-end close

Profit and loss accounts are never closed to equity. Every posting to a profit and loss account is, at the same moment, counted in `Retained earnings` on the balance sheet. A balance sheet at any date therefore shows retained earnings including the result up to that date, and it always balances.

A profit and loss statement simply sums income and expense accounts between two dates. A new year starts from zero because you choose new dates. See [Year-end](/accountants/year-end/).

## Subledgers are control accounts, automatically

Customers, suppliers, bank accounts, employees, inventory items, fixed assets, investments, capital accounts and special accounts are subledgers. Each rolls up into a control account that Manager creates when the first record is added: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` and so on.

- You cannot post to a control account without naming the sub-account. A line to `Accounts receivable` asks for the customer. If the sub-account is missing, the amount goes to `Suspense`.
- The subledger always agrees with its control account, because they are the same data.
- You can create additional control accounts and assign individual customers, bank accounts or assets to them, for example to show a credit card as a liability. See [Control accounts](/accountants/control-accounts/).

## The chart of accounts starts nearly empty

There is no template chart and no account "type" field. An account's nature comes from where you put it: on the balance sheet side under `Assets`, `Liabilities` or `Equity`, or on the profit and loss side in an income or expense group. You build the profit and loss layout yourself with groups and subtotals. See [Chart of accounts](/accountants/chart-of-accounts/).

Account codes are optional.

## Suspense instead of validation errors

Manager prefers to save an incomplete document and flag it over refusing to save. A line with no account, an unbalanced journal entry or an uncategorized bank import posts the unexplained amount to `Suspense`, which appears on the `Summary` tab only when it has a balance. See [The Suspense account](/accountants/suspense/).

## Accrual books, cash basis on demand

Books are always kept on an accrual basis. Cash basis is a reporting option (`Accounting method`) on the financial statements and tax reports, computed on the fly by recognising each invoice in proportion to the amount paid. One set of books gives both views. See [Profit is not cash](/concepts/profit-vs-cash/).

## Payments are allocated automatically unless you say otherwise

A receipt posted to `Accounts receivable` for a customer, with no invoice selected, is applied to that customer's invoices starting with the earliest due date. The same applies to suppliers. Select an invoice on the line to override. See [Getting paid](/sales/getting-paid/).

## Foreign currency is revalued in reports, never by entry

Foreign-currency balances (bank accounts, customers, suppliers, employees, special accounts) are restated at the latest exchange rate on or before the report date each time a report runs. The difference goes to `Foreign exchange gains (losses)`. You never post a revaluation journal. Realised and unrealised amounts are not separated in the profit and loss statement; a separate report gives the realised part. See [Currency gains and losses](/currencies/gains-and-losses/).

## Inventory: perpetual, with a costing step you run

Inventory is perpetual. Purchases debit `Inventory on hand`. Sales post cost of sales on the invoice date using a dated unit cost. Those unit costs are not maintained automatically: you run `Inventory Cost Correction`, which calculates a moving weighted average from the transaction history and updates them. Until you do, sales of an item with no unit cost post zero cost. See [Inventory costing](/inventory/costing/).

Quantities are tracked in two dimensions, ownership and physical location, so that goods invoiced but not delivered are visible. See [The quantities Manager tracks](/inventory/quantities/).

## Depreciation is entered, not scheduled

There is no automatic depreciation run. A worksheet report calculates amounts on a declining-balance basis and can create the entry for you; anything else you enter by amount. See [Fixed assets and depreciation](/assets/fixed-assets/).

## Starting balances have no date

Opening balances are entered under `Settings` → `Starting Balances`. They sit before every dated transaction and each one balances against `Retained earnings`, so there is no opening journal to make balance. Receivables and payables are brought in as individual unpaid invoices. See [Starting balances](/accountants/starting-balances/).

## Working with clients

- A client on the desktop edition can send you a backup file. You import it, work, and send a backup back. Only one of you should enter data at a time.
- On the server or cloud edition, the client adds you as a user. See [Users and permissions](/admin/users-and-permissions/).
- Bulk changes are done by copying a list to a spreadsheet, editing, and pasting back. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## Quick reference

| You want to | Go to |
|---|---|
| See the trial balance | `Reports` → `Trial Balance` |
| See the ledger for one account | Click its balance on `Summary`, or `Reports` → `General Ledger Transactions` |
| Post an adjustment | `Journal Entries` |
| See what a document posts | [What every transaction posts](/reference/postings/) |
| Lock a period | `Settings` → `Lock Date` |
| See who changed what | `History`, top right inside the business |
