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

## Add a user

1. Click `Users` on the top bar.
2. Click `New User`.

| Field | What to enter |
|---|---|
| `Name` | The person's name |
| `Email address` | Needed for password reset by email |
| `Username` | What they type to log in |
| `Password` | Their first password. They can change it |
| `Role` | `Administrator` or `Restricted user` |
| `Businesses` | For a restricted user: which businesses they can open |
| `Enforce multi-factor authentication` | Requires a code from an authenticator app at login |

3. Click `Create`.

A restricted user who has been assigned a business can open it, but sees nothing inside until you set their permissions.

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

### Examples

| Person | Permissions |
|---|---|
| A sales assistant who raises invoices | `Customers`: View, Create, Update. `Sales Invoices` and `Sales Quotes`: View, Create, Update. Nothing else |
| A warehouse worker | `Inventory Items`: View. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: View, Create |
| A bookkeeper | Most tabs with View, Create, Update, Delete. Reports. No `Settings` → `Lock Date` |
| Your accountant | `Full access` |
| An owner who only wants to look | `Summary` and reports: View |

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

On the `Users` screen, the image button next to `New User` lets you upload a logo shown on the login page.

## Customers looking at their own invoices

That is a different feature: a customer portal. See [Customers](/sales/customers/).
