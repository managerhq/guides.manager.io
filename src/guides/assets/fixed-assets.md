---
title: Fixed assets and depreciation
description: Record equipment, vehicles and buildings, spread their cost over the years you use them, and deal with selling or scrapping them.
order: 1
widgets: [depreciation]
---
A fixed asset is something the business buys to use for several years: a vehicle, a machine, a computer, furniture, a building. Its cost is not an expense of the year you buy it. It is spread over its useful life. The part charged each year is called **depreciation**.

::: owner
You buy a van for 20,000 and expect to use it for five years. If the whole 20,000 hit this year's profit, this year would look terrible and the next four would look too good, although the van worked equally hard in each. Depreciation charges a share to each year.
:::

## The three accounts

| Account | Kind | Holds |
|---|---|---|
| `Fixed assets, at cost` | Asset | What you paid for the assets |
| `Fixed assets, accumulated depreciation` | Asset (negative) | All depreciation charged so far |
| `Fixed assets - depreciation` | Expense | Depreciation charged in the period |

**Book value** = cost − accumulated depreciation. It is what the asset is carried at on the balance sheet.

## 1. Create the asset

Switch on `Fixed Assets` with `Customize`. Click `New Fixed Asset`.

| Field | What to enter |
|---|---|
| `Code` | Optional: an asset number |
| `Name` | For example "Delivery van, ABC-123" |
| `Description` | Optional: serial number, location |
| `Depreciation rate` | Per cent per year. Used by the depreciation worksheet |
| `Division` | If you use divisions |
| Control accounts | If you created custom ones, for cost and for accumulated depreciation |
| `Custom depreciation expense account` | To charge this asset's depreciation to another expense account |

There is no cost field. The cost comes from the transaction you bought it with.

## 2. Record the purchase

On the payment or purchase invoice for the asset:

1. On the line, choose the account `Fixed assets, at cost`.
2. Choose the asset in the `Fixed asset` field that appears.
3. Enter the amount.

| Account | Debit | Credit |
|---|--:|--:|
| Fixed assets, at cost (Delivery van) | 20,000.00 | |
| Cash & cash equivalents | | 20,000.00 |

The asset's `Acquisition cost` now shows on the `Fixed Assets` tab.

Later costs that improve the asset, such as a new engine, are added the same way. Repairs and servicing are ordinary expenses.

If you already owned the asset before starting with Manager, enter its cost and depreciation to date under `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Record depreciation

Manager does not depreciate automatically. You enter depreciation, typically once a year or once a month.

Switch on `Depreciation Entries`. Click `New Depreciation Entry`.

| Field | What to enter |
|---|---|
| `Date` | The last day of the period |
| `Reference`, `Description` | Optional |
| Lines | `Fixed asset` and `Amount` for each asset |

| Account | Debit | Credit |
|---|--:|--:|
| Fixed assets - depreciation | 4,000.00 | |
| Fixed assets, accumulated depreciation (Delivery van) | | 4,000.00 |

### Let Manager calculate it

`Reports` → `Depreciation Calculation Worksheet` works the amounts out for you.

1. Click `New Report` and enter the period.
2. For each asset it shows the depreciation it calculates, the depreciation you have already entered for the period, and the difference.
3. Use the button on the report to create a depreciation entry for the differences.

The worksheet uses the **declining balance** method: each period it applies the asset's `Depreciation rate` to the book value at the start, in proportion to the number of days. Assets bought during the period are depreciated from the day you bought them.

### Two methods compared

| Method | Each year's charge | Pattern |
|---|---|---|
| Straight line | Cost × rate | The same every year, down to zero |
| Declining balance | Book value × rate | Larger at first, smaller later, never quite zero |

<div data-widget="depreciation"></div>

If you use straight line, or any method your tax rules prescribe, work the amounts out yourself and type them into the depreciation entry. The worksheet is a convenience, not a requirement.

## Read the Fixed Assets tab

| Column | Meaning |
|---|---|
| `Acquisition cost` | Total of what you paid |
| `Depreciation` | Accumulated depreciation |
| `Book value` | Cost less depreciation |
| `Status` | `Active` or `Disposed` |

`Reports` → `Fixed Asset Summary` shows cost, depreciation and book value for a period: a fixed asset register.

## 4. Sell or scrap an asset

1. Edit the asset. Tick `Disposed fixed asset` and enter the `Date of disposal`.
2. Click `Update`.

On that date Manager removes the asset's cost and its accumulated depreciation from the balance sheet, and puts what was left, the book value, into the expense account `Fixed assets - loss on disposal`.

3. If you sold it, record the money received as a receipt and choose `Fixed assets - loss on disposal` as the account.

The account then holds the book value written off, less the sale price. The net figure is your loss on the sale. If the sale price was higher than the book value, the net figure is a gain.

::: example
The van cost 20,000 and has 12,000 of accumulated depreciation, so its book value is 8,000. You sell it for 9,500.

| | Amount |
|---|--:|
| Book value written off (debit to loss on disposal) | 8,000.00 |
| Sale proceeds (credit to loss on disposal) | 9,500.00 |
| **Gain on sale** | **1,500.00** |
:::

Charge depreciation up to the disposal date before you dispose of the asset, if your policy is to do so.

## Low-value items

Most businesses set a threshold below which a purchase is simply an expense, even if it lasts for years: a stapler, a chair. Your tax rules may set this threshold for you.
