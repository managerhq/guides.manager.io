---
title: "Payer les fournisseurs"
description: "Enregistrez le paiement des factures des fournisseurs, les paiements partiels, les paiements d'avance et les compensations."
sourceHash: "f6985db32757"
---
Lorsque vous payez la facture d'un fournisseur, vous enregistrez un paiement sur le compte `Accounts payable`. La dépense a été comptée au moment où vous avez saisi la facture d'achat : le paiement ne doit donc pas aller une seconde fois sur un compte de dépenses.

## La méthode rapide

1. Ouvrez la facture d'achat avec `View`.
2. Cliquez sur `Copy to` → `New Payment`.
3. Manager renseigne le fournisseur, le compte, la facture et le solde dû. Indiquez la `Date` et choisissez le compte dans `Paid from`.
4. Cliquez sur `Create`.

## La méthode longue

Dans un nouveau paiement :

1. `Payee` : `Supplier`, puis choisissez le fournisseur.
2. Sur la ligne, `Account` : `Accounts payable`. Choisissez ensuite le `Supplier`, puis la `Invoice`, ou laissez ce champ sur `Automatic`.
3. Saisissez le montant.

## Ce qu'il fait

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à payer (le fournisseur) | 550.00 | |
| Encaisse (le compte bancaire) | | 550.00 |

## Plusieurs factures en un seul paiement

Ajoutez une ligne par facture, ou utilisez une seule ligne en laissant `Invoice` sur `Automatic`. L'affectation automatique fonctionne comme pour les clients : l'argent va aux factures impayées du fournisseur, dans l'ordre des dates d'échéance. Voir [Se faire payer](/sales/getting-paid/) pour la règle et un exemple que vous pouvez essayer.

Pour payer tout ce que vous devez à un fournisseur en désignant chaque facture : ouvrez `Reports` → `Supplier Statements (Unpaid Invoices)`, affichez le relevé du fournisseur et cliquez sur `Copy to` → `New Payment`. Le paiement comporte une ligne par facture impayée. Supprimez les lignes que vous ne payez pas, choisissez le compte dans `Paid from` et cliquez sur `Create`.

## Paiements partiels

Saisissez ce que vous avez payé. La facture conserve un montant dans `Balance due` pour le reste.

## Payer d'avance

Certains fournisseurs demandent un acompte avant de livrer.

1. Enregistrez un paiement sur `Accounts payable` → le fournisseur, sans facture.
2. Le statut du fournisseur devient `Overpaid` : il vous doit des marchandises ou l'argent.
3. Lorsque sa facture arrive et que vous la saisissez, l'acompte y est imputé automatiquement.

Sur l'acompte :

- Ne choisissez rien dans `Item`, même si l'acompte concerne du stock. Rien n'a encore été acheté. Les marchandises sont enregistrées par la facture d'achat.
- Laissez `Tax Code` vide, sauf si vos règles fiscales considèrent l'acompte lui-même comme taxable. Demandez à votre comptable en cas de doute.

Le même traitement convient à des arrhes versées à un hôtel, à un paiement d'avance à un fournisseur d'énergie ou d'eau, ou au dépôt de garantie qu'un locataire verse à son bailleur, pourvu que le fournisseur vous facture plus tard. Seule une facture d'achat consomme l'acompte. Un simple paiement sur un compte de dépenses le laisse en suspens.

## Escomptes pour paiement anticipé

Un fournisseur propose 5 % de réduction si vous payez dans les 10 jours. Vous en profitez. L'escompte est une réduction de prix, et il faut en informer Manager, sinon la facture reste impayée à hauteur de 5 %.

Une facture de 300.00 plus 10 % de taxe s'élève à 330.00. Vous payez 313.50. L'escompte est de 16.50.

**Avec une note de débit.** Saisissez une [note de débit](/purchases/debit-notes/) pour le fournisseur, en choisissant la facture dans `Purchase Invoice` :

- Ligne : le même compte de dépenses que la facture, ou un compte distinct tel que « Escomptes obtenus » si vous voulez voir combien vous économisez. `Unit price` 16.50, le même `Tax Code`, et la case `Amounts are tax inclusive` cochée.

Le solde de la facture tombe à 313.50. Payez ce montant.

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à payer (le fournisseur) | 16.50 | |
| Le compte de dépenses | | 15.00 |
| Taxe à payer | | 1.50 |

**Sans note de débit.** Portez l'escompte sur le paiement lui-même, dans une seconde ligne au montant négatif :

| Ligne | Compte | Code de taxation | Montant |
|---|---|---|--:|
| 1 | `Accounts payable` → le fournisseur → la facture | | 330.00 |
| 2 | Le compte de dépenses | 10% | −16.50 |

Le paiement totalise 313.50, la facture est payée en entier et les écritures sont les mêmes.

Si la facture comportait des lignes à des taux de taxe différents, utilisez une ligne d'escompte par taux.

::: warning L'escompte réduit-il la taxe ?
Dans la plupart des pays, un escompte pour paiement anticipé abaisse le prix, donc aussi la taxe que vous pouvez récupérer, comme ci-dessus. Dans certains, ce n'est pas le cas. Ne mettez alors pas de code de taxation sur la ligne d'escompte. Vérifiez la règle applicable chez vous.
:::

## Un fournisseur vous accorde un crédit

Si le fournisseur réduit ce que vous lui devez, saisissez une [note de débit](/purchases/debit-notes/). S'il vous renvoie de l'argent, enregistrez un reçu provenant du fournisseur sur `Accounts payable`.

## Compenser avec le solde d'un client

Lorsqu'un même tiers est à la fois client et fournisseur et que vous convenez de compenser les deux soldes, utilisez une entrée du journal :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à payer → le fournisseur | 300.00 | |
| Comptes à recevoir → le client | | 300.00 |

## Planifier les paiements

`Reports` → `Aged Payables` présente les factures impayées selon leur ancienneté. Sous l'onglet `Purchase Invoices`, triez selon `Due date` ou `Days overdue`.

## Paiements qui arrivent par un import bancaire

Si vous payez depuis votre banque en ligne et que vous importez le relevé, le paiement arrive non catégorisé. Catégorisez-le sur `Accounts payable` → le fournisseur. Une [règle bancaire](/banking/bank-rules/) peut s'en charger pour les fournisseurs que vous payez régulièrement.
