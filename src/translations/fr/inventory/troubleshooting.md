---
title: "Problèmes d'inventaire et comment les résoudre"
navTitle: "Problèmes d'inventaire"
description: "Quantités négatives, coût des ventes nul, solde dans « Liquidation d'inventaire négatif » et quantités qui ne diminuent jamais."
sourceHash: "2d39c5898243"
---
La plupart des problèmes d'inventaire ont l'une de ces trois causes : des documents saisis dans le mauvais ordre, la case à cocher « fait également office de », ou des coûts unitaires qui ne sont plus à jour. Cette page énumère les symptômes et la solution pour chacun.

## La « Qté disponible » ne diminue jamais (ou n'augmente jamais)

**Symptôme.** Vous vendez depuis des mois et `Qty on hand` n'a pas changé. `Qty to deliver` est élevée.

**Cause.** La case `Also acts as delivery note` n'est pas cochée sur vos factures de vente, et vous ne saisissez pas de bons de livraison. Du côté des achats, c'est la même chose : `Qty to receive` est élevée parce que la case `Also acts as goods receipt` n'est pas cochée sur les factures d'achat.

**Solution.**

1. Pour l'avenir, cochez la case dans `Form Defaults` dans les onglets `Sales Invoices` et `Purchase Invoices`.
2. Pour les factures existantes, utilisez `Batch Update` dans ces onglets pour cocher la case sur toutes en une seule fois. Voir [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/).

Voir [Les quantités suivies par Manager](/inventory/quantities/).

## Le coût des ventes est nul, ou le bénéfice paraît trop élevé

**Symptôme.** Le compte `Inventory - cost` est à zéro ou beaucoup trop bas. Le rapport `Inventory Profit Margin` affiche une marge proche de 100 %.

**Cause.** Les items n'ont pas de coût unitaire, ou les coûts unitaires ne sont plus à jour.

**Solution.** Lancez `Inventory Cost Correction` : `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, puis `Apply Changes`. Voir [Coût de l'inventaire](/inventory/costing/).

## La « Qté en inventaire » ou la « Qté disponible » est négative

**Symptôme.** Une quantité est inférieure à zéro et s'affiche en rouge.

**Cause.** D'après vos registres, vous avez vendu ou livré plus que vous n'avez jamais acheté ou reçu. Manager le permet, car dans la pratique la vente est souvent saisie avant l'achat. Raisons habituelles :

| Raison | Solution |
|---|---|
| L'achat n'a pas encore été saisi | Saisissez-le |
| L'achat est daté après la vente | Corrigez la date |
| L'achat a été saisi sous un autre item | Modifiez l'achat et choisissez le bon item |
| Une vente a été saisie deux fois | Supprimez le doublon |
| Il y avait du stock avant que vous commenciez à utiliser Manager | Saisissez un solde d'ouverture pour l'item |
| Les unités ne correspondent pas : acheté par boîtes, vendu à l'unité | Utilisez toujours la même unité, ou convertissez avec un ordre de production |

Cliquez sur la quantité pour voir les transactions dans l'ordre des dates et trouver le moment où elle est devenue négative pour la première fois.

::: note Ventes au comptant de marchandises que vous n'avez pas encore
Un reçu retire toujours les marchandises du rayon immédiatement. Si vous encaissez le paiement d'un article en rupture de stock, l'item devient négatif, et rien n'apparaît dans `Qty to deliver` pour vous rappeler que le client attend toujours. Notez de votre côté ce que vous devez. Ou bien enregistrez la vente sous la forme d'une facture de vente sans `Also acts as delivery note`, puis d'un reçu imputé à cette facture : les marchandises apparaissent alors dans `Qty to deliver` jusqu'à ce que vous les remettiez.
:::

## Un solde dans « Liquidation d'inventaire négatif »

**Symptôme.** Un compte appelé `Negative inventory clearing` présente un solde dans l'onglet `Summary`.

**Ce que c'est.** Quand la quantité en inventaire d'un item est nulle ou négative, il n'y a rien en rayon que le compte `Inventory on hand` puisse évaluer. Tout montant de coût encore rattaché à l'item est alors présenté dans `Negative inventory clearing`, de sorte que `Inventory on hand` ne montre jamais que la valeur du stock qui vous appartient réellement.

Un solde dans ce compte signifie : ces items ont une quantité nulle ou négative, et leurs coûts n'ont pas été régularisés.

**Solution.**

1. Cliquez sur le solde. Manager dresse la liste des items concernés.
2. Traitez la cause : en général un achat manquant ou tardif, comme dans le tableau ci-dessus.
3. Cliquez sur `Recalculate` pour lancer `Inventory Cost Correction`.

Dès que l'item est de nouveau en stock et que ses coûts sont recalculés, le solde disparaît de lui-même.

S'il reste un petit montant pour un item que vous ne tenez plus en stock, le même écran propose un bouton `New Journal Entry`. Il prépare une entrée qui transfère les soldes sélectionnés vers le compte `Inventory - cost`.

## Le « Coût total » de l'onglet « Items d'inventaire » ne correspond pas au bilan

**À vérifier.**

- `Negative inventory clearing` : les montants qui s'y trouvent ne sont pas dans `Inventory on hand`.
- Comptes de contrôle personnalisés : les items rattachés à un autre compte de contrôle figurent sur une autre ligne du bilan.
- Dates : l'onglet montre la situation d'aujourd'hui ; votre bilan porte peut-être sur une autre date.

`Reports` → `Inventory Value Summary` rapproche la valeur d'ouverture, les mouvements et la valeur de clôture de chaque item.

## Le coût moyen d'un item paraît faux

Cliquez sur la valeur `Total cost` ou `Qty owned` de l'item pour afficher toutes les transactions avec leur montant.

| Ce que vous voyez | Signification |
|---|---|
| Un achat avec une quantité et sans montant, ou avec un montant et sans quantité | Une ligne mal saisie. Modifiez le document |
| Un achat en devise étrangère avec une valeur étrange | Le taux de change de cette facture est faux |
| Une facture d'achat avec des prix taxes comprises et sans code de taxation | La taxe a été incluse dans le coût |
| Des ventes évaluées à des coûts unitaires très différents à des dates proches | Les coûts unitaires ont été saisis à la main, ou une correction se fait attendre. Lancez `Inventory Cost Correction` |

## J'ai modifié un ancien achat et le coût des ventes n'a pas changé

Les coûts unitaires ne sont mis à jour que lorsque vous lancez `Inventory Cost Correction`. Lancez-la.

Si la période est verrouillée, les coûts unitaires qui s'y trouvent ne seront pas modifiés. Voir [Date de verrouillage](/accountants/lock-date/).

## Je ne peux pas supprimer un item d'inventaire

Il est utilisé sur au moins un document. Manager en donne la liste. Cochez plutôt `Inactive` sur l'item : il disparaît des listes et son historique est conservé.
