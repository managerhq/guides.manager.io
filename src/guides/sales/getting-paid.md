---
title: Getting paid
description: Record a customer's payment against an invoice. Part payments, one payment for several invoices, deposits, and how Manager matches payments by itself.
order: 3
widgets: [allocation]
---
When a customer pays an invoice, you record a receipt. The receipt goes to `Accounts receivable`, not to a sales account: the sale was already counted when you issued the invoice. Recording it as sales again would count it twice.

## The quick way

1. Open the invoice with `View`.
2. Click `Copy to` → `New Receipt`.
3. Manager fills in the customer, the account, the invoice and the balance due. Set the `Date`, choose the account in `Received in`, and change the amount if it is a part payment.
4. Click `Create`.

## The long way

On a new receipt:

1. `Paid by`: `Customer`, and choose the customer.
2. On the line, `Account`: `Accounts receivable`.
3. Two more fields appear. `Customer`: choose them. `Invoice`: choose the invoice, or leave it showing `Automatic`.
4. Enter the amount.

## What it does to your accounts

| Account | Debit | Credit |
|---|--:|--:|
| Cash & cash equivalents (the bank account) | 1,100.00 | |
| Accounts receivable (the customer) | | 1,100.00 |

Profit is not affected.

## Part payments

Enter the amount actually received. The invoice stays `Coming due` or `Overdue` with a smaller `Balance due`. Record the next payment the same way.

## One payment for several invoices

Either:

- add a line for each invoice, each with `Accounts receivable`, the customer, the invoice and the amount for that invoice; or
- use one line, leave `Invoice` on `Automatic`, and let Manager spread the money.

From a `Customer Statements (Unpaid Invoices)` report, `Copy to` → `New Receipt` creates a receipt with one line for each unpaid invoice.

## Automatic matching

When money is credited to a customer without naming an invoice, Manager applies it for you:

1. It takes the customer's unpaid invoices in order of **due date**, earliest first. Invoices due on the same day go in order of reference.
2. It pays off the first, then carries what is left to the next.
3. Anything left over when all invoices are paid stays on the customer's account as a credit, and is used by their next invoice.

Naming an invoice on the line overrides this for that amount.

Try it. The customer below has three unpaid invoices. Enter an amount received and see where it goes. Then use the "+ Add" button at the top to name an invoice on the receipt line.

<div data-widget="allocation"></div>

The same matching applies to credit notes with no invoice chosen, and on the purchases side to payments you make to suppliers.

::: tip When to name the invoice
Leave it automatic when the customer simply pays what they owe, oldest first. Name the invoice when the customer tells you which one they are paying, especially if they are disputing an older one.
:::

## Deposits and payments in advance

A customer pays before you have invoiced.

1. Record the receipt to `Accounts receivable` → the customer. There is no invoice to choose.
2. The customer's `Status` becomes `Overpaid` and their balance is negative: you owe them goods or their money back.
3. When you issue the invoice, the deposit is applied to it automatically.

Until then the money is not income. It is in your bank account, but you owe the customer for it.

Things to watch:

- **Do not choose an `Item`** on the deposit line, even if the deposit is for goods. An item would record a sale. The sale is recorded later, by the invoice.
- **Tax.** A deposit usually carries no `Tax Code`, because nothing has been supplied yet. Some tax authorities do tax deposits on receipt. Check the rule where you are.
- **Someone else pays the deposit.** Set `Paid by` to `Other` and type the payer's name. On the `Accounts receivable` line you can then choose any customer.
- **The deposit is only used by an invoice.** If you later record the sale as a plain receipt to an income account, the deposit stays on the customer's account untouched. Issue an invoice for the sale, and record a receipt against it for the part the deposit did not cover.
- **The customer has older unpaid invoices.** A deposit recorded this way is applied to those first, oldest due date first, which may not be what you agreed. To prevent that, keep the deposit out of `Accounts receivable` as described next.

### Keeping a deposit apart

If a deposit must not be swallowed by other invoices, or you want deposits to show as their own figure on the balance sheet, hold it in a [special account](/assets/special-accounts/).

1. Create a special account for the customer's deposit, in a control account under liabilities such as "Customer deposits held".
2. Record the receipt to that special account instead of `Accounts receivable`. The customer's invoices stay unpaid and the special account shows what you hold.
3. When you invoice the job, add a line to the invoice for the same special account with the deposit as a negative amount. The invoice total is what the customer still has to pay, and the special account returns to zero.

::: example
A customer with two unpaid invoices pays 5,000 as a deposit on a new order. Recorded to `Accounts receivable`, the 5,000 would pay off the two old invoices. Recorded to the special account, the old invoices stay due. The order is later invoiced at 12,000 with a second line of −5,000 to the special account, so the invoice asks for 7,000.
:::

This is optional. For most businesses the simple way above is enough.

## Overpayments

If a customer pays more than they owe, record what you received. The extra stays as a credit on their account. Either leave it for the next invoice or [refund it](/sales/credit-notes/).

## When the matching surprises you

### A new invoice is already partly paid

You create an invoice and its `Balance due` is lower than its total straight away. The customer had a credit on their account, and Manager used it. Usually that is right: you should not ask a customer for money you already hold.

If you did not expect a credit, find where it came from:

1. Click the invoice's `Balance due`. The list shows which receipt or credit note was applied.
2. For the whole picture, click the customer's `Accounts receivable` figure on the `Customers` tab, or create a `Customer Statements (Transactions)` report for them.

The usual causes:

| Cause | Fix |
|---|---|
| The customer really did overpay or pay in advance | Nothing. This is correct |
| A receipt was recorded against the wrong customer | Edit the receipt and choose the right customer |
| A receipt or credit note meant for one invoice was left on `Automatic`, and that invoice was not the oldest | Edit it and choose the invoice |

### An invoice shows `Overpaid`

More has been applied to the invoice than its total, so its `Balance due` is negative. Click the `Balance due` to see everything applied to it, then edit the transaction that is wrong.

| Cause | Fix |
|---|---|
| The customer paid more than the invoice | Edit the receipt and split it into two lines: the invoice amount with the invoice chosen, and the rest with `Invoice` left on `Automatic`. The rest goes to their other unpaid invoices or stays as a credit |
| A receipt names the wrong invoice | Edit the receipt and choose the right one |
| A credit note names an invoice that was already paid | Nothing is wrong with the customer's balance. To let the credit move to other invoices, edit the credit note and clear `Sales Invoice` |
| You named an invoice on one receipt and the customer meant another | See the example |

::: example Naming the wrong invoice
A customer has two unpaid invoices: an older one for 5,000 and a newer one for 150.

1. They pay 150 without saying what it is for. You record it against the older invoice, which now shows 4,850 due.
2. They pay 5,000 and say it is for the older invoice. You record it that way.

The older invoice is now `Overpaid` by 150 and the newer one still shows 150 due, although the customer owes nothing. The first receipt was the mistake. Edit it and clear the `Invoice` field. Manager moves the 150 to the invoice that still needs it, and both show `Paid in full`.
:::

An `Overpaid` invoice does not mean the customer's total is wrong. The customer's `Accounts receivable` is the same either way. It means the money is sitting against the wrong document. Clear these up before you send statements.

## Payment by something other than money

| Situation | How to record it |
|---|---|
| The customer returned goods or you agreed a reduction | A [credit note](/sales/credit-notes/) |
| The customer withheld tax from the payment | [Withholding tax](/tax/withholding-tax/) |
| You owe the same party money as a supplier and agree to offset | A journal entry: debit `Accounts payable` → supplier, credit `Accounts receivable` → customer |
| The debt will never be paid | Write it off: see [Journal entries](/accountants/journal-entries/) |
| The bank took a fee out of the payment | Two lines on the receipt: `Accounts receivable` for the full invoice amount, and a negative line to a bank charges expense account for the fee |

## Payments that arrive in a bank import

When you import a bank statement, a customer's payment arrives as an uncategorized receipt. Categorize it to `Accounts receivable` → the customer. A [bank rule](/banking/bank-rules/) can do this for customers who pay regularly.

## Check who has paid

- `Sales Invoices` tab: sort by `Status` or `Days overdue`.
- `Customers` tab: the `Accounts receivable` column.
- `Reports` → `Aged Receivables`.
