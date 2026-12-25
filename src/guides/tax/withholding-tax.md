---
title: Withholding tax
description: When customers must keep back part of what they owe you and pay it to the government, or you must do the same to suppliers.
order: 4
---
In some countries the payer of an invoice must hold back a percentage and pay it to the tax authority on the supplier's behalf. The supplier receives less cash and gets a certificate to claim the tax as a credit.

This is different from sales tax, VAT or GST, which are handled with [tax codes](/tax/tax-codes/). If withholding tax does not exist where you are, skip this page.

It is also different from tax deducted from employees' pay, which is a deduction on the [payslip](/payroll/payslips/).

Manager handles both directions.

| Direction | Who withholds | Setting |
|---|---|---|
| Receivable | Your customers withhold from what they pay you | `Withholding tax receivable` |
| Payable | You withhold from what you pay suppliers | `Withholding tax payable` |

## Switch it on

Go to `Settings` → `Withholding tax` and tick one or both. Each adds its balance sheet account and a `Withholding tax` checkbox on invoices.

Withholding tax is recorded on invoices only. A receipt or payment has no such checkbox, so a sale that involves withholding must be entered as a sales invoice, even if it is paid on the spot.

## When customers withhold from you

### On the invoice

On a sales invoice tick `Withholding tax` and enter a `Rate` in per cent, or an `Amount`.

A `Rate` is applied to the invoice total, including any sales tax, VAT or GST on it. If your rule is different, for example a percentage of the amount before tax, or different rates for different lines, work the figure out yourself and enter it as an `Amount`.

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

A [credit note](/sales/credit-notes/) has the same `Withholding tax` checkbox. Use it when you credit an invoice that had tax withheld, so the withheld amount is reduced as well.

### When the certificate arrives

The customer gives you a certificate proving they paid the 100 to the tax authority.

The quickest way is from the `Customers` tab: click the customer's figure in the `Withholding tax receivable` column, then `New Receipt`. The customer is filled in. Enter the `Date`, the `Amount` and a `Description`, such as the certificate number.

Or switch on the `Withholding Tax Receipts` tab with `Customize` and click `New Withholding Tax Receipt`. The tab lists all the certificates you have recorded.

| Account | Debit | Credit |
|---|--:|--:|
| Withholding tax | 100.00 | |
| Withholding tax receivable (customer) | | 100.00 |

`Withholding tax` is an asset: tax already paid on your behalf, which you can set against your own tax bill. The account appears once you have recorded your first withholding tax receipt.

### When you use the credit on your tax return

Claiming the credit happens on the tax return, not in Manager. Afterwards, clear the amount you claimed with a [journal entry](/accountants/journal-entries/) that credits `Withholding tax`. What to debit depends on whose tax it paid:

| The tax is | Debit |
|---|---|
| A tax of the business, such as company income tax | The tax expense or tax liability account it reduces |
| The owner's personal income tax, as for a sole trader or partnership | The owner's capital account, as drawings |

| Account | Debit | Credit |
|---|--:|--:|
| Income tax expense | 100.00 | |
| Withholding tax | | 100.00 |

Your accountant will tell you which applies.

## When you withhold from suppliers

### On the purchase invoice

Enter the purchase invoice at its full cost, with its usual accounts and tax codes. Then tick `Withholding tax` and enter the rate or amount. Withholding is not an expense of yours: the expense stays at the full amount, and only what you owe the supplier goes down.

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

On the `Suppliers` tab, click the supplier's figure in the `Withholding tax payable` column, then `New Payment`. The payment opens with a line for `Withholding tax payable`, the supplier and the amount owing already filled in. Choose the bank account and save.

You can also start from `Payments`: on the line choose the account `Withholding tax payable`, then the supplier.

| Account | Debit | Credit |
|---|--:|--:|
| Withholding tax payable (supplier) | 100.00 | |
| Cash & cash equivalents | | 100.00 |

This does not change what you owe the supplier. Pay them the remaining 1,900 as usual.

If you must give suppliers a certificate, or list them on a return, the screen behind each figure in the `Withholding tax payable` column lists every amount withheld and paid for that supplier.

## Things to check locally

Rates, which payments are covered, whether the percentage applies before or after sales tax, and what certificates look like all depend on your country. Ask your accountant or tax authority, and enter an `Amount` instead of a `Rate` when the calculation is not a simple percentage of the invoice.
