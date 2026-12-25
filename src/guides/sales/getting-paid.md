---
title: Getting paid
description: Record a customer's payment against an invoice. Part payments, one payment for several invoices, deposits, and how Manager matches payments by itself.
order: 3
widgets: [allocation]
---
When a customer pays an invoice, you record a receipt. The receipt goes to `Accounts receivable`, not to a sales account: the sale was already counted when you issued the invoice. Recording it as sales again would count it twice.

## The quick way

1. Open the invoice with `View`.
2. Click `Copy to` → `New Receipt`.
3. Manager fills in the customer, the account, the invoice and the balance due. Set the `Date`, choose the account in `Received in`, and change the amount if it is a part payment.
4. Click `Create`.

## The long way

On a new receipt:

1. `Paid by`: `Customer`, and choose the customer.
2. On the line, `Account`: `Accounts receivable`.
3. Two more fields appear. `Customer`: choose them. `Invoice`: choose the invoice, or leave it showing `Automatic`.
4. Enter the amount.

## What it does to your accounts

| Account | Debit | Credit |
|---|--:|--:|
| Cash & cash equivalents (the bank account) | 1,100.00 | |
| Accounts receivable (the customer) | | 1,100.00 |

Profit is not affected.

## Part payments

Enter the amount actually received. The invoice stays `Coming due` or `Overdue` with a smaller `Balance due`. Record the next payment the same way.

## One payment for several invoices

Either:

- add a line for each invoice, each with `Accounts receivable`, the customer, the invoice and the amount for that invoice; or
- use one line, leave `Invoice` on `Automatic`, and let Manager spread the money.

From a `Customer Statements (Unpaid Invoices)` report, `Copy to` → `New Receipt` creates a receipt with one line for each unpaid invoice.

## Automatic matching

When money is credited to a customer without naming an invoice, Manager applies it for you:

1. It takes the customer's unpaid invoices in order of **due date**, earliest first. Invoices due on the same day go in order of reference.
2. It pays off the first, then carries what is left to the next.
3. Anything left over when all invoices are paid stays on the customer's account as a credit, and is used by their next invoice.

Naming an invoice on the line overrides this for that amount.

Try it. The customer below has three unpaid invoices. Enter an amount received and see where it goes.

<div data-widget="allocation"></div>

The same matching applies to credit notes with no invoice chosen, and on the purchases side to payments you make to suppliers.

::: tip When to name the invoice
Leave it automatic when the customer simply pays what they owe, oldest first. Name the invoice when the customer tells you which one they are paying, especially if they are disputing an older one.
:::

## Deposits and payments in advance

A customer pays before you have invoiced.

1. Record the receipt to `Accounts receivable` → the customer. There is no invoice to choose.
2. The customer's `Status` becomes `Overpaid` and their balance is negative: you owe them goods or their money back.
3. When you issue the invoice, the deposit is applied to it automatically.

## Overpayments

If a customer pays more than they owe, record what you received. The extra stays as a credit on their account. Either leave it for the next invoice or [refund it](/sales/credit-notes/).

## Payment by something other than money

| Situation | How to record it |
|---|---|
| The customer returned goods or you agreed a reduction | A [credit note](/sales/credit-notes/) |
| The customer withheld tax from the payment | [Withholding tax](/tax/withholding-tax/) |
| You owe the same party money as a supplier and agree to offset | A journal entry: debit `Accounts payable` → supplier, credit `Accounts receivable` → customer |
| The debt will never be paid | Write it off: see [Journal entries](/accountants/journal-entries/) |
| The bank took a fee out of the payment | Two lines on the receipt: `Accounts receivable` for the full invoice amount, and a negative line to a bank charges expense account for the fee |

## Payments that arrive in a bank import

When you import a bank statement, a customer's payment arrives as an uncategorized receipt. Categorize it to `Accounts receivable` → the customer. A [bank rule](/banking/bank-rules/) can do this for customers who pay regularly.

## Check who has paid

- `Sales Invoices` tab: sort by `Status` or `Days overdue`.
- `Customers` tab: the `Accounts receivable` column.
- `Reports` → `Aged Receivables`.
