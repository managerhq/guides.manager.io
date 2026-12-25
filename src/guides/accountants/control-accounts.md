---
title: Control accounts
description: The balance sheet lines that total your customers, suppliers, bank accounts and other subledgers, and how to split them.
order: 3
---
A control account is one line on the balance sheet that stands for many individual balances.

::: owner
`Accounts receivable` on your balance sheet says customers owe you 12,400 in total. It does not say who. The `Customers` tab does: each customer has their own balance, and the balances add up to 12,400. The line on the balance sheet is the control account. The list of customers behind it is called a subledger.
:::

## The control accounts Manager creates

| Subledger (tab) | Default control account | Where it sits |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Assets |
| `Customers` | `Accounts receivable` | Assets |
| `Suppliers` | `Accounts payable` | Liabilities |
| `Inventory Items` | `Inventory on hand` | Assets |
| `Fixed Assets` | `Fixed assets, at cost` and `Fixed assets, accumulated depreciation` | Assets |
| `Intangible Assets` | `Intangible assets, at cost` and `Intangible assets, accumulated amortization` | Assets |
| `Investments` | `Investments` | Assets |
| `Employees` | `Employee clearing account` | Liabilities |
| `Capital Accounts` | `Capital Accounts` | Equity |
| `Special Accounts` | `Special Accounts` | Assets |

Each appears when you add the first record on its tab.

## Using a control account on a transaction

When you pick a control account on a line, Manager asks which sub-account you mean:

- `Accounts receivable` asks for the `Customer`, and optionally the `Invoice`.
- `Accounts payable` asks for the `Supplier`, and optionally the `Invoice`.
- `Fixed assets, at cost` asks for the `Fixed asset`.
- `Capital Accounts` asks for the capital account.
- `Employee clearing account` asks for the `Employee`.

If you leave the sub-account empty, Manager cannot tell whose balance to change and posts the amount to `Suspense`.

## Why you might want more than one

The default gives you one line per subledger. Sometimes that is not enough:

| Situation | Custom control accounts to create |
|---|---|
| A credit card is a debt, not an asset | A liability control account "Credit cards" for bank accounts |
| You want each bank shown on its own line | One control account per bank |
| Loans to and from related parties, kept as special accounts | "Loans receivable" under assets and "Loans payable" under liabilities |
| Vehicles and machinery shown separately | "Vehicles, at cost", "Machinery, at cost", and matching accumulated depreciation accounts |
| Raw materials and finished goods shown separately | Two inventory control accounts |
| Trade and non-trade receivables | Two customer control accounts |
| Wages payable and staff loans | Two employee control accounts |

## Create a custom control account

1. Go to `Settings` → `Control Accounts`.
2. Choose the kind of subledger it is for.
3. Click `New Control Account`.
4. Enter a `Name`, optionally a `Code`, and choose the `Group` on the balance sheet where it belongs. Click `Create`.

## Assign records to it

Once at least one custom control account exists for a subledger, every record in that subledger has a `Control account` field on its form.

1. Open the record with `Edit`: the bank account, customer, fixed asset and so on.
2. Choose the control account in `Control account`.
3. Click `Update`.

Leaving the field empty keeps the record on the default control account. Fixed assets have two fields, one for cost and one for accumulated depreciation.

All of the record's transactions, past and future, move to the new control account at once. If no record uses the default control account any more, it disappears from the chart of accounts. It is still the default: a new record with an empty `Control account` field brings it back.

::: example Fixed assets by category
A business wants land and buildings, motor vehicles and furniture on separate lines, each with its own accumulated depreciation.

1. Under `Settings` → `Control Accounts`, create three control accounts for fixed assets at cost: "Land and buildings", "Motor vehicles" and "Furniture".
2. Create three more for accumulated depreciation: "Land and buildings, accumulated depreciation" and the same for the other two.
3. Put all six in the same balance sheet group, so each cost line sits with its depreciation line.
4. Edit each asset on the `Fixed Assets` tab and choose its two control accounts.
:::

::: example A credit card
1. `Settings` → `Control Accounts`, kind bank accounts, `New Control Account`, name "Credit cards", group `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, name "Company Visa", `Control account` "Credit cards".
3. Record card purchases as payments from "Company Visa". Record paying the card off as an inter account transfer from your bank account to "Company Visa".

The card's balance now appears under liabilities.
:::

## When you no longer need one

Open the control account with `Edit` and tick `Inactive`. It is hidden from selection lists and keeps its history. Only control accounts you created can be made inactive, not the built-in ones.
