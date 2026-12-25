---
title: Import bank statements
description: Download a statement file from your bank, import it, and turn the lines into categorized receipts and payments.
order: 3
---
Instead of typing every receipt and payment, you can download a file from your bank and let Manager create them. You then tell Manager what each one was for.

## 1. Download a file from your bank

In your online banking, look for "export" or "download transactions". Choose one of these formats if offered:

| Format | File extension | Notes |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Reliable |
| QIF | `.qif` | Reliable |
| MT940 | `.sta`, `.swi`, `.940` | Reliable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Reliable |
| IIF | `.iif` | Reliable |
| CSV | `.csv` | Works if the file has a heading row. See below |

PDF statements cannot be imported.

### If you use CSV

A CSV file is a plain table, and banks lay theirs out differently. Manager needs:

- A first row of column headings.
- A date column, headed for example ``Date`` or ``Transaction Date``.
- An amount column, headed for example ``Amount``. Or two columns, ``Debit`` and ``Credit``.
- Optionally ``Description``, ``Payee`` and ``Reference``.

If your bank's file has different headings, open it in a spreadsheet, rename the headings, and save it as CSV again.

A CSV file does not say whether 03/04 is 3 April or 4 March. Manager works it out from all the dates in the file. A file that only covers the first twelve days of a month gives it nothing to go on, so check the dates after importing one. Use CSV only if your bank offers none of the other formats.

## 2. Import

1. Open `Bank and Cash Accounts`.
2. Click `Import bank statement`.
3. Choose the bank account and the file. Click `Next`.
4. Manager shows a summary: the balance before and after, how many transactions will be imported, and how many it recognised as already imported.
5. Click `Import`.

You can also start from inside an account: click its `Cleared balance`, then `Import bank statement`. The account is then already chosen.

Money in becomes a receipt. Money out becomes a payment. Each is created with no account, so it is **uncategorized**.

Each one carries the date, description and reference from the statement, and is cleared on its own date. Who paid, or who was paid, is left empty, because a statement does not say whether a name is a customer, a supplier or neither. Set `Paid by` or `Payee` with a bank rule, or by editing the transaction.

### Overlapping statements are safe

If a line in the file has the same date and amount as a cleared transaction already in that bank account, Manager treats it as already imported and skips it. So you can download "the last 30 days" every week without creating duplicates.

The same test can, rarely, skip a line that is not a duplicate. If two different transactions of the same amount cleared on the same day and you had already entered one of them by hand, Manager cannot tell which of the two the file's lines are. Check the number of transactions recognised as already imported before you click `Import`, and compare `Cleared balance` with the statement afterwards.

### Lock date

Lines dated on or before the [lock date](/accountants/lock-date/) are skipped.

## 3. Categorize

After an import, the `Bank and Cash Accounts` tab shows counts under `Uncategorized Receipts` and `Uncategorized Payments`. Until you deal with them, their amounts sit in the `Suspense` account.

Click a count. Manager lists the uncategorized transactions for that account.

For each line there are three possibilities:

| Situation | What to do |
|---|---|
| A bank rule matches | Manager shows the account the rule suggests. Tick the row |
| No rule matches and this kind of transaction will come again | Create a rule from the row. It is filled in with the line's description for you. See [Bank rules](/banking/bank-rules/) |
| A one-off | Open the transaction with `Edit` and choose the account |

When you have ticked the rows whose suggestions are right, click `Batch Update`. Manager applies the suggested accounts to all of them at once.

Repeat for payments.

## 4. Deal with special lines

Some lines are not simple income or expenses.

| Line on the statement | How to categorize it |
|---|---|
| A customer paying an invoice | `Accounts receivable` → the customer. Leave the invoice on automatic, or pick it |
| You paying a supplier's invoice | `Accounts payable` → the supplier |
| A transfer to or from another of your accounts | `Inter Account Transfers`. See [Transfers between accounts](/banking/transfers/) |
| Wages paid | `Employee clearing account` → the employee |
| The owner's drawings or contributions | `Capital Accounts` → the owner |
| One deposit covering several invoices | Edit the receipt and add a line per invoice |

::: warning Do not record it twice
If you already entered a receipt by hand for a customer payment, and the same payment then arrives in an import with a different date, you will have it twice. Either enter payments by hand or rely on imports for a given account. If you do both, make sure the cleared date and amount of the hand-entered one match the statement, so Manager recognises the line as already imported.
:::

::: tip Importing saves typing, not checking
Read through what was imported and how it was categorized. A rule can match a transaction you did not have in mind when you wrote it.
:::

## 5. Check the balance

After categorizing, compare `Cleared balance` for the account with the closing balance on your bank statement. They should be equal. Then record it formally with a [bank reconciliation](/banking/reconciliation/).

## Undo an import

If you imported the wrong file or into the wrong account, open `History` at the top right of the business and undo the import from there. Or use `Batch Delete` on the `Receipts` and `Payments` tabs to remove the transactions it created.
