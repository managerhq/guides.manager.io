---
title: "Bons de livraison"
description: "Enregistrez la sortie des marchandises de vos locaux séparément de leur facturation."
sourceHash: "e7ca13e9f2eb"
---
Un bon de livraison énumère les marchandises remises à un client. Il comporte des quantités et aucun prix. Il accompagne les marchandises, et le client le signe.

Dans Manager, un bon de livraison ne modifie que les quantités en stock. Il ne touche jamais à vos comptes.

## Ai-je besoin de bons de livraison ?

| Votre situation | Utiliser des bons de livraison ? |
|---|---|
| Vous vendez des services | Non |
| Les marchandises partent au moment où vous facturez, ou à peu près | Non. Cochez plutôt `Also acts as delivery note` sur vos factures |
| Vous expédiez avant ou après la facturation, et vous devez savoir ce qui reste à livrer | Oui |
| Vous avez plusieurs entrepôts et vous devez enregistrer celui d'où les marchandises sont parties | Oui |

::: warning Si vous vendez des items d'inventaire, choisissez l'une des deux méthodes
Dans Manager, une facture portant sur des items d'inventaire ne retire pas à elle seule les marchandises de vos rayons. Elle enregistre que vous devez des marchandises au client (`Qty to deliver`). Les marchandises quittent `Qty on hand` lorsque vous saisissez un bon de livraison, ou lorsque la case `Also acts as delivery note` est cochée sur la facture.

Si vous ne faites ni l'un ni l'autre, `Qty on hand` ne diminue jamais. Si vous ne voulez pas de bons de livraison, cochez `Also acts as delivery note` dans `Form Defaults` pour les factures de vente, afin que l'option soit activée sur chaque nouvelle facture.
:::

## Créer un bon de livraison

Activez `Delivery Notes`. La méthode habituelle consiste à partir de la facture ou de la commande client : ouvrez-la, puis `Copy to` → `New Delivery Note`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Delivery date` | Le jour où les marchandises sont parties |
| `Reference` | Le numéro du bon de livraison |
| `From` | La localisation de l'inventaire d'où les marchandises sont parties |
| `To` | Le client |
| `Order number`, `Invoice number` | Les liens vers la commande client et la facture de vente |
| `Delivery address` | Reprise de la fiche du client |
| Lignes | `Item`, `Description`, `Qty` |

À savoir à propos du formulaire :

- `Delivery address` n'est rempli que si la fiche du client comporte une valeur dans `Delivery address`. Manager ne se rabat pas sur l'adresse de facturation ; saisissez donc l'adresse si le champ est vide.
- Un bon de livraison prélève les marchandises dans une seule localisation de l'inventaire. Des marchandises partant de deux localisations nécessitent deux bons de livraison.
- C'est le lien vers la commande client qui permet à Manager de libérer la valeur `Qty reserved` de la commande et de déterminer sa valeur `Status`. `Copy to` remplit les liens pour vous. Si vous saisissez un bon de livraison de zéro, choisissez vous-même la commande et la facture.
- `Custom title` renomme le document, par exemple en « Liste de colisage ».
- Marchandises retournées par le client : saisissez un bon de livraison avec une valeur `Qty` négative pour accompagner la [note de crédit](/sales/credit-notes/), sauf si la case `Also acts as delivery note` est cochée sur la note de crédit.

## Ce qu'il fait

Pour chaque item d'inventaire figurant sur le bon :

- `Qty on hand` diminue.
- `Qty to deliver` diminue, si les marchandises ont déjà été facturées au client.
- `Qty to invoice` augmente, si ce n'est pas le cas. Elle redescend lorsque vous les lui facturez.

`Qty owned` ne change pas : la propriété est transférée au client avec la facture, et non avec la livraison. Tout cela est expliqué, avec un exemple que vous pouvez manipuler, dans [Les quantités suivies par Manager](/inventory/quantities/).

## Voir ce qui reste à livrer

- Onglet `Customers`, colonne `Qty to deliver` : cliquez sur un chiffre pour voir les items.
- Onglet `Inventory Items`, colonne `Qty to deliver` : cliquez sur un chiffre pour voir les clients.
- Onglet `Sales Orders`, colonne `Qty reserved` : les marchandises figurant sur des commandes qui n'ont été ni facturées ni livrées.

## Voir ce qui reste à facturer

Les marchandises que vous avez livrées avant de facturer s'oublient facilement. Manager les garde sous vos yeux :

- Onglet `Customers`, colonne `Qty to invoice` : cliquez sur un chiffre pour voir les items.
- Onglet `Inventory Items`, colonne `Qty to invoice` : cliquez sur un chiffre pour voir les clients.
