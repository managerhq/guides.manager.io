---
title: Customers
description: Add the people and businesses you sell to on credit, read what each one owes, and send statements.
order: 1
---
A customer in Manager is someone you send invoices to and who pays later. You do not need a customer record for someone who pays on the spot: record a [receipt](/banking/receipts-and-payments/) and type their name.

Switch on the `Customers` tab with `Customize`.

## Add a customer

Open `Customers`, click `New Customer`, fill in the form and click `Create`.

| Field | What it does |
|---|---|
| `Name` | The customer's name, printed on documents |
| `Code` | Optional. You can type the code instead of the name when choosing the customer |
| `Credit limit` | The most you are willing to be owed. Manager shows how much credit is left. It does not stop you invoicing beyond it |
| `Currency` | Shown if you have foreign currencies. Every quote, order, invoice and credit note for this customer is then in that currency |
| `Billing address` | Filled in automatically on quotes, orders, invoices and credit notes |
| `Delivery address` | Filled in on delivery notes. Shown if you use the `Delivery Notes` tab |
| `Email` | Used when you email a document to the customer |
| `Division` | Shown if you use divisions |
| `Control account` | Shown if you created custom control accounts for customers |
| `Autofill` → `Sales Invoice` → `Due date` | Your payment terms for this customer, for example `Net` 30 `Days`. New invoices for the customer start with these terms |
| `Autofill` → `Billable Time` → `Hourly rate` | Shown if you use billable time |
| `Inactive` | Hides the customer from lists. History is kept |

A new customer owes nothing. If a customer already owed you money when you started using Manager, enter their unpaid invoices: see [Starting balances](/accountants/starting-balances/).

## Read the list

Use `Edit columns` to choose columns. The most useful:

| Column | Meaning |
|---|---|
| `Accounts receivable` | What the customer owes you now, in their currency. Click for the transactions behind it |
| `Status` | `Paid` when the balance is zero, `Unpaid` when they owe you, `Overpaid` when you owe them |
| `Available credit` | `Credit limit` less `Accounts receivable`. Empty if no limit is set |
| `Uninvoiced` | Billable time and billable expenses for the customer that you have not invoiced yet. Click to invoice them |
| `Qty to deliver` | Goods you have invoiced to the customer but not yet delivered |
| `Withholding tax receivable` | Tax the customer withheld from payments, for which you are waiting on a certificate |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | How many of each the customer has. Click a number to see them |

The total of the `Accounts receivable` column is the `Accounts receivable` line on your balance sheet.

## A customer with a credit balance

`Overpaid` and a negative `Accounts receivable` mean you owe the customer. This happens when:

- they paid a deposit before you invoiced,
- they paid twice or paid too much, or
- you issued a credit note after they had paid.

The credit is used up automatically by their next invoice. To give the money back instead, see [Credit notes and refunds](/sales/credit-notes/).

## Statements

A statement is a summary you send a customer to remind them what they owe. There are two kinds, both under `Reports`:

| Report | Shows | Use it |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Each unpaid invoice with its due date and balance | To chase payment |
| `Customer Statements (Transactions)` | Every invoice, credit note and payment in a period, with a running balance | When a customer wants to check their records against yours |

Click the report, then `New Report`, choose the customer and dates, and `Create`. From the statement you can `Print`, make a `PDF` or `Email` it.

## Who owes you, and how late

`Reports` → `Aged Receivables` lists unpaid invoices by how overdue they are. Look at it weekly. See [All reports](/reports/all-reports/).

## Customer portal

On the server and cloud editions you can let a customer look at their own documents online. Go to `Settings` → `Customer Portals`, click `New Customer Portal`, choose the customer and tick what they may see: sales quotes, sales orders, sales invoices, credit notes, delivery notes.

## A supplier who is also a customer

Create them once on each tab. From a customer's `View` screen, `Copy to` → `New Supplier` copies the details across. Their two balances are kept separately. To offset one against the other, see [Paying suppliers](/purchases/paying-suppliers/).
