---
title: "Transactions en devises étrangères"
description: "Factures, reçus, paiements et transferts faisant intervenir une devise étrangère, y compris le paiement d'une facture en devise étrangère à partir d'un compte bancaire en devise de base."
sourceHash: "0b6732fe6993"
---
Saisir une transaction en devise étrangère revient à saisir n'importe quelle autre transaction, avec un ou deux champs en plus. Les champs qui apparaissent dépendent des devises des éléments concernés.

## Même devise des deux côtés

Un client en euros paie sur votre compte bancaire en euros. Un fournisseur en euros est payé à partir de ce compte.

Le document est en euros. Un champ `Exchange rate` apparaît en haut.

- Laissez-le vide et Manager y inscrit le taux le plus récent de votre table `Exchange Rates` à la date du document ou avant.
- Ou saisissez le taux réel.

Le taux est enregistré sur le document et lui reste attaché. Modifier la table par la suite ne change pas les documents enregistrés.

Il en va de même pour les factures : une facture de vente adressée à un client en euros est en euros et comporte un `Exchange rate`.

## Devises différentes : le champ du montant en devise

Souvent, les deux côtés sont dans des devises différentes. Un client en euros paie, et l'argent arrive sur votre compte bancaire en dollars sous forme de dollars.

Lorsque le compte d'une ligne appartient à quelqu'un dont la devise diffère de celle du document, un champ supplémentaire apparaît sur cette ligne, avec pour libellé le code de l'autre devise. Appelons-le le **montant en devise**.

Vous saisissez alors les deux montants, ce qui correspond exactement aux informations figurant sur votre relevé bancaire et sur la facture :

| Champ | Saisissez |
|---|---|
| Le montant de la ligne | Ce qui a transité par le compte bancaire, dans la devise du compte bancaire |
| Le montant en devise | Ce que cela règle, dans la devise du client ou du fournisseur |

Le taux de change découle des deux montants. Vous n'avez jamais à le calculer.

Ce champ apparaît sur les lignes affectées à `Accounts receivable`, `Accounts payable`, `Employee clearing account`, aux comptes spéciaux et aux comptes bancaires.

### Exemple : une facture en euros payée sur un compte en dollars

Vous avez facturé 1,000 EUR à un client en euros. Votre banque crédite 1,150 USD.

Sur le reçu :

- `Received in` : le compte bancaire en USD.
- Ligne : `Accounts receivable` → le client → la facture.
- Montant : 1,150.00.
- Montant en devise (EUR) : 1,000.00.

La facture est payée en totalité, en euros. Votre compte bancaire a augmenté de 1,150 dollars.

### Exemple : payer un fournisseur en euros à partir d'un compte en dollars

La facture du fournisseur s'élève à 2,000 EUR. Votre banque débite 2,240 USD.

Sur le paiement :

- `Paid from` : le compte bancaire en USD.
- Ligne : `Accounts payable` → le fournisseur → la facture.
- Montant : 2,240.00.
- Montant en devise (EUR) : 2,000.00.

### Exemple : un client en devise de base paie sur un compte en devise étrangère

Un client en dollars paie 500 USD de sa facture sur votre compte en euros, qui est crédité de 455 EUR.

- `Received in` : le compte bancaire en EUR. Montant : 455.00.
- Montant en devise (USD) : 500.00.

### Si vous laissez le montant en devise vide

Manager convertit à l'aide de la table `Exchange Rates` à la date du document. Le résultat correspondra rarement exactement à la facture, ce qui y laisse un petit solde. Saisissez le montant en devise chaque fois que vous le connaissez.

## Transferts entre vos propres comptes

Sur un [transfert entre comptes](/banking/transfers/) entre des comptes dans des devises différentes, un second `Amount` apparaît à côté de `Received in`. Saisissez ce qui est sorti d'un compte et ce qui est arrivé sur l'autre.

| Comptes | Vous saisissez |
|---|---|
| Devise de base ↔ devise étrangère | Les deux montants. Le taux en découle |
| Devise étrangère ↔ une autre devise étrangère | Les deux montants, plus un `Exchange rate` pour la devise du compte payeur, afin que le transfert puisse être évalué en devise de base |

## Les frais bancaires et la marge de la banque

Le taux de votre banque est généralement moins bon que le taux du marché, et elle peut facturer des frais. Enregistrez ce qui s'est réellement passé : le montant qui est vraiment arrivé sur votre compte ou qui en est vraiment sorti. La marge de la banque aboutit dans `Foreign exchange gains (losses)` sans aucun travail supplémentaire. Des frais indiqués séparément sur le relevé sont un paiement distinct, ou une seconde ligne sur le même paiement, affecté à un compte de frais bancaires.

## Entrées du journal et notes de frais

Ces deux documents ont leur propre champ `Currency`. Choisissez une devise étrangère et tous les montants du document sont dans cette devise, convertis au `Exchange rate` du document.

## Inventaire et immobilisations achetés dans une devise étrangère

L'inventaire et les immobilisations corporelles sont toujours comptabilisés en devise de base. Une facture d'achat en devise étrangère est convertie à son propre taux de change, et cette valeur en devise de base devient le coût de l'élément. Il n'est pas réévalué par la suite. Assurez-vous que le taux de change d'une telle facture est correct, car il détermine votre coût.

## Imprimer une facture en devise étrangère avec un total en devise de base

Sur une facture de vente adressée à un client étranger, cochez `Total amount in base currency` pour imprimer aussi le total dans votre propre devise. Certaines administrations fiscales l'exigent.
