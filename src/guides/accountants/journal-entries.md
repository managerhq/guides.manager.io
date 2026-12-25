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
| `Tax Code` | Only if the line should appear in tax reports |
| `Project`, `Division` | If you use them and the account allows them |

Click `Add line` for more lines. An entry needs at least two.

**Debits must equal credits.** Manager shows the difference while you work. In the list, a `Status` column shows `Balanced` or `Unbalanced`. Any difference in an unbalanced entry is posted to `Suspense` so that the books as a whole still balance.

Options below the lines:

- `Column` → `Item`, `Description`, `Qty`: extra columns, for entries that move inventory items.
- `For tax purposes, this is`: whether lines with a tax code count as sales or purchases in tax reports.
- `Cash transaction for cash flow statement purposes`: tick if the entry stands for a cash movement.

## Worked examples

Amounts are examples. Account names other than Manager's built-in ones are accounts you would create.

### Accrue an expense

Electricity used in December, 400, will be billed in January.

| Account | Debit | Credit |
|---|--:|--:|
| Electricity | 400.00 | |
| Accrued expenses | | 400.00 |

Dated 31 December. When the bill arrives in January, enter the purchase invoice against `Accrued expenses` instead of `Electricity`.

### Record a prepayment

On 1 October you paid 1,200 for a year's insurance and recorded the payment against `Prepaid expenses`. At 31 December, three months are used up.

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

The invoice then shows as paid. If tax was charged on the invoice and your rules allow you to reclaim it, issue a credit note instead, so the tax is reversed too. See [Credit notes and refunds](/sales/credit-notes/).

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

Paying it later is a payment against `Dividends payable`.

## Recurring journal entries

For an entry you make every month, such as releasing a prepayment, set up a recurring journal entry under `Settings` → `Recurring Transactions`. See [Recurring transactions](/customize/recurring-transactions/).

## Reversing an entry

Manager has no "reverse" button. To reverse an accrual next period, open the entry with `View`, click `Clone`, change the date, and swap the debit and credit amounts.
