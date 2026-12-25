---
title: Journal entries
description: When to use a journal entry, when not to, how to fill in the form, and common adjustments with worked examples.
order: 5
---
A journal entry is the one place in Manager where you type debits and credits yourself. It is for adjustments that no other document covers.

## When to use one, and when not to

Use the purpose-built tab whenever there is one. It gives you numbering, statuses, statements and reports that a journal entry does not.

| Do not use a journal entry for | Use instead |
|---|---|
| Money received or paid | `Receipts`, `Payments` |
| Moving money between your accounts | `Inter Account Transfers` |
| Sales and purchases on credit | `Sales Invoices`, `Purchase Invoices` |
| Wages | `Payslips` |
| Depreciation | `Depreciation Entries` |
| Stock losses | `Inventory Write-offs` |
| Opening balances | `Settings` → `Starting Balances` |

Use a journal entry for:

- Accruals and prepayments at period end
- Correcting an amount that was put in the wrong account, when you cannot edit the original
- Allocating profit to partners' capital accounts
- Declaring a dividend
- Recording interest added to a loan
- Writing off a bad debt
- Reclassifying between balance sheet accounts

## Fill in the form

Open `Journal Entries` and click `New Journal Entry`.

| Field | What to enter |
|---|---|
| `Date` | The date the adjustment applies to |
| `Reference` | A number. Tick `Automatic reference` to have Manager number entries for you |
| `Narration` | Why the entry is being made. Write it for the person who reads it in two years |
| `Currency` | Only if the entry is in a foreign currency |

Each line has:

| Column | What to enter |
|---|---|
| `Account` | The account. Control accounts ask for the customer, supplier, employee, asset and so on |
| `Description` | Optional detail for the line |
| `Debit` or `Credit` | The amount, on one side only |
| `Tax Code` | Only if the line should appear in tax reports. See [Lines with a tax code](#lines-with-a-tax-code) |
| `Project`, `Division` | If you use them and the account allows them |

Click `Add line` for more lines. An entry needs at least two.

**Debits must equal credits.** Manager shows the difference as `Out of balance` while you work. In the list, a `Status` column shows `Balanced` or `Unbalanced`. Any difference in an unbalanced entry is posted to `Suspense` so that the books as a whole still balance.

Options below the lines:

- `Column` → `Item`, `Description`, `Qty`: extra columns, for entries that move inventory items, such as [writing on stock you find](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: whether lines with a tax code count as sales or purchases in tax reports.
- `Cash transaction for cash flow statement purposes`: tick if the entry stands for a cash movement.

### Lines with a tax code

On a journal entry, an amount with a tax code is always the amount **including** tax. Manager splits it: the net part goes to the account on the line and the tax part goes to the tax account, on the same side. Lines without a tax code post in full.

When any line has a tax code, `For tax purposes, this is` appears. Choose `sale or sale adjustment` or `purchase or purchase adjustment` so the tax lands on the right side of your tax reports.

::: example Moving a taxed expense into a fixed asset
A rack for a new truck cost 100.00 including 10% tax and was recorded as a motor vehicle expense with the tax claimed. Your accountant decides the whole 100.00, tax included, belongs in the cost of the truck and the tax cannot be claimed.

| Account | Tax Code | Debit | Credit |
|---|---|--:|--:|
| Fixed assets, at cost → the truck | | 100.00 | |
| Motor vehicle expenses | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. The truck's cost rises by 100.00. The expense falls by 90.91, which is what was posted to it in the first place, and the 9.09 of tax claimed is reversed.
:::

## Worked examples

Amounts are examples. Account names other than Manager's built-in ones are accounts you would create.

### Accrue an expense

Electricity used in December, 400, will be billed in January.

| Account | Debit | Credit |
|---|--:|--:|
| Electricity | 400.00 | |
| Accrued expenses | | 400.00 |

Dated 31 December. When the bill arrives in January, enter the purchase invoice against "Accrued expenses" instead of `Electricity`.

### Record a prepayment

On 1 October you paid 1,200 for a year's insurance and recorded the payment against "Prepaid expenses". At 31 December, three months are used up.

| Account | Debit | Credit |
|---|--:|--:|
| Insurance | 300.00 | |
| Prepaid expenses | | 300.00 |

### Write off a bad debt

A customer will never pay invoice 1042 for 950.

| Account | Debit | Credit |
|---|--:|--:|
| Bad debts | 950.00 | |
| Accounts receivable → the customer → invoice 1042 | | 950.00 |

The invoice then shows as paid. The income stays where it was first recorded, so your sales figures still show the sale, and the expense in "Bad debts" cancels it out.

A write-off is for money you cannot collect. Returned goods, price reductions and warranty refunds are [credit notes](/sales/credit-notes/), not bad debts.

**If the invoice included tax**, the entry depends on your tax rules. Ask your accountant which applies. Take an invoice of 350.00 plus 10% tax, 385.00 in all.

*The tax is still payable even though you were never paid.* Write off the full 385.00 with no tax code. The 35.00 of tax becomes part of your loss.

| Account | Debit | Credit |
|---|--:|--:|
| Bad debts | 385.00 | |
| Accounts receivable → the customer → the invoice | | 385.00 |

*The tax can be claimed back.* Enter the same amounts, put the invoice's tax code on the "Bad debts" line and set `For tax purposes, this is` to `sale or sale adjustment`. Manager posts 350.00 to "Bad debts" and takes 35.00 off `Tax payable`.

| Account | Tax Code | Debit | Credit |
|---|---|--:|--:|
| Bad debts | 10% | 385.00 | |
| Accounts receivable → the customer → the invoice | | | 385.00 |

**If the customer pays after all**, do not delete the write-off. Make the opposite entry on the day you learn of it: debit `Accounts receivable` for the customer and invoice, credit "Bad debts", with the same tax code if you used one. The invoice is unpaid again and you record the receipt against it in the usual way.

### Offset what a customer owes you against what you owe them

A business is both your customer and your supplier. They owe you 1,000 on a sales invoice and you owe them 200 on a purchase invoice. You agree to set one against the other.

| Account | Debit | Credit |
|---|--:|--:|
| Accounts payable → the supplier → the purchase invoice | 200.00 | |
| Accounts receivable → the customer → the sales invoice | | 200.00 |

The amount is the smaller of the two balances. The purchase invoice shows as paid and the sales invoice has 800 left to collect.

If several invoices are involved, leave `Invoice` on `Automatic` on both lines. Manager applies the amount to the invoices with the earliest due dates first.

A journal entry is an internal record with nothing to send to the other party, so agree the offset with them in writing. If you would rather exchange documents, issue a [credit note](/sales/credit-notes/) to them as a customer and enter a [debit note](/purchases/debit-notes/) for them as a supplier, each for the amount being offset.

### Add interest to a loan

The bank added 85 of interest to your loan balance.

| Account | Debit | Credit |
|---|--:|--:|
| Interest expense | 85.00 | |
| Bank loan | | 85.00 |

### Share profit between partners

Profit of 60,000 for the year is split equally between two partners.

| Account | Debit | Credit |
|---|--:|--:|
| Retained earnings | 60,000.00 | |
| Capital Accounts → Partner A → Share of profit | | 30,000.00 |
| Capital Accounts → Partner B → Share of profit | | 30,000.00 |

See [Capital accounts](/assets/capital-accounts/).

### Declare a dividend

| Account | Debit | Credit |
|---|--:|--:|
| Retained earnings | 10,000.00 | |
| Dividends payable | | 10,000.00 |

Paying it later is a payment against "Dividends payable".

## Recurring journal entries

For an entry you make every month, such as releasing a prepayment, set up a recurring journal entry under `Settings` → `Recurring Transactions`. See [Recurring transactions](/customize/recurring-transactions/).

## Reversing an entry

Manager has no "reverse" button. To reverse an accrual next period, open the entry with `View`, click `Clone`, change the date, and swap the debit and credit amounts.
