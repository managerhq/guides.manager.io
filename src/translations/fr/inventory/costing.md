---
title: "Coût de l'inventaire"
description: "Comment Manager détermine ce que vous ont coûté les marchandises vendues. Le coût moyen, les coûts unitaires et la « Correction du coût des stocks » que vous devez lancer."
sourceHash: "88594c6d35e8"
---
Quand vous vendez un item, Manager doit savoir ce que cet item vous a coûté pour pouvoir afficher le bénéfice. Si vous avez acheté le même item à des prix différents au fil du temps, quel prix s'applique ?

## Le coût moyen

Manager utilise un **coût moyen pondéré mobile**. Toutes les unités d'un item sont traitées comme un seul ensemble. Chaque achat ajoute sa quantité et son coût à cet ensemble. Le coût d'une unité est le coût total de l'ensemble divisé par sa quantité. Chaque vente en retire des unités à ce coût moyen.

::: example
Vous achetez 10 unités à 5.00, puis 10 à 7.00. Vous détenez 20 unités qui ont coûté 120.00 : la moyenne est donc de 6.00. Vous en vendez 8 : leur coût est de 48.00. Il vous reste 12 unités à 6.00, soit une valeur de 72.00.
:::

Essayez. Achetez à des prix différents, vendez et observez la moyenne.

<div data-widget="average-cost"></div>

À remarquer :

- Un achat à un nouveau prix déplace la moyenne de tout ce qui est en stock.
- Une vente ne déplace pas la moyenne.
- Le prix de vente n'a rien à voir avec le coût.

## Où Manager conserve le coût : les coûts unitaires

Manager enregistre le coût par unité de chaque item sous la forme d'une liste datée, dans `Settings` → `Inventory Unit Costs`. Chaque entrée comporte les champs `Date`, `Inventory Item` et `Unit cost`, ce dernier étant exprimé dans votre devise de base.

Quand vous vendez un item, le radiez ou l'utilisez en production, Manager recherche le coût unitaire de l'item **à la date de la transaction ou avant** et retient le plus récent. Une entrée reste en vigueur jusqu'à ce qu'une entrée de date ultérieure la remplace.

| Si | Alors |
|---|---|
| L'item a un coût unitaire à la date de la vente ou avant | Coût de la vente = quantité × ce coût unitaire |
| L'item n'a aucun coût unitaire | Coût de la vente = zéro. Les quantités sont tout de même mises à jour. Votre bénéfice est surévalué tant que vous n'avez pas corrigé cela |

## La correction du coût des stocks

Les coûts unitaires ne sont **pas** mis à jour automatiquement à chaque achat. Vous les mettez à jour en lançant `Inventory Cost Correction`.

Cette fonction parcourt, pour chaque item et dans l'ordre des dates, tous les achats, ventes, radiations et ordres de production, calcule la moyenne mobile à chaque étape et compare le résultat avec les coûts unitaires existants. Elle vous montre ensuite ce qu'elle propose de modifier.

### La lancer

1. Allez dans `Settings` → `Inventory Unit Costs` et cliquez sur `Inventory Cost Correction`. Ou bien, dans l'onglet `Inventory Items`, cliquez sur `Recalculate` au-dessus de la colonne `Total cost`.
2. Manager dresse, item par item, la liste des coûts unitaires qu'il créerait, mettrait à jour ou supprimerait.
3. Laissez cochés ceux que vous acceptez et cliquez sur `Apply Changes`.

Vos rapports changent immédiatement : le coût des ventes, le bénéfice et la valeur du stock utilisent tous les nouveaux coûts unitaires.

### Quand la lancer

- Avant d'examiner le bénéfice d'une période : au moins une fois par mois.
- Après avoir saisi ou corrigé des achats datés dans le passé.
- Après avoir saisi des ordres de production.
- En fin d'exercice, avant de verrouiller la période.

### Pourquoi ce n'est pas automatique

La modification d'un seul achat peut changer le coût de toutes les ventes ultérieures de cet item et de tout ce qui a été fabriqué à partir de lui. Le faire en silence, à chaque enregistrement d'un document, ferait bouger les chiffres passés sans prévenir. En la lançant vous-même, vous décidez du moment où les chiffres changent.

Elle respecte la [date de verrouillage](/accountants/lock-date/) : les coûts unitaires d'une période verrouillée ne sont pas touchés.

### Vous pouvez aussi définir les coûts unitaires à la main

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. C'est utile pour travailler en coûts standards, ou pour donner à un item son premier coût le jour où vous commencez.

## Le même exemple avec des dates

| Date | Document | Qté | Valeur | Qté en inventaire | Coût total | Moyenne |
|---|---|--:|--:|--:|--:|--:|
| 1 mars | Facture d'achat, 10 à 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mars | Facture d'achat, 10 à 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mars | Facture de vente, 8 à 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` crée un seul coût unitaire pour l'item : 15 mars, 6.00. La vente du 15 mars est alors comptabilisée ainsi :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 96.00 | |
| Inventaire - ventes | | 96.00 |
| Inventaire - Coût | 48.00 | |
| Inventaire physique | | 48.00 |

Tant que vous ne l'avez pas lancée, l'item n'a pas de coût unitaire et les deux dernières lignes sont à zéro.

## Ce qui entre dans le coût

| Document | Effet sur le coût |
|---|---|
| Facture d'achat, paiement ou note de frais comportant l'item | Ajoute au compte `Inventory on hand` le montant de la ligne, converti dans la devise de base au taux de change du document |
| `Freight-in` sur une facture d'achat | Ajoute les frais de transport, les droits de douane et les coûts similaires aux items d'inventaire de cette facture, répartis en proportion de la valeur de chaque ligne |
| Une ligne d'achat comportant l'item et un champ `Qty` vide | Ajoute le montant à la valeur de l'item sans modifier la quantité. Voir [Transport facturé par un tiers](#freight-billed-by-someone-else) |
| Note de débit | Retire le montant retourné |
| Ordre de production | Le coût du produit fini est celui des matières utilisées, plus les autres coûts que vous ajoutez. Voir [Assemblages et ordres de production](/inventory/kits-and-production/) |
| Solde d'ouverture | Quantité en inventaire × le coût moyen que vous saisissez |

La taxe que vous pouvez récupérer ne fait pas partie du coût.

### Exemple de frais d'expédition

Une facture d'achat comporte deux lignes : l'item A pour 600 et l'item B pour 400. Le transport coûte 100. Cochez `Freight-in` et ajoutez une ligne de 100.

- Le coût de l'item A devient 600 + 60 = 660.
- Le coût de l'item B devient 400 + 40 = 440.

### Transport facturé par un tiers

`Freight-in` ne fonctionne que si le transport figure sur la même facture d'achat que les marchandises. Souvent, ce n'est pas le cas : un transporteur, un commissionnaire en douane ou le bureau de douane vous facture séparément, ou bien vous les payez sur-le-champ.

Ajoutez vous-même ces coûts aux items. Sur la facture d'achat ou le paiement relatif au transport :

1. Ajoutez une ligne et choisissez l'item d'inventaire auquel le coût se rapporte.
2. Effacez le contenu du champ `Qty` pour qu'il soit vide.
3. Saisissez le coût comme montant et précisez sa nature dans la description.

Le montant s'ajoute à la valeur de l'item dans le compte `Inventory on hand`. La quantité ne change pas : le coût moyen de l'item augmente donc. Ajoutez une ligne pour chaque item qui supporte une part du coût.

::: example
Vous achetez 100 unités à 4.00 auprès d'un fournisseur. Un coursier vous facture 20.00 pour les livrer. Sur la facture du coursier, ajoutez une ligne avec l'item, sans quantité et avec 20.00. L'item compte maintenant 100 unités qui ont coûté 420.00 : une moyenne de 4.20.
:::

Le même type de ligne fonctionne sur la facture du fournisseur lui-même, à la place de `Freight-in`, quand le coût ne doit pas être réparti en proportion de la valeur. Un item lourd et bon marché peut mériter une plus grande part du transport qu'un item léger et cher. C'est vous qui décidez de la répartition.

Les deux documents peuvent porter des dates différentes. Le coût supplémentaire compte à partir de la date du document de transport. Lancez ensuite `Inventory Cost Correction`.

## Quand le coût est constaté

Le coût des ventes est enregistré à la **date de la facture** (ou à la date du reçu, pour une vente au comptant), et non à la date de livraison. Le revenu et son coût tombent dans la même période.

## Un solde d'ouverture a aussi besoin d'un coût unitaire

Un solde d'ouverture fixe la quantité et la valeur de départ. Il ne crée pas de coût unitaire. Après avoir saisi les soldes d'ouverture, lancez `Inventory Cost Correction` dès que vous avez quelques transactions, ou bien ajoutez pour chaque item un coût unitaire daté de votre date de démarrage et égal à son coût moyen d'ouverture.

## Le champ « Méthode d'évaluation »

Chaque item possède un champ `Valuation method` qui propose les choix `First in, first out`, `Weighted average cost` et `Manual`. Il indique la méthode que vous utilisez pour l'item et peut être affiché en colonne. `Inventory Cost Correction` calcule un coût moyen pondéré mobile.

Le rapport `Inventory Costing Calculation Worksheet` peut évaluer votre stock de clôture à une date donnée selon la méthode du premier entré, premier sorti ou celle du coût moyen pondéré. C'est une aide au calcul qui ne modifie pas vos comptes.

## Pour les comptables

::: accountant
- Le système fonctionne en inventaire permanent. Les achats sont inscrits à l'actif dans le compte de contrôle de l'inventaire ; le coût des ventes est constaté à la date de la vente, au coût unitaire daté.
- Le coût unitaire est une série chronologique de données de référence, et non une couche propre à chaque transaction. Modifier ou supprimer un coût unitaire réévalue toutes les sorties de sa période de validité.
- La correction parcourt chaque item dans l'ordre chronologique, tient à jour la quantité et la valeur cumulées, fixe le coût unitaire de chaque jour comportant des sorties à valeur ÷ quantité, et fusionne les coûts identiques consécutifs. Elle procède par itérations afin que les chaînes d'ordres de production convergent.
- Les sorties qui feraient passer la quantité sous zéro sont évaluées une fois que des entrées ultérieures ont rétabli une quantité non négative.
- Au moment de l'établissement des rapports, tout item dont la quantité en inventaire est nulle ou négative et qui conserve une valeur résiduelle voit cette valeur transférée au compte `Negative inventory clearing`. Voir [Problèmes d'inventaire](/inventory/troubleshooting/).
- Le rapport `Inventory Value Summary` doit concorder avec les comptes de contrôle de l'inventaire au bilan.
:::
