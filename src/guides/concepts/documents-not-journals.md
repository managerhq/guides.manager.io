---
title: How Manager keeps the books for you
navTitle: How Manager keeps the books
description: You record what happened as a receipt, payment or invoice. Manager turns it into double-entry. Here is how the two connect.
order: 3
---
Older accounting systems, and most textbooks, start from the journal: you write an entry, then post it to the ledger. Manager works the other way round. You record **what happened**, using the kind of document a business already has, and Manager derives the entry.

## You record documents

| What happened | What you enter in Manager | Tab |
|---|---|---|
| Money arrived in a bank or cash account | A receipt | `Receipts` |
| Money left a bank or cash account | A payment | `Payments` |
| You moved money between your own accounts | An inter account transfer | `Inter Account Transfers` |
| You billed a customer who will pay later | A sales invoice | `Sales Invoices` |
| A supplier billed you and you will pay later | A purchase invoice | `Purchase Invoices` |
| You gave a customer a refund or reduced what they owe | A credit note | `Credit Notes` |
| A supplier reduced what you owe | A debit note | `Debit Notes` |
| Someone paid a business cost from their own pocket | An expense claim | `Expense Claims` |
| You worked out an employee's pay | A payslip | `Payslips` |
| Anything that fits nowhere else | A journal entry | `Journal Entries` |

Each tab is switched on only when you need it. A business that sells for cash and has no stock might use `Bank and Cash Accounts`, `Receipts` and `Payments` and nothing else. See [Choose your tabs](/start/tabs/).

## Manager makes the entries

Every document has a fixed pattern. A few examples, each for an amount of 100 with no tax:

**A payment for rent from the bank account**

| Account | Debit | Credit |
|---|--:|--:|
| Rent | 100.00 | |
| Cash & cash equivalents | | 100.00 |

**A sales invoice for consulting**

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 100.00 | |
| Consulting income | | 100.00 |

**A receipt from that customer, paying the invoice**

| Account | Debit | Credit |
|---|--:|--:|
| Cash & cash equivalents | 100.00 | |
| Accounts receivable | | 100.00 |

On the documents you only chose "which bank account", "which customer" and "which income or expense account". The other side was implied by the kind of document.

The full list is in [What every transaction posts](/reference/postings/).

## The ledger is always up to date

Manager does not store ledger entries. It works them out from your documents each time it shows a figure. Three useful things follow from this:

- **There is no "post" step.** A document affects the reports the moment you save it.
- **Editing fixes everything.** If you change the amount, date or account on an old invoice, every report reflects the change. There is nothing to reverse and re-enter.
- **Deleting really removes it.** A deleted document leaves no trace in the accounts.

That freedom is why Manager also has a [lock date](/accountants/lock-date/): once a period is final, you lock it so that nobody changes it by accident.

## See the entries behind any number

On the `Summary` tab, every balance is a link. Click the figure next to `Accounts receivable` and Manager shows who owes the money. Click a customer's balance and it lists the invoices and receipts that make it up. Click the figure next to an expense account and you see every transaction in it, with `Debit` and `Credit` columns.

When a number looks wrong, this is how to find out why: click it, and keep clicking until you reach the document.

## Accounts you never have to create

Some accounts appear on their own when you start using a feature:

| When you add | Manager adds the account |
|---|---|
| A bank or cash account | `Cash & cash equivalents` |
| A customer | `Accounts receivable` |
| A supplier | `Accounts payable` |
| An inventory item | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| An employee | `Employee clearing account` |
| A fixed asset | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| A tax code | `Tax payable` |

Each one is a single line on the balance sheet that totals many smaller balances. `Accounts receivable` is the total owed by all customers; the amount for each customer is on the `Customers` tab. Accountants call these **control accounts**. You can rename them, and you can split them, but you cannot delete them while the feature is in use. More in [Control accounts](/accountants/control-accounts/).

The income and expense accounts are yours to design. See [Chart of accounts](/accountants/chart-of-accounts/).

## When Manager does not know where to put something

If you save a line without choosing an account, the amount goes to an account called `Suspense`. It appears on the `Summary` tab only when it holds something. Treat it as a to-do list: click the balance, open each transaction and choose the right account. A finished set of books has no `Suspense` balance. See [The Suspense account](/accountants/suspense/).
