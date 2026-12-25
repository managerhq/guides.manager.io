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

- Send a copy of every email to an address of your choice, so you have a record in your own mailbox.
- Have replies go to a different address.

::: warning Gmail, Yahoo, Outlook and two-step login
Providers that use two-step verification will not accept your normal password here. Create an **app password** in your email account's security settings and use that.
:::

### HTTP

Sends through a relay service over the web instead of your own mail server. Enter the service's address, and a `Reply-to` address so replies reach you. Useful when your network blocks SMTP.

### Test it

Use `Test email settings` before you click `Update`. If the test fails, the message usually says why: wrong password, wrong port, or the provider refusing the login.

## Send a document

1. Open the document or report with `View`.
2. Click `Email`.
3. The recipient is filled in from the customer's, supplier's or employee's `Email` field. Check the subject and message.
4. Send.

The document is attached as a PDF.

## Templates

So that you do not type the same message each time, set a default subject and message for each kind of document.

Go to `Settings` → `Email Settings` → `Email Templates`. There is a template for each kind of document you can email: sales invoices, quotes, orders, credit notes, delivery notes, customer statements, purchase orders, payslips and others.

Templates can contain merge fields, which are replaced when the email is created: the recipient's name, the document's reference, the amount due.

::: example A sales invoice template
**Subject:** Invoice from Northwind Traders

**Message:**
Dear customer,

Please find your invoice attached. Payment details are at the bottom of the invoice.

Thank you for your business.
:::

The merge fields available for each template are listed on its form. Insert them from there, so the names are exactly right.

## The log of sent email

Every message sent is recorded. Open `Emails` at the top right of the business to see what was sent, to whom, when, and whether it was delivered to the mail server.

## Sending many at once

There is no bulk "email all" button for invoices. To send statements to all customers, open each statement and send it. For printing in bulk, `Batch View` shows many documents on one page: see [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## If emails do not arrive

| Symptom | Check |
|---|---|
| The test fails with a login error | Username, password, app password |
| The test fails with a connection error | Server name and port. Your network or internet provider may block the port: try 587 |
| Sent, but customers do not receive it | Their spam folder. Sending from your own domain's address through your own provider gives the best delivery |
| No `Email` button | Email settings have not been saved yet |
