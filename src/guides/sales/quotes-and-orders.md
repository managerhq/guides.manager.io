---
title: Sales quotes and sales orders
navTitle: Quotes and orders
description: Send a quote, turn it into an order and then an invoice. What each document is for and what its status means.
order: 4
---
Quotes and orders come before the invoice. Neither affects your accounts: they record intentions, not sales.

| Document | Says | Affects accounts | Affects stock quantities |
|---|---|---|---|
| Sales quote | "This is what it would cost" | No | No |
| Sales order | "The customer has agreed to buy" | No | Reserves stock |
| Sales invoice | "The customer owes us" | Yes | Yes |
| Delivery note | "The goods have been handed over" | No | Yes |

Use only the ones you need. Many businesses go straight to the invoice.

## The chain

Each document can be turned into the next with `Copy to` on its view screen. Manager copies the customer and the lines, and links the new document to the old one.

1. Create a quote. Send it.
2. The customer accepts: open the quote, `Copy to` → `New Sales Order`.
3. You are ready to bill: open the order, `Copy to` → `New Sales Invoice`.
4. You ship: open the invoice or the order, `Copy to` → `New Delivery Note`.

Dates and reference numbers are not copied, so each document gets its own. You can also skip steps: a quote can be copied straight to an invoice.

## Sales quotes

Switch on `Sales Quotes`. Click `New Sales Quote`.

The form is like an invoice, with these differences:

| Field | Meaning |
|---|---|
| `Valid for` … `Days` | How long the offer stands. After that the quote shows as expired |
| `Cancelled` | Tick to mark a quote the customer declined or you withdrew |
| `Hide total amount` | For quotes that list prices per unit without a grand total |

Uses beyond a plain price offer:

- **A quote for someone who is not a customer yet.** Leave `Customer` empty and type the name and address in `Billing address`. They print in the usual place. If the quote turns into business, create the customer then. Until you do, the name is not carried over when you copy the quote to an order or invoice.
- **A choice of options.** List each option on its own line and tick `Hide total amount`, so the quote does not add up alternatives the customer will only pick one of.
- **A pro forma invoice, proposal or price list.** Tick `Custom title` and type the name the document should carry.
- **Updated prices for a repeat order.** Open the earlier invoice and `Copy to` → `New Sales Quote`.

### Quote status

Manager works the status out. You do not set it.

| Status | When |
|---|---|
| `Active` | The quote is open and within its validity |
| `Accepted` | A sales order or sales invoice has been created from it |
| `Expired` | The validity period has passed with no order or invoice |
| `Cancelled` | You ticked `Cancelled` |

A quote becomes `Accepted` only through its link to an order or invoice. `Copy to` creates the link. If you type the order or invoice yourself, choose the quote in its `Sales Quote` field.

`Active` and `Expired` quotes are the ones waiting for a decision. Keep the list honest: when a customer says no, tick `Cancelled` rather than deleting the quote, so you keep the record of what you offered.

## Sales orders

Switch on `Sales Orders`. Click `New Sales Order`, or copy from a quote.

A sales order records that the customer has committed. It is most useful when there is a gap between the order and the invoice: goods to be made or bought in, or delivery in stages.

### Order columns

| Column | Meaning |
|---|---|
| `Order Amount` | The value of the order |
| `Invoice Amount` | The total of the invoices linked to it |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` or `Invoiced` |
| `Qty reserved` | For inventory items: what has been neither invoiced nor delivered yet |
| `Status` | `Pending`, `Completed` or `Cancelled` |

`Status` tells you whether the order still needs attention:

- `Pending` while any inventory item on it has been neither invoiced nor delivered.
- `Completed` once every inventory item on it has been either invoiced or delivered, whichever comes first.
- `Cancelled` if you ticked `Cancelled`.

Either is enough, because from then on Manager tracks the goods for the customer, not for the order. Goods invoiced but not yet delivered show in `Qty to deliver`. Goods delivered but not yet invoiced show in `Qty to invoice`. Both are columns on the `Customers` and `Inventory Items` tabs. So a `Completed` order can still have a delivery or an invoice to come, and that is where to look for it. For the reasons behind this, see [Why it works this way](/inventory/quantities/#why-it-works-this-way).

An order with no inventory items is `Completed` once its linked invoices add up to the `Order Amount`. If an order has both inventory items and other lines, `Status` follows the inventory items only, so check `Invoice Status` as well.

Order statuses say nothing about payment: that is tracked on the invoice.

Tick `Cancelled` on an order that will not go ahead.

### Orders and stock

A sales order for inventory items reserves them. `Qty reserved` for the item goes up and `Qty available` goes down, so you can see that stock on the shelf is already promised. When you invoice or deliver against the order, the reservation is released, and the goods move to `Qty to deliver` or `Qty to invoice`. See [The quantities Manager tracks](/inventory/quantities/).

### Invoicing part of an order

Copy the order to an invoice and remove or reduce the lines you are not billing yet. The order shows `Partially Invoiced`. Repeat for the rest later. Each invoice must keep its link to the order: the `Sales Order` field on the invoice.

`Invoice Status` compares amounts, not lines. The order is `Invoiced` once its linked invoices add up to at least the `Order Amount`. If you end up invoicing less than the order said, for example after a price change, the order stays `Partially Invoiced` until you edit the order to match. An invoice typed from scratch and not linked to the order is not counted at all.

### Delivering in stages

Copy the order to a delivery note for what you are shipping now. Later copy each delivery note to an invoice, or invoice the order as a whole at the end. Until then, what you have delivered shows in the customer's `Qty to invoice`.

## Tips

- Give quotes, orders and invoices their own number sequences. Turn on `Automatic reference` in `Form Defaults` on each tab.
- A quote you want to revise: `Clone` it, change the copy, and tick `Cancelled` on the original.
- Quotes and orders can recur. See [Recurring transactions](/customize/recurring-transactions/).
