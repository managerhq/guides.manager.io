---
title: Special accounts
description: A flexible place for loans, deposits, retentions and anything else you need many separate balances for.
order: 4
---
Sometimes you need many accounts of the same kind, each with its own balance, that are neither customers, suppliers, employees nor bank accounts. Creating a separate account in the chart of accounts for each would clutter your balance sheet. Special accounts solve this.

A special account works like a customer or supplier: it has its own balance, and all special accounts of one kind add up to one line on the balance sheet.

## What they are good for

| Use | Each special account is | Control account under |
|---|---|---|
| Loans you have taken | One loan | Liabilities |
| Loans you have given | One borrower | Assets |
| Security deposits you hold from customers or tenants | One customer or tenant | Liabilities |
| Deposits you have paid | One landlord or supplier | Assets |
| Retentions held on contracts | One contract | Assets or liabilities |
| Money held in trust for clients | One client | Liabilities |
| Directors' or shareholders' loan accounts | One person | Liabilities or assets |
| Gift cards and store credit | One card or customer | Liabilities |

Special accounts are balance sheet accounts only. They cannot be used for income or expenses.

## Set up

1. Switch on `Special Accounts` with `Customize`.
2. Decide where they belong on the balance sheet. By default every special account rolls up into one line called `Special Accounts` under assets. For liabilities, or to separate different kinds, create custom control accounts: `Settings` → `Control Accounts`, for special accounts, `New Control Account`, with a name such as "Loans payable" and the right balance sheet group. See [Control accounts](/accountants/control-accounts/).
3. Click `New Special Account`.

| Field | What to enter |
|---|---|
| `Name` | For example "Equipment loan, First Bank" |
| `Code` | Optional |
| `Currency` | If the balance is kept in a foreign currency |
| `Tax Code` | A default tax code for transactions on the account, if any |
| `Division` | If you use divisions |
| `Control account` | The control account it rolls up into |

## Use it

On any receipt, payment, invoice or journal entry line, choose the control account (for example "Loans payable") and then the special account.

::: example A loan
1. Control account "Loans payable" under liabilities. Special account "Equipment loan, First Bank" in it.
2. The loan arrives: receipt of 30,000 to "Loans payable" → "Equipment loan, First Bank".
3. Each month you repay 900, of which 200 is interest: payment with two lines, 700 to the special account and 200 to an "Interest expense" account.

The `Special Accounts` tab shows the balance still owed.
:::

::: example A customer's security deposit
1. Control account "Customer deposits held" under liabilities. One special account per customer.
2. Deposit received: receipt to the special account.
3. Deposit returned: payment to the special account.
:::

::: example Money held in trust
A property manager collects rent for the owners of the buildings she looks after. She creates a control account "Trust funds payable" under liabilities and one special account for each property. Rent received goes to the property's special account. Money paid on to the owner, or spent on the property, comes out of it. The balance sheet shows one line however many properties she manages, and the `Special Accounts` tab shows what is held for each.
:::

::: example Store credit
1. Control account "Store credit" under liabilities. One special account for each gift card or customer.
2. A gift card is sold for 400: receipt to the special account.
3. The customer buys something for 500 and uses the card: a receipt with two lines, 500 to your sales account and −400 to the special account. The customer pays the remaining 100.

The special account is back to zero, so the same credit cannot be used twice. You can look up a customer's balance on the `Special Accounts` tab even if they forget the card.
:::

When a special account is finished with, such as a loan that has been repaid, edit it and tick `Inactive`. It cannot be deleted while transactions refer to it.

## Special account or something else?

| You need | Use |
|---|---|
| One or two loans | A plain liability account in the chart of accounts is enough |
| Many balances of the same kind | Special accounts |
| A balance per owner | [Capital accounts](/assets/capital-accounts/) |
| A balance per customer for goods and services | [Customers](/sales/customers/) |
| A prepayment from a customer towards an invoice | The customer's own account: see [Getting paid](/sales/getting-paid/) |
