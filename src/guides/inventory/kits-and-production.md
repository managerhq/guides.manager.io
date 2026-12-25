---
title: Kits and production orders
description: Sell several items as one bundle, and turn materials into finished goods.
order: 5
---
Two features handle items made of other items. They differ in one way: a **kit** is never in stock itself, and a **production order** makes a new item that is.

| | Inventory kit | Production order |
|---|---|---|
| What it is | A bundle sold as one line | A record of making something |
| Has its own stock quantity | No | Yes: the finished item |
| When components leave stock | At the moment of sale | At the moment of production |
| Good for | Gift sets, starter packs, bundles assembled when sold | Manufacturing, assembling to stock, repackaging |

## Inventory kits

### Create a kit

Go to `Settings` → `Inventory Kits`, click `New Inventory Kit`.

| Field | What to enter |
|---|---|
| `Item code`, `Item name` | How the kit appears on documents |
| `Unit Name` | Optional |
| `Bill of materials` | The inventory items in one kit and the quantity of each |
| `Autofill` fields | Default description, selling price and tax code |
| `Custom income account` | If kit sales should go somewhere other than `Inventory - sales` |

### Sell a kit

Choose the kit in `Item` on a sales invoice, order or quote. The customer sees one line with one price.

Behind the scenes, each component's quantity goes down by its quantity per kit times the number of kits sold, and each component's cost goes to cost of sales.

::: example
A "Coffee starter kit" contains 1 grinder and 2 bags of beans, and sells for 90. You sell 3 kits.

- Income: 270.
- Stock: grinders down 3, bags of beans down 6.
- Cost of sales: 3 × the grinder's unit cost + 6 × the beans' unit cost.
:::

There is no assembly step and nothing to count for the kit itself.

## Production orders

A production order says: "on this date we used these materials and made this many of that item".

### Set up

1. Create inventory items for the materials and for the finished product.
2. Switch on `Production Orders` with `Customize`.

### Record production

Click `New Production Order`.

| Field | What to enter |
|---|---|
| `Date` | When production was completed |
| `Reference` | Optional |
| `Inventory Location` | Where it happened. Materials are taken from, and the finished goods put into, this location |
| `Description` | Optional |
| `Finished item`, `Qty` | What you made and how many |
| `Bill of materials` | Each material and the **total** quantity used for the whole batch, not per unit |
| `Add non-inventory cost into production` | Tick to add costs that are not materials. Each line has an `Account` and an `Amount` |

### What it does

- Each material's quantity goes down.
- The finished item's quantity goes up.
- The cost of the materials, at their unit costs on that date, plus any costs you added, becomes the cost of the finished goods.

::: example
You make 100 jars of jam from 40 kg of fruit (unit cost 2.00), 30 kg of sugar (unit cost 1.00) and 100 jars (unit cost 0.50). You add 60 of labour.

| | Qty | Unit cost | Cost |
|---|--:|--:|--:|
| Fruit | 40 | 2.00 | 80.00 |
| Sugar | 30 | 1.00 | 30.00 |
| Jars | 100 | 0.50 | 50.00 |
| Labour (added cost) | | | 60.00 |
| **100 jars of jam** | | | **220.00** |

Each jar of jam costs 2.20.
:::

### Adding labour and overheads

`Add non-inventory cost into production` moves an amount out of another account and into the cost of the finished goods. In the example, 60 is credited to the account you choose, typically your wages expense account, and becomes part of `Inventory on hand`. That wage cost then reaches the profit and loss statement as cost of sales when the jam is sold, not as wages when it was paid.

### Run Inventory Cost Correction afterwards

The cost of a finished item depends on the unit costs of its materials, and the unit cost of the finished item itself is set by `Inventory Cost Correction`. Run it after entering production orders. It handles chains, where one production order's output is another's material. See [Inventory costing](/inventory/costing/).

### Repairs and improvements to an item in stock

A production order can also add cost to an item you already hold, without making any more of it. Enter the item as the `Finished item` with a `Qty` of 0. List the parts used in the `Bill of materials` and add labour with `Add non-inventory cost into production`.

The parts leave stock. Their cost, and the labour, are added to the value of the finished item. Its quantity stays the same, so its average cost rises.

::: example
A car dealer keeps each car for sale as an inventory item, and spare parts as inventory items too. Before selling a used car, the workshop fits two new tyres from stock and spends 80 of labour. The production order has the car as the finished item with a quantity of 0, two tyres in the bill of materials and 80 of added cost. The tyres leave stock, and the car's cost goes up by the cost of the tyres plus 80. When the car is sold, that full cost becomes cost of sales.
:::

### Things to know

- Production is recorded in one step. There is no separate "work in progress" stage: enter the production order when the goods are finished.
- If the materials actually used differ from the recipe, enter what was actually used.
- To repackage, for example to split a 25 kg sack into 1 kg bags, use a production order: the material is 1 sack and the finished item is 25 bags.

## Which should I use?

- You keep finished goods on the shelf and want to know how many: production order.
- You put the bundle together only when it is ordered: kit.
