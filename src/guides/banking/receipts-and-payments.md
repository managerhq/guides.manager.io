---
title: Receipts and payments
description: Record money coming in and going out. Every field on the forms, with the common cases worked through.
order: 2
---
A **receipt** records money arriving in a bank or cash account. A **payment** records money leaving one. Between them they cover most of what a small business records.

The two forms are mirror images, so this guide describes the receipt and notes where the payment differs.

## Record a receipt

Open `Receipts` and click `New Receipt`.

| Field | What to enter |
|---|---|
| `Date` | The day the money was received |
| `Reference` | Optional: a receipt number, or the reference from the bank statement |
| `Paid by` | Who paid: `Customer`, `Supplier` or `Other`. With `Other` you can type any name |
| `Received in` | The bank or cash account the money went into |
| `Cleared` | Only for accounts that can have pending transactions. See [Bank and cash accounts](/banking/bank-accounts/) |
| `Description` | Optional summary of the whole receipt |

Then the lines. Each line says what part of the money was for.

| Column | What to enter |
|---|---|
| `Item` | Optional. An inventory or non-inventory item. Fills in the rest of the line |
| `Account` | What the money was for |
| `Description` | Optional detail |
| `Qty`, `Unit price` | Shown if you switch those columns on. Otherwise there is a single `Amount` |
| `Tax Code` | Shown once you have tax codes |
| `Project`, `Division` | Shown if you use them and the account allows them |

Click `Add line` to split one receipt across several accounts. Click `Create` when done.

On a **payment**, `Paid by` becomes `Payee` and `Received in` becomes `Paid from`. Everything else is the same.

## Choosing the account

The account answers "what was this money for?".

| Situation | Account to choose |
|---|---|
| A cash sale | Your sales income account, or pick the inventory item |
| A customer paying an invoice | `Accounts receivable`, then the customer, then the invoice |
| Paying a supplier's invoice | `Accounts payable`, then the supplier, then the invoice |
| Paying a bill you never entered as an invoice | The expense account: rent, electricity, fuel |
| The owner putting money in or taking money out | `Capital Accounts`, then the owner |
| Paying an employee's wages | `Employee clearing account`, then the employee |
| Buying equipment | `Fixed assets, at cost`, then the asset |
| Paying tax to the government | `Tax payable` |
| A loan received or repaid | The loan account |
| Bank interest received, bank fees paid | An income account, an expense account |

If you are not sure whether something is income or an expense at all, read [Things that are not income or expenses](/concepts/not-income-not-expense/).

If you leave `Account` empty, the amount goes to `Suspense` until you come back and choose one.

## Tax on receipts and payments

Amounts on receipts and payments are treated as **including** tax unless you say otherwise. If you received 110 and the tax code is 10%, enter 110 and Manager works out that 100 is income and 10 is tax.

Tick `Amounts are tax exclusive` if the amounts you are typing are before tax.

This is the opposite of invoices, where amounts exclude tax unless you tick `Amounts are tax inclusive`. See [Tax on transactions](/tax/tax-on-transactions/).

## Options below the lines

| Option | What it does |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Adds those columns to the lines |
| `Amounts are tax exclusive` | Tax is added on top of the amounts |
| `Fixed total` | You enter the total that actually moved in the bank. If the lines add up to something else, the difference goes to `Suspense`. Useful when you know the total but have not worked out the split yet |
| `Custom title` | Changes the heading on the printed document |
| `Footers` | Adds text at the bottom of the printed document |

## Worked examples

### A cash sale

A customer buys goods for 55.00 including 10% tax and pays cash.

- `Received in`: Shop till. `Paid by`: `Other`.
- Line: `Account` Sales, `Tax Code` 10%, amount 55.00.

Manager records 50.00 of sales and 5.00 of tax owed.

A cash sale does not have to be paid in notes and coins. It is any sale where the customer pays on the spot, so no invoice is needed. A shop with many small sales can enter one receipt for the whole day's takings instead of one per sale.

::: note What a cash sale leaves out
A receipt that goes straight to an income account or an item never touches `Accounts receivable`. So it does not use up a credit the customer has with you, and it does not appear on the customer's statement, even if you choose the customer in `Paid by`. If you need either, issue a sales invoice and record the receipt against it. The same is true of buying from a supplier with a plain payment.
:::

### A customer pays an invoice

The quick way: open the invoice, click `Copy to` → `New Receipt`, choose the bank account, click `Create`. See [Getting paid](/sales/getting-paid/).

### One payment covering several things

You pay 1,340 to a hardware store: 900 of materials for a job, 240 of tools and 200 of cleaning supplies.

- Three lines, each with its own account and amount.

The bank statement shows one withdrawal of 1,340 and so does Manager, while your expenses are split correctly.

### A refund from a supplier

- `Paid by`: `Supplier`, choose the supplier.
- Line: the same expense account the original purchase went to. The refund reduces that expense.

If the original purchase was a purchase invoice with a debit note, use `Accounts payable` and the supplier instead. See [Debit notes](/purchases/debit-notes/).

### A payment that bounces

A customer's cheque is returned unpaid, or the bank takes back a deposit. See [Bounced and reversed payments](/banking/bounced-payments/).

## The lists

The `Receipts` and `Payments` lists show the date, when the transaction cleared, the reference, who paid or was paid, the bank account, the description, the accounts used and the amount. Use `Search` to find a transaction by amount, name or reference.

Inter account transfers are not in these lists. They have their own tab. All three kinds appear together when you click an account's balance on the `Bank and Cash Accounts` tab.

## Move many lines to another account

`Find & recode`, at the bottom of the `Receipts` and `Payments` tabs, changes the account or the tax code on many lines at once.

1. Click `Find & recode`. Manager lists receipt lines (or payment lines), one row per line, so one line of a split transaction can be changed without the others.
2. Type in the search box to narrow the list. It searches the date, bank account, description, account and tax code.
3. Tick the lines to change.
4. At the bottom, choose the new `Account`, the new tax code, or both. What you leave empty stays as it is.
5. Click `Bulk Update`.

Lines with an item are not listed, because the item decides their account.

::: example Splitting one income account into three
A caterer has recorded every sale to one "Sales" account. She now wants to see weddings and private events separately. She renames "Sales" to "Business catering", adds two income accounts, finds the wedding receipts in `Find & recode`, ticks them and moves them to "Weddings". Then she does the same for private events.
:::

It is also the quick fix when a [bank rule](/banking/bank-rules/) sent imported lines to the wrong account, or when your accountant decides at year end that a whole group of payments belongs in a different expense account.

## Receipts and payments you do not type

- **Imported bank statements** create receipts and payments for you. See [Import bank statements](/banking/import-bank-statements/).
- **Recurring** receipts and payments, such as rent, can be set up once. See [Recurring transactions](/customize/recurring-transactions/).
- **Copy to** from an invoice fills in a receipt or payment for it.
