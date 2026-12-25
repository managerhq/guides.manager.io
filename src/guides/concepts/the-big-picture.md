---
title: Accounting in ten minutes
navTitle: Accounting in ten minutes
description: The whole idea of bookkeeping on one page, for people who have never studied it. With a small bakery you can run yourself.
order: 1
widgets: [ledger]
---
You do not need to be an accountant to use Manager. You do need a rough picture of what the numbers on the screen mean, because Manager shows them to you from the first day. This page gives you that picture.

## What bookkeeping answers

Keeping books answers two questions:

1. **Where does the business stand right now?** What does it have, and who has a claim on it?
2. **How did it do over a period?** Did it earn more than it used up?

Each question has its own report. The first is the **balance sheet**. The second is the **profit and loss statement**. In Manager both are on the first screen you see, the `Summary` tab, side by side.

## Five kinds of accounts

Everything you record is sorted into **accounts**. An account is just a named pile, like "money in the bank" or "rent". Every account belongs to one of five kinds:

| Kind | What it holds | Examples | Report |
|---|---|---|---|
| **Assets** | What the business has | Money in the bank, money customers owe you, stock, equipment | Balance sheet |
| **Liabilities** | What the business owes to others | Unpaid supplier bills, loans, tax collected for the government | Balance sheet |
| **Equity** | What is left for the owners | Money the owners put in, plus profit kept in the business | Balance sheet |
| **Income** | What the business earned | Sales, interest received | Profit and loss |
| **Expenses** | What the business used up to earn it | Rent, wages, the cost of the goods it sold | Profit and loss |

## The one rule

Everything the business has came from somewhere. Either someone lent it, or the owners provided it, or the business earned it. So this is always true:

**Assets = Liabilities + Equity**

That sentence is called the accounting equation. It is the reason a balance sheet "balances". It is not something you have to make true: if every event is recorded properly, it cannot be false.

Profit belongs to the owners, so **profit is part of equity**. When the business earns 100, its assets grow by 100 and so does equity. That is the link between the two reports.

## Every event touches two accounts

Because the equation must stay true, nothing can change in only one place. If money arrives in the bank, there is always a reason: a customer paid, a loan came in, the owner added funds. Recording both sides of every event is called **double-entry bookkeeping**.

The two sides have odd names, **debit** and **credit**. For now treat them as "left side" and "right side". The next guide, [Debits and credits](/concepts/debits-and-credits/), explains them properly.

## Try it: run a bakery

Click the events below in any order. Watch two things: the entry that is recorded, and the two bars that always stay the same length.

The example starts small, with five events. When that makes sense, use the "+ Add" button at the top of it to bring in the two reports, then selling on credit and borrowing, then stock.

<div data-widget="ledger"></div>

Things worth trying:

In the simple version:

- Click `Owner puts in 10,000`. Cash is 10,000 and nothing was earned. **Money coming in is not the same as income.**
- Click `Buy an oven for 3,000`. The bars do not change length. **Buying something that lasts is not an expense.** It swaps one asset for another.
- Click `Sell 400 of bread for cash`, then `Pay 600 rent`. Income makes the owners’ side grow, an expense makes it shrink.

After adding the two reports, repeat those clicks and watch which report each event lands on.

After adding credit and loans:

- Click `Borrow 5,000 from the bank`. Cash goes up and profit does not. Borrowing is not income either.
- Click `Invoice a café 1,200 for cakes`. Profit rises although no money has arrived. **You earn income when you make the sale, not when you are paid.**
- Click `The café pays 1,200`. Cash goes up. Profit does not change.
- Click `Owner takes out 500`. Cash goes down. Profit does not change. **Money the owner takes is not an expense.**

After adding stock:

- Click `Buy 800 of flour on credit`. No expense yet: the flour is an asset on your shelf.
- Click `Invoice a café 1,200 for cakes`. This time the sale also moves 500 of ingredients from the shelf into an expense, so profit rises by 700, not 1,200.

::: manager How this looks in Manager
You never type entries like the ones above. You fill in a receipt, a payment, a sales invoice or a purchase invoice, and Manager makes the entry. The bakery's `Cash & cash equivalents`, `Accounts receivable` and `Accounts payable` are accounts Manager creates for you. See [How Manager keeps the books for you](/concepts/documents-not-journals/).
:::

## The same example in a table

If you prefer reading to clicking, here is one path through the bakery's month.

| Event | Assets | Liabilities | Equity | Profit so far |
|---|--:|--:|--:|--:|
| Owner puts in 10,000 | 10,000 | 0 | 10,000 | 0 |
| Borrow 5,000 from the bank | 15,000 | 5,000 | 10,000 | 0 |
| Buy an oven for 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Buy 800 of flour on credit | 15,800 | 5,800 | 10,000 | 0 |
| Invoice a café 1,200 (cakes cost 500) | 16,500 | 5,800 | 10,700 | 700 |
| The café pays 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pay 600 rent | 15,900 | 5,800 | 10,100 | 100 |

In every row, assets equal liabilities plus equity.

## What to remember

- The **balance sheet** is a photograph on one date. The **profit and loss statement** is a film of a period.
- Assets = Liabilities + Equity, always.
- Profit is the growth in equity that the business earned itself.
- Cash and profit are different things. [Profit is not cash](/concepts/profit-vs-cash/) explains why.
