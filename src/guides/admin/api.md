---
title: The API and access tokens
navTitle: The API
description: Let other software read and write your Manager data. What the API can do, how to get an access token, and where the reference is.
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

It follows the same rules as the screens. It respects the lock date and user permissions, and a record that would be refused on screen is refused through the API.

## Access tokens

A program identifies itself with an access token: a secret that stands in for a username and password.

1. Open the business and go to `Settings` → `Access Tokens`.
2. Click `New Access Token` and give it a name that says what it is for, such as "Web shop".
3. Open the token. The screen shows the address to send requests to and the secret. The secret is displayed only once: copy it now and store it safely.

Give each program its own token, so you can withdraw one without affecting the others. To withdraw access, delete the token.

::: warning Treat a token like a password
Anyone who has the secret can read and change your books. Do not email it, do not put it in a web page, and do not commit it to a code repository.
:::

## The reference

On the `Access Tokens` screen, the `API` button opens the reference for your own installation. It lists every operation, with the fields each record has, in the OpenAPI format that most developer tools can read.

The specifications are also published on [www.manager.io](https://www.manager.io/extend/).

## How requests look

Requests are ordinary HTTPS requests that send and receive JSON. The access token's secret is sent with each request in the `X-API-KEY` header. Records are identified by a key, and fields that refer to other records, such as the customer on an invoice, hold that record's key.

In outline:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Use the reference for the exact paths and field names of your version: they are generated from the software itself and are always current.

If you send requests faster than the server will accept, it answers with status 429 and asks you to retry after a second.

## Tips for developers

- **Build against a copy.** Import a backup as a second business and point your program at that while developing.
- **Look at a real record first.** Create one on screen, read it through the API, and use the result as the template for what you send.
- **Names and codes.** Give customers, items and accounts a `Code` if you need a stable identifier of your own to look them up by.
- **Do not post ledger entries.** Create documents: a sales invoice, a receipt. Manager derives the accounting from them, exactly as it does for documents entered by hand. See [What every transaction posts](/reference/postings/).
- **Batch imports without code.** If the job is a one-off import, `Batch Create` from a spreadsheet may be all you need: see [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## Extensions use the same API

An [extension](/customize/extensions/) is a web page shown inside Manager that calls this API as the logged-in user. If what you want is a tool for people using Manager, and not a connection to another system, write an extension.

## These guides are available to AI agents

Every guide on this site is also published as plain Markdown, with an index at [/llms.txt](/llms.txt) and everything in one file at [/llms-full.txt](/llms-full.txt). An AI assistant that is helping you with Manager, or writing an integration, can read those.
