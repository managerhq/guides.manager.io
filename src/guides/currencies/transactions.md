---
title: Foreign currency transactions
description: Invoices, receipts, payments and transfers involving a foreign currency, including paying a foreign invoice from a base-currency bank account.
order: 3
---
Entering a foreign currency transaction is the same as entering any other, with one or two extra fields. Which fields appear depends on the currencies of the things involved.

## Same currency on both sides

A euro customer pays into your euro bank account. A euro supplier is paid from it.

The document is in euros. An `Exchange rate` field appears at the top.

- Leave it empty and Manager fills in the most recent rate from your `Exchange Rates` table on or before the document date.
- Or type the actual rate.

The rate is saved on the document and stays with it. Changing the table later does not alter saved documents.

The same applies to invoices: a sales invoice to a euro customer is in euros and has an `Exchange rate`.

## Different currencies: the Currency amount field

Often the two sides are in different currencies. A euro customer pays, and the money lands in your dollar bank account as dollars.

When a line's account belongs to someone whose currency differs from the document's currency, an extra field appears on that line, labelled with the other currency's code. Call it the **currency amount**.

You then enter both amounts, which is exactly the information on your bank statement and the invoice:

| Field | Enter |
|---|---|
| The line's amount | What moved in the bank account, in the bank account's currency |
| The currency amount | What that settles, in the customer's or supplier's currency |

The exchange rate is implied by the two amounts. You never have to work it out.

It appears on lines to `Accounts receivable`, `Accounts payable`, `Employee clearing account`, special accounts and bank accounts.

### Example: a euro invoice paid into a dollar account

You invoiced a euro customer 1,000 EUR. Your bank credits 1,150 USD.

On the receipt:

- `Received in`: the USD bank account.
- Line: `Accounts receivable` → the customer → the invoice.
- Amount: 1,150.00.
- Currency amount (EUR): 1,000.00.

The invoice is paid in full, in euros. Your bank account is up 1,150 dollars.

### Example: paying a euro supplier from a dollar account

The supplier's invoice is 2,000 EUR. Your bank debits 2,240 USD.

On the payment:

- `Paid from`: the USD bank account.
- Line: `Accounts payable` → the supplier → the invoice.
- Amount: 2,240.00.
- Currency amount (EUR): 2,000.00.

### Example: a base-currency customer pays into a foreign account

A dollar customer pays 500 USD of their invoice into your euro account, which is credited 455 EUR.

- `Received in`: the EUR bank account. Amount: 455.00.
- Currency amount (USD): 500.00.

### If you leave the currency amount empty

Manager converts using the `Exchange Rates` table at the document date. The result will rarely match the invoice exactly, leaving a small balance on it. Enter the currency amount whenever you know it.

## Transfers between your own accounts

On an [inter account transfer](/banking/transfers/) between accounts in different currencies, a second `Amount` appears next to `Received in`. Enter what left one account and what arrived in the other.

| Accounts | You enter |
|---|---|
| Base currency ↔ foreign currency | Both amounts. The rate is implied |
| Foreign ↔ a different foreign currency | Both amounts, plus an `Exchange rate` for the paid-from currency, so the transfer can be valued in base currency |

## Bank fees and the bank's margin

Your bank's rate is usually worse than the market rate, and it may charge a fee. Record what actually happened: the amount that really reached or left your account. The bank's margin ends up in `Foreign exchange gains (losses)` without any extra work. A separate fee shown on the statement is a separate payment, or a second line on the same one, to a bank charges account.

## Journal entries and expense claims

These two have their own `Currency` field. Choose a foreign currency and all amounts on the document are in it, converted at the document's `Exchange rate`.

## Inventory and fixed assets bought in a foreign currency

Inventory and fixed assets are always carried in base currency. A foreign purchase invoice is converted at its own exchange rate, and that base value becomes the item's cost. It is not revalued later. Make sure the exchange rate on such an invoice is right, because it determines your cost.

## Printing a foreign invoice with a base currency total

On a sales invoice to a foreign customer, tick `Total amount in base currency` to print the total in your own currency as well. Some tax authorities require this.
