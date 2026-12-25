---
title: Tax reports and paying tax
navTitle: Tax reports
description: Get the figures for your tax return, check them, and record the payment to the tax authority.
order: 3
---
At the end of each tax period you need two things: the figures to put on the return, and a record of the payment or refund.

## The reports

They are on the `Reports` tab under the heading `Tax Codes`, once you have a tax code.

| Report | Shows | Use it for |
|---|---|---|
| `Tax Summary` | For each tax code: tax collected on sales, tax paid on purchases, and the net amount | The main figures for the return |
| `Tax Audit` | For each tax code: net sales and purchases and the tax, with drill-down to every transaction | Checking the figures and answering questions about them |
| `Tax Totals` | For each tax code and component: total before tax, tax, total including tax | Returns that ask for taxable turnover |
| `Tax Transactions` | Every taxed line in the period | A full listing, for review or export |
| `Tax Reconciliation` | The tax accounts: opening balance, tax arising from tax codes, payments and refunds, closing balance | Proving that the balance sheet agrees with your returns |
| `Taxable Sales per Customer` | Taxable sales grouped by customer | Returns that list customers |
| `Taxable Purchases per Supplier` | Taxable purchases grouped by supplier | Returns that list suppliers |

## Create a report

1. Click the report name, then `New Report`.
2. Enter the period in `From` and `To`.
3. Choose the `Accounting method`:
   - `Accrual basis`: tax counts on the invoice date.
   - `Cash basis`: tax counts when the invoice is paid, in proportion to how much is paid.
4. Click `Create`.

Reports are saved. Next period, open last period's report, click `Clone` and change the dates.

## Check before you file

1. **Clear the `Suspense` account** and categorize all imported bank transactions. Anything uncategorized has no tax code.
2. **Open `Tax Audit`** and scan each code's transactions. Look for purchases with a sales-type code, and large or unfamiliar amounts.
3. **Look for missing codes.** Click an income account's balance on `Summary` and check that every line that should carry tax does.
4. **Reconcile.** In `Tax Reconciliation` the closing balance of `Tax payable` should be the amount you are about to pay, plus anything unpaid from earlier periods.

## Record the payment

When you pay the tax authority:

1. `Payments` → `New Payment`.
2. `Paid from`: your bank account. `Payee`: `Other`, the tax authority.
3. Line: `Account` `Tax payable`. Amount: what you paid. **No tax code.**

| Account | Debit | Credit |
|---|--:|--:|
| Tax payable | 1,850.00 | |
| Cash & cash equivalents | | 1,850.00 |

A refund from the tax authority is a receipt to `Tax payable` in the same way.

After the payment, `Tax payable` should show only tax arising since the end of the period you paid for.

## Rounding and adjustments

Returns are often rounded to whole units. If you pay 1,850 and the books say 1,850.37, the 0.37 stays in `Tax payable`. Clear it with a small journal entry to an expense or income account.

Penalties and interest charged by the tax authority are not tax: record them to an expense account, not to `Tax payable`.

## Lock the period

After filing, set the [lock date](/accountants/lock-date/) to the last day of the period, so the figures you reported cannot change.

## Country-specific returns

Some countries' returns have boxes that do not map one to one onto tax codes. Check `Extensions` on the top bar for your country: several provide a worksheet or return in the official layout. See [Extensions](/customize/extensions/).
