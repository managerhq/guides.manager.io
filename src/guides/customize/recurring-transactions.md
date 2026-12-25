---
title: Recurring transactions
description: Set up invoices, bills, payslips and journal entries that repeat, and create them each period with a few clicks.
order: 4
---
Some transactions are the same every month: rent, a retainer invoice, a salary, a loan repayment. A recurring transaction is a template with a schedule. When one falls due, Manager reminds you and creates the document for you.

## What can recur

Sales quotes, sales orders, sales invoices, purchase orders, purchase invoices, receipts, payments, inter account transfers, payslips and journal entries. Each is available once its tab is switched on.

## Create one

**From an existing document** (easiest): open the document with `View`, click `Copy to`, and choose `New Recurring Sales Invoice` or the equivalent. Manager copies the content; you add the schedule.

**From scratch:** go to `Settings` → `Recurring Transactions`, choose the kind, and click the `New Recurring …` button.

### The schedule

| Field | Meaning |
|---|---|
| Next issue date | When the next document should be dated |
| `Every` | How often: a number of months, weeks or days. For yearly, use 12 months |
| Day of the month | For monthly schedules: the same day each month, or the last day |
| Ends | `Until further notice`, or on a date |

The rest of the form is the same as the ordinary document: customer or supplier, lines, amounts, tax codes. Recurring sales invoices also have the payment terms in days.

## How they are created

Recurring transactions are **not created silently**. Manager waits for you to confirm, so that nothing is posted to your books or sent to a customer without your knowledge.

1. When a template's next date arrives, a count appears beside the relevant tab, and the tab shows a notice that recurring transactions are pending.
2. Click the notice to see the pending list.
3. Tick the ones to create and click `Batch Create`.

Each document is:

- dated on its scheduled date,
- given the next automatic reference number, and
- an ordinary document from then on. Editing it does not change the template.

The template's next date then moves forward by one interval.

::: tip Catching up
If you have not opened Manager for three months, a monthly template is three periods behind. Each `Batch Create` creates one period, so repeat it until nothing is pending.
:::

## Changing or stopping

Go to `Settings` → `Recurring Transactions`, open the template and edit it. Changes apply to documents created from then on. To stop it, set an end date or delete the template. Documents already created are not affected.

To skip one period, for example when a customer pauses a subscription for a month, edit the template and move the next issue date forward to the next date you do want a document.

To change one document only, create it first and then edit the document.

## Things that vary a little

If the amount changes each time, such as an electricity bill, a recurring transaction still saves work: create it from the pending list, then edit the amount on the document.

## Ideas

| Recurring | For |
|---|---|
| Sales invoice | Rent charged to tenants, retainers, subscriptions, maintenance contracts |
| Purchase invoice | Rent, leases, insurance instalments, software subscriptions |
| Payment | Loan repayments, standing orders |
| Payslip | Salaried staff |
| Journal entry | Releasing a prepayment month by month, a monthly accrual |
| Inter account transfer | A regular transfer to a savings or tax reserve account |
