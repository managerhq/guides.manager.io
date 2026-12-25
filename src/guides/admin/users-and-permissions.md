---
title: Users and permissions
description: On the server and cloud editions, give each person their own login and decide what they can see and do.
order: 3
---
The desktop edition has one user, who can do everything, and no login. The `Users` tab there only tells you that multi-user access needs the server or cloud edition.

On the **server and cloud editions**, each person has their own username and password, and you decide what each may see.

## Two roles

| Role | Can |
|---|---|
| `Administrator` | See every business. Add and remove businesses. Add, change and remove users |
| `Restricted user` | See only the businesses you assign, and inside each only what you permit |

Keep the number of administrators small.

The user with the username "administrator" is built in. It always exists and is always an administrator. Other administrators, which you add yourself, have the same powers.

::: warning Administrators see every business
If you keep the books of several unrelated clients on one server or cloud account, do not make a client's staff administrators: they would see your other clients. Make the person in charge of a business a `Restricted user`, assign only that business, and give `Full access` to it.
:::

## Add a user

1. Click `Users` on the top bar.
2. Click `New User`.

| Field | What to enter |
|---|---|
| `Name` | The person's name |
| `Email address` | Needed for password reset by email |
| `Username` | What they type to log in. It is stored in lower case |
| `Password` | Their first password. They can change it |
| `Role` | `Administrator` or `Restricted user` |
| `Businesses` | For a restricted user: which businesses they can open |
| `Enforce multi-factor authentication` | Requires a code from an authenticator app at login |

3. Click `Create`.

A restricted user who has been assigned a business can open it, but sees nothing inside until you set their permissions.

A user does not have to be one person. A team that shares duties can share a login, but `History` then cannot tell you which of them made a change.

## Set permissions

On the `Users` screen, click a business under the user's name. Or, inside the business, go to `Settings` → `User Permissions`.

Choose the `Access type`:

| Access type | Gives |
|---|---|
| `Full access` | Everything in that business, including `Backup`, `History`, `Rename` and `Customize` |
| `Custom access` | Only what you tick |

With `Custom access` you tick individual **tabs**, individual **reports** and individual **settings**. For each tab you choose a level:

| Level | The user can |
|---|---|
| `View` | Look |
| `View, Create` | Look and add |
| `View, Create, Update` | Look, add and change |
| `View, Create, Update, Delete` | Everything on that tab |

If you give access to `Bank and Cash Accounts`, you can also limit the user to particular accounts.

### Who can set permissions

Administrators, and any restricted user with `Full access` to the business. Such a user manages the business completely, including the permissions of its other users, under `Settings` → `User Permissions`: click `New User Permissions` and type the person's `Username` exactly. What they cannot do is create users or assign businesses to them. Only an administrator can.

Permissions are stored inside the business, against the username. You can prepare them before the user has been given the business. They take effect when an administrator assigns it.

A user with `Custom access` cannot open `User Permissions`. If a full-access user changes their own access to `Custom access`, they cannot change it back. An administrator has to.

### Examples

| Person | Permissions |
|---|---|
| A sales assistant who raises invoices | `Customers`: View, Create, Update. `Sales Invoices` and `Sales Quotes`: View, Create, Update. Nothing else |
| A warehouse worker | `Inventory Items`: View. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: View, Create |
| A production manager | `Inventory Items`: View. `Production Orders`: View, Create |
| A credit controller who chases payments | `Customers` and `Sales Invoices`: View. `Receipts`: View, Create. `Credit Notes` and `Late Payment Fees`: View, Create, Update. The aged receivables report. No `Summary` |
| Someone who looks after staff records | `Employees` only |
| A bookkeeper | Most tabs with View, Create, Update, Delete. Reports. No `Settings` → `Lock Date` |
| Your accountant | `Full access` |
| An owner who only wants to look | `Summary` and reports: View |

`View, Create` without `Update` suits records that should not be altered once entered, such as receipts: the person can add one but must ask someone else to correct it. Sensitive tabs, such as `Capital Accounts` and `Payslips`, can be left to the owners.

A person who has no access to a tab does not see the tab. A person without access to `Summary` and the reports cannot see your profit.

## Check what a user sees

On the `Users` screen, `Impersonate` logs you in as that user, so you can see exactly what they see. Log out to return to your own account.

## Logging in

Users go to the address of your server or cloud account, enter their username, click `Next`, then enter their password and click `Login`.

### Multi-factor authentication

With `Enforce multi-factor authentication` ticked, the user is shown a QR code at their next login. They scan it with an authenticator app on their phone. From then on, logging in also needs the six-digit code from the app.

Turn it on for administrators at least.

### Passwords

- Users change their own password by clicking their name on the top bar.
- An administrator can set a new password for anyone on the `Users` screen.
- On the server edition, a `Forgot password?` link appears on the login screen if the server has been set up to send email. See [Server edition](/admin/server-edition/).

## When someone leaves

Delete their user on the `Users` screen, or change their password. What they entered stays, and `History` still shows their name against it.

## Who did what

`History`, at the top right of each business, records every creation, change and deletion with the user's name and the time. See [History, updates and maintenance](/admin/history-and-updates/).

## Your logo on the login screen

On the `Users` screen, the image button next to `New User` lets you upload a logo shown on the login page. The file must be a PNG smaller than 1 MB.

There is one login logo for the whole installation. Every user of every business sees it, so an accounting practice that hosts its clients can show its own logo there. It has nothing to do with the logo printed on a business's documents, which is set under `Settings` → `Business Details`.

## Customers looking at their own invoices

That is a different feature: a customer portal. See [Customers](/sales/customers/).
