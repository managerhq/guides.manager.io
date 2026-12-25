---
title: Inventory basics
description: What an inventory item is, how to create one, and what happens when you buy and sell it.
order: 1
---
An inventory item is something physical that you buy or make, keep, and sell. Manager tracks two things about it: **how many** you have, and **what they cost you**.

Use inventory items when you need to know quantities or the profit on each product. If you only sell services, or you buy goods and use them straight away, you do not need them. For services and fees you invoice repeatedly, use non-inventory items: see [Sales invoices](/sales/sales-invoices/).

## The idea in one paragraph

Buying stock is not an expense. It swaps money for goods, and the goods sit on your balance sheet in `Inventory on hand`. When you sell an item, two things happen: the sale price is income (`Inventory - sales`), and the cost of that item moves from `Inventory on hand` to an expense (`Inventory - cost`). The difference is your gross profit on the sale.

## Create an item

Switch on `Inventory Items` with `Customize`. Open it and click `New Inventory Item`.

| Field | What it does |
|---|---|
| `Item code` | Optional. A stock code or SKU. Shown as "code - name". Do not use serial numbers: every unit would become a separate item |
| `Item name` | What the item is called on documents |
| `Unit Name` | Optional: each, box, kg, metre. Printed after quantities. An item has one unit, so buy, sell and count it in that unit |
| `Valuation method` | A label recording the method you use. See [Inventory costing](/inventory/costing/) for how Manager calculates cost |
| `Division` | If you use divisions |
| `Control account` | If you created custom control accounts for inventory |
| `Reorder point` | Tick to set `Qty desired`: the level you want to keep. Manager then tells you how many to order |
| `Custom income account` | Tick to send sales of this item to an account other than `Inventory - sales` |
| `Custom expense account` | Tick to send its cost of sales to an account other than `Inventory - cost` |
| `Autofill` → `Line description` | Text put on a line when the item is chosen |
| `Autofill` → `Purchases` → `Unit price` | Your usual purchase price |
| `Autofill` → `Sales` → `Unit price` | Your usual selling price |
| `Autofill` → `Tax Code` | The tax code put on the line |
| `Hide item name on printed documents` | Prints only the code |
| `Inactive` | Hides an item you no longer sell |

Changing an item's autofill prices or text later affects new documents only. Documents you have already entered keep their figures.

A new item has no quantity. For stock you already hold, enter a starting balance: see [Starting balances](/accountants/starting-balances/).

When you add your first item, four accounts appear in your chart of accounts:

| Account | Kind | Holds |
|---|---|---|
| `Inventory on hand` | Asset | The cost of stock you own |
| `Inventory - sales` | Income | Sales of inventory items |
| `Inventory - cost` | Expense | The cost of the items you sold |
| `Negative inventory clearing` | Asset | Usually empty. See [Inventory problems](/inventory/troubleshooting/) |

## Buy stock

Choose the item on the line of a purchase invoice (or a payment, if you pay on the spot). Enter the quantity and the price you paid.

A purchase of 10 units at 5.00:

| Account | Debit | Credit |
|---|--:|--:|
| Inventory on hand | 50.00 | |
| Accounts payable | | 50.00 |

No expense yet.

## Sell stock

Choose the item on the line of a sales invoice (or a receipt, for a cash sale). Enter the quantity and the selling price.

A sale of 4 units at 12.00, which cost 5.00 each:

| Account | Debit | Credit |
|---|--:|--:|
| Accounts receivable | 48.00 | |
| Inventory - sales | | 48.00 |
| Inventory - cost | 20.00 | |
| Inventory on hand | | 20.00 |

Gross profit: 28.00. You never type the second pair of lines. Manager adds them, using the item's unit cost on the date of the sale.

::: warning Two things you must do for this to work
**1. Tell Manager when goods physically arrive and leave.** An invoice changes who owns the goods. It does not move them on or off your shelf unless you tick `Also acts as goods receipt` (purchase invoices) or `Also acts as delivery note` (sales invoices), or enter separate goods receipts and delivery notes. See [The quantities Manager tracks](/inventory/quantities/).

**2. Keep unit costs up to date.** The cost of a sale comes from the item's unit cost, and unit costs are updated when you run `Inventory Cost Correction`. If an item has no unit cost, its sales are recorded with a cost of zero. See [Inventory costing](/inventory/costing/).
:::

## Returns and exchanges

Goods that come back from a customer you invoiced are recorded with a [credit note](/sales/credit-notes/). Goods you send back to a supplier who invoiced you are recorded with a [debit note](/purchases/debit-notes/).

When no invoice is involved, because the goods were paid for on the spot, you can record a swap in one document. Give each item its own line, and enter a **negative** quantity for the item being returned.

| Who | Document | Positive quantity | Negative quantity |
|---|---|---|---|
| A customer swaps an item | Receipt | The item the customer takes | The item the customer brings back |
| You swap an item with a supplier | Payment | The item you get | The item you send back |

Use the same price and tax code on the returned item as on the original sale or purchase. The total is the difference in price. A negative total means the money goes the other way: on a receipt, you are refunding the customer.

::: example
A customer who paid 195 in cash for a lamp brings it back and takes a lamp kit priced at 87 instead. Enter a receipt with two lines: lamp kit, quantity 1, price 87, and lamp, quantity −1, price 195. The total is −108, the amount you hand back. Lamps go up by one and lamp kits go down by one.
:::

Use a receipt for a customer and a payment for a supplier, not the other way round. A receipt treats its lines as sales, so the returned item reverses income and cost of sales. A payment treats its lines as purchases, so the returned item comes out of `Inventory on hand` at the price you enter.

## Read the Inventory Items tab

The list starts with these columns:

| Column | Meaning |
|---|---|
| `Item name` | |
| `Qty owned` | How many you own |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | What the stock you own cost you. The total of this column is your `Inventory on hand` |

There are many more quantity columns. Add them with `Edit columns`. They are all explained in [The quantities Manager tracks](/inventory/quantities/).

Click any figure to see the transactions behind it.

## A simple setup that works

For a small shop or trader who does not need delivery notes or goods receipts:

1. Switch on `Inventory Items`, `Suppliers`, `Purchase Invoices`, and `Customers` and `Sales Invoices` if you sell on credit.
2. In `Form Defaults` for purchase invoices tick `Also acts as goods receipt`. In `Form Defaults` for sales invoices tick `Also acts as delivery note`.
3. Create your items with selling prices.
4. Enter purchases and sales as they happen.
5. Once a month, or before you look at profit, run `Inventory Cost Correction`.
6. Count your stock now and then, and write off the difference. See [Locations, transfers and write-offs](/inventory/locations-and-write-offs/).

## Reports

| Report | Shows |
|---|---|
| `Inventory Value Summary` | For each item over a period: opening value, purchases, production, adjustments, cost of sales, closing value |
| `Inventory Quantity Summary` | The same in units |
| `Inventory Profit Margin` | Sales, cost of sales, profit and margin for each item |
| `Inventory Price List` | Your selling prices |
| `Inventory Quantity by Location` | Quantity on hand at each location |
