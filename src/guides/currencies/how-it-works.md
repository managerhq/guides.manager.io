---
title: How multi-currency works
description: The ideas behind foreign currencies in Manager, with an invoice in euros you can experiment with.
order: 1
widgets: [currency]
---
If you only ever deal in one currency, skip this section. If you have a bank account in another currency, or customers or suppliers who invoice and pay in one, read on.

## Three ideas

### 1. One base currency

Your books are kept in one currency, your **base currency**. Every report is in it. Any amount in another currency is converted to base currency for the books.

### 2. Balances that live in a foreign currency

Some things have a balance that is really in another currency: a euro bank account holds euros, and a customer you invoice in euros owes you euros. Manager keeps the **foreign amount** and its **base currency value** side by side.

These can be in a foreign currency:

- bank and cash accounts
- customers
- suppliers
- employees
- special accounts

Everything else is always in base currency: your income and expense accounts, inventory, fixed assets, capital accounts and other balance sheet accounts.

### 3. Exchange rates change, so values change

A euro you are owed is worth a different number of dollars each day. So:

- When a transaction happens, it is converted at **that day's rate** and its base value is fixed.
- When you look at a report, any foreign balance still open is shown at the **latest rate on or before the report date**.
- The difference is a **foreign exchange gain or loss**.

Manager does that revaluation by itself, every time a report is opened. You never post it.

## Try it

Your books are in US dollars. You invoice a customer 1,000 euros. The example starts with two exchange rates: the day you invoice and the day you are paid. Move them.

Then use the "+ Add" button at the top of the example to add a month-end report in between, and after that an invoice that stays unpaid.

<div data-widget="currency"></div>

Things to try:

- Set the rates equal. No gain or loss.
- Raise the payment rate. The euros turn into more dollars than you recorded as sales: a gain.
- With the month-end report added, raise the end-of-January rate. The debt is worth more dollars: a gain appears in January, although nothing has been paid. That is an **unrealized** gain.
- Change the payment rate again. Once the customer pays, the gain is fixed by what actually arrived. That is a **realized** gain.
- With the unpaid invoice added, untick `The customer pays in February`. The debt stays open and keeps being revalued.

## The same example in figures

| Date | Event | Rate (1 EUR =) | In the books |
|---|---|--:|---|
| 10 Jan | Invoice 1,000 EUR | 1.10 USD | Receivable and sales of 1,100 USD |
| 31 Jan | Month-end | 1.12 USD | Receivable shown at 1,120 USD. January gain: 20 |
| 15 Feb | Customer pays; your bank converts to 1,150 USD | 1.15 USD | Bank up 1,150 USD. Receivable cleared. February gain: 30 |

Total gain: 50, which is 1,150 received less 1,100 recorded as sales.

## Who sets the currency of a document

You do not choose a currency on most documents. It follows from who or what the document is for.

| Document | Its currency is the currency of |
|---|---|
| Sales quote, order, invoice; credit note | The customer |
| Purchase quote, order, invoice; debit note | The supplier |
| Receipt, payment | The bank or cash account |
| Payslip | The employee |
| Journal entry, expense claim | You choose it on the form |

So to invoice someone in euros, make them a euro customer.

## Where gains and losses go

To one account on the profit and loss statement: `Foreign exchange gains (losses)`. Manager adds it when you create your first foreign currency.

## What you need to do

1. Set your base currency and add the foreign currencies. See [Set up currencies](/currencies/setup/).
2. Enter exchange rates regularly: at least at each month-end and year-end.
3. Mark bank accounts, customers and suppliers with their currency.
4. Enter transactions as usual. See [Foreign currency transactions](/currencies/transactions/).

Understanding the gain and loss figures is covered in [Currency gains and losses](/currencies/gains-and-losses/).
