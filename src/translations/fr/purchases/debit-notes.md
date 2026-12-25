---
title: "Notes de débit"
description: "Enregistrez une réduction de ce que vous devez à un fournisseur, en cas de retour, de surfacturation ou de ristourne."
sourceHash: "c7f8e7cf32bd"
---
Une note de débit est le pendant, côté achats, de la note de crédit. Elle réduit ce que vous devez à un fournisseur et réduit la dépense ou le stock que vous aviez enregistré.

Les fournisseurs appellent généralement « note de crédit » le document qu'ils vous envoient, car de leur point de vue c'en est un. Dans Manager, vous le saisissez comme une note de débit.

Utilisez-en une lorsque :

- vous retournez des marchandises au fournisseur,
- le fournisseur vous a facturé trop cher et rectifie, ou
- le fournisseur vous accorde une ristourne après la facturation.

Activez l'onglet `Debit Notes` à l'aide de `Customize`.

## Créer une note de débit

Depuis la facture d'achat : `Copy to` → `New Debit Note`. Supprimez les lignes qui ne sont pas concernées et ajustez les autres.

Ou cliquez sur `New Debit Note`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Issue date` | La date figurant sur la note de crédit du fournisseur |
| `Reference` | Le numéro du document du fournisseur |
| `Supplier` | De qui il provient |
| `Purchase Invoice` | La facture à laquelle il se rapporte, ou laissez sur `Automatic` |
| Lignes | Les mêmes items ou comptes que sur la facture, avec les quantités et les prix à annuler |
| `Also acts as goods receipt` | Pour les items d'inventaire retournés : les marchandises sortent de votre stock avec cette note de débit |

Saisissez des nombres positifs.

Si vous utilisez les réceptions de marchandises et que les marchandises retournées avaient été reçues au moyen de l'une d'elles, vous pouvez à la place laisser la case `Also acts as goods receipt` décochée et enregistrer la sortie des marchandises avec une réception de marchandises portant une quantité négative.

Une note de débit sert à votre propre comptabilité. Normalement, vous ne l'envoyez pas au fournisseur.

## Ce qu'elle fait

Une note de débit de 100 plus 10 % de taxe :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à payer (le fournisseur) | 110.00 | |
| Le compte de dépenses, ou Inventaire physique | | 100.00 |
| Taxe à payer | | 10.00 |

- Si la facture est impayée, son solde diminue.
- Si vous aviez déjà payé, c'est le fournisseur qui vous doit de l'argent. Son statut devient `Overpaid`. Le crédit est utilisé par sa prochaine facture.

Si vous avez choisi une facture déjà payée dans `Purchase Invoice`, le crédit reste sur cette facture et c'est la facture elle-même qui affiche `Overpaid`. Laissez le champ sur `Automatic` si vous voulez que le crédit aille à la prochaine facture. Voir [Factures d'achat](/purchases/purchase-invoices/).

::: note Si l'achat n'était pas une facture
Une note de débit réduit le compte `Accounts payable`. Si vous avez acheté avec un simple paiement, rien n'est passé par `Accounts payable` : n'en utilisez donc pas. Lorsque l'argent vous revient, enregistrez un reçu sur le même compte de dépenses ou le même item que l'achat.
:::

## Se faire rembourser

Si le fournisseur vous rembourse au lieu de vous laisser un crédit :

1. `Receipts` → `New Receipt`.
2. `Paid by` : `Supplier`, puis choisissez le fournisseur.
3. Ligne : `Accounts payable` → le fournisseur. Montant : le remboursement.
