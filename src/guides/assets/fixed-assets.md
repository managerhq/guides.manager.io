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
| `Item code` | Optional: an asset number |
| `Item name` | For example "Delivery van, ABC-123" |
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

Creating the asset records nothing in your accounts. Until you enter the purchase, it sits on the `Fixed Assets` tab with no cost. Which document you use depends on how you paid:

| How you bought it | Record |
|---|---|
| Paid at once from a bank or cash account | Payment |
| On credit from a supplier | [Purchase invoice](/purchases/purchase-invoices/) |
| Someone paid from their own pocket | [Expense claim](/purchases/expense-claims/) |
| With a loan that paid the seller directly | [Journal entry](/accountants/journal-entries/): debit `Fixed assets, at cost` → the asset, credit the loan account |

::: note Loan repayments are not part of the asset
When a loan pays for an asset, create a liability account for the loan first. Repayments go to that loan account, and the interest to an expense account. They do not change the asset's cost, depreciation or book value.
:::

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

Manager adds up what you enter. On the `Fixed Assets` tab, click an asset's `Depreciation` figure to see every entry made for it.

::: example Straight line, monthly
A packaging machine costs 10,500 and should last 10 years, which is 120 months. Each month you enter 10,500 ÷ 120 = 87.50.
:::

### Let Manager calculate it

`Reports` → `Depreciation Calculation Worksheet` works the amounts out for you.

1. Click `New Report` and enter the period.
2. For each asset it shows the depreciation it calculates, the depreciation you have already entered for the period, and the difference.
3. Click `New Depreciation Entry` on the report. Manager fills in a depreciation entry with the differences, dated the last day of the period. Check the figures, change any you need to, and click `Create`.

The worksheet uses the **declining balance** method: each period it applies the asset's `Depreciation rate` to the book value at the start, in proportion to the number of days. Assets bought during the period are depreciated from the day you bought them.

Two things to know:

- **Work in date order.** The worksheet starts from each asset's book value on the first day of the period. If depreciation for an earlier period has not been entered yet, that book value is too high and so is the result. Enter earlier periods first.
- **The rate is per 365 days.** A day's depreciation is the yearly rate ÷ 365, so a leap year comes out very slightly higher than a normal year.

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

When an asset is sold, scrapped, lost or given away, take it off the balance sheet. Otherwise cost and accumulated depreciation keep growing with assets you no longer have.

Do it in this order:

1. **Charge depreciation** up to the disposal date, if your policy is to do so.
2. **If you sold it, record the sale first.** Enter a receipt (or a sales invoice, if the buyer pays later) dated on or before the disposal date. On the line choose the account `Fixed assets, at cost` and then the asset, and enter the sale price. This reduces what the asset stands at in your books.
3. **Mark it disposed.** Edit the asset, tick `Disposed fixed asset`, enter the `Date of disposal` and click `Update`.

On the disposal date Manager removes whatever is left for the asset in `Fixed assets, at cost` and in `Fixed assets, accumulated depreciation`, and puts the difference into the expense account `Fixed assets - loss on disposal`. To use another account, choose it in the `Account` field that appears next to the date.

Because the sale price was already taken off the asset, the amount that reaches `Fixed assets - loss on disposal` is the book value less the sale price: your loss on the sale. If you sold for more than book value it is a negative expense, which is a gain. If you scrapped the asset and got nothing, it is the whole book value.

::: example
The van cost 20,000 and has 12,000 of accumulated depreciation, so its book value is 8,000. You sell it for 9,500.

The receipt:

| Account | Debit | Credit |
|---|--:|--:|
| Cash & cash equivalents | 9,500.00 | |
| Fixed assets, at cost (Delivery van) | | 9,500.00 |

The disposal, made by Manager:

| Account | Debit | Credit |
|---|--:|--:|
| Fixed assets, accumulated depreciation (Delivery van) | 12,000.00 | |
| Fixed assets, at cost (Delivery van) | | 10,500.00 |
| Fixed assets - loss on disposal | | 1,500.00 |

A credit of 1,500 in an expense account: a gain on the sale of 1,500.
:::

::: warning Record the sale before you tick the box
A disposed asset can no longer be chosen on new transactions, and only amounts dated on or before the disposal date are included in the disposal. If you have already disposed of the asset, either untick the box, enter the sale and tick it again, or record the receipt straight to `Fixed assets - loss on disposal`. The profit figure is the same either way.
:::

`Reports` → `Fixed Asset Summary` shows the whole story for a period. For each asset, purchases appear under `Acquisition cost`, a sale recorded as above under `Consideration received`, and the amounts removed on disposal under `Profit (loss)`. A sale recorded straight to `Fixed assets - loss on disposal` does not appear on this report, because it was not posted to the asset.

A disposed asset stays on the `Fixed Assets` tab with the status `Disposed`, and its history is kept.

## Writing off the whole cost in the first year

Some tax rules let you deduct the full cost of an asset in the year you buy it. Still create the asset and record the purchase as above. Then enter a depreciation entry for the whole cost. The asset stays on your register with a book value of zero, which is what you want: you still own it, and if you sell it later the sale price is a gain.

If such rules require the asset to stay in use for a number of years, keep track with [custom fields](/customize/custom-fields/) on fixed assets, for example the date it was put into service, the method used and the date the period ends. Shown as columns, they turn the `Fixed Assets` tab into a register you can check before disposing of anything.

## Low-value items

Most businesses set a threshold below which a purchase is simply an expense, even if it lasts for years: a stapler, a chair. Your tax rules may set this threshold for you.
