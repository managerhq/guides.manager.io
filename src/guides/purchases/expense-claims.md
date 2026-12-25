---
title: Expense claims
description: Record business costs that someone paid with their own money, and pay them back.
order: 6
---
An employee buys printer paper with their own card. The owner pays for a business lunch in cash from their wallet. The business did not pay, so there is no payment to record, but there is an expense, and the business now owes that person.

An expense claim records both.

Switch on `Expense Claims` with `Customize`.

## Who can be the payer

| Payer | Set up at | The business then owes them through |
|---|---|---|
| An employee | `Employees` tab | `Employee clearing account` |
| An owner | `Capital Accounts` tab | Their capital account |
| Anyone else | `Settings` → `Expense Claim Payers` | `Expense claims` |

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

## Expense claim or payment?

| Who paid | Use |
|---|---|
| The business, from its bank account, card or till | A payment |
| A person, from their own money | An expense claim |
| A supplier on credit | A purchase invoice |

`Reports` → `Expense Claims Summary` totals claims by payer.
