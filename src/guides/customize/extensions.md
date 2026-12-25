---
title: Extensions
description: Add-ons that set up your country's taxes, build a chart of accounts, supply document themes, and more.
order: 6
---
Extensions add things to Manager that are not built in for everyone: country-specific tax setups and returns, ready-made charts of accounts, document designs, and tools for particular jobs.

## Find and open an extension

Click `Extensions` on the top bar. The directory lists what is available, grouped by region and matched to your language.

What you will find includes:

| Kind | Examples |
|---|---|
| Setup tools | A chart of accounts builder; a tool that copies setup from one business to another |
| Appearance | Document themes |
| Country packs | Tax codes, tax returns and payroll helpers for particular countries, among them Australia, the United Kingdom, Ireland, New Zealand, the Netherlands, South Africa, the United Arab Emirates, Saudi Arabia, Bahrain, Oman and Ghana |
| Community | Extensions written by other users |

Click an extension to open it. It opens in a panel beside your work.

::: tip Start here when setting up
If there is a pack for your country, run it before you create tax codes by hand. It saves time and gets the reporting categories right.
:::

## What an extension can do

An extension is a small web page that works with your business's data through Manager's programming interface. It acts as **you**: it can see and change only what your own user is allowed to. It cannot give itself more access.

That also means an extension can change your data. Before running one that makes changes, make a [backup](/admin/backup/).

## Custom buttons

A custom button puts an extension on a particular screen, so it is one click away where you need it.

Go to `Settings` → `Custom Buttons` and click `New Custom Button`.

| Field | What to enter |
|---|---|
| `Name` | The label on the button |
| Source | Either an external web address starting with https, or the HTML of the page itself |
| `Placement` | The screen the button appears on, for example the sales invoice view |

## Writing your own

If you can write a web page, you can write an extension. It talks to Manager through the same interface described in [The API](/admin/api/). Developer documentation is on [www.manager.io](https://www.manager.io/extend/).

## Older script extensions

Businesses that used the earlier kind of extension find them under `Settings` → `Obsolete Features`. They are kept so old files keep working, and should not be used for anything new.
