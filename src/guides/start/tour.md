---
title: Find your way around
description: The parts of the screen, and the buttons that work the same way on every tab.
order: 3
---
Manager looks the same on every screen. Once you know how one tab works, you know them all.

## The Businesses screen

This is the first screen. It lists your businesses. Click a name to open one.

Across the top:

| Item | What it is for |
|---|---|
| `Businesses` | Back to the list of businesses |
| `Users` | People who can log in (server and cloud editions) |
| `Extensions` | Add-ons, including country-specific tax setups |
| `Support` | Where to get help |

The top bar also has a language switch and a dark mode switch. On the server and cloud editions it shows your name and `Logout`.

## Inside a business

| Part of the screen | What it holds |
|---|---|
| Top left | The business name, with `Rename` |
| Top right | `Backup`, `History`, `Emails`, and `Attachments` once you have some |
| Left side | The tabs. A number beside a tab is how many records it holds |
| Under the tabs | `Customize`, which switches tabs on and off |
| Right side | The tab you are working in |
| Bottom of every screen | The version of Manager you are running, in grey |

Two small icons sit on the line above the tab you are working in:

| Icon | What it does |
|---|---|
| Three bars | Shrinks the tabs on the left to icons, to leave more room on a small screen. Point at an icon to see the tab's name. Click the bars again to bring the names back |
| Mask | Blurs the figures on `Summary` and in lists, for when someone can see your screen: a customer at the counter, a visitor at your desk. A banner says `Obscure mode is on. Financial figures are concealed.` Point at a figure to read just that one. Forms, views and reports are not blurred |

Both choices are remembered by your browser, not stored in the business.

## A tab is a list

Click a tab such as `Customers` and you get a list. Every list works the same way.

| Control | Where | What it does |
|---|---|---|
| `New Customer`, `New Receipt`, … | Top right, blue | Opens an empty form to add a record |
| `Search` | Top right | Hides rows that do not contain what you type |
| `Edit` | At the start of each row | Opens the form to change the record |
| `View` | At the start of each row | Shows the finished document, ready to print or email |
| Column headings | Top of the list | Click to sort |
| Figures in blue | Inside the list | Click to see what they are made of |
| `Edit columns` | Bottom right | Choose which columns the list shows and in what order |
| `Form Defaults` | Bottom right | Set values that new records should start with |
| `Batch Operations` | Bottom right | Create, change or delete many records at once |
| `Copy to clipboard` | Bottom right | Copy the list so you can paste it into a spreadsheet |

The last four are covered in [Lists and bulk tools](/customize/lists-and-bulk-tools/).

## A form creates or changes a record

Forms have fields from top to bottom and buttons at the bottom.

| Button | What it does |
|---|---|
| `Create` | Saves a new record |
| `Create & add another` | Saves it and opens an empty form for the next one |
| `Update` | Saves changes to an existing record |
| `Delete` | Removes the record. Manager asks `Are you sure?` first |

Things to know about forms:

- **Checkboxes reveal more fields.** Many optional features are a checkbox. Tick it and the fields for that feature appear. If you cannot find a field described in a guide, look for a checkbox with that name.
- **Fields appear only when they can be used.** `Tax Code` shows only after you have created a tax code. `Currency` shows only after you have added a foreign currency. `Division` shows only after you have created a division.
- **Lines.** Documents such as invoices have lines. Click `Add line` for another one.
- **You cannot delete something that is in use.** If you try to delete a customer who has invoices, Manager refuses and lists the invoices.

## A view shows the finished document

Click `View` on a row to see the document as your customer would. The buttons across the top:

| Button | What it does |
|---|---|
| `Edit` | Back to the form |
| `Clone` | Starts a new document of the same kind with the same content |
| `Copy to` | Starts a document of another kind from this one. For example, a sales quote becomes a sales order, then a sales invoice |
| `Print` | Prints it |
| `PDF` | Downloads it as a PDF file |
| `Email` | Emails it as a PDF. Shown after you set up [email](/customize/email/) |

Manager keeps the document as simple as what you entered. A column that no line uses is left off: an invoice whose lines have no `Qty` is printed without quantity and unit price columns.

You can attach files, such as a scan of a supplier's bill, to any record from its view screen. The small `History` button at the bottom of a view lists every change made to that record. See [History](/admin/history-and-updates/).

## Blue numbers are links

Almost every total in Manager can be clicked. On the `Summary` tab, click a balance to see the transactions in it. On the `Customers` tab, click a customer's `Accounts receivable` figure to see their invoices and payments. This is called drilling down, and it is the fastest way to answer "where does this number come from?".

## Settings

The `Settings` tab is a set of tiles in alphabetical order. The ones you already use are at the top. The ones you have not used yet are dimmed, below a line. Some tiles appear only after you switch on the tab they belong to: `Inventory Kits`, for example, needs the `Inventory Items` tab. The whole list is in [Every setting](/reference/settings/).

## Getting help

- Search these guides with the box at the top of this page.
- Ask on the [forum](https://forum.manager.io).
