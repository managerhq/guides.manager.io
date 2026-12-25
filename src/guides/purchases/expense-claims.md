---
title: Expense claims
description: Record business costs that someone paid with their own money, and pay them back.
order: 6
---
An employee buys printer paper with their own card. The owner pays for a business lunch in cash from their wallet. The business did not pay, so there is no payment to record, but there is an expense, and the business now owes that person.

An expense claim records both.

Use one also for a business cost charged to a personal credit card. Do not set the personal card up as a bank account.

Expense claims work for allowances too: a rate per kilometre for using a private car, or a daily meal allowance. No shop was paid, but the business has a cost and owes the person. Describe the allowance in `Payee` or `Description`, for example "Mileage allowance", and enter the quantity and rate on the line.

Switch on `Expense Claims` with `Customize`.

## Who can be the payer

| Payer | Set up at | The business then owes them through |
|---|---|---|
| An employee | `Employees` tab | `Employee clearing account` |
| An owner | `Capital Accounts` tab | Their capital account |
| Anyone else | `Settings` → `Expense Claim Payers` | `Expense claims` |

A person can be set up in more than one of these. A partner might be added as an expense claim payer as well, to keep everyday claims out of their capital account. They then appear twice in the `Paid by` list, so give the two records names you can tell apart.

## Enter a claim

Open `Expense Claims` and click `New Expense Claim`.

| Field | What to enter |
|---|---|
| `Date` | The date on the receipt |
| `Reference` | Optional |
| `Paid by` | The person who paid |
| `Payee` | The shop or supplier the money went to |
| `Description` | Optional |
| Lines | `Account` (the expense), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Tick if the amounts on the receipt include tax, as they usually do |

Attach a photo of the receipt after saving.

If the cost will be charged on to a customer, choose `Billable expenses` as the account and then the customer. See [Billable time and expenses](/sales/billable-time/).

## What it does

A claim by an employee for 66.00 of stationery including 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Stationery | 60.00 | |
| Tax payable | 6.00 | |
| Employee clearing account (the employee) | | 66.00 |

## Pay the person back

Record a payment against the same account the claim credited:

| Payer was | Payment line |
|---|---|
| An employee | `Employee clearing account` → the employee. Or add the amount to their next wage payment: the claim is already in their balance |
| An owner | Often nothing. The claim increased what the business owes the owner, like a contribution. If you do pay it out: `Capital Accounts` → the owner |
| An expense claim payer | `Expense claims` → the payer |

A director or sole trader set up as an expense claim payer may not want the money back. Then clear the claim with a [journal entry](/accountants/journal-entries/): debit `Expense claims` → the payer, credit the director's loan account or the owner's equity account.

## Expense claim or payment?

| Who paid | Use |
|---|---|
| The business, from its bank account, card or till | A payment |
| A person, from their own money | An expense claim |
| A supplier on credit | A purchase invoice |

`Reports` → `Expense Claims Summary` shows claims, repayments and the balance owed for each expense claim payer. It does not include claims by employees, which are in each employee's balance on the `Employees` tab, or by owners, which are in their capital accounts. If you want everybody's claims in the one report, set everybody up as an expense claim payer.
