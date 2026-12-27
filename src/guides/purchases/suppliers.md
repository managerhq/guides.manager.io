---
title: Suppliers
description: Add the businesses you buy from on credit and keep track of what you owe each one.
order: 1
---
A supplier in Manager is someone who sends you invoices that you pay later. You do not need a supplier record for things you pay for on the spot: record a [payment](/banking/receipts-and-payments/) and type the name.

Switch on the `Suppliers` tab with `Customize`.

## Add a supplier

Open `Suppliers`, click `New Supplier`, fill in the form and click `Create`.

| Field | What it does |
|---|---|
| `Name` | The supplier's name |
| `Code` | Optional. You can type it instead of the name |
| `Credit limit` | The most the supplier lets you owe. Manager shows how much is left |
| `Currency` | Shown if you have foreign currencies. Orders, invoices and debit notes for the supplier are then in that currency |
| `Address` | Printed on purchase orders |
| `Email` | Used when you email a purchase order |
| `Division` | Shown if you use divisions |
| `Control account` | Shown if you created custom control accounts for suppliers |
| `Inactive` | Hides the supplier from lists |

A supplier with transactions cannot be deleted, because the transactions would lose their supplier. Tick `Inactive` instead. Inactive suppliers stay at the bottom of the `Suppliers` list, faded, where you can edit them and untick it again.

`Code` is useful for more than quick entry: it tells apart two suppliers with the same name, or two ordering departments of one company that you have set up as separate suppliers. To record anything else about a supplier, such as a contact person, add a [custom field](/customize/custom-fields/).

## Read the list

| Column | Meaning |
|---|---|
| `Accounts payable` | What you owe the supplier now, in their currency. Click for the transactions |
| `Status` | `Paid` when the balance is zero, `Unpaid` when you owe them, `Overpaid` when they owe you |
| `Available credit` | `Credit limit` less `Accounts payable` |
| `Qty to receive` | Goods the supplier has invoiced that have not arrived |
| `Qty awaiting invoice` | Goods that have arrived but that the supplier has not invoiced |
| `Withholding tax payable` | Tax you withheld from payments to the supplier and still owe the tax authority |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | How many of each. Click to see them |

The total of the `Accounts payable` column is the `Accounts payable` line on your balance sheet.

## Statements and ageing

| Report | Shows |
|---|---|
| `Aged Payables` | Unpaid supplier invoices by how overdue they are. Use it to plan payments |
| `Supplier Summary` | Opening balance, invoiced, paid and closing balance for each supplier in a period |
| `Supplier Statements (Unpaid Invoices)` | One supplier's unpaid invoices |
| `Supplier Statements (Transactions)` | Everything with one supplier in a period, to check against the statement they sent you |

Supplier statements are for your own use. They are rarely sent to the supplier.

On `Supplier Statements (Transactions)`, debits and credits are from the point of view of what you owe: an invoice is a credit, because it increases the debt, and a payment is a debit.

Only what went through `Accounts payable` is on a statement. A bill you paid with a plain payment to an expense account is not, even if you chose the supplier as `Payee`.

## When you do not need suppliers at all

If you pay every bill as it arrives, you can skip `Suppliers` and `Purchase Invoices` and record each bill as a payment against an expense account. You lose the ability to see what you owe, because you never owe anything for long.

You can mix the two: invoices for the suppliers who give you credit, plain payments for the shop, the utilities and anything bought by card. Keep in mind that a plain payment does not use up a deposit or credit you hold with a supplier, and is not part of that supplier's history. For that, enter a purchase invoice and pay it.

Use suppliers and purchase invoices when:

- you pay bills some time after receiving them,
- you want expenses counted in the month they belong to, not the month you pay,
- you buy stock on credit, or
- you need a list of what you owe.
