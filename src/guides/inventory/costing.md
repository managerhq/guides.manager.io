---
title: Inventory costing
description: How Manager works out what the goods you sold cost you. Average cost, unit costs, and the Inventory Cost Correction you need to run.
order: 3
widgets: [average-cost]
---
When you sell an item, Manager needs to know what that item cost you, so it can show the profit. If you bought the same item at different prices over time, which price applies?

## Average cost

Manager uses a **moving weighted average**. All units of an item are treated as one pool. Each purchase adds its quantity and its cost to the pool. The cost of one unit is the pool's total cost divided by its quantity. Each sale takes units out at that average.

::: example
You buy 10 at 5.00 and then 10 at 7.00. You hold 20 units that cost 120.00, so the average is 6.00. You sell 8: their cost is 48.00. You still hold 12 units at 6.00, worth 72.00.
:::

Try it. Buy at different prices and sell, and watch the average.

<div data-widget="average-cost"></div>

Things to notice:

- A purchase at a new price moves the average for everything in stock.
- A sale does not move the average.
- The selling price has nothing to do with cost.

## Where Manager keeps the cost: unit costs

Manager stores the cost per unit of each item as a dated list, under `Settings` → `Inventory Unit Costs`. Each entry has a `Date`, an `Inventory Item` and a `Unit cost` in your base currency.

When you sell an item, write it off or use it in production, Manager looks up the item's unit cost **on or before the date of the transaction** and uses the most recent one. An entry stays in force until a later-dated one replaces it.

| If | Then |
|---|---|
| The item has a unit cost on or before the sale date | Cost of the sale = quantity × that unit cost |
| The item has no unit cost at all | Cost of the sale = zero. Quantities still move. Your profit is overstated until you fix it |

## Inventory Cost Correction

Unit costs are **not** updated automatically each time you buy. You update them by running `Inventory Cost Correction`.

It reads through every purchase, sale, write-off and production order for each item in date order, works out the moving average at each point, and compares the result with the unit costs you have. Then it shows you what it proposes to change.

### Run it

1. Go to `Settings` → `Inventory Unit Costs` and click `Inventory Cost Correction`. Or, on the `Inventory Items` tab, click `Recalculate` above the `Total cost` column.
2. Manager lists the unit costs it would create, update or delete, item by item.
3. Leave the ones you accept ticked and click `Apply Changes`.

Your reports change at once: cost of sales, profit and the value of stock all use the new unit costs.

### When to run it

- Before you look at profit for a period: at least monthly.
- After entering or correcting purchases dated in the past.
- After entering production orders.
- At year-end, before locking the period.

### Why it is not automatic

A change to one purchase can change the cost of every later sale of that item, and of everything manufactured from it. Doing that silently, every time you save a document, would make past figures move without warning. Running it yourself keeps you in control of when the numbers change.

It respects the [lock date](/accountants/lock-date/): unit costs in a locked period are left alone.

### You can also set unit costs by hand

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Useful for standard costing, or to give an item its first cost on the day you start.

## The same example with dates

| Date | Document | Qty | Value | Qty owned | Total cost | Average |
|---|---|--:|--:|--:|--:|--:|
| 1 Mar | Purchase invoice, 10 at 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 Mar | Purchase invoice, 10 at 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 Mar | Sales invoice, 8 at 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` creates one unit cost for the item: 15 March, 6.00. The sale on 15 March then posts:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 96.00 | |
| Inventory - sales | | 96.00 |
| Inventory - cost | 48.00 | |
| Inventory on hand | | 48.00 |

Until you run it, the item has no unit cost and the last two lines are zero.

## What goes into the cost

| Document | Effect on cost |
|---|---|
| Purchase invoice, payment or expense claim with the item | Adds the line amount, converted to base currency at the document's exchange rate, to `Inventory on hand` |
| `Freight-in` on a purchase invoice | Adds shipping, duty and similar costs to the inventory items on that invoice, shared in proportion to each line's value |
| A purchase line with the item and an empty `Qty` | Adds the amount to the item's value without changing the quantity. See [Freight billed by someone else](#freight-billed-by-someone-else) |
| Debit note | Takes the returned amount out |
| Production order | The finished item's cost is the materials used plus any other costs you add. See [Kits and production](/inventory/kits-and-production/) |
| Starting balance | Quantity owned × the average cost you enter |

Tax you can claim back is not part of cost.

### Freight-in example

A purchase invoice has two lines: item A for 600 and item B for 400. Shipping is 100. Tick `Freight-in` and add a line of 100.

- Item A's cost becomes 600 + 60 = 660.
- Item B's cost becomes 400 + 40 = 440.

### Freight billed by someone else

`Freight-in` only works when the shipping is on the same purchase invoice as the goods. Often it is not: a freight company, a customs broker or the customs office bills you separately, or you pay them on the spot.

Add those costs to the items yourself. On the purchase invoice or payment for the freight:

1. Add a line and choose the inventory item the cost belongs to.
2. Clear the `Qty` field, so it is empty.
3. Enter the cost as the amount and say what it is in the description.

The amount is added to the item's value in `Inventory on hand`. The quantity does not change, so the item's average cost goes up. Add one line for each item that shares the cost.

::: example
You buy 100 units at 4.00 from a supplier. A courier bills you 20.00 to deliver them. On the courier's invoice, add a line with the item, no quantity and 20.00. The item now holds 100 units that cost 420.00: an average of 4.20.
:::

The same kind of line works on the supplier's own invoice, in place of `Freight-in`, when the cost should not be shared in proportion to value. A heavy, cheap item may deserve more of the shipping than a light, expensive one. You decide the split.

The two documents can have different dates. The extra cost counts from the date of the freight document. Run `Inventory Cost Correction` afterwards.

## When cost is recognised

Cost of sales is recorded on the **invoice date** (or the receipt date, for a cash sale), not on the delivery date. Income and its cost land in the same period.

## A starting balance needs a unit cost too

A starting balance sets the quantity and value you begin with. It does not create a unit cost. After entering starting balances, either run `Inventory Cost Correction` once you have some transactions, or add a unit cost for each item dated on your start date, equal to its starting average cost.

## The Valuation method field

Each item has a `Valuation method` with the choices `First in, first out`, `Weighted average cost` and `Manual`. It records which method you use for the item and can be shown as a column. `Inventory Cost Correction` calculates a moving weighted average.

The report `Inventory Costing Calculation Worksheet` can value your closing stock at a date under either first in, first out or weighted average. It is a calculation aid and does not change your accounts.

## For accountants

::: accountant
- The system is perpetual. Purchases are capitalised to the inventory control account; cost of sales is released on the sale date at the dated unit cost.
- Unit cost is a master-data time series, not a transaction-level layer. Changing or deleting a unit cost record re-costs every outflow in its window.
- The correction walks each item chronologically, holds running quantity and value, sets the unit cost on each day with outflows to value ÷ quantity, and collapses consecutive equal costs. It iterates so that chains of production orders converge.
- Outflows that would take quantity below zero are costed once later inflows restore a non-negative quantity.
- At report time, any item with zero or negative quantity owned and a residual value has that value moved to `Negative inventory clearing`. See [Inventory problems](/inventory/troubleshooting/).
- `Inventory Value Summary` should agree with the inventory control accounts on the balance sheet.
:::
