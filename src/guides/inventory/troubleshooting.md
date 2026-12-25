---
title: Inventory problems and how to fix them
navTitle: Inventory problems
description: Negative quantities, zero cost of sales, a balance in Negative inventory clearing, and quantities that never go down.
order: 6
---
Most inventory problems come from one of three causes: documents entered in the wrong order, the "also acts as" checkbox, or unit costs that are out of date. This page lists the symptoms and the fix for each.

## Qty on hand never goes down (or never goes up)

**Symptom.** You have been selling for months and `Qty on hand` is unchanged. `Qty to deliver` is large.

**Cause.** Your sales invoices do not have `Also acts as delivery note` ticked, and you are not entering delivery notes. The purchases-side version: `Qty to receive` is large because purchase invoices do not have `Also acts as goods receipt` ticked.

**Fix.**

1. For the future, tick the box in `Form Defaults` on the `Sales Invoices` and `Purchase Invoices` tabs.
2. For existing invoices, use `Batch Update` on those tabs to tick the box on all of them at once. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).

See [The quantities Manager tracks](/inventory/quantities/).

## Cost of sales is zero, or profit looks too high

**Symptom.** `Inventory - cost` is zero or far too low. `Inventory Profit Margin` shows a margin near 100%.

**Cause.** The items have no unit cost, or the unit costs are out of date.

**Fix.** Run `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, then `Apply Changes`. See [Inventory costing](/inventory/costing/).

## Qty owned or Qty on hand is negative

**Symptom.** A quantity is below zero, shown in red.

**Cause.** According to your records you sold or delivered more than you ever bought or received. Manager lets this happen, because in real life the sale is often entered before the purchase. Usual reasons:

| Reason | Fix |
|---|---|
| The purchase has not been entered yet | Enter it |
| The purchase is dated after the sale | Correct the date |
| The purchase was entered under a different item | Edit the purchase and choose the right item |
| A sale was entered twice | Delete the duplicate |
| There was stock before you started using Manager | Enter a starting balance for the item |
| Units do not match: bought in boxes, sold singly | Use one unit consistently, or convert with a production order |

Click the quantity to see the transactions in date order and find where it first went negative.

::: note Cash sales of goods you do not have yet
A receipt always takes the goods off the shelf at once. If you take payment for something that is out of stock, the item goes negative, and nothing appears in `Qty to deliver` to remind you that the customer is still waiting. Keep your own note of what is owed. Or record the sale as a sales invoice without `Also acts as delivery note`, and a receipt against that invoice: the goods then show in `Qty to deliver` until you hand them over.
:::

## A balance in Negative inventory clearing

**Symptom.** An account called `Negative inventory clearing` shows a balance on the `Summary` tab.

**What it is.** When an item's quantity owned is zero or negative, there is nothing on the shelf for `Inventory on hand` to value. Any cost amount still attached to the item is shown in `Negative inventory clearing` instead, so that `Inventory on hand` only ever shows the value of stock you actually own.

A balance there means: these items have a quantity of zero or less, and their costs have not been squared up.

**Fix.**

1. Click the balance. Manager lists the items involved.
2. Deal with the cause: usually a missing or late purchase, as in the table above.
3. Click `Recalculate` to run `Inventory Cost Correction`.

Once the item has stock again and its costs are recalculated, the balance clears itself.

If a small amount remains for an item you no longer stock, the same screen has a `New Journal Entry` button. It prepares an entry that moves the selected balances to `Inventory - cost`.

## Total cost on the Inventory Items tab does not match the balance sheet

**Check.**

- `Negative inventory clearing`: amounts there are not in `Inventory on hand`.
- Custom control accounts: items assigned to another control account are on a different balance sheet line.
- Dates: the tab shows today's position; your balance sheet may be for another date.

`Reports` → `Inventory Value Summary` reconciles opening value, movements and closing value for each item.

## The average cost of an item looks wrong

Click the item's `Total cost` or `Qty owned` to list every transaction with its amount.

| What you see | Meaning |
|---|---|
| A purchase with a quantity and no amount, or an amount and no quantity | A line entered wrongly. Edit the document |
| A purchase in a foreign currency with an odd value | The exchange rate on that invoice is wrong |
| A purchase invoice with tax-inclusive prices and no tax code | Tax has been included in cost |
| Sales costed at very different unit costs on nearby dates | Unit costs were entered by hand, or a correction is overdue. Run `Inventory Cost Correction` |

## I changed an old purchase and nothing happened to cost of sales

Unit costs are only updated when you run `Inventory Cost Correction`. Run it.

If the period is locked, unit costs in it will not be changed. See [Lock date](/accountants/lock-date/).

## I cannot delete an inventory item

It is used on at least one document. Manager lists them. Tick `Inactive` on the item instead: it disappears from lists and its history stays.
