---
title: "Investissements"
description: "Enregistrez les actions et autres titres que l'entreprise détient, et présentez-les à leur valeur de marché."
sourceHash: "7a347889c95d"
---
L'onglet `Investments` est destiné aux titres que l'entreprise possède : actions, parts de fonds, obligations. Manager suit la quantité de chacun et les présente au bilan à leur valeur de marché.

Il n'est pas destiné aux dépôts à terme ni aux comptes d'épargne, qui sont des [comptes bancaires](/banking/bank-accounts/), ni au matériel de l'entreprise, qui est une [immobilisation corporelle](/assets/fixed-assets/).

## Mise en place

1. Activez l'onglet `Investments` à l'aide de `Customize`.
2. Cliquez sur `New Investment`. Renseignez le champ `Name` et, si vous le souhaitez, le champ `Code`, par exemple avec le symbole boursier.

Deux comptes apparaissent : `Investments` (actif) et `Investment gains (losses)` (revenus).

## Acheter

Enregistrez un paiement.

1. Activez la colonne des quantités : cochez `Column` → `Qty`.
2. Sur la ligne, choisissez le compte `Investments`, puis l'investissement.
3. Saisissez dans `Qty` la quantité achetée, puis le prix.

## Vendre

Enregistrez un reçu de la même façon : le compte `Investments`, l'investissement, dans `Qty` la quantité vendue, puis le prix. Saisissez la quantité sous forme de nombre positif. Un paiement ajoute des unités à votre portefeuille et un reçu en retire.

## Courtage et autres frais

Des frais sur une vente réduisent l'argent que vous recevez. Ajoutez-les au reçu dans une seconde ligne, sur un compte de dépenses tel que « Frais de courtage », avec un montant **négatif**.

::: example
Vous vendez 10 actions à 75.00 et le courtier retient 15.00. Le reçu comporte une ligne de 10 actions à 75.00 sur `Investments`, et une ligne de −15.00 sur « Frais de courtage ». Le total, 735.00, est ce qui arrive sur votre compte bancaire.
:::

Des frais sur un achat constituent une seconde ligne, positive, sur le paiement. Faut-il les porter sur un compte de dépenses ou les ajouter au coût de l'investissement, en les imputant à `Investments` → l'investissement ? Cela dépend de vos règles fiscales et comptables. Demandez à votre comptable.

## Prix du marché

Allez dans `Settings` → `Investment Market Prices` et cliquez sur `New Investment Market Price`. Renseignez les champs `Date` et `Investment`, ainsi que le prix par unité. Si le prix est coté dans une devise étrangère, choisissez la devise.

Ajoutez un prix chaque fois que vous voulez actualiser la valorisation : à chaque fin de mois ou à chaque clôture d'exercice, par exemple.

## Comment les investissements sont évalués

Le bilan présente chaque investissement pour **la quantité × le dernier prix du marché** connu à la date du rapport ou avant.

La différence entre cette valeur et ce que vous avez payé va dans `Investment gains (losses)`, au compte de résultat. Comme pour les devises étrangères, Manager fait ce calcul chaque fois qu'un rapport est produit. Vous n'enregistrez jamais de réévaluation.

L'onglet `Investments` indique `Qty`, `Market price` et `Market value` pour chacun.

::: example
Vous achetez 100 actions à 20.00 : coût 2,000. À la clôture de l'exercice, le prix du marché est de 23.00.

- Bilan : `Investments` 2,300.
- Compte de résultat : `Investment gains (losses)` 300.

L'année suivante, vous vendez les 100 actions à 22.00 et recevez 2,200. Cette année-là fait apparaître une perte de 100. Sur les deux années, le gain est de 200, soit ce que vous avez réellement gagné.
:::

`Reports` → `Realized investment gains (losses)` présente la part des gains qui provient de ventes effectives.

Tant qu'il n'existe pas, pour un investissement, de prix du marché daté du jour du rapport ou d'avant, cet investissement figure pour ce que vous l'avez payé.

## Dividendes et intérêts

Enregistrez un reçu sur un compte de revenus tel que « Revenus de dividendes ». Il ne modifie ni la quantité ni la valeur de l'investissement.
