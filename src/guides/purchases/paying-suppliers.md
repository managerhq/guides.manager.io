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

To pay everything you owe one supplier, with each invoice named: open `Reports` → `Supplier Statements (Unpaid Invoices)`, view the supplier's statement and click `Copy to` → `New Payment`. The payment has one line for each unpaid invoice. Remove the lines you are not paying, choose the account in `Paid from` and click `Create`.

## Part payments

Enter what you paid. The invoice keeps a `Balance due` for the rest.

## Paying in advance

Some suppliers want a deposit before they deliver.

1. Record a payment to `Accounts payable` → the supplier, with no invoice.
2. The supplier's status becomes `Overpaid`: they owe you goods or the money.
3. When their invoice arrives and you enter it, the deposit is applied to it automatically.

On the deposit:

- Do not choose an `Item`, even if the deposit is for stock. Nothing has been bought yet. The goods are recorded by the purchase invoice.
- Leave `Tax Code` empty unless your tax rules treat the deposit itself as taxable. Ask your accountant if you are not sure.

The same treatment suits a hotel deposit, a prepayment to a utility, or a tenant's bond paid to a landlord, as long as the supplier will invoice you later. The deposit is only used up by a purchase invoice. A plain payment to an expense account leaves it sitting there.

## Early payment discounts

A supplier offers 5% off if you pay within 10 days. You take it. The discount is a reduction in price, and Manager needs to be told about it, or the invoice stays 5% unpaid.

A bill for 300.00 plus 10% tax is 330.00. You pay 313.50. The discount is 16.50.

**With a debit note.** Enter a [debit note](/purchases/debit-notes/) for the supplier, with the invoice chosen in `Purchase Invoice`:

- Line: the same expense account as the invoice, or an account of its own such as "Discounts received" if you want to see how much you save. `Unit price` 16.50, the same `Tax Code`, and `Amounts are tax inclusive` ticked.

The invoice's balance drops to 313.50. Pay that.

| Account | Debit | Credit |
|---|--:|--:|
| Accounts payable (the supplier) | 16.50 | |
| The expense account | | 15.00 |
| Tax payable | | 1.50 |

**Without a debit note.** Put the discount on the payment itself, as a second line with a negative amount:

| Line | Account | Tax Code | Amount |
|---|---|---|--:|
| 1 | `Accounts payable` → the supplier → the invoice | | 330.00 |
| 2 | The expense account | 10% | −16.50 |

The payment totals 313.50, the invoice is paid in full, and the postings are the same.

If the invoice had lines at different tax rates, use one discount line per rate.

::: warning Does the discount reduce the tax?
In most places an early payment discount lowers the price, so it lowers the tax you can claim too, as above. In some it does not. Then leave the tax code off the discount line. Check your local rule.
:::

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
