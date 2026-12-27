---
title: What every transaction posts
description: "Reference: the debits and credits Manager derives from each kind of document, including tax, inventory and foreign currency effects."
order: 1
---
Manager stores documents and derives the general ledger from them. This page lists what each document posts. Use it to predict the effect of a document, to explain a figure, or when writing software that creates documents through the [API](/admin/api/).

Conventions:

- **Dr** is a debit, **Cr** a credit.
- Postings are dated on the document's date unless stated.
- "The line's account" means the account chosen on the line, or the account implied by the item on the line.
- Control accounts are always posted together with their sub-account: the customer, supplier, employee, asset and so on.
- Amounts are converted to base currency at the document's exchange rate.

## Documents that post nothing

These record intentions or physical movements. They never affect an account balance.

| Document | Effect |
|---|---|
| Sales quote, purchase quote | None |
| Sales order | `Qty reserved` |
| Purchase order | `Qty on order` |
| Delivery note | `Qty on hand` down. `Qty to deliver` down, or `Qty to invoice` up if the goods are not invoiced yet |
| Goods receipt | `Qty on hand` up. `Qty to receive` down, or `Qty awaiting invoice` up if the goods are not invoiced yet |
| Inventory transfer | `Qty on hand` moves between locations |

See [The quantities Manager tracks](/inventory/quantities/).

## Bank and cash

### Receipt

| | Account |
|---|---|
| Dr | The bank or cash account (within `Cash & cash equivalents`), for the total |
| Cr | The line's account, for each line's net amount |
| Cr | The tax code's account (normally `Tax payable`), for tax on each line |

Extra effects:

- A line with an inventory item is a cash sale: it also posts the cost of sales pair shown under Sales invoice, and reduces `Qty on hand` and `Qty owned`.
- A line with no account posts to `Suspense`.
- With `Fixed total`, any difference between the total and the lines posts to `Suspense`.

### Payment

| | Account |
|---|---|
| Dr | The line's account, for each line's net amount |
| Dr | The tax code's account, for tax on each line |
| Cr | The bank or cash account, for the total |

A line with an inventory item debits `Inventory on hand` and increases `Qty on hand` and `Qty owned`.

### Inter account transfer

| | Account |
|---|---|
| Dr | The bank account received in |
| Cr | The bank account paid from |

The two bank accounts are posted directly. The account `Inter Account Transfers` is used only when a transfer is recorded as a separate payment and receipt, each coded to it: see [Transfers between accounts](/banking/transfers/).

### Bank reconciliation

Posts nothing. It compares a statement balance with cleared transactions.

## Sales

### Sales invoice

| | Account |
|---|---|
| Dr | `Accounts receivable` (customer, this invoice), for the total |
| Cr | The line's account, for each line's net amount. For an inventory item: `Inventory - sales`, or the item's custom income account |
| Cr | The tax code's account, for tax |

For each line with an inventory item, additionally:

| | Account | Amount |
|---|---|---|
| Dr | `Inventory - cost`, or the item's custom expense account | Qty × the item's unit cost on the invoice date |
| Cr | `Inventory on hand` | The same |

Options:

| Option | Posting |
|---|---|
| `Rounding` | The rounding difference to `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (customer), Cr `Accounts receivable`, for the withheld amount |

Quantities: `Qty owned` down. `Qty to deliver` up, or `Qty on hand` down if `Also acts as delivery note` is ticked. If the goods were delivered before the invoice, `Qty to invoice` goes down and `Qty to deliver` does not change.

### Credit note

The reverse of a sales invoice.

| | Account |
|---|---|
| Dr | The line's account, net |
| Dr | The tax code's account, tax |
| Cr | `Accounts receivable` (customer; the chosen invoice, or matched automatically) |

For inventory items: Dr `Inventory on hand`, Cr `Inventory - cost`, at the unit cost on the credit note date.

### Late payment fee

| | Account |
|---|---|
| Dr | `Accounts receivable` (customer, the invoice) |
| Cr | `Late payment fees` |

### Billable time

| When | Dr | Cr |
|---|---|---|
| Entered | `Billable time` (customer) | `Billable time - movement` |
| Invoiced, on the invoice date | `Billable time - movement` | `Billable time` (customer) |
| | (and the invoice line credits `Billable time - invoiced`) | |
| Written off, on the write-off date | `Billable time - movement` | `Billable time` (customer) |

### Withholding tax receipt

| | Account |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (customer) |

## Purchases

### Purchase invoice

| | Account |
|---|---|
| Dr | The line's account, net. For an inventory item: `Inventory on hand` |
| Dr | The tax code's account, tax |
| Cr | `Accounts payable` (supplier, this invoice), for the total |

Options:

| Option | Posting |
|---|---|
| `Freight-in` | The freight amount is added to the inventory lines in proportion to their value |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (supplier) |

Quantities: `Qty owned` up. `Qty to receive` up, or `Qty on hand` up if `Also acts as goods receipt` is ticked. If the goods were received before the invoice, `Qty awaiting invoice` goes down and `Qty to receive` does not change.

### Debit note

The reverse of a purchase invoice: Dr `Accounts payable`; Cr the line's account or `Inventory on hand`; Cr tax.

### Expense claim

| | Account |
|---|---|
| Dr | The line's account, net |
| Dr | The tax code's account, tax |
| Cr | Depends on `Paid by`: an employee → `Employee clearing account`; a capital account → `Capital Accounts`; an expense claim payer → `Expense claims` |

## Payroll

### Payslip

| | Account | Amount |
|---|---|---|
| Dr | Each earnings item's expense account | Earnings |
| Cr | Each deduction item's account | Deductions |
| Cr | `Employee clearing account` (employee) | Net pay = earnings − deductions |
| Dr | Each contribution item's expense account | Contributions |
| Cr | Each contribution item's liability account | Contributions |

## Assets

### Depreciation entry

| | Account |
|---|---|
| Dr | `Fixed assets - depreciation`, or the asset's custom expense account |
| Cr | `Fixed assets, accumulated depreciation` (asset) |

### Amortization entry

| | Account |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (asset) |

### Disposal of a fixed or intangible asset

Not a document: it follows from ticking the disposal checkbox on the asset. On the disposal date:

| | Account | Amount |
|---|---|---|
| Dr | Accumulated depreciation (asset) | Accumulated depreciation |
| Dr | `Fixed assets - loss on disposal`, or the account chosen | Book value |
| Cr | `Fixed assets, at cost` (asset) | Cost |

Sale proceeds recorded against the asset at cost, dated on or before the disposal date, reduce the amount that goes to loss on disposal. See [Fixed assets](/assets/fixed-assets/).

## Inventory

### Inventory write-off

| | Account | Amount |
|---|---|---|
| Dr | The write-off account chosen (default: the inventory write-offs expense account) | Qty × unit cost on that date |
| Cr | `Inventory on hand` | The same |

### Production order

| | Account | Amount |
|---|---|---|
| Cr | `Inventory on hand`, for each material | Qty × unit cost |
| Cr | Each non-inventory cost account added | The amount entered |
| Dr | `Inventory on hand`, for the finished item | The total of the above |

### Unit cost

Every "unit cost" above is the item's entry in `Settings` → `Inventory Unit Costs` with the latest date on or before the transaction date. With no entry, the cost is zero. See [Inventory costing](/inventory/costing/).

## Journal entry

Exactly the debits and credits entered, plus tax lines where a tax code is used. An unbalanced difference posts to `Suspense`.

## Starting balances

Each starting balance posts to its own account and takes its other side from `Retained earnings`. Starting balances come before all dated transactions. See [Starting balances](/accountants/starting-balances/).

## Tax

| On the line | Posting |
|---|---|
| Tax-exclusive amount | Net to the line's account; tax added and posted to the tax code's account |
| Tax-inclusive amount | Tax = amount ÷ (100 + rate) × rate, taken out of the amount; the rest to the line's account |
| `Reverse charged` code | The tax is posted twice, as a debit and a credit, netting to zero |
| `Pass-through (100%)` code | The whole line amount to the tax code's account |
| A code with multiple rates | Each component to its own account |

## Entries Manager adds when reporting

These are not stored and not tied to a document. They are worked out each time a report runs.

| Entry | What it does | See |
|---|---|---|
| Profit to equity | Every posting to an income or expense account is also counted in `Retained earnings` on the balance sheet | [Year-end](/accountants/year-end/) |
| Foreign currency revaluation | Restates each foreign-currency balance at the latest rate on or before the report date; the difference to `Foreign exchange gains (losses)` | [Currency gains and losses](/currencies/gains-and-losses/) |
| Investment revaluation | Restates each investment at quantity × latest market price; the difference to `Investment gains (losses)` | [Investments](/assets/investments/) |
| Negative inventory | Moves the value of items with zero or negative quantity owned from `Inventory on hand` to `Negative inventory clearing` | [Inventory problems](/inventory/troubleshooting/) |
| Automatic invoice matching | Applies receipts, payments and credits that name no invoice to invoices in order of due date | [Getting paid](/sales/getting-paid/) |
| Cash basis | When a report uses `Cash basis`: removes the unpaid proportion of each invoice's income, expense and tax | [Profit is not cash](/concepts/profit-vs-cash/) |
| Interdivisional loan | Balances each division when a transaction crosses divisions | [Divisions and projects](/accountants/divisions-and-projects/) |
