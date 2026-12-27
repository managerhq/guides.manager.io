---
title: Delivery notes
description: Record goods leaving your premises separately from invoicing them.
order: 6
---
A delivery note lists goods handed over to a customer. It has quantities and no prices. It goes with the goods, and the customer signs it.

In Manager a delivery note changes stock quantities only. It never touches your accounts.

## Do I need delivery notes?

| Your situation | Use delivery notes? |
|---|---|
| You sell services | No |
| Goods leave when you invoice, or near enough | No. Tick `Also acts as delivery note` on your invoices instead |
| You ship before or after invoicing, and need to know what is still to be delivered | Yes |
| You have several warehouses and need to record which one goods left from | Yes |

::: warning If you sell inventory items, choose one of the two
An invoice for inventory items does not by itself take goods off your shelf in Manager. It records that you owe the customer goods (`Qty to deliver`). The goods leave `Qty on hand` when you enter a delivery note, or when the invoice has `Also acts as delivery note` ticked.

If you do neither, `Qty on hand` never goes down. If you do not want delivery notes, tick `Also acts as delivery note` in `Form Defaults` for sales invoices so it is on for every new invoice.
:::

## Create a delivery note

Switch on `Delivery Notes`. The usual way is from the invoice or the sales order: open it and `Copy to` → `New Delivery Note`.

| Field | What to enter |
|---|---|
| `Delivery date` | When the goods left |
| `Reference` | The delivery note number |
| `From` | The inventory location the goods left from |
| `To` | The customer |
| `Order number`, `Invoice number` | Links to the sales order and sales invoice |
| `Delivery address` | From the customer record |
| Lines | `Item`, `Description`, `Qty` |

Things to know about the form:

- `Delivery address` is filled in only if the customer has a `Delivery address` on their record. Manager does not fall back to the billing address, so type the address if the field is empty.
- A delivery note takes goods from one inventory location. Goods leaving from two locations need two delivery notes.
- The link to the sales order is what lets Manager release the order's `Qty reserved` and work out its `Status`. `Copy to` fills the links in for you. If you type a delivery note from scratch, choose the order and invoice yourself.
- `Custom title` renames the document, for example to "Packing List".
- Goods coming back from the customer: enter a delivery note with a negative `Qty` to go with the [credit note](/sales/credit-notes/), unless the credit note has `Also acts as delivery note` ticked.

## What it does

For each inventory item on the note:

- `Qty on hand` goes down.
- `Qty to deliver` goes down, if the customer has already been invoiced for the goods.
- `Qty to invoice` goes up, if they have not. It goes down again when you invoice them.

`Qty owned` does not change: ownership passes to the customer with the invoice, not with the delivery. This is explained with an example you can play with in [The quantities Manager tracks](/inventory/quantities/).

## See what is still to be delivered

- `Customers` tab, column `Qty to deliver`: click a figure to see the items.
- `Inventory Items` tab, column `Qty to deliver`: click a figure to see the customers.
- `Sales Orders` tab, column `Qty reserved`: goods on orders that have been neither invoiced nor delivered.

## See what is still to be invoiced

Goods you delivered before invoicing are easy to forget. Manager keeps them in view:

- `Customers` tab, column `Qty to invoice`: click a figure to see the items.
- `Inventory Items` tab, column `Qty to invoice`: click a figure to see the customers.
