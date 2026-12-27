---
title: Manager for accountants
description: What is different about Manager if you already know double-entry, and why it is built that way. The ledger, control accounts, year-end and more.
order: 1
---
If you have used other accounting packages, most of Manager will feel familiar. A few things work differently, each for a reason. This page explains what they are and what you gain from them, says plainly where the design leaves work to you, and links to the detail.

## The ledger is derived, not stored

Manager stores documents: receipts, payments, invoices, payslips, journal entries. It does not store general ledger postings. The ledger is generated from the documents whenever a figure is needed, so the ledger and the documents can never disagree.

What this gives you:

- **A saved document is in the ledger.** There is no posting step, no batches and no unposted state to chase.
- **You fix a mistake where it was made.** Correct an old invoice, the account behind an inventory item, a customer's control account or a tax code's rate, and every affected transaction is right on its original date. There are no reversals and re-entries to explain later.
- **The audit trail is complete without reversing entries.** The `History` screen records every create, update and delete with before and after values.
- **You decide when a period is final.** Set the [lock date](/accountants/lock-date/) once a period is reported, and nothing on or before it can change.

## Year-end needs no closing entry

Profit and loss accounts are never closed to equity, because they do not need to be. Every posting to a profit and loss account is, at the same moment, counted in `Retained earnings` on the balance sheet. A balance sheet at any date therefore shows retained earnings including the result up to that date, and it always balances.

A profit and loss statement sums income and expense accounts between any two dates, so a new year starts from zero because you choose new dates. There is no closing routine to run and nothing to reopen if a prior-year figure needs correcting. Any period can be reported the same way: a financial year, a calendar year or the last twelve months. See [Year-end](/accountants/year-end/).

## Subledgers are control accounts, automatically

Customers, suppliers, bank accounts, employees, inventory items, fixed assets, investments, capital accounts and special accounts are subledgers. Each rolls up into a control account that Manager creates when the first record is added: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` and so on.

- You cannot post to a control account without naming the sub-account. A line to `Accounts receivable` asks for the customer. If the sub-account is missing, the amount goes to `Suspense`.
- The subledger always agrees with its control account, because they are the same data.
- You can create additional control accounts and assign individual customers, bank accounts or assets to them, for example to show a credit card as a liability. See [Control accounts](/accountants/control-accounts/).

## The chart of accounts is yours to design

The chart of accounts has almost no fixed structure. You build the profit and loss layout yourself with groups, nested groups and subtotals, so a multi-step statement with gross profit, operating profit and any other subtotal you report is a matter of arrangement. There is no account "type" field: an account's nature comes from where you put it, on the balance sheet side under `Assets`, `Liabilities` or `Equity`, or on the profit and loss side in an income or expense group. An account's type and its place on the statements therefore cannot disagree.

For the same reason there is no template chart. A new business starts with only a few accounts, and control accounts appear as features are used, so the chart holds what the business needs instead of a default list to prune. The cost is that the first set-up is work you do by hand. See [Chart of accounts](/accountants/chart-of-accounts/).

Account codes are optional.

## Incomplete entries are saved and flagged, not refused

Manager saves an incomplete document and flags it instead of refusing to save. A line with no account, an unbalanced journal entry or an uncategorized bank import posts the unexplained amount to `Suspense`. Work is never lost because one detail is missing, the books still balance, and everything that needs attention is in one place. `Suspense` appears on the `Summary` tab only when it has a balance, so a clean set of books does not show it. See [The Suspense account](/accountants/suspense/).

## Accrual books, cash basis on demand

Books are always kept on an accrual basis. Cash basis is a reporting option (`Accounting method`) on the financial statements and tax reports, computed on the fly by recognising each invoice in proportion to the amount paid. One set of books gives both views. See [Profit is not cash](/concepts/profit-vs-cash/).

## Payments are allocated automatically unless you say otherwise

A receipt posted to `Accounts receivable` for a customer, with no invoice selected, is applied to that customer's invoices starting with the earliest due date. The same applies to suppliers. Select an invoice on the line to override. See [Getting paid](/sales/getting-paid/).

## Foreign currency is revalued in reports, never by entry

Foreign-currency balances (bank accounts, customers, suppliers, employees, special accounts) are restated at the latest exchange rate on or before the report date each time a report runs. The difference goes to `Foreign exchange gains (losses)`. A balance sheet at any date is therefore already revalued: there is no month-end revaluation journal to post and none to reverse the next month.

The profit and loss statement shows one figure for exchange differences, realised and unrealised together. The total is quick to calculate. The split is not, because it means stepping through every foreign-currency transaction in the period, so it is worked out only when you ask for it, in a separate report. This keeps the financial statements fast, and the split stays an analysis of the total, not a posting in your books. See [Currency gains and losses](/currencies/gains-and-losses/).

## Inventory: perpetual, and costs change only when you say so

Inventory is perpetual. Purchases debit `Inventory on hand`. Sales post cost of sales on the invoice date using a dated unit cost. Unit costs are updated when you run `Inventory Cost Correction`, which calculates a moving weighted average from the transaction history and shows you what it proposes to change before anything is saved.

This is a deliberate step. If costs were recalculated automatically, a backdated purchase would quietly change cost of sales in later months, possibly in periods you have already reported. Many systems avoid that by never re-costing after a backdated entry, which leaves you with no way to put a real error right. Manager lets you correct retroactively, but only when you choose to and after you have seen the changes. Because unit costs are stored figures, your books also do not move merely because a new version of Manager calculates cost differently.

What it asks of you: run it regularly, and before reporting. Until you do, sales of an item with no unit cost post zero cost. See [Inventory costing](/inventory/costing/).

Quantities are tracked in two dimensions, ownership and physical location, so that goods invoiced but not delivered are visible, and so are goods delivered but not invoiced.

Ownership follows the invoice, not the movement of goods. A sales invoice posts the sale and the cost of sales. A delivery note posts nothing. Goods you have delivered but not invoiced therefore stay in `Inventory on hand` and no income is recorded for them yet. On the purchases side, goods you have received but not been invoiced for are not in `Inventory on hand` and no payable is recorded.

This is a deliberate simplification. One document decides every posting, so a delivery note or goods receipt can be entered, changed or left out without moving an account balance, and a business that never uses them still has correct books.

What it asks of you: if a sale has to be recognised when the goods leave, date the invoice on that day. `Qty to invoice` and `Qty awaiting invoice` show what has moved without an invoice, so you can check for it before you report. See [The quantities Manager tracks](/inventory/quantities/).

## Depreciation is entered, not scheduled

Manager does not hold a depreciation schedule for each asset and does not post depreciation on its own. You enter each period's depreciation, so nothing reaches the books that you have not seen. A worksheet report calculates amounts on a declining-balance basis and can create the entry for you; for any other method you work out the amount and enter it. With many assets this is more work than a scheduled run. See [Fixed assets and depreciation](/assets/fixed-assets/).

## Starting balances have no date

Opening balances are entered under `Settings` → `Starting Balances`. They sit before every dated transaction and each one balances against `Retained earnings`, so there is no opening journal to make balance and you can enter them a section at a time, in any order. Receivables and payables are brought in as individual unpaid invoices. See [Starting balances](/accountants/starting-balances/).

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
