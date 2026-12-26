---
title: "Factures d'achat"
description: "Saisissez les factures que vos fournisseurs vous envoient, pour que la dépense soit comptée à la bonne date et que vous sachiez ce que vous devez."
sourceHash: "508da6b0f6c5"
---
Une facture d'achat est une facture d'un fournisseur que vous paierez plus tard. Ce n'est pas vous qui la créez : c'est le fournisseur. Vous la saisissez dans Manager pour que votre comptabilité fasse apparaître la dépense et la dette.

::: note Payé sur-le-champ ? Vous n'avez pas besoin de facture d'achat
Si vous payez au moment de l'achat, il n'y a pas de dette à enregistrer. Saisissez plutôt un paiement et choisissez sur sa ligne le compte de dépenses ou l'item : voir [Choisir le compte](/banking/receipts-and-payments/#choosing-the-account). L'exception est un achat avec retenue à la source, qui doit être une facture même s'il est payé immédiatement.
:::

Activez les onglets `Suppliers` et `Purchase Invoices` à l'aide de `Customize`.

## Saisir une facture d'achat

Ouvrez `Purchase Invoices` et cliquez sur `New Purchase Invoice`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Issue date` | La date imprimée sur la facture du fournisseur |
| `Due date` | `Immediate`, `Net` suivi d'un nombre de jours, ou `By` suivi d'une date |
| `Reference` | Le numéro de facture du fournisseur |
| `Supplier` | De qui elle provient |
| `Purchase Quote`, `Purchase Order` | Liens facultatifs |
| `Description` | Facultatif |

Les lignes :

| Colonne | Ce qu'il faut saisir |
|---|---|
| `Item` | Un item d'inventaire ou un item hors-inventaire, si vous en utilisez. Les items hors-inventaire servent aussi aux achats : pour quelque chose que vous achetez régulièrement, donnez à l'un d'eux un compte d'achat et un prix sous `Settings` → `Non-inventory Items`, et il suffira de le choisir pour remplir la ligne |
| `Account` | La nature de l'achat : un compte de dépenses, ou un actif tel que `Fixed assets, at cost` |
| `Description` | Précisions facultatives |
| `Qty`, `Unit price` | La quantité et le prix à l'unité |
| `Discount` | Si la colonne de remise est activée |
| `Tax Code` | La taxe sur la ligne, si vous pouvez la récupérer |
| `Project`, `Division` | Si vous en utilisez |

Les options sous les lignes :

| Option | Ce qu'elle fait |
|---|---|
| `Amounts are tax inclusive` | Les prix que vous avez saisis comprennent la taxe |
| `Freight-in` | Ajoute les frais de transport et les frais similaires au coût des items d'inventaire de la facture. Voir [Coût de l'inventaire](/inventory/costing/). Si le transport est facturé par quelqu'un d'autre que le fournisseur des marchandises, voir [Transport facturé par un tiers](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Si vous devez retenir une taxe à la source lorsque vous payez ce fournisseur |
| `Also acts as goods receipt` | Pour les items d'inventaire : les marchandises sont arrivées avec cette facture. Voir [Les quantités suivies par Manager](/inventory/quantities/) |
| `Closed invoice` | Masque la facture dans les listes où l'on choisit une facture |

Cliquez sur `Create`.

::: warning Les numéros du fournisseur ou les vôtres, pas les deux
Le champ `Reference` peut contenir le numéro de facture du fournisseur, ou bien vous pouvez cocher `Automatic reference` et laisser Manager numéroter les factures. La numérotation automatique prend le numéro le plus élevé déjà utilisé et lui ajoute un : il suffit donc d'un seul numéro de facture de fournisseur, par exemple 884213, pour que le prochain numéro automatique soit 884214. Choisissez une méthode et tenez-vous-y.
:::

Pour une facture semblable à une autre que vous avez déjà saisie, ouvrez l'ancienne facture et cliquez sur `Clone`. Si vous avez émis un bon de commande, ouvrez-le et utilisez `Copy to` → `New Purchase Invoice`. Voir [Offres d'achat, bons de commande et réceptions de marchandises](/purchases/purchase-orders/).

::: tip Joignez l'original
Après l'enregistrement, joignez un scan ou une photo de la facture du fournisseur depuis l'écran d'affichage. Vous pourrez toujours la retrouver, et votre comptable pourra la consulter sans avoir à vous la demander.
:::

## Ce qu'elle fait dans vos comptes

Une facture de 500 de réparations plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Réparations et maintenance | 500.00 | |
| Taxe à payer | 50.00 | |
| Comptes à payer (le fournisseur) | | 550.00 |

La taxe que vous avez payée réduit ce que vous devez à l'administration fiscale : c'est pourquoi elle est portée au débit de `Tax payable`.

Si une ligne comporte un item d'inventaire, le montant va au compte `Inventory on hand` et non à une dépense. Il devient une dépense lorsque les marchandises sont vendues.

## Quel compte choisir

| La facture concerne | Compte |
|---|---|
| Un frais de fonctionnement : loyer, électricité, téléphone, réparations | Le compte de dépenses |
| Des marchandises destinées à la revente dont vous suivez le stock | Choisissez l'item d'inventaire sur la ligne |
| Du matériel, des véhicules, du mobilier | `Fixed assets, at cost`, puis l'immobilisation. Créez d'abord l'immobilisation sous l'onglet `Fixed Assets` |
| Quelque chose que vous refacturerez à un client | `Billable expenses`, puis le client. Voir [Temps et dépenses facturables](/sales/billable-time/) |
| Un coût couvrant des mois à venir, comme une assurance annuelle | Un compte d'actif « Charges payées d'avance », repris mois par mois avec une [entrée du journal](/accountants/journal-entries/) |

## Statuts

Les mêmes que pour les factures de vente, vus de votre côté :

| Statut | Signification |
|---|---|
| `Coming due` | Impayée, pas encore échue |
| `Overdue` | Impayée, date d'échéance dépassée |
| `Paid in full` | Il ne reste rien à payer |
| `Overpaid` | Vous avez payé plus que le total de la facture |

Le paiement est traité dans [Payer les fournisseurs](/purchases/paying-suppliers/).

### Une facture qui affiche Paiement en trop

Le statut `Overpaid` sur une facture signifie que les montants qui lui ont été imputés dépassent son total. Cliquez sur le montant `Balance due` de la facture pour voir toutes les transactions qui lui sont imputées. La cause est généralement l'une des suivantes :

| Cause | Correction |
|---|---|
| Le paiement a été saisi avec un montant erroné | Modifiez le paiement |
| Le paiement a été imputé à la mauvaise facture | Modifiez le paiement et choisissez la bonne facture |
| Vous avez réellement trop payé | Modifiez le paiement et scindez-le en deux lignes : l'une du montant total de la facture, avec la facture choisie, l'autre de l'excédent, en laissant `Invoice` sur `Automatic`. L'excédent va aux autres factures impayées du fournisseur, en commençant par l'échéance la plus ancienne, ou reste en attente comme crédit pour la prochaine |
| Une note de débit est arrivée après le paiement de la facture | Soit vous obtenez un remboursement et vous enregistrez le reçu sur la facture, soit vous modifiez la note de débit et videz son champ `Purchase Invoice` pour que le crédit soit conservé pour la prochaine facture |

Dites au fournisseur ce que vous préférez : un remboursement, ou le crédit conservé sur votre compte.

## Quand votre total diffère de celui du fournisseur d'un centime

Manager calcule la remise et la taxe ligne par ligne et arrondit chaque ligne. Certains fournisseurs additionnent d'abord les lignes, puis appliquent la remise ou la taxe en une seule fois. Les deux méthodes peuvent différer d'un centime ou deux.

::: example
Deux lignes de 11.55 et 24.59 avec une remise de 3 %.

- Ligne par ligne : 11.20 + 23.85 = **35.05**
- Sur le total : 36.14 × 0.97 = 35.0558, arrondi à **35.06**
:::

Votre facture doit correspondre à celle du fournisseur, sinon son relevé et votre compte `Accounts payable` ne concorderont jamais. N'utilisez pas de remise en pourcentage dans ce cas. Au choix :

- saisissez les prix remisés dans `Unit price` et ajoutez le centime manquant à l'un d'eux, ou
- réglez la colonne `Discount` sur `Exact amount` et saisissez des remises dont la somme donne le chiffre du fournisseur.

Peu importe la ligne qui reçoit le centime.

Si l'écart vient de la taxe, cochez `Amounts are tax inclusive` et saisissez les prix taxe comprise de la facture du fournisseur.

## Factures qui se répètent

Les loyers, les abonnements et les contrats de location peuvent être créés comme factures d'achat récurrentes sous `Settings` → `Recurring Transactions`. Voir [Transactions récurrentes](/customize/recurring-transactions/).

## Saisir rapidement de nombreuses factures

`Batch Create`, sous l'onglet `Purchase Invoices`, vous permet de coller des lignes depuis un tableur. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).
