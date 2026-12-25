---
title: Locations, transfers and write-offs
description: Track stock in more than one place, move it between them, and record stock that is lost, damaged or used.
order: 4
---
## Inventory locations

If you keep stock in more than one place, such as a warehouse and a shop, or two warehouses, or a van, Manager can track the quantity on hand at each.

### Set up locations

Go to `Settings` → `Inventory Locations`. There is always one built-in location, the default one, which you can rename. Click `New Inventory Location` to add others. Each has a `Name` and an optional `Code`.

### Use them

Once you have more than one location, documents that physically move goods ask where:

| Document | Field |
|---|---|
| Goods receipt | `To` |
| Delivery note | `From` |
| Sales invoice with `Also acts as delivery note` | `Inventory Location` |
| Purchase invoice with `Also acts as goods receipt` | `Inventory Location` |
| Receipt, payment or expense claim with an inventory item | `Inventory Location` |
| Inventory write-off, production order | `Inventory Location` |

If you leave it empty, the default location is used.

### See quantities by location

- Click an item's `Qty on hand` on the `Inventory Items` tab.
- `Reports` → `Inventory Quantity by Location`.

Locations apply to `Qty on hand` only. Ownership and cost are tracked for the item as a whole: the average cost is the same wherever the item is.

## Inventory transfers

A transfer moves stock from one location to another. It does not change how much you own or what it is worth, and it does not touch your accounts.

Switch on `Inventory Transfers` with `Customize`. Click `New Inventory Transfer`.

| Field | What to enter |
|---|---|
| `Date` | When the goods moved |
| `Reference` | Optional |
| `From` | The location they left |
| `To` | The location they went to |
| Lines | `Item`, `Qty` |

`Qty on hand` goes down at one location and up at the other. The total is unchanged.

## Inventory write-offs

A write-off removes stock that is gone for a reason other than a sale:

- damaged, expired or stolen goods,
- a shortage found in a stock count,
- goods used by the business itself, or given away as samples.

Switch on `Inventory Write-offs`. Click `New Write-off`.

| Field | What to enter |
|---|---|
| `Date` | When the loss happened or was found |
| `Reference` | Optional |
| `Inventory Location` | Where the stock was |
| `Description` | Why |
| Lines | `Inventory Item`, `Qty` |
| `Account` | The expense account that takes the cost. Leave it on the default for ordinary losses |
| `Tax Code` | If your tax rules require tax on goods taken for own use |
| `Project`, `Division` | If you use them |

### What it does

`Qty on hand` and `Qty owned` go down. The cost of the items, at their unit cost on that date, moves out of `Inventory on hand`.

Writing off 3 units with a unit cost of 6.00:

| Account | Debit | Credit |
|---|--:|--:|
| Inventory write-offs | 18.00 | |
| Inventory on hand | | 18.00 |

### Choosing a different account

| Situation | Account |
|---|---|
| Samples given away | A marketing expense account |
| Goods used in the office | The relevant expense account |
| Stock turned into equipment for the business | `Fixed assets, at cost`, then the asset |
| Goods taken by the owner | `Capital Accounts` → the owner, as drawings |

## Stock counts

Count your stock regularly: at year-end at least.

1. Add the `Qty on hand` column to the `Inventory Items` list, and click `Copy to clipboard` to paste it into a spreadsheet as a count sheet.
2. Count.
3. For each item where the count is **lower** than Manager's figure, enter a write-off for the difference.
4. For each item where the count is **higher**, find out why first. Usually a purchase or goods receipt was not entered, or a sale was entered twice. Fix that. If you find no cause, record the surplus with a journal entry that debits `Inventory on hand` with the item and quantity and credits the write-off account.
5. Run `Inventory Cost Correction`.

To enter many write-off lines at once, use `Batch Create`. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).
