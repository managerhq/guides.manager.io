---
title: Back up and restore
description: Make a copy of a business that you can restore after a mistake, a broken computer or a theft. How often, where to keep it, and how to get it back.
order: 1
---
A backup is a copy of one business in a single file. With it you can get your books back after a disk failure, a stolen laptop, or a mistake you cannot undo. Without it you may lose everything.

On the desktop and server editions, **backups are your responsibility**. Nothing makes them for you.

## Make a backup

1. Open the business.
2. Click `Backup` at the top right.
3. Choose the options:

| Option | What it does |
|---|---|
| `Timestamp` | Adds today's date to the file name, for example `Northwind (2026-03-31).manager`. Tick it, so that backups do not overwrite each other |
| `Attachments` | Includes the files you attached to records. The backup is then a `.tar` file containing the business and its attachments |

4. Save the file.

A backup holds one business. If you keep several businesses, back up each one.

::: warning Attachments are separate
The `.manager` file holds all your accounting data: transactions, settings, history and the log of sent email. It does **not** hold attached files such as scanned bills. If you use attachments, tick `Attachments`, or they are not in your backup.
:::

## Where to keep backups

A backup on the same disk as the original protects you from mistakes but not from losing the computer. Keep copies somewhere else:

- an external drive that you unplug afterwards,
- a cloud storage service,
- another computer.

Keep more than one. If something went wrong three weeks ago and you only noticed today, yesterday's backup has the same problem.

## How often

The test is simple: back up often enough that you would be willing, and able, to enter again everything recorded since the last backup.

| Activity | Back up |
|---|---|
| Daily use | Every day you enter data, or at least weekly |
| Before a batch operation or a bank import | Every time |
| Before updating Manager | Every time |
| After finishing a month or a year | Keep that backup permanently |

A simple routine: tick `Timestamp`, back up at the end of each working day into a folder that your cloud storage service synchronises.

## Restore a backup

Restoring means importing the backup as a business.

1. Go to the `Businesses` screen.
2. Click `Add Business` → `Import Business`.
3. Choose the backup file: a `.manager` file, or a `.tar` file if it includes attachments.
4. Click `Import Business`.

The import **never overwrites** an existing business. If a business with the same name exists, the imported one is added with a number after its name, such as "Northwind(1)". Check that it is the one you want, then remove the old one and rename the new one.

The imported business is named after the file. A backup made with `Timestamp` therefore arrives with the date in its name, such as "Northwind (2026-03-31)", which tells you which copy you are looking at. To drop the date, rename the file before you import it, or use `Rename` afterwards. The name printed on your documents is not affected: that is `Business Name` under `Settings` → `Business Details`.

Open the imported business and look at `Summary` before you rely on it. Then make sure only one copy is in use. Two businesses with nearly the same name invite entries in the wrong one.

Practise a restore once, before you need it.

A backup made by a newer version of Manager cannot be opened by an older version. Update Manager first.

## Undo without a backup

For a single mistake you may not need a backup at all:

- **Edit or delete** the wrong transaction. Reports correct themselves.
- **History**, at the top right of the business, lists every change with who made it and when, and shows what a record looked like before. See [History, updates and maintenance](/admin/history-and-updates/).
- **A removed business** is not deleted. It goes to a trash, from which you can restore it.

## Removing a business

On the `Businesses` screen click `Remove Business`, choose the business and confirm. It moves to the trash.

Click the trash icon to see removed businesses. From there you can `Restore Business`. Permanent deletion is possible only once a business has been in the trash for more than 30 days.

## The cloud edition

On the cloud edition the service keeps backups for you. You can still download your own with `Backup`, and it is wise to do so at each year-end.

## Desktop: an automatic off-site copy

The desktop edition keeps all businesses in one data folder. If you move that folder inside a folder synchronised by a cloud storage service, every change is copied off your computer automatically: see [Move a business](/admin/moving-data/). This is a useful extra, not a replacement for dated backups, because a mistake is synchronised too.
