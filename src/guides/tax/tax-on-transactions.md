---
title: Tax on transactions
description: Putting a tax code on a line, tax inclusive and tax exclusive amounts, and where the checkbox differs between documents.
order: 2
widgets: [tax]
---
Once you have at least one [tax code](/tax/tax-codes/), a `Tax Code` column appears on the lines of your transactions. Choose a code on a line and Manager calculates the tax for that line.

## Inclusive or exclusive

A price can be quoted **before** tax ("100 plus tax") or **including** tax ("110 including tax"). You tell Manager which kind of number you are typing.

<div data-widget="tax"></div>

The calculation, for an amount of 110 at 10%:

| You type | Meaning | Tax | Net | Total |
|---|---|--:|--:|--:|
| 110, tax exclusive | 110 before tax | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, tax inclusive | 110 including tax | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Tax is calculated and rounded on each line.

## The checkbox is different on different documents

This catches people out.

| Document | Amounts are treated as | To change it, tick |
|---|---|---|
| Sales quotes, orders and invoices; credit notes | Tax **exclusive** | `Amounts are tax inclusive` |
| Purchase quotes, orders and invoices; debit notes | Tax **exclusive** | `Amounts are tax inclusive` |
| Expense claims | Tax **exclusive** | `Amounts are tax inclusive` |
| Receipts and payments | Tax **inclusive** | `Amounts are tax exclusive` |
| Journal entries | Tax **inclusive**, always | – |

The reasoning: an invoice is usually built up from prices before tax. A receipt or payment starts from the amount that actually moved in the bank, which includes tax.

If you always work one way, set the checkbox in `Form Defaults` for that tab.

::: warning Item prices are not converted
A sales price or purchase price saved on an inventory or non-inventory item is filled in as it is. Ticking or clearing the checkbox does not recalculate it. Decide whether your item prices include tax, and set the checkbox to match.
:::

## What gets posted

The net amount goes to the account on the line. The tax goes to the tax code's account, normally `Tax payable`.

A sale of 100 plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 110.00 | |
| Sales | | 100.00 |
| Tax payable | | 10.00 |

A purchase of 100 plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Repairs | 100.00 | |
| Tax payable | 10.00 | |
| Accounts payable | | 110.00 |

After both, `Tax payable` is zero: you collected 10 and paid 10.

## Lines where you should not use a tax code

- **Paying an invoice.** A receipt or payment line to `Accounts receivable` or `Accounts payable` has no tax code. The tax was dealt with on the invoice.
- **Money that is not a sale or purchase:** transfers, loans, owner's money, wages.
- **Paying the tax authority.** That is a payment to `Tax payable` with no tax code.
- **Purchases where you cannot claim the tax.** Enter the full amount with no tax code, so the tax becomes part of the cost.

## Partly private expenses

When part of a purchase is for the owner's private use, the tax on that part usually cannot be claimed. Split the purchase into two lines: the business share with the tax code, and the private share, including its tax, with no tax code and posted to the owner.

::: example Fuel for 110 including 10% tax, half of it private
Entered on a payment, where amounts include tax:

| Line | Account | Amount | Tax code |
|---|---|--:|---|
| Business share | Motor vehicle expenses | 55.00 | GST 10% |
| Private share | The owner's capital account, as drawings | 55.00 | None |

| Account | Debit | Credit |
|---|--:|--:|
| Motor vehicle expenses | 50.00 | |
| Tax payable | 5.00 | |
| Capital Accounts (owner) | 55.00 | |
| Cash & cash equivalents | | 110.00 |

Only 5 of the 10 tax is claimed, and tax reports show a purchase of 50.
:::

The same split works on a purchase invoice or an expense claim. Ask your accountant what share is allowed.

## Tax on journal entries

If a journal entry line should appear in tax reports, give it a tax code. The amount is treated as including tax, and Manager splits the tax out. Use `For tax purposes, this is` to say whether it counts as a sale or a purchase.

## Mixed rates on one document

Each line has its own tax code, so one invoice can mix standard-rated, reduced-rated and zero-rated lines.

## The tax column on printed documents

Tick `Show tax amount column` on a document to print the tax for each line. Totals for each tax code are printed at the bottom.

## Cash basis tax

If you report tax when you are paid, not when you invoice, you still enter everything the same way. Choose `Cash basis` as the `Accounting method` on the tax reports. See [Tax reports](/tax/tax-reports/).
