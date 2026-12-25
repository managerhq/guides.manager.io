---
title: Built-in accounts
description: "Reference: every account Manager creates by itself, where it sits, what makes it appear and what it is for."
order: 2
---
Manager adds accounts to your [chart of accounts](/accountants/chart-of-accounts/) as you start using features. You can rename them, give them a code and move them to another group. You cannot delete them while the feature that needs them is in use. They disappear when it no longer is.

## Balance sheet: assets

| Account | Appears when | Holds |
|---|---|---|
| `Cash & cash equivalents` | You add a bank or cash account | The total of all bank and cash accounts |
| `Accounts receivable` | You add a customer | What customers owe you |
| `Inventory on hand` | You add an inventory item | The cost of stock you own |
| `Negative inventory clearing` | You add an inventory item | Cost attached to items whose quantity owned is zero or negative. Normally empty |
| `Fixed assets, at cost` | You add a fixed asset | What you paid for fixed assets |
| `Fixed assets, accumulated depreciation` | You add a fixed asset | Depreciation charged to date (a negative amount) |
| `Intangible assets, at cost` | You add an intangible asset | What you paid for intangible assets |
| `Intangible assets, accumulated amortization` | You add an intangible asset | Amortization charged to date |
| `Investments` | You add an investment | Investments at market value |
| `Special Accounts` | You add a special account | The total of special accounts on the default control account |
| `Billable time` | You record billable time | Work done and not yet invoiced |
| `Billable expenses` | You enable billable expenses | Costs to be charged on to customers |
| `Withholding tax receivable` | You enable it in `Settings` → `Withholding tax` | Tax customers withheld, awaiting certificates |
| `Withholding tax` | You record a withholding tax receipt | Certified withholding tax you can claim |

## Balance sheet: liabilities

| Account | Appears when | Holds |
|---|---|---|
| `Accounts payable` | You add a supplier | What you owe suppliers |
| `Tax payable` | You add a tax code with a rate, on the default account | Tax collected less tax paid: what you owe the tax authority |
| `Employee clearing account` | You add an employee | What you owe employees, or they owe you |
| `Expense claims` | You add an expense claim payer | What you owe people who paid business costs |
| `Withholding tax payable` | You enable it in `Settings` → `Withholding tax` | Tax you withheld from suppliers and owe the tax authority |
| `Interdivisional loan` | You add a division | What divisions owe each other. Nets to zero for the business |

## Balance sheet: equity

| Account | Appears when | Holds |
|---|---|---|
| `Retained earnings` | Always | All profit and loss to date, plus starting balance offsets and direct postings |
| `Capital Accounts` | You add a capital account | Owners' stakes |
| `Inter Account Transfers` | You add a bank or cash account | A clearing account for transfers recorded as separate payments and receipts. Should be zero |
| `Suspense` | Always, but shown only when it has a balance | Amounts Manager could not place. Should be zero |

## Profit and loss: income

| Account | Appears when | Holds |
|---|---|---|
| `Inventory - sales` | You add an inventory item | Sales of inventory items |
| `Billable time - invoiced` | You record billable time | Time invoiced |
| `Billable time - movement` | You record billable time | Time recorded less time invoiced or written off |
| `Billable expenses - invoiced` | You enable billable expenses | Expenses recharged |
| `Late payment fees` | You record a late payment fee | Fees charged to customers |
| `Investment gains (losses)` | You add an investment | Change in market value of investments |

## Profit and loss: expenses

| Account | Appears when | Holds |
|---|---|---|
| `Inventory - cost` | You add an inventory item | Cost of inventory items sold |
| Inventory write-offs | You record an inventory write-off | Cost of stock written off |
| `Billable expenses - cost` | You enable billable expenses | Cost of expenses recharged |
| `Fixed assets - depreciation` | You add a fixed asset | Depreciation for the period |
| `Fixed assets - loss on disposal` | You dispose of a fixed asset | Book value of assets disposed of, less proceeds |
| `Intangible assets - amortization` | You add an intangible asset | Amortization for the period |
| `Intangible assets - loss on disposal` | You dispose of an intangible asset | Book value of intangibles disposed of, less proceeds |
| `Foreign exchange gains (losses)` | You add a foreign currency | Exchange gains and losses, realized and unrealized |
| `Rounding expense` | You use `Rounding` on a sales invoice | Rounding differences |

## Control accounts and their custom versions

Many of the balance sheet accounts above are control accounts: one line that totals a subledger. You can create more of each kind under `Settings` → `Control Accounts` and assign records to them. Once nothing uses the default one, it disappears. See [Control accounts](/accountants/control-accounts/).

## Accounts you create

Everything else: your sales accounts for services, every ordinary expense, loans, share capital, accruals and prepayments. See [Chart of accounts](/accountants/chart-of-accounts/).
