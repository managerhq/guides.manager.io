---
title: Payslips
description: Set up payslip items, create a payslip, pay the employee, and pay over what you deducted. With a worked example.
order: 2
---
A payslip states what an employee earned in a pay period, what was taken off, and what they receive. In your books it records the wage cost and what you owe to the employee, the tax authority and others.

A payslip does not move money. Paying the employee is a separate step.

::: note Manager does not calculate tax
Manager does not know your country's income tax tables or social security rates. You work out the deductions, or use a calculator from your tax authority, and enter the amounts. Check `Extensions` on the top bar: some countries have a payroll add-on.
:::

## 1. Set up payslip items

Payslip items are the building blocks: the kinds of earnings, deductions and contributions that appear on your payslips. Set them up once at `Settings` → `Payslip Items`.

| Kind | What it is | Examples | You choose |
|---|---|---|---|
| Earnings | What the employee earns | Salary, hourly wages, overtime, bonus, commission | An expense account, such as "Wages" |
| Deductions | Taken out of the employee's pay | Income tax withheld, employee pension contribution, loan repayment | Usually a liability account, such as "Payroll tax payable" |
| Contributions | Paid by you on top of the employee's pay | Employer pension contribution, employer social security | An expense account and a liability account |

Create the accounts first in your [chart of accounts](/accountants/chart-of-accounts/). Typical ones:

- Expenses: "Wages and salaries", "Employer pension contributions"
- Liabilities: "Payroll tax payable", "Pension payable"

An item with no account sends its amounts to `Suspense`.

Some things that help when you decide on items and accounts:

- **Items are what the employee sees. Accounts are what you see.** Several items can share one account. "Regular wages", "Holiday pay" and "Overtime" can all go to "Wages and salaries", or each to its own account if you want them apart on the profit and loss statement. Check whether your tax authority asks for some kinds of pay to be reported separately.
- **Choose a deduction's account by asking who gets the money.** Tax goes to the tax authority and union fees to the union, so those are liability accounts. A deduction that the business itself keeps, such as the repayment of a staff loan, goes to the asset account that holds the loan. See [Advances and loans to staff](/payroll/employees/#advances-and-loans-to-staff).
- **A contribution is both a cost and a debt.** You pay it on top of the employee's pay, so it is an expense. You have not paid it over yet, so it is also a liability. That is why a contribution item has two accounts. The employer's and the employee's pension contributions can share one liability account, since both go to the same fund.
- **Old items.** Tick `Inactive` on an item you no longer use. It stays on past payslips.

## 2. Create a payslip

Switch on `Payslips` with `Customize`. Click `New Payslip`.

| Field | What to enter |
|---|---|
| `Date` | The pay date, or the last day of the pay period |
| `Reference` | Optional |
| `Employee` | Who it is for |
| `Description` | For example "Wages for March" |
| `Earnings` lines | `Item`, optional `Description`, `Units` and rate (for example hours × hourly rate; for a salary, 1 × the amount) |
| `Deductions` lines | `Item`, `Amount` |
| `Contributions` lines | `Item`, `Amount` |
| `Show totals for the period` | Prints year-to-date totals on the payslip. Enter the date the totals start from |

Click `Create`. The payslip shows `Gross pay`, `Deduction`, `Net pay` and `Contribution`.

- **Gross pay** = total earnings
- **Net pay** = gross pay − deductions. This is what the employee receives.
- **Contributions** do not change net pay.

## 3. Worked example

Maria earns 3,000 a month. You withhold 450 of income tax and 150 for her pension. You contribute 240 to her pension on top.

| | Amount |
|---|--:|
| Earnings: Salary | 3,000.00 |
| Deduction: Income tax | 450.00 |
| Deduction: Pension (employee) | 150.00 |
| **Net pay** | **2,400.00** |
| Contribution: Pension (employer) | 240.00 |

What the payslip does to your accounts:

| Account | Debit | Credit |
|---|--:|--:|
| Wages and salaries | 3,000.00 | |
| Employer pension contributions | 240.00 | |
| Payroll tax payable | | 450.00 |
| Pension payable | | 390.00 |
| Employee clearing account (Maria) | | 2,400.00 |

Your wage cost for the month is 3,240. You owe Maria 2,400, the tax authority 450 and the pension fund 390.

## 4. Pay the employee

There are three ways to start the payment. All of them end in the same posting.

| Situation | Do this |
|---|---|
| One payslip for one employee | Open the payslip and click `Copy to` → `New Payment`. The line is filled in with `Employee clearing account`, the employee and the net pay. Choose the bank account in `Paid from` |
| Everyone at once, on pay day | On the `Employees` tab open `Amount to pay` and click `New Payment`. The payment has one line for each employee you owe, with the amount owed. In `Payee`, enter something like "Payroll" |
| By hand | `Payments` → `New Payment`. `Paid from`: your bank account. Line: `Account` `Employee clearing account`, then the employee. Amount: what you are paying |

If you owe an employee for more than one payslip, or for expense claims as well, pay their whole balance in one line. Click the balance on the `Employees` tab to see what it is made of.

Recording a payment does not send any money. Make the bank transfers, write the cheques or fill the pay envelopes as well.

| Account | Debit | Credit |
|---|--:|--:|
| Employee clearing account (Maria) | 2,400.00 | |
| Cash & cash equivalents | | 2,400.00 |

Maria's balance is back to zero.

::: warning Do not record wages paid as an expense
The expense was recorded by the payslip. If the payment also goes to "Wages", your wage cost is doubled and `Employee clearing account` keeps growing. Payments to staff go to `Employee clearing account`.
:::

## 5. Pay over the deductions

When you pay the tax authority, record a payment to "Payroll tax payable". When you pay the pension fund, record a payment to "Pension payable". Those accounts should return to zero after each payment.

## Payslips that repeat

For salaried staff whose payslip is the same each month, set up a recurring payslip at `Settings` → `Recurring Transactions`. See [Recurring transactions](/customize/recurring-transactions/).

## Sending payslips

From a payslip's view screen use `Print`, `PDF` or `Email`. To print a whole pay run at once, use `Batch View` on the `Payslips` tab.

## Projects and divisions

Earnings lines can carry a `Project` and a `Division`, so wage cost can be charged to a job or a department.

## Common questions

**An employee was paid the wrong amount.** Edit the payslip. Their balance shows the difference, which you settle with the next payment.

**Holiday pay, sick pay, allowances.** Create an earnings item for each kind you want to see separately on payslips and in `Payslip Summary`.

**Benefits that are taxed but not paid in cash.** Add them as an earnings item and take the same amount off with a deduction item, so net pay is unchanged while the totals for tax are right.

**Contractors.** A contractor who invoices you is a supplier, not an employee.
