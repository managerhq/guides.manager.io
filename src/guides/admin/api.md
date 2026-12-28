---
title: The API and access tokens
navTitle: The API
description: Let other software read and write your Manager data. What the API can do, how a program signs in, and where the reference is.
order: 5
---
Manager has a programming interface, an API, that lets other software work with your data: an online shop creating invoices, a script importing transactions, a reporting tool reading balances.

You need the API only if you, or a developer working for you, are connecting Manager to something else. It is most useful on the server and cloud editions, which other software can reach over the network.

## What it can do

Nearly everything the forms can:

- **Read** lists and single records: customers, invoices, receipts, inventory items, settings.
- **Create, update and delete** them.
- **Read reports** and views.
- **Upload attachments.**

A program signed in as a user can do what that user is allowed to do: a user who cannot delete receipts on screen cannot delete them through the API either.

The lock date is different. It is checked by the forms on screen, not by the API, so a program can still write into a locked period. Build that check into your program if it matters to you.

## How requests look

Requests are ordinary HTTPS requests that send and receive JSON. Records are identified by a key, and fields that refer to other records, such as the customer on an invoice, hold that record's key.

In outline:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Signing in.** On the server and cloud editions, send the username and password of a Manager user with each request, using HTTP Basic authentication. Create a user for the program and give it only the access it needs. The desktop edition has no users and needs no sign-in.
- **Choosing the business.** Give the name of the business in the ``business`` query parameter or in the ``Manager-Business`` header. ``GET /api4/businesses`` lists the businesses, and does not need one.

If you send requests faster than the server will accept, it answers with status 429 and asks you to retry after a second.

## The reference

Every operation has its own specification, listing the fields each record has, in the OpenAPI format that most developer tools can read. The specifications are published on [www.manager.io](https://www.manager.io/extend/).

Your own installation serves the same specifications for the version you are running, at ``/openapi/<operation>.json``. Use them for the exact paths and field names: they are generated from the software itself and are always current.

## Access tokens

An access token is an older way for a program to sign in: a secret that belongs to one business and stands in for a username and password. The current API, at ``/api4``, does not accept access tokens. Use a username and password for new work.

If you have a program that already uses a token:

1. Open the business and go to `Settings` → `Access Tokens`.
2. Click `New Access Token` and give it a name that says what it is for, such as "Web shop".
3. Open the token. The screen shows the address to send requests to and the secret. The secret is displayed only once: copy it now and store it safely.

Give each program its own token, so you can withdraw one without affecting the others. To withdraw access, delete the token.

::: warning Treat a token like a password
Anyone who has the secret can read and change your books. Do not email it, do not put it in a web page, and do not commit it to a code repository. The same goes for the password of a user you created for a program.
:::

## Tips for developers

- **Build against a copy.** Import a backup as a second business and point your program at that while developing.
- **Look at a real record first.** Create one on screen, read it through the API, and use the result as the template for what you send.
- **Names and codes.** Give customers, items and accounts a `Code` if you need a stable identifier of your own to look them up by.
- **Do not post ledger entries.** Create documents: a sales invoice, a receipt. Manager derives the accounting from them, exactly as it does for documents entered by hand. See [What every transaction posts](/reference/postings/).
- **Batch imports without code.** If the job is a one-off import, `Batch Create` from a spreadsheet may be all you need: see [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## Extensions use the same API

An [extension](/customize/extensions/) is a web page shown inside Manager that calls the ``/api4`` API as the logged-in user. If what you want is a tool for people using Manager, and not a connection to another system, write an extension.

## These guides are available to AI agents

Every guide on this site is also published as plain Markdown, with an index at [/llms.txt](/llms.txt) and everything in one file at [/llms-full.txt](/llms-full.txt). An AI assistant that is helping you with Manager, or writing an integration, can read those.
