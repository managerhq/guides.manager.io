---
title: Paying suppliers
description: Record payment of supplier invoices, part payments, payments in advance and offsetting.
order: 3
---
When you pay a supplier's invoice, you record a payment to `Accounts payable`. The expense was counted when you entered the purchase invoice, so the payment must not go to an expense account again.

## The quick way

1. Open the purchase invoice with `View`.
2. Click `Copy to` → `New Payment`.
3. Manager fills in the supplier, the account, the invoice and the balance due. Set the `Date` and choose the account in `Paid from`.
4. Click `Create`.

## The long way

On a new payment:

1. `Payee`: `Supplier`, and choose the supplier.
2. On the line, `Account`: `Accounts payable`. Then choose the `Supplier`, and the `Invoice` or leave it on `Automatic`.
3. Enter the amount.

## What it does

| Account | Debit | Credit |
|---|--:|--:|
| Accounts payable (the supplier) | 550.00 | |
| Cash & cash equivalents (the bank account) | | 550.00 |

## Several invoices in one payment

Add a line per invoice, or use one line with `Invoice` on `Automatic`. Automatic matching works as it does for customers: the money goes to the supplier's unpaid invoices in order of due date. See [Getting paid](/sales/getting-paid/) for the rule and an example you can try.

## Part payments

Enter what you paid. The invoice keeps a `Balance due` for the rest.

## Paying in advance

Some suppliers want a deposit before they deliver.

1. Record a payment to `Accounts payable` → the supplier, with no invoice.
2. The supplier's status becomes `Overpaid`: they owe you goods or the money.
3. When their invoice arrives and you enter it, the deposit is applied to it automatically.

## A supplier gives you a credit

If the supplier reduces what you owe, enter a [debit note](/purchases/debit-notes/). If they send money back, record a receipt from the supplier to `Accounts payable`.

## Offsetting against a customer balance

When the same party is both customer and supplier and you agree to net the two balances, use a journal entry:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts payable → the supplier | 300.00 | |
| Accounts receivable → the customer | | 300.00 |

## Planning what to pay

`Reports` → `Aged Payables` shows unpaid invoices by age. On the `Purchase Invoices` tab, sort by `Due date` or `Days overdue`.

## Payments that arrive in a bank import

If you pay from online banking and import the statement, the payment arrives uncategorized. Categorize it to `Accounts payable` → the supplier. A [bank rule](/banking/bank-rules/) can do it for suppliers you pay regularly.
