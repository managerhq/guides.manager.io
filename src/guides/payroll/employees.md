---
title: Employees
description: Add the people you pay, and understand the balance Manager keeps for each one.
order: 1
---
The `Employees` tab holds the people on your payroll. For each one Manager keeps a running balance: what the business owes them, or what they owe the business.

Switch on `Employees` with `Customize`.

## Add an employee

Open `Employees`, click `New Employee`, fill in the form and click `Create`.

| Field | What it does |
|---|---|
| `Name` | Printed on payslips |
| `Code` | Optional: an employee number |
| `Address` | Printed on payslips |
| `Email` | Used when you email payslips |
| `Currency` | If the employee is paid in a foreign currency |
| `Division` | If you use divisions |
| `Control account` | If you created custom control accounts for employees |
| `Inactive` | Hides someone who has left. Their history stays |

## The employee's balance

Each employee's balance lives in an account called `Employee clearing account`, which appears on your balance sheet under liabilities.

| What happens | Effect on the balance |
|---|---|
| You issue a payslip | Goes up by the net pay: you owe them |
| You pay their wages | Goes down |
| They claim expenses they paid for | Goes up |
| You give them an advance | Goes down, possibly below zero: they owe you |

The list shows the balance and a status:

| `Status` | Meaning |
|---|---|
| `Paid` | Balance is zero |
| `Unpaid` | You owe the employee |
| `Paid in advance` | The employee owes you, or has been paid ahead of a payslip |

Click a balance to see the payslips and payments behind it.

The `Amount to pay` button lists every employee you owe money to, which is handy on pay day.

## The usual routine

1. **Create a payslip** for each employee for the pay period. This records the wage cost and what you owe. See [Payslips](/payroll/payslips/).
2. **Pay** each employee. Record a payment with `Employee clearing account` and the employee on the line.
3. **Pay the tax authority** and pension funds the amounts you deducted.

## Advances and loans to staff

To give an advance, record a payment to `Employee clearing account` → the employee. Their status becomes `Paid in advance`. The next payslip reduces it.

For a longer loan repaid over many months, you may prefer a separate custom control account for employees called, for example, "Staff loans", so loans are not mixed with wages owed. See [Control accounts](/accountants/control-accounts/).

## Reports

| Report | Shows |
|---|---|
| `Employee Summary` | Payslip totals for each employee over a period |
| `Employee Statements (Transactions)` | Every payslip and payment for an employee |
| `Payslip Summary` | Totals of each payslip item over a period |
| `Payslip Totals per Item and Employee` | The same broken down by employee |
