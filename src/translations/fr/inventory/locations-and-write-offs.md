---
title: "Localisations, transferts et radiations"
description: "Suivez le stock en plusieurs endroits, déplacez-le de l'un à l'autre et enregistrez le stock perdu, endommagé ou utilisé."
sourceHash: "83c1ffe0bb75"
---
## Localisations d'inventaire

Si vous conservez du stock en plusieurs endroits, par exemple un entrepôt et une boutique, deux entrepôts ou une camionnette, Manager peut suivre la quantité présente dans chacun.

### Mettre en place les localisations

Allez dans `Settings` → `Inventory Locations`. Il existe toujours une localisation intégrée, celle par défaut, que vous pouvez renommer. Cliquez sur `New Inventory Location` pour en ajouter d'autres. Chacune a un champ `Name` et un champ `Code` facultatif.

Quand vous ajoutez vos premières localisations, tout ce que vous détenez déjà se trouve dans la localisation par défaut. Comptez ce qui se trouve à chaque endroit, puis déplacez-le avec des [transferts d'inventaire](#inventory-transfers).

Quand vous cessez d'utiliser une localisation, modifiez-la et cochez `Inactive`. Elle disparaît des listes et son historique est conservé.

### Les utiliser

Dès que vous avez plus d'une localisation, les documents qui déplacent physiquement des marchandises demandent où :

| Document | Champ |
|---|---|
| Réception de marchandises | `To` |
| Bon de livraison | `From` |
| Facture de vente avec `Also acts as delivery note` | `Inventory Location` |
| Facture d'achat avec `Also acts as goods receipt` | `Inventory Location` |
| Reçu, paiement ou note de frais comportant un item d'inventaire | `Inventory Location` |
| Radiation de stock, ordre de production | `Inventory Location` |

Si vous laissez le champ vide, la localisation par défaut est utilisée.

### Voir les quantités par localisation

- Cliquez sur la valeur `Qty on hand` d'un item dans l'onglet `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Les localisations ne concernent que `Qty on hand`. La propriété et le coût sont suivis pour l'item dans son ensemble : le coût moyen est le même où que se trouve l'item.

## Transferts d'inventaire

Un transfert déplace du stock d'une localisation à une autre. Il ne change ni la quantité que vous possédez ni sa valeur, et il ne touche pas à vos comptes.

Activez l'onglet `Inventory Transfers` à l'aide de `Customize`. Cliquez sur `New Inventory Transfer`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date du déplacement des marchandises |
| `Reference` | Facultatif |
| `From` | La localisation qu'elles ont quittée |
| `To` | La localisation où elles sont arrivées |
| Lignes | `Item`, `Qty` |

`Qty on hand` diminue dans une localisation et augmente dans l'autre. Le total reste inchangé.

Un transfert déplace tout ce qui se trouve physiquement sur place, que vous en soyez encore propriétaire ou que vous l'ayez déjà facturé à un client.

## Radiations de stock

Une radiation retire le stock qui a disparu pour une autre raison qu'une vente :

- marchandises endommagées, périmées ou volées,
- manquant constaté lors d'un comptage du stock,
- marchandises utilisées par l'entreprise elle-même ou offertes comme échantillons.

Activez l'onglet `Inventory Write-offs`. Cliquez sur `New Write-off`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | La date à laquelle la perte s'est produite ou a été constatée |
| `Reference` | Facultatif |
| `Inventory Location` | L'endroit où se trouvait le stock |
| `Description` | La raison |
| Lignes | `Inventory Item`, `Qty` |
| `Account` | Le compte de dépenses qui reçoit le coût. Conservez le compte par défaut pour les pertes ordinaires |
| `Tax Code` | Si vos règles fiscales imposent une taxe sur les marchandises prélevées pour un usage propre |
| `Project`, `Division` | Si vous les utilisez |

### Ce qu'elle fait

`Qty on hand` et `Qty owned` diminuent. Le coût des items, à leur coût unitaire à cette date, sort du compte `Inventory on hand`.

Radiation de 3 unités dont le coût unitaire est de 6.00 :

| Compte | Débit | Crédit |
|---|--:|--:|
| Radiations de stock | 18.00 | |
| Inventaire physique | | 18.00 |

### Choisir un autre compte

| Situation | Compte |
|---|---|
| Échantillons offerts | Un compte de dépenses de marketing |
| Marchandises utilisées au bureau | Le compte de dépenses correspondant |
| Stock transformé en équipement pour l'entreprise | `Fixed assets, at cost`, puis l'immobilisation |
| Marchandises prélevées par le propriétaire | `Capital Accounts` → le propriétaire, en tant que retraits |

## Le stock que vous retrouvez : les réintégrations

Il arrive que vous ayez plus que ce qu'indiquent vos registres : un comptage révèle des unités en trop, un fournisseur a livré plus qu'il n'a facturé, ou des marchandises que vous aviez radiées réapparaissent. Il n'existe pas d'onglet de réintégration. Utilisez une entrée du journal.

1. `Journal Entries` → `New Journal Entry`.
2. Cochez `Column` → `Item` et `Column` → `Qty`.
3. Sur la première ligne, choisissez l'item d'inventaire. Le compte devient `Inventory on hand`. Saisissez dans `Qty` la quantité retrouvée et, dans `Debit`, la valeur de ces unités.
4. Sur la seconde ligne, portez le même montant au crédit du compte que vous utilisez pour les ajustements de stock. Le compte qui reçoit vos radiations est le choix habituel : les gains et les pertes issus des comptages se compensent ainsi au même endroit.

Manager ne calcule pas la valeur à votre place. C'est vous qui la choisissez :

| Situation | Valeur à utiliser |
|---|---|
| Unités en trop trouvées lors d'un comptage | Quantité × la valeur `Average cost` actuelle de l'item. La moyenne reste la même |
| Marchandises radiées auparavant et qui ont réapparu | Le montant de la radiation d'origine, afin qu'elle soit exactement annulée |
| Un item qui n'a pas été acheté depuis longtemps | Quantité × un prix fournisseur actuel, si vos règles comptables le permettent |

Réintégration de 2 lampes à un coût moyen de 196.06 :

| Compte | Débit | Crédit |
|---|--:|--:|
| Inventaire physique (Lampe de table, Qté 2) | 392.12 | |
| Radiations de stock | | 392.12 |

Une seule entrée du journal peut réintégrer plusieurs items : ajoutez une ligne au débit pour chacun et une ligne au crédit pour le total.

## Comptages du stock

Comptez votre stock régulièrement : au moins en fin d'exercice.

1. Ajoutez la colonne `Qty on hand` à la liste `Inventory Items`, puis cliquez sur `Copy to clipboard` pour la coller dans un tableur et en faire une feuille de comptage.
2. Comptez.
3. Pour chaque item dont le comptage est **inférieur** au chiffre de Manager, saisissez une radiation pour la différence.
4. Pour chaque item dont le comptage est **supérieur**, cherchez d'abord pourquoi. En général, un achat ou une réception de marchandises n'a pas été saisi, ou une vente a été saisie deux fois. Corrigez cela. Si vous ne trouvez aucune cause, réintégrez l'excédent. Voir [Le stock que vous retrouvez : les réintégrations](#stock-you-find-writing-on).
5. Lancez `Inventory Cost Correction`.

Pour saisir de nombreuses lignes de radiation en une fois, utilisez `Batch Create`. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).
