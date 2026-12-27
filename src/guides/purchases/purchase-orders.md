---
title: Purchase quotes, orders and goods receipts
navTitle: Orders and goods receipts
description: Ask suppliers for prices, place orders, and record goods arriving separately from the invoice.
order: 4
---
These three documents surround the purchase invoice. None of them affects your accounts.

| Document | Says | Affects accounts | Affects stock quantities |
|---|---|---|---|
| Purchase quote | "What would this cost?" or "This is what the supplier offered" | No | No |
| Purchase order | "We are ordering this" | No | `Qty on order` |
| Purchase invoice | "We owe the supplier" | Yes | Yes |
| Goods receipt | "The goods have arrived" | No | Yes |

Use only what you need. A business that buys over the counter needs none of them.

## The chain

Each can be copied to the next with `Copy to`:

1. Purchase quote → `New Purchase Order`
2. Purchase order → `New Goods Receipt` when goods arrive
3. Purchase order → `New Purchase Invoice` when the bill arrives

The new document is linked to the one it came from.

`Copy to` also crosses from sales to purchases. If you buy goods only once a customer has ordered them, open the sales quote, sales order or sales invoice and use `Copy to` → `New Purchase Order`. The lines come across and you choose the supplier. When the lines come from several suppliers, copy once for each and delete the lines that do not apply.

## Purchase quotes

Switch on `Purchase Quotes`. Use them to record offers from suppliers, or to send a request.

Tick `Request for quotation` to produce a document that lists what you want with no prices, to send to suppliers.

When the supplier answers, either edit the request, untick `Request for quotation` and fill in their prices, or leave the request as it is and enter their offer as a second purchase quote. The second way keeps a record of both.

| Status | When |
|---|---|
| `Active` | Open |
| `Accepted` | A purchase order or purchase invoice has been created from it |
| `Cancelled` | You ticked `Cancelled` |

## Purchase orders

Switch on `Purchase Orders`. Click `New Purchase Order`, enter the supplier and the lines, and send it to the supplier with `Email`, `PDF` or `Print`.

| Column | Meaning |
|---|---|
| `Order Amount` | The value of the order |
| `Invoice Amount` | The total of purchase invoices linked to it |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` or `Invoiced` |
| `Qty on order` | For inventory items: what has been neither invoiced nor received yet |
| `Status` | `Pending`, `Completed` or `Cancelled` |

A purchase order for inventory items increases `Qty on order` for those items, which tells you stock is coming before you reorder by mistake.

`Status` tells you whether the order still needs attention:

- `Pending` while any inventory item on it has been neither invoiced nor received.
- `Completed` once every inventory item on it has been either invoiced or received, whichever comes first.
- `Cancelled` if you ticked `Cancelled`.

Either is enough, because from then on Manager tracks the goods for the supplier, not for the order. Goods invoiced but not yet received show in `Qty to receive`. Goods received but not yet invoiced show in `Qty awaiting invoice`. Both are columns on the `Suppliers` and `Inventory Items` tabs. So a `Completed` order can still have goods or an invoice to come, and that is where to look for it. For the reasons behind this, see [Why it works this way](/inventory/quantities/#why-it-works-this-way).

An order with no inventory items is `Completed` once its linked invoices add up to the `Order Amount`. If an order has both inventory items and other lines, `Status` follows the inventory items only, so check `Invoice Status` as well.

Purchase order lines can carry a `Project`. The [Projects](/accountants/divisions-and-projects/) tab shows uninvoiced purchase orders as committed costs.

Tick `Cancelled` on an order that will not be fulfilled.

## Goods receipts

A goods receipt records that goods physically arrived. It has quantities and no prices.

### Do I need goods receipts?

| Your situation | Use goods receipts? |
|---|---|
| You do not hold stock | No |
| Goods and invoice arrive together, or near enough | No. Tick `Also acts as goods receipt` on purchase invoices |
| Goods arrive before or after the invoice, and you need to know what has not arrived | Yes |
| You have several locations and need to record where goods went | Yes |

::: warning If you buy inventory items, choose one of the two
A purchase invoice for inventory items makes the goods yours in Manager but does not put them on your shelf. They wait in `Qty to receive` until a goods receipt is entered, or the invoice has `Also acts as goods receipt` ticked.

If you do not want goods receipts, tick `Also acts as goods receipt` in `Form Defaults` for purchase invoices.
:::

### Create a goods receipt

Switch on `Goods Receipts`. Copy from the purchase order or invoice, or click `New Goods Receipt`.

| Field | What to enter |
|---|---|
| `Date` | When the goods arrived |
| `Reference` | Your number, or the supplier's delivery docket number |
| `From` | The supplier |
| `To` | The inventory location the goods went into |
| Order and invoice links | The purchase order and purchase invoice |
| Lines | `Item`, `Qty` |

It increases `Qty on hand`. If the supplier has already invoiced the goods, it reduces `Qty to receive`. If not, it increases `Qty awaiting invoice`, which goes down again when you enter the purchase invoice. See [The quantities Manager tracks](/inventory/quantities/).

## Short deliveries

The supplier sends 80 of 100 ordered.

1. Goods receipt for 80. `Qty on hand` is up by 80, and `Qty awaiting invoice` shows 80 until the invoice is entered.
2. If they invoice all 100, `Qty to receive` shows 20 until the rest arrives.
3. If they invoice only 80, the order shows `Partially Invoiced` and `Qty on order` shows 20.
