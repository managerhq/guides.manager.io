---
title: Credit notes and refunds
description: Reduce what a customer owes for returns, errors or discounts, and give money back.
order: 5
---
A credit note is the opposite of an invoice. It reduces what the customer owes you and reduces your income by the same amount. Use one when:

- the customer returns goods,
- you overcharged,
- you agree a discount after invoicing, or
- an invoice should not have been issued and the customer already has it.

Switch on `Credit Notes` with `Customize`.

## Create a credit note

The quickest way is from the invoice: open it, `Copy to` → `New Credit Note`. Manager copies the customer and lines and links the credit note to the invoice. Remove the lines that are not being credited and adjust quantities or prices.

Or click `New Credit Note` on the `Credit Notes` tab.

| Field | What to enter |
|---|---|
| `Issue date` | The date of the credit |
| `Reference` | The credit note number |
| `Customer` | Who is being credited |
| `Sales Invoice` | The invoice it relates to. Leave it showing `Automatic` to let Manager apply the credit to the customer's oldest invoices |
| Lines | What is being credited: the same item or account, quantity and price as on the invoice |
| `Amounts are tax inclusive` | As on the invoice |
| `Also acts as delivery note` | For returned inventory items: the goods go back into stock with this credit note |

Enter quantities and amounts as positive numbers. A credit note already means "minus".

::: tip A price reduction with nothing coming back
If you are giving money off an inventory item and the customer keeps the goods, leave `Qty` empty on that line and enter the amount of the reduction as the `Unit price`. With no quantity, the credit note reduces income and leaves stock alone.
:::

If you use delivery notes and do not tick `Also acts as delivery note`, record the goods coming back with a [delivery note](/sales/delivery-notes/) that has a negative `Qty`.

## What it does

A credit note for 200 plus 10% tax:

| Account | Debit | Credit |
|---|--:|--:|
| Sales | 200.00 | |
| Tax payable | 20.00 | |
| Accounts receivable (the customer) | | 220.00 |

- If the invoice is unpaid, its balance due drops by 220.
- If the invoice was already paid, the customer now has a credit of 220 on their account. Their status becomes `Overpaid`.

For inventory items, the returned goods come back into `Inventory on hand` and the cost of sales is reversed.

## Give the money back

If the customer has a credit and wants a refund rather than keeping it for next time, record a payment:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, and choose the customer.
3. Line: `Account` `Accounts receivable`, then the customer. Amount: the refund.
4. `Create`.

The customer's balance returns to zero. Enter the amount as a positive number. If the refund belongs to one invoice, choose it in `Invoice`; otherwise leave it on `Automatic`.

::: warning The payment only moves money
A refund payment to `Accounts receivable` does not reduce your income, your tax or put goods back in stock. The credit note does that. If the customer is owed a refund because of a return or an overcharge, issue the credit note first, then pay out the credit it creates.
:::

## Refunding a cash sale

A sale recorded with a receipt and no invoice never went through `Accounts receivable`, so a credit note has nothing to reduce. Reverse the sale the way it was recorded: with a receipt, using negative numbers.

1. Open the original receipt and click `Clone`, or start a `New Receipt`.
2. Keep one line for each thing being refunded, with the same `Item` or `Account` and the same `Tax Code` as the sale.
3. Make the `Qty` negative for goods that are coming back. If there is no `Qty` column, tick `Column` → `Qty`. For money off with nothing returned, leave `Qty` empty and enter the amount as a negative number.
4. `Create`. The receipt has a negative total: money leaves the bank account, and income and tax go down.

::: warning Do not refund item sales with a payment
On a payment, an inventory item means you are buying it. A refund entered that way is treated as a purchase: it does not reverse the sale or its cost, and it changes the item's average cost. A receipt with a negative quantity is treated as a sale in reverse. The goods return to `Inventory on hand` and the cost of sales is taken back.
:::

If the cash buyer is also set up as a customer and would rather have a credit on their account than money back, you can issue a credit note instead.

## Which to use

| Situation | Do this |
|---|---|
| The invoice has a mistake and has not been sent | Edit the invoice |
| The invoice was sent and part of it must be reversed | Credit note for that part |
| The invoice was sent and is entirely wrong | Credit note for the whole amount, then a new correct invoice |
| A cash sale with no invoice is being refunded | A negative receipt. See [Refunding a cash sale](#refunding-a-cash-sale) |
| The customer paid too much by accident | No credit note. The overpayment is already a credit. Refund it with a payment, or leave it for the next invoice |
| A customer will never pay | Credit note if your tax rules let you reclaim the tax; otherwise a bad-debt [journal entry](/accountants/journal-entries/) |
