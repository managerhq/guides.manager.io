---
title: Bank rules
description: Teach Manager to categorize imported bank transactions for you, by matching words in their descriptions.
order: 4
---
A bank rule says: "when an imported transaction looks like this, categorize it like that". After a few months of building rules, most of each import categorizes itself.

Rules apply only to imported, uncategorized transactions. They never change transactions you entered by hand or have already categorized.

## Create a rule

The easiest way is from the uncategorized list: next to a transaction that has no matching rule, use the button to create a rule. Manager fills in the description for you.

You can also go to `Settings` → `Bank Rules`. There are two lists: `Receipt Rules` for money in and `Payment Rules` for money out. Click `New Receipt Rule` or `New Payment Rule`.

### The conditions

All conditions must be true for the rule to match.

| Condition | Meaning |
|---|---|
| `If bank account is:` | The rule applies to this account only. Leave empty for any account |
| `... and amount is` | `Any amount`, `Exactly`, `More than` or `Less than` a figure |
| `... and description contains` | One or more words or phrases. The transaction's description must contain every one of them. Upper and lower case do not matter |

A rule needs at least one description word. A rule with none never matches.

### The result

| Field | Meaning |
|---|---|
| `Paid by` or `Payee` | The customer, supplier or other name to put on the transaction |
| Lines | One or more lines, each with an `Account` or `Item`, and optionally `Description`, `Tax Code` and `Division` |

To split a transaction, add more than one line. Each line takes either an `Exact amount` or a `Percentage`. Percentages apply to what is left after exact amounts are taken out.

## Examples

**Rent to a landlord**

- Description contains: `ACME PROPERTY`
- Line: account `Rent`

**Bank fees, which are always small**

- Description contains: `FEE`
- Amount is: `Less than` 50
- Line: account `Bank charges`

**A phone bill that is 30% private**

- Description contains: `TELCO MOBILE`
- Line 1: account `Telephone`, `Percentage` 70
- Line 2: account `Capital Accounts` → owner → drawings, `Percentage` 30

**A regular customer who pays by transfer**

- Description contains: `BLUE HARBOUR CAFE`
- Paid by: customer Blue Harbour Café
- Line: account `Accounts receivable` → Blue Harbour Café

Manager then applies the money to that customer's oldest unpaid invoice. See [Getting paid](/sales/getting-paid/).

## When more than one rule matches

Manager uses the most specific one: the rule whose description words are longest in total. So a rule for `FUEL STATION MAIN ST` wins over a rule for `FUEL`.

## Apply rules

1. On `Bank and Cash Accounts`, click the number under `Uncategorized Receipts` or `Uncategorized Payments`.
2. Rows with a matching rule show the suggested account.
3. If a suggestion is wrong because the rule is wrong, click `Edit Bank Rule` on the row and correct the rule.
4. Tick the rows you agree with, or tick all.
5. Click `Batch Update`.

Transactions you categorize by hand with `Edit` leave the list straight away, so what you tick is normally only what the rules matched.

## Tips for good rules

- **Use the shortest text that is unique.** Bank descriptions often contain dates and reference numbers that change. Match `NETFLIX`, not `NETFLIX.COM 0412 REF 88213`.
- **Use the amount condition to tell apart** two things from the same payee, such as a monthly subscription and an annual one.
- **Put the name in the rule.** Imported transactions arrive without a customer or supplier. A rule is the easiest way to fill in `Paid by` or `Payee`.
- **Keep one-offs out.** A transaction that will not come again is quicker to categorize with `Edit` than with a rule you will never use twice.
- **Review suggestions before applying them.** A rule that matches `SHELL` will also match "SHELLEY CONSULTING".
- **Clean up.** Mark rules for suppliers you no longer use as inactive.
