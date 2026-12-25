---
title: Move a business, and where your data lives
navTitle: Move a business
description: Where Manager stores your data, how to move a business to another computer or another edition, and how to share it with your accountant.
order: 2
---
## Where your data is

Each business is one file with the extension `.manager`, named after the business. All editions use the same format.

On the desktop and server editions the files are in a **data folder**. By default it is a folder called `Manager.io` inside your Documents folder.

| Inside the data folder | Holds |
|---|---|
| ``Businesses`` | One `.manager` file per business |
| ``Blobs``, ``Packs`` | The contents of attachments |
| ``Trash`` | Businesses you removed |
| ``Users`` | User accounts (server edition) |

The `Businesses` screen lists the `.manager` files it finds in the ``Businesses`` folder each time it opens. Nothing about your books is stored in the program itself.

Installations from earlier versions may keep their data in the application data folder of your system instead. Manager goes on using that folder if it finds your businesses there.

### Change the data folder (desktop)

Use the menu: `File` → `Change Data Folder...`. Choose the folder and restart Manager. `File` → `Reset Data Folder` goes back to the default.

Changing the folder does not move your files. Copy the contents of the old folder to the new one yourself, with Manager closed.

Reasons to change it: to put your data on a different drive, or inside a folder synchronised by a cloud storage service.

::: warning One computer at a time
Synchronising the data folder gives you a copy elsewhere. It does not make Manager multi-user. Never open the same business on two computers at once: you will get conflicting copies. For several people working at the same time, use the server or cloud edition.
:::

## Move a business to another computer

1. On the old computer: open the business, click `Backup`, tick `Attachments` if you use them, and save the file.
2. Get the file to the new computer.
3. On the new computer: install Manager, then `Add Business` → `Import Business`, and choose the file.

It works between Windows, macOS and Linux.

The new computer's Manager must be the same version or newer. If in doubt, install the latest version there first.

## Move between editions

The same two steps move a business between the desktop, server and cloud editions in any direction:

1. `Backup` where the business is now.
2. `Add Business` → `Import Business` where it should go.

| From → to | Notes |
|---|---|
| Desktop → Cloud or Server | Afterwards add users for your team. Stop using the desktop copy, or remove it, so nobody enters data in the wrong place |
| Cloud or Server → Desktop | User accounts are not part of a business file, and the desktop edition has no logins |
| Server → Cloud, or one server → another | User accounts do not travel: create them again. The permissions set for each username are stored in the business, so they apply again once a user with the same username is given the business |

## Work with your accountant

| Arrangement | How |
|---|---|
| You both use the desktop edition | Send a backup. Your accountant imports it, works, and sends a backup back, which you import. **Only one of you may enter data during that time**, because the two copies cannot be merged |
| You use cloud or server | Add your accountant as a user. You both work in the same business, at the same time if you like |
| Your accountant only needs to look | Send a backup. They import it to review, and send you a list of changes to make |

To find an accountant who knows Manager, see the directory on [www.manager.io](https://www.manager.io/accountants/).

## Copy a business

To try something risky, or to start a new business with the same setup as an existing one:

1. Make a backup.
2. Import it. It arrives as a second business with a number after its name.
3. Rename it: open it and click `Rename` next to the name at the top.

Under `Extensions` there is also a tool for copying setup, without transactions, from one business to another.

## Rename a business

Open it and click `Rename` beside its name. The file on disk is renamed too.

This changes the name in the `Businesses` list only. The name printed on invoices and reports is `Business Name` under `Settings` → `Business Details`, and you change it there. Neither change touches your accounting data or backups you made earlier.

## A file that will not open

| Message | Meaning | What to do |
|---|---|---|
| A newer version is required | The file was last saved by a newer Manager than the one you are running | Update Manager |
| The database is corrupt | The file is damaged, usually by a disk problem or an interrupted synchronisation | Restore your latest backup. The message also explains a recovery procedure for technical users |
