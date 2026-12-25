---
title: Email
description: Send invoices, statements and payslips straight from Manager. Setting up the mail server and writing templates.
order: 3
---
Once email is set up, an `Email` button appears on documents and reports. Clicking it opens a message with the document attached as a PDF, ready to send.

## Set up

Go to `Settings` → `Email Settings` → `SMTP server`.

Choose a `Protocol`:

### SMTP

Use the outgoing mail server of your own email provider. Messages come from your own address.

| Field | What to enter |
|---|---|
| Server | Your provider's outgoing mail server, for example `smtp.gmail.com` |
| `Port` | 465, 587 or 25, as your provider specifies |
| `Username` | Usually your full email address |
| `Password` | Your email password, or an app password |
| `Email address` | Only if your username is not an email address |

Your email provider's help pages list these under "SMTP settings".

Options:

- `Send a copy of every email to this address`: gives you a record in your own mailbox.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: only for your own mail server with a self-signed certificate. Leave it unticked for Gmail, Outlook and other providers.

Your provider may limit how many messages you can send a day. If you send a lot, or want to keep invoices apart from your personal mail, use a separate mailbox or a mail relay service for Manager.

::: warning Gmail, Yahoo, Outlook and two-step login
Providers that use two-step verification will not accept your normal password here. Create an **app password** in your email account's security settings and use that.
:::

### HTTP

Sends through a relay service over the web instead of your own mail server. Enter the service's address, and a `Reply-to` address so replies reach you. Manager runs a free public service at `email.manager.io`. Useful when your network blocks SMTP, or when you do not want to set up a mailbox.

### Test it

Use `Test email settings` before you click `Update`. If the test fails, the message usually says why: wrong password, wrong port, or the provider refusing the login.

## Send a document

1. Open the document or report with `View`.
2. Click `Email`.
3. `To` is filled in from the customer's, supplier's or employee's `Email` field. To send to several people, separate the addresses with commas or semicolons.
4. Check the `Subject` and the message. You can change both for this one email.
5. Click `Send`.

The document is attached as a PDF. A preview of the PDF is shown beside the message, so you see exactly what the recipient gets.

The message is sent as formatted text. Line breaks are kept, and simple Markdown works: `**bold**` is sent as bold.

### Send supporting files with it

Files attached to the record can go in the same email. Attach them first, on the document's view screen: see [Lists and bulk tools](/customize/lists-and-bulk-tools/). The email screen then lists each file with a checkbox next to the PDF. Tick the ones to include.

::: example
You email a sales quote for a lighting installation. The drawing and the contract terms are attached to the quote, so you tick both, and the customer gets three files: the quote, the drawing and the terms.
:::

## Templates

So that you do not type the same message each time, set a default subject and message for each kind of document.

Go to `Settings` → `Email Settings` → `Email Templates`. There is a template for sales quotes, orders and invoices, credit notes, delivery notes, customer statements, purchase quotes, orders and invoices, debit notes, receipts, payments and payslips. Each is listed once its tab is switched on.

Each template has a `Subject` and a `Message body`. You can still change both on each email before you send it.

One placeholder is replaced when the email is created: `{{reference}}`, the document's reference number. Type it exactly like that, with no spaces inside the braces. It works in the subject and in the message.

::: example A sales invoice template
**Subject:** Invoice {{reference}} from Northwind Traders

**Message:**
Dear customer,

Please find your invoice attached. Payment details are at the bottom of the invoice.

Thank you for your business.
:::

There are no placeholders for the customer's name or the amount. Keep the wording general, or add the name by hand before you send.

Anything without a template, such as a financial report, starts with its title as the subject and an empty message.

## The log of sent email

Every message sent is recorded. Open `Emails` at the top right of the business to see what was sent, to whom and when. If several users send email, a dropdown filters the list by user. `View` shows the message as it was sent. Sent emails cannot be edited.

The log shows that Manager handed the message to the mail server. It does not tell you whether the recipient opened it.

## Sending many at once

There is no bulk "email all" button for invoices. To send statements to all customers, open each statement and send it. For printing in bulk, `Batch View` shows many documents on one page: see [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## If emails do not arrive

| Symptom | Check |
|---|---|
| The test fails with a login error | Username, password, app password |
| The test fails with a connection error | Server name and port. Your network or internet provider may block the port: try 587 |
| Sent, but customers do not receive it | Their spam folder. Sending from your own domain's address through your own provider gives the best delivery |
| No `Email` button | Email settings have not been saved yet |
