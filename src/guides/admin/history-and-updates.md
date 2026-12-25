---
title: History, updates and maintenance
navTitle: History and updates
description: See who changed what and when, keep Manager up to date, and understand version numbers.
order: 6
---
## History

Manager records every change made in a business: every record created, changed or deleted.

Open the business and click `History` at the top right. You need full access to the business.

| Column | Shows |
|---|---|
| `Timestamp` | When |
| `User` | Who. On the desktop edition there is one user |
| `Description` | Which record |
| `Action` | Created, updated or deleted |

Filter by user, by type of record or by action. Click `View` on a row to see the record's values before and after, with the old values struck through.

Uses:

- **Something changed and you do not know why.** Find the record in `History` and see who changed it and what it was before.
- **Something was deleted.** `History` shows what it contained, so you can enter it again.
- **A change needs reversing.** The `Undo` button at the bottom of a history page reverts the changes shown on that page to their previous values. An undo cannot itself be undone, so read what the page lists first.
- **Review.** An owner or accountant can scan what was entered since they last looked.

History is part of the business file, so it travels with backups.

## Emails and attachments

Next to `History`:

- `Emails` lists every email sent from the business, with its status.
- `Attachments` lists every file attached to any record, once there is at least one.

## Updating Manager

Manager is improved continually, and new versions come out often. You do not need every one. Update when a release contains something you want, or every month or two to stay current.

### Version numbers

A version number is a date and a build number: `26.5.15.3605` is the version released on 15 May 2026. The list of releases, with what changed in each, is on [www.manager.io/releases](https://www.manager.io/releases/).

### Desktop edition

1. Make a [backup](/admin/backup/) of each business.
2. Download the current version from [www.manager.io/download](https://www.manager.io/download/).
3. Install it over the old one.

Your data is not touched by the installation. Each business is brought up to date automatically the first time you open it.

### Server edition

See [Server edition](/admin/server-edition/).

### Cloud edition

Always runs the latest version. There is nothing to do.

::: warning You cannot go back
Once a newer version has opened a business, an older version will not open it. This matters when two computers are involved: if your accountant updates and sends your business back, you must update too before you can import it.
:::

## Language and appearance

- The language switch on the top bar changes the language of Manager's screens for you. It does not change your data or what is printed in your own words. Manager comes in about seventy languages.
- The dark mode switch is beside it.

## Reclaiming disk space

On the `Businesses` screen, each business shows the size of its file. Click the size to reach `Vacuum`, which rebuilds the file and frees space left behind by deleted records. It is rarely needed.

## Lock date

To stop finished periods from being changed, see [Lock date](/accountants/lock-date/).
