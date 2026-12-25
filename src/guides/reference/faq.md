---
title: Common questions and problems
navTitle: Common questions
description: Short answers to the questions people ask most, each with a link to the full guide.
order: 6
---
## Getting started

**Is the desktop edition really free?** Yes. It has every feature, with no time limit and no registration. See [What is Manager?](/start/what-is-manager/).

**Where is my data?** In a file per business, in the `Manager.io` folder inside your Documents folder. See [Move a business](/admin/moving-data/).

**Where is the Save button?** There is none for the business. Each form saves when you click `Create` or `Update`.

**I only see four tabs.** Click `Customize` under the tabs and tick the ones you need. See [Choose your tabs](/start/tabs/).

**I cannot find a field a guide mentions.** Fields appear when they can be used. `Tax Code` needs a tax code to exist; `Currency` needs a foreign currency; `Division` needs a division; `Control account` needs a custom control account. Others are behind a checkbox on the form.

**Can two people use the desktop edition at once?** No. Use the server or cloud edition. See [Users and permissions](/admin/users-and-permissions/).

## The Summary tab

**There is an account called Suspense.** Something is incomplete. Click the balance and fix each transaction. See [The Suspense account](/accountants/suspense/).

**Profit looks far too high.** Check, in order: the Summary period covers more than one year ([The Summary tab](/reports/summary/)); loans or owner's money recorded as income ([Not income, not expense](/concepts/not-income-not-expense/)); customer payments recorded as sales as well as the invoice ([Getting paid](/sales/getting-paid/)); inventory items with no unit cost ([Inventory costing](/inventory/costing/)).

**Profit looks far too low.** Equipment or stock recorded as an expense; supplier payments recorded as expenses as well as the purchase invoice; wage payments recorded as an expense as well as the payslip.

**My bank balance is right but profit is not what I have in the bank.** They are different things. See [Profit is not cash](/concepts/profit-vs-cash/).

**How do I start a new financial year?** Change the `From` date on the `Summary` tab. Nothing else is needed. See [Year-end](/accountants/year-end/).

**Retained earnings changes every day.** It includes profit to date. That is how Manager works. See [Year-end](/accountants/year-end/).

**There is a balance in Inter Account Transfers.** One side of a transfer is missing. See [Transfers between accounts](/banking/transfers/).

## Bank

**The balance in Manager does not match my bank.** Compare `Cleared balance`, not `Actual balance`, with the statement, then reconcile. See [Bank reconciliation](/banking/reconciliation/).

**I imported a statement twice.** Lines with the same date and amount as existing cleared transactions are skipped, so usually nothing is duplicated. See [Import bank statements](/banking/import-bank-statements/).

**How do I record a credit card?** As a bank account on a liability control account. See [Bank and cash accounts](/banking/bank-accounts/).

**How do I record a loan?** The money received goes to a liability account, not to income. See [Special accounts](/assets/special-accounts/).

## Sales and purchases

**An invoice still shows as unpaid after I recorded the payment.** The receipt was probably recorded to an income account. It should go to `Accounts receivable` → the customer. See [Getting paid](/sales/getting-paid/).

**A customer paid in advance.** Record the receipt to `Accounts receivable` → the customer. It is applied to their next invoice. See [Getting paid](/sales/getting-paid/).

**How do I refund a customer?** A credit note, then a payment to `Accounts receivable`. See [Credit notes and refunds](/sales/credit-notes/).

**How do I get automatic invoice numbers?** Tick `Automatic reference`, and set it in `Form Defaults` so it is always on. See [Sales invoices](/sales/sales-invoices/).

**How do I put my bank details on invoices?** With a footer. See [Themes and footers](/customize/themes-and-footers/).

**How do I write off a bad debt?** See [Journal entries](/accountants/journal-entries/).

**How do I record a discount?** On the invoice, switch on the discount column. After invoicing, issue a credit note.

## Inventory

**Qty on hand never changes.** Tick `Also acts as delivery note` on sales invoices and `Also acts as goods receipt` on purchase invoices, or use delivery notes and goods receipts. See [The quantities Manager tracks](/inventory/quantities/).

**Cost of sales is zero.** Run `Inventory Cost Correction`. See [Inventory costing](/inventory/costing/).

**There is a balance in Negative inventory clearing.** See [Inventory problems](/inventory/troubleshooting/).

**What is the difference between Qty on hand and Qty owned?** On hand is what is physically with you. Owned is what belongs to you. See [The quantities Manager tracks](/inventory/quantities/).

## Tax

**Tax is being added when my prices already include it.** Tick `Amounts are tax inclusive` on the invoice. See [Tax on transactions](/tax/tax-on-transactions/).

**How do I record paying my tax bill?** A payment to `Tax payable`, with no tax code. See [Tax reports](/tax/tax-reports/).

**The tax rate changed.** Create a new tax code. Do not edit the old one. See [Tax codes](/tax/tax-codes/).

## Payroll

**Employee clearing account keeps growing.** Wage payments are probably going to an expense account. They should go to `Employee clearing account` → the employee. See [Payslips](/payroll/payslips/).

**Does Manager calculate payroll tax?** No. You enter the amounts. See [Payslips](/payroll/payslips/).

## Currency

**A foreign balance shows a huge gain or loss.** A missing or upside-down exchange rate. See [Currency gains and losses](/currencies/gains-and-losses/).

**How do I invoice in another currency?** Set the customer's `Currency`. See [Set up currencies](/currencies/setup/).

## Data

**How do I back up?** `Backup`, at the top right of the business. See [Back up and restore](/admin/backup/).

**I deleted something by mistake.** Look in `History`. See [History and updates](/admin/history-and-updates/).

**How do I send my books to my accountant?** A backup file, or add them as a user. See [Move a business](/admin/moving-data/).

**Can I import data from a spreadsheet?** Yes, with `Batch Create`. See [Lists and bulk tools](/customize/lists-and-bulk-tools/).

**Can I export to a spreadsheet?** Yes: `Copy to clipboard` on any list or report.

**Manager says a newer version is required.** The file was saved by a newer version. Update. See [History and updates](/admin/history-and-updates/).

## Still stuck?

Search these guides with the box at the top of the page, or ask on the [forum](https://forum.manager.io).
