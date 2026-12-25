---
title: Intangible assets and amortization
navTitle: Intangible assets
description: Software, licences, patents and goodwill. The same idea as fixed assets, for things you cannot touch.
order: 2
---
An intangible asset is something valuable that has no physical form and lasts more than a year: purchased software, a licence, a patent, a trademark, a franchise fee, goodwill from buying a business.

Like a fixed asset, its cost is spread over its useful life. For intangible assets that spreading is called **amortization** instead of depreciation. Everything else works the same way.

| Fixed assets | Intangible assets |
|---|---|
| `Fixed Assets` tab | `Intangible Assets` tab |
| `Depreciation Entries` tab | `Amortization Entries` tab |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## The steps

1. Switch on `Intangible Assets` and `Amortization Entries` with `Customize`.
2. Create the asset: `New Intangible Asset`, with an `Item name` and an `Amortization rate`.
3. Record the purchase with a payment or purchase invoice. On the line choose `Intangible assets, at cost` and then the asset.
4. At the end of each period, record amortization with `New Amortization Entry`, or let `Reports` → `Amortization Calculation Worksheet` calculate it and click `New Amortization Entry` on the report.
5. When the asset is sold or no longer has any value, edit it, tick `Disposed intangible asset` and enter the date. If you sold it, first record the receipt to `Intangible assets, at cost` → the asset, exactly as for a fixed asset.

For the detail of each step, read [Fixed assets and depreciation](/assets/fixed-assets/) and swap the names using the table above.

If you already held the asset before starting with Manager, enter its cost and amortization to date under `Settings` → `Starting Balances` → `Intangible Assets`.

::: note An asset that did not come from a purchase
Not every intangible asset is bought in one transaction. Part of the price of a business you buy may be goodwill or a customer list. Development costs you first booked as expenses may later have to be carried as an asset, such as a patent. In those cases a [journal entry](/accountants/journal-entries/) moves the amount: debit `Intangible assets, at cost` → the asset, credit the account the cost is in now. Your accounting standards decide when this is allowed.
:::

## What counts

| Usually an intangible asset | Usually an expense |
|---|---|
| Software bought outright with a multi-year licence | Monthly software subscriptions |
| A patent or trademark you paid to acquire | Renewal fees |
| A franchise or licence fee covering several years | Annual licence fees |
| Goodwill paid when buying a business | Advertising, training |

Accounting and tax rules for intangibles vary. Ask your accountant which of your costs qualify.
