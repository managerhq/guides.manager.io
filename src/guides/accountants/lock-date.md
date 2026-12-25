---
title: Lock date
description: Stop transactions in a finished period from being added, changed or deleted.
order: 8
---
Because Manager works its reports out from your documents, changing an old document changes old reports. That is helpful while a period is open and dangerous once it has been reported. The lock date protects finished periods.

## Set it

1. Go to `Settings` → `Lock Date`.
2. Tick `Lock accounting periods`.
3. Enter the last day of the period you want to protect in `Until`.
4. Click `Update`.

A padlock appears at the top of the business while a lock date is set. Hover over it to see the date. Click it to go straight to the `Lock Date` form.

## What it blocks

Transactions dated **on or before** the lock date cannot be:

- created,
- deleted, or
- edited in a way that would change the accounts.

You can still fix things that do not affect the figures, such as a description, on a locked transaction.

It also blocks:

- exchange rates and inventory unit costs dated in the locked period,
- `Batch Delete` of locked transactions,
- imported bank statement lines dated on or before the lock date, which are skipped.

`Inventory Cost Correction` only recalculates dates after the lock date.

## When to move it

| When | Set the lock date to |
|---|---|
| You have filed a tax return for a period | The last day of that period |
| Your accountant has finished the year's accounts | The year-end date |
| You have finished and checked a month | The last day of that month, if you want month-by-month control |

## Changing a locked period

If you must correct something in a locked period:

1. Go to `Settings` → `Lock Date` and move the date back, or untick the box.
2. Make the change.
3. Set the lock date again.

While the lock is switched off the padlock is shown open, as a reminder to switch it back on.

The lock date is a safeguard against accidents, not a security barrier: anyone who can open the `Lock Date` setting can change it. On the server and cloud editions, give that permission only to the people who should have it. See [Users and permissions](/admin/users-and-permissions/).

::: warning Think before unlocking
If figures for the period have already gone to a tax authority, a bank or shareholders, a change means the books no longer match what was reported. It is often better to make the correction in the current period and note why.
:::
