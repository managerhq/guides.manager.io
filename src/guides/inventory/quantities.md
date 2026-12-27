---
title: The quantities Manager tracks
navTitle: Quantity types
description: Qty on hand, Qty owned, Qty to deliver, Qty to invoice, Qty to receive, Qty reserved and the rest. What each means, what changes it, and a simulator to try it.
order: 2
widgets: [inventory-qty]
---
Most stock systems keep one number per item: how many there are. Manager keeps several, because "how many do we have?" has more than one honest answer.

Suppose you invoiced a customer for 10 chairs yesterday and the chairs are still in your warehouse waiting for the courier. How many chairs do you have? Ten are standing there. None of them are yours. Manager shows both facts.

## Two questions

**Who owns it?** Ownership changes with **invoices**. A purchase invoice makes goods yours. A sales invoice makes them the customer's. Ownership is what your accounts care about: the value of stock on your balance sheet is the value of what you own.

**Where is it?** Location changes with **goods receipts and delivery notes**. A goods receipt puts goods on your shelf. A delivery note takes them off. These documents carry no money and never touch your accounts.

The gap between the two questions gives two more numbers: goods you own that have not arrived, and goods on your shelf that are no longer yours.

The gap can also run the other way, when goods move before the invoice: goods on your shelf that are not yours yet, and goods that have left but are still yours. That gives two more.

## The quantity columns

On the `Inventory Items` tab, click `Edit columns` to show them.

| Column | Meaning | How it is worked out |
|---|---|---|
| `Qty on hand` | Physically in your possession | Goods received less goods delivered |
| `Qty to receive` | You have been invoiced, but the goods have not arrived | Purchase invoices less goods receipts |
| `Qty awaiting invoice` | The goods have arrived, but the supplier has not invoiced you | Goods receipts less purchase invoices |
| `Qty to deliver` | You have invoiced, but have not handed the goods over | Sales invoices less delivery notes |
| `Qty to invoice` | You have handed the goods over, but have not invoiced | Delivery notes less sales invoices |
| `Qty owned` | What belongs to you | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Promised on sales orders that are not yet invoiced or delivered | From sales orders |
| `Qty available` | What you could still promise to a new customer | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | On purchase orders that are not yet invoiced or received | From purchase orders |
| `Qty to be available` | What you will be able to sell once everything on its way has arrived | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | The stock level you want to keep | The reorder point set on the item |
| `Qty to order` | How many to buy to get back to the desired level | `Qty desired` − `Qty to be available`, when that is more than zero |

`Qty to deliver` and `Qty to invoice` are two sides of one balance, kept for each customer: sales invoices less delivery notes. When a customer has been invoiced for more than you have delivered, the difference is `Qty to deliver`. When you have delivered more than you have invoiced, it is `Qty to invoice`. A customer never has both for the same item.

`Qty to receive` and `Qty awaiting invoice` work the same way for each supplier.

Because the balance is kept for each customer and each supplier, one does not cancel another. If you owe one customer 10 chairs and have delivered 4 chairs to another without invoicing, the item shows `Qty to deliver` 10 and `Qty to invoice` 4.

The one to remember, when the invoice always comes first:

**Qty owned = Qty on hand + Qty to receive − Qty to deliver**

The full version, for when goods also move before the invoice:

**Qty owned = Qty on hand + Qty to receive − Qty awaiting invoice − Qty to deliver + Qty to invoice**

## Try it

Record documents for one item and watch the numbers.

The example starts with the four documents and four quantities that matter most. Click a purchase invoice, a goods receipt, a sales invoice and a delivery note, then try them out of order: deliver before you invoice, or receive goods before the supplier invoices you. `Qty to invoice` and `Qty awaiting invoice` appear in the example the first time you need them.

When that is clear, use the "+ Add" button at the top of the example to bring in invoices that move stock in one step, then orders, then reordering.

<div data-widget="inventory-qty"></div>

## What each document changes

`q` is the quantity on the line. A dash means no change.

| Document | Owned | On hand | To receive | To deliver | Reserved | On order |
|---|---|---|---|---|---|---|
| Purchase order | – | – | – | – | – | +q |
| Purchase invoice | +q | – | +q | – | – | −q if linked to the order |
| Purchase invoice with `Also acts as goods receipt` | +q | +q | – | – | – | −q if linked |
| Goods receipt | – | +q | −q | – | – | −q if linked and not yet invoiced |
| Debit note (return to supplier) | −q | – | −q | – | – | – |
| Debit note with `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Sales order | – | – | – | – | +q | – |
| Sales invoice | −q | – | – | +q | −q if linked to the order | – |
| Sales invoice with `Also acts as delivery note` | −q | −q | – | – | −q if linked | – |
| Delivery note | – | −q | – | −q | −q if linked and not yet invoiced | – |
| Credit note (return from customer) | +q | – | – | −q | – | – |
| Credit note with `Also acts as delivery note` | +q | +q | – | – | – | – |
| Receipt with the item on a line (cash sale) | −q | −q | – | – | – | – |
| Payment or expense claim with the item (cash purchase) | +q | +q | – | – | – | – |
| Inventory write-off | −q | −q | – | – | – | – |
| Inventory transfer | – | −q at one location, +q at another | – | – | – | – |
| Production order | Finished item +, materials − | The same | – | – | – | – |

Cash sales and cash purchases move goods at once: there is no "to deliver" stage when the customer walks out with the goods.

### When goods move before the invoice

The table above assumes the invoice comes first. When the goods move first, the other quantity of the pair changes:

| Document | What changes |
|---|---|
| Delivery note for goods not yet invoiced | `Qty to invoice` +q, and `Qty to deliver` does not change |
| Sales invoice for goods already delivered | `Qty to invoice` −q, and `Qty to deliver` does not change |
| Goods receipt for goods not yet invoiced | `Qty awaiting invoice` +q, and `Qty to receive` does not change |
| Purchase invoice for goods already received | `Qty awaiting invoice` −q, and `Qty to receive` does not change |

Owned and on hand change as in the table above.

Manager matches invoices and movements by customer and item, or supplier and item, not document by document. The sales invoice does not have to name the delivery note, and neither has to be linked to a sales order.

A document can do some of each. If a customer has been invoiced for 6 chairs that are still with you and you deliver 10, `Qty to deliver` falls by 6 and `Qty to invoice` rises by 4.

### How orders are released

An order line stops counting as reserved, or on order, as soon as it is **either** invoiced **or** delivered, whichever comes first. From then on the quantity is tracked for the customer or supplier, not for the order, or is simply gone:

| What happened first | Where the quantity goes |
|---|---|
| Sales invoice | `Qty to deliver`, until you deliver |
| Delivery note | `Qty to invoice`, until you invoice |
| Purchase invoice | `Qty to receive`, until the goods arrive |
| Goods receipt | `Qty awaiting invoice`, until the supplier invoices you |

This is why either is enough to finish with the order. Whichever half is still to come, there is a quantity that keeps reminding you of it.

For this to work the invoice or delivery note must be linked to the order. It is, when you create it with `Copy to` from the order, or choose the order on its form.

## The checkbox that decides everything

On a sales invoice: `Also acts as delivery note`.
On a purchase invoice: `Also acts as goods receipt`.

| | Box ticked | Box not ticked |
|---|---|---|
| Sales invoice | Goods leave `Qty on hand` now | Goods stay on hand and show in `Qty to deliver` until you enter a delivery note |
| Purchase invoice | Goods are added to `Qty on hand` now | Goods show in `Qty to receive` until you enter a goods receipt |

This is a choice on each document, not a setting for the business or the item. Manager does not look at whether the `Delivery Notes` or `Goods Receipts` tabs are switched on.

::: warning The most common inventory mistake
If you never tick the box and never enter delivery notes or goods receipts, `Qty on hand` stays where it started, while `Qty to deliver` and `Qty to receive` grow without limit. `Qty owned` is still right.

Decide which way you work, then set it in `Form Defaults`:

- **Goods move with the invoice:** tick both boxes in `Form Defaults` for sales invoices and purchase invoices.
- **Goods move separately:** leave the boxes unticked and use the `Delivery Notes` and `Goods Receipts` tabs.
:::

## Worked example

You sell chairs. Nothing in stock.

| Step | Document | On hand | To receive | To deliver | Owned | Reserved | On order |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Purchase order for 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Purchase invoice for 20, linked to the order | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Goods receipt for 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Sales order for 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Sales invoice for 8, linked to the order | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Delivery note for 8 | 12 | 0 | 0 | 12 | 0 | 0 |

After step 4, `Qty available` is 12: twenty on the shelf, eight promised. After step 5 it is still 12: twenty on the shelf, eight belonging to a customer.

The same sale with the goods going out first. Steps 1 to 4 are as above.

| Step | Document | On hand | To deliver | To invoice | Owned | Reserved |
|---|---|--:|--:|--:|--:|--:|
| 4 | Sales order for 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Delivery note for 8, linked to the order | 12 | 0 | 8 | 20 | 0 |
| 6 | Sales invoice for 8 | 12 | 0 | 0 | 12 | 0 |

After step 5 the chairs have left, the order no longer reserves anything, and you still own 20: the eight in `Qty to invoice` are yours until you invoice them.

## Drill down

Every quantity is a link.

| Click | To see |
|---|---|
| `Qty on hand` | Quantity at each inventory location, then the transactions |
| `Qty owned` | Every transaction for the item, with a running total |
| `Qty to deliver` | Which customers are waiting |
| `Qty to invoice` | Which customers have goods you have not invoiced |
| `Qty to receive` | Which suppliers have yet to deliver |
| `Qty awaiting invoice` | Which suppliers have yet to invoice you |
| `Qty reserved` | The sales orders |
| `Qty on order` | The purchase orders |

## Reordering

Tick `Reorder point` on an item and enter the `Qty desired`. Add the `Qty to order` column to the list. Sort by it, and you have a shopping list that already allows for stock on its way and stock already promised.

## Why it works this way

Three choices in how Manager counts are worth knowing the reasons for.

### An order needs only one of the two

It can seem that an order should stay open until it is both invoiced and delivered. Manager lets go of it after the first of the two, for these reasons:

- **Not everyone uses both documents.** If you tick `Also acts as delivery note`, or do not track deliveries at all, a rule that waited for both would leave every order open for ever.
- **Only one document has to be linked to the order.** The second half is found by customer and item, so it is counted even if nobody chose the order on it.
- **Nothing is lost.** The half still to come is not forgotten, it is moved: to `Qty to deliver` or `Qty to invoice` for a sale, to `Qty to receive` or `Qty awaiting invoice` for a purchase. Those figures stay until the second document is entered.

So an order answers one question: is there anything on it that nobody has acted on yet? What you still owe a customer, or a customer still owes you, is a question about the customer, and that is where Manager answers it.

### Invoices and deliveries are matched by item, not one by one

Ten chairs of the same kind are interchangeable. If you delivered 10 to a customer in three trips and invoice them once at the end of the month, it does not matter which invoice line covers which trip: 10 delivered and 10 invoiced leaves nothing outstanding.

This is why a sales invoice does not have to name its delivery notes, and why invoicing in bulk for many small deliveries works without extra steps.

### Each customer and each supplier is counted separately

Goods you owe one customer are not covered by goods you delivered to someone else. If the two were added together, 10 chairs still owed to one customer and 10 delivered without an invoice to another would show as nothing to do, when there are two things to do. The same goes for suppliers.

## A negative Qty on hand

Manager lets `Qty on hand` go below zero and shows it in red. It means more has left than arrived, according to what you have entered. Usual causes: a goods receipt that was not entered, a purchase entered after the sale, or a purchase invoice without `Also acts as goods receipt`. See [Inventory problems](/inventory/troubleshooting/).
