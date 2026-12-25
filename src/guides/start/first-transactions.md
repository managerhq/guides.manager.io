---
title: Your first transactions
description: A half-hour walkthrough. Add a bank account, record a payment and a receipt, invoice a customer, get paid, and read the result on the Summary tab.
order: 5
---
This walkthrough takes a new, empty business through the things most businesses do every week. Use a test business if you like: create one called "Practice" from the `Businesses` screen and remove it afterwards. See [Practise in a test business](/start/practice-business/).

## 1. Switch on the tabs

Click `Customize` and tick `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` and `Sales Invoices`. Click `Update`.

## 2. Add a bank account

1. Open `Bank and Cash Accounts` and click `New Bank or Cash Account`.
2. In `Name`, type what you call the account, for example "Business cheque account".
3. Click `Create`.

The account starts at zero. If your real account already has money in it, you tell Manager under `Settings` → `Starting Balances`. See [Starting balances](/accountants/starting-balances/). For this walkthrough, leave it at zero.

Look at the `Summary` tab now. A new line has appeared under `Assets`: `Cash & cash equivalents`. Manager added that account for you.

## 3. Record money the owner put in

You cannot spend from an empty account, so first record the owner's money.

1. Switch on the `Capital Accounts` tab with `Customize`, open it, click `New Capital Account`, enter the owner's name and click `Create`.
2. Open `Receipts` and click `New Receipt`.
3. Set the `Date`. Choose your bank account in `Received in`.
4. On the first line, choose `Capital Accounts` in `Account`, then choose the owner.
5. Enter 5,000 as the amount. Click `Create`.

On `Summary`, `Cash & cash equivalents` is 5,000.00 and so is `Capital Accounts` under `Equity`. Profit is still zero: the owner's money is not income.

## 4. Create an expense account and pay a bill

Manager does not come with a list of income and expense accounts. You create the ones your business needs.

1. Go to `Settings` → `Chart of Accounts`.
2. On the `Profit and Loss Statement` side click `New Account`.
3. Name it "Rent" and click `Create`. Do the same for "Sales" and "Office supplies".

Now pay the rent:

1. Open `Payments` and click `New Payment`.
2. Set the `Date` and choose the bank account in `Paid from`.
3. In `Payee`, choose `Other` and type the landlord's name.
4. On the line, choose `Rent` in `Account` and enter 800.
5. Click `Create`.

`Summary` now shows `Rent` 800.00 under expenses, a net loss of 800.00, and 4,200.00 in the bank.

## 5. Invoice a customer

1. Open `Customers`, click `New Customer`, enter a name and click `Create`.
2. Open `Sales Invoices` and click `New Sales Invoice`.
3. Set the `Issue date` and choose the `Customer`.
4. On the line, type a `Description`, choose `Sales` in `Account`, enter a `Qty` of 1 and a `Unit price` of 1,500.
5. Click `Create`.

You are now looking at the invoice as the customer will see it. Use `Print`, `PDF` or `Email` to send it.

Check `Summary`: `Accounts receivable` is 1,500.00 and `Sales` is 1,500.00. You have a profit of 700.00 and the bank balance has not changed. The sale counts from the invoice date, whether or not you have been paid.

In the `Sales Invoices` list the invoice shows a `Balance due` of 1,500.00.

## 6. Get paid

1. Open the invoice with `View`.
2. Click `Copy to`, then `New Receipt`.
3. Manager fills in the customer, the account `Accounts receivable`, the invoice and the amount still owed. Choose the bank account in `Received in` and set the `Date`.
4. Click `Create`.

The invoice's status is now `Paid in full`. On `Summary`, `Accounts receivable` is back to zero and the bank holds 5,700.00. Profit is still 700.00, because the payment only turned one asset (a debt owed to you) into another (cash).

## 7. Read the result

Your `Summary` tab should show:

| Balance sheet | | Profit and loss | |
|---|--:|---|--:|
| Cash & cash equivalents | 5,700.00 | Sales | 1,500.00 |
| Capital Accounts | 5,000.00 | Rent | 800.00 |
| Retained earnings | 700.00 | Net profit (loss) | 700.00 |

`Retained earnings` is Manager's name for profit the business has kept. It is always equal to all profit so far, so the balance sheet balances: 5,700 of assets, 5,000 from the owner plus 700 earned.

Click any of the figures. Each one opens the transactions behind it.

## What you have learned

- Money in is a **receipt**. Money out is a **payment**. Each needs a bank or cash account and an account that says what it was for.
- A **sales invoice** records income on the day you bill, and a debt the customer owes. A **receipt** against `Accounts receivable` clears the debt.
- Some accounts are created by Manager. Income and expense accounts are created by you.
- `Summary` always shows the current position. Nothing needs to be posted or closed.

## Where next

- [Set up for real](/start/setup-checklist/)
- [Bank and cash accounts](/banking/bank-accounts/)
- [Sales invoices](/sales/sales-invoices/)
- [Accounting in ten minutes](/concepts/the-big-picture/), if the words above were new to you
