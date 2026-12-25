---
title: Withholding tax
description: When customers must keep back part of what they owe you and pay it to the government, or you must do the same to suppliers.
order: 4
---
In some countries the payer of an invoice must hold back a percentage and pay it to the tax authority on the supplier's behalf. The supplier receives less cash and gets a certificate to claim the tax as a credit.

This is different from sales tax, VAT or GST, which are handled with [tax codes](/tax/tax-codes/). If withholding tax does not exist where you are, skip this page.

Manager handles both directions.

| Direction | Who withholds | Setting |
|---|---|---|
| Receivable | Your customers withhold from what they pay you | `Withholding tax receivable` |
| Payable | You withhold from what you pay suppliers | `Withholding tax payable` |

## Switch it on

Go to `Settings` → `Withholding tax` and tick one or both.

## When customers withhold from you

### On the invoice

On a sales invoice tick `Withholding tax` and enter a `Rate` in per cent, or an `Amount`.

The invoice total is unchanged. The withheld part is taken out of what the customer owes you and moved to a separate balance, also per customer: `Withholding tax receivable`.

::: example
Invoice for 1,000. The customer must withhold 10%.

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable (customer) | 900.00 | |
| Withholding tax receivable (customer) | 100.00 | |
| Sales | | 1,000.00 |

The customer pays you 900 and the invoice is paid in full.
:::

The `Customers` tab has a `Withholding tax receivable` column showing what each customer has withheld and not yet certified.

### When the certificate arrives

The customer gives you a certificate proving they paid the 100 to the tax authority.

1. Switch on the `Withholding Tax Receipts` tab with `Customize`.
2. Click `New Withholding Tax Receipt`. Enter the `Date`, `Customer`, `Amount` and a `Description`, such as the certificate number.

| Account | Debit | Credit |
|---|--:|--:|
| Withholding tax | 100.00 | |
| Withholding tax receivable (customer) | | 100.00 |

`Withholding tax` is an asset: tax already paid on your behalf, which you can set against your own tax bill. When you use it on your tax return, clear it with a journal entry against the tax expense or liability it offsets. Your accountant will tell you which.

## When you withhold from suppliers

### On the purchase invoice

Tick `Withholding tax` on the purchase invoice and enter the rate or amount.

::: example
A supplier's invoice for 2,000. You must withhold 5%.

| Account | Debit | Credit |
|---|--:|--:|
| Consulting fees | 2,000.00 | |
| Accounts payable (supplier) | | 1,900.00 |
| Withholding tax payable (supplier) | | 100.00 |

You pay the supplier 1,900.
:::

The `Suppliers` tab has a `Withholding tax payable` column.

### Paying it to the tax authority

Record a payment with the account `Withholding tax payable` and the supplier on the line.

## Things to check locally

Rates, which payments are covered, whether the percentage applies before or after sales tax, and what certificates look like all depend on your country. Ask your accountant or tax authority, and enter an `Amount` instead of a `Rate` when the calculation is not a simple percentage of the invoice.
