---
title: Set up for real
navTitle: Setup checklist
description: A checklist for setting up a real business in Manager, in the order that causes the least rework.
order: 6
---
Work through this list once. Most steps take a minute. Each links to the guide that explains it.

## Before you enter anything

| Step | Where | Guide |
|---|---|---|
| Enter the business name, address and logo | `Settings` → `Business Details` | [Install and create a business](/start/install/) |
| Set the base currency | `Settings` → `Currencies` → `Base Currency` | [Set up currencies](/currencies/setup/) |
| Set date and number formats | `Settings` → `Date & Number Format` | |
| Switch on the tabs you need | `Customize` | [Choose your tabs](/start/tabs/) |
| Install your country's tax setup, if one exists | `Extensions` on the top bar | [Extensions](/customize/extensions/) |

## Build the framework

| Step | Where | Guide |
|---|---|---|
| Create income and expense accounts | `Settings` → `Chart of Accounts` | [Chart of accounts](/accountants/chart-of-accounts/) |
| Create tax codes, if you charge or claim tax | `Settings` → `Tax Codes` | [Tax codes](/tax/tax-codes/) |
| Add bank and cash accounts | `Bank and Cash Accounts` | [Bank and cash accounts](/banking/bank-accounts/) |
| Add the owners | `Capital Accounts` | [Capital accounts](/assets/capital-accounts/) |
| Add customers and suppliers | `Customers`, `Suppliers` | [Customers](/sales/customers/), [Suppliers](/purchases/suppliers/) |
| Add inventory items, if you hold stock | `Inventory Items` | [Inventory basics](/inventory/basics/) |
| Add employees and payslip items, if you have staff | `Employees`, `Settings` → `Payslip Items` | [Employees](/payroll/employees/) |
| Add fixed assets | `Fixed Assets` | [Fixed assets](/assets/fixed-assets/) |

## Bring in your opening position

Skip this if the business is brand new.

Choose a start date, usually the first day of a financial year or of a month. Then enter what the business had and owed on the day before.

| Step | Where |
|---|---|
| Bank balances | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Unpaid customer invoices | Enter each one in `Sales Invoices` with its original date |
| Unpaid supplier invoices | Enter each one in `Purchase Invoices` with its original date |
| Stock quantities and cost | `Settings` → `Starting Balances` → `Inventory Items` |
| Fixed assets: cost and depreciation so far | `Settings` → `Starting Balances` → `Fixed Assets` |
| Loans, owners' balances and other balance sheet accounts | `Settings` → `Starting Balances` |

Full instructions are in [Starting balances](/accountants/starting-balances/).

## Make documents look right

| Step | Where | Guide |
|---|---|---|
| Turn on automatic invoice numbers and default payment terms | `Form Defaults` on the `Sales Invoices` tab | [Lists and bulk tools](/customize/lists-and-bulk-tools/) |
| Add payment instructions to invoices | `Settings` → `Footers` | [Themes and footers](/customize/themes-and-footers/) |
| Set up email | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Protect your work

| Step | Guide |
|---|---|
| Make a backup, and decide how often you will make one | [Back up and restore](/admin/backup/) |
| On the server or cloud edition, add users and set what each may do | [Users and permissions](/admin/users-and-permissions/) |

## Check it

Open the `Summary` tab.

- Does `Cash & cash equivalents` equal the total of your real bank balances on the start date, plus or minus what you have entered since?
- Do `Accounts receivable` and `Accounts payable` match what customers owe you and what you owe suppliers?
- Is there a `Suspense` line? If so, click it and fix what is in it. See [The Suspense account](/accountants/suspense/).
