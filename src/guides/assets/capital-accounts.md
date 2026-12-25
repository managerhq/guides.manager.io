---
title: Capital accounts
description: Keep track of what each owner has put into the business, taken out, and earned.
order: 3
---
A capital account records one owner's stake in the business. Use it for sole proprietors, partners, and members of similar owner-run businesses.

::: owner
The business and its owner are separate in the books, even if the law treats them as one. When you move your own money into the business bank account, the business has not earned it: it owes it to you. When you take money out for yourself, the business has not spent it: it has given some of your stake back. A capital account is where both are recorded.
:::

## Set up

1. Switch on `Capital Accounts` with `Customize`.
2. Click `New Capital Account` and enter the owner's name. Add one for each owner.

All capital accounts add up to the line `Capital Accounts` under equity on the balance sheet. The balance of each is on the `Capital Accounts` tab.

How many you need depends on the business: one for a sole proprietor, one for each partner in a partnership, one for each beneficiary of a trust, one for each member of a fund.

You can rename the balance sheet line, for example to "Owner's equity" for a sole proprietor. Edit the account under `Settings` → `Chart of Accounts`.

When an owner leaves, their capital account cannot be deleted, because transactions refer to it. Edit it and tick `Inactive`.

## Record owner transactions

| What happened | Record | Line |
|---|---|---|
| The owner puts money into the business | Receipt | `Capital Accounts` → the owner |
| The owner takes money out | Payment | `Capital Accounts` → the owner |
| The business pays a private bill for the owner | Payment | `Capital Accounts` → the owner |
| The owner pays a business cost from their own pocket | [Expense claim](/purchases/expense-claims/) with the owner as `Paid by` | The expense account |
| The owner takes stock for themselves | [Inventory write-off](/inventory/locations-and-write-offs/) | Account: `Capital Accounts` → the owner |
| A payment is partly private, such as a phone bill | Payment with two lines | The expense account for the business share, `Capital Accounts` → the owner for the rest |

None of these is income or an expense, so none changes profit.

## Subaccounts: seeing what the balance is made of

A capital account's balance is a single figure. To see how it is made up, use subaccounts. Go to `Settings` → `Capital subaccounts` and create, for example:

- Funds contributed
- Drawings
- Share of profit

The same subaccounts apply to every capital account. When you post to `Capital Accounts`, you then choose the owner and the subaccount.

`Reports` → `Capital Accounts Summary` shows each owner's opening balance, movements by subaccount and closing balance.

## Profit

Profit is not added to capital accounts automatically. It accumulates in `Retained earnings`.

- **Sole proprietor:** you can leave it there. Equity is `Capital Accounts` plus `Retained earnings`, and both belong to you.
- **Partnership:** at year-end, share the profit between the partners with a journal entry. This stops profit piling up in `Retained earnings` year after year, and shows how much of it now belongs to each partner.

| Account | Debit | Credit |
|---|--:|--:|
| Retained earnings | 60,000.00 | |
| Capital Accounts → Partner A → Share of profit | | 36,000.00 |
| Capital Accounts → Partner B → Share of profit | | 24,000.00 |

See [Year-end](/accountants/year-end/).

## Owner's wages

In many countries a sole proprietor or partner cannot be an employee of their own business, and money they take is drawings, not wages. Record it to their capital account. A company director who is on the payroll is an [employee](/payroll/employees/). Ask your accountant which applies.

## Companies

A company's equity is usually share capital and retained earnings, not capital accounts. Create a "Share capital" account under `Equity` in the chart of accounts. For a director's or shareholder's loan account, use a [special account](/assets/special-accounts/) or a liability account.
