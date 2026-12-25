---
title: "Soldes d'ouverture"
description: "Comment faire entrer une entreprise existante dans Manager. Choisir une date de démarrage et saisir ce que vous possédiez et ce que vous deviez ce jour-là."
sourceHash: "54928ee58f72"
---
Une entreprise toute nouvelle n'a rien à reprendre : passez ce guide. Une entreprise qui existe déjà a des soldes bancaires, des factures impayées, des stocks, du matériel et des dettes le jour où elle commence à utiliser Manager. Ce sont ses soldes d'ouverture.

## Choisir une date de démarrage

Choisissez le jour à partir duquel toutes les transactions seront saisies dans Manager. Le premier jour d'un exercice est le plus simple, car vous pouvez reprendre les chiffres du bilan de clôture de l'exercice précédent. Le premier jour de n'importe quel mois convient aussi.

Vos soldes d'ouverture sont les soldes **à la fin de la journée précédente**.

Manager n'a pas de champ pour la date de démarrage. Les soldes d'ouverture sont simplement placés avant toute transaction datée. Vous respectez votre date de démarrage en ne saisissant aucune transaction ordinaire datée d'avant.

## Où saisir les soldes d'ouverture

Allez dans `Settings` → `Starting Balances`. L'écran présente une section pour chaque type de compte qui peut en avoir un. Ouvrez une section et cliquez sur `New Starting Balance`.

| Section | Ce que vous saisissez |
|---|---|
| `Bank and Cash Accounts` | Le compte et son `Cleared balance` : le solde du relevé bancaire au démarrage |
| `Sales Invoices` | Pour une facture partiellement payée avant le démarrage : la facture et le `Partial payment` |
| `Purchase Invoices` | De même, pour les factures des fournisseurs |
| `Inventory Items` | Les quantités et le `Average cost` de chaque item |
| `Fixed Assets` | `Acquisition cost` et `Accumulated depreciation` de chaque immobilisation |
| `Intangible Assets` | Le coût d'acquisition et l'amortissement cumulé |
| `Investments` | La quantité et le `Market price` |
| `Employees` | Si le solde est un `Debit` ou un `Credit`, et le montant |
| `Capital Accounts` | `Debit` ou `Credit`, et le montant |
| `Special Accounts` | `Debit` ou `Credit`, et le montant |
| `Balance Sheet Accounts` | Pour les comptes que vous avez créés vous-même : `Debit` ou `Credit`, et le montant |
| `Exchange Rates` | Le taux de chaque devise étrangère au démarrage |

Les comptes de revenus et de dépenses n'ont pas de solde d'ouverture. Ils partent de zéro.

::: tip Débit ou crédit ?
Les actifs sont des débits. Les passifs et les capitaux propres sont des crédits. Un emprunt que vous devez est donc un crédit. Les salaires que vous devez à un employé sont un crédit. L'argent qu'un employé vous doit est un débit.
:::

## Comptes bancaires

Saisissez dans `Cleared balance` le solde figurant sur le relevé bancaire à la fin de la journée précédant votre date de démarrage.

Si des chèques que vous aviez émis ou des dépôts que vous aviez effectués ne figuraient pas encore sur le relevé, saisissez chacun comme un paiement ou un reçu ordinaire, daté du jour où il a été établi, et laissez-le en attente. Voir [Rapprochement bancaire](/banking/reconciliation/).

Pour vérifier, regardez l'onglet `Bank and Cash Accounts`. `Cleared balance` doit être égal au relevé, et `Actual balance` au solde de vos anciens livres, la différence correspondant à `Pending deposits` et à `Pending withdrawals`.

## Clients et fournisseurs

Il n'existe pas de « solde d'ouverture » unique pour un client. Manager a besoin de savoir quelles factures sont impayées, afin que les paiements puissent leur être rattachés et que les relevés et les rapports d'ancienneté soient justes.

1. Pour chaque facture impayée au démarrage, créez-la dans l'onglet `Sales Invoices` avec sa date d'émission, sa date d'échéance et sa référence **d'origine**.
2. Si une facture avait été partiellement payée, allez dans `Settings` → `Starting Balances` → `Sales Invoices`, cliquez sur `New Starting Balance`, choisissez la facture et saisissez le montant déjà reçu dans `Partial payment`.

Faites de même pour les fournisseurs avec `Purchase Invoices`.

Un client qui vous avait payé d'avance, ou à qui vous deviez un remboursement, se saisit sous la forme d'une note de crédit.

::: warning Les anciennes factures et le bénéfice de l'exercice
Une facture datée d'avant votre date de démarrage porte son revenu à cette date antérieure. Si votre onglet `Summary` affiche toute la durée des livres, ce revenu est inclus dans le chiffre du bénéfice. Réglez la période du Sommaire sur votre exercice en cours pour l'exclure : dans l'onglet `Summary`, cliquez sur `Edit`, cochez `Show balances for specified period` et définissez les dates. Voir [L'onglet Sommaire](/reports/summary/).
:::

## Stocks

Pour chaque item, dans `Settings` → `Starting Balances` → `Inventory Items` :

1. Choisissez l'item dans `Inventory Item`.
2. Cochez `Qty on hand` et saisissez la quantité à chaque localisation.
3. Si vous aviez acheté des marchandises qui n'étaient pas encore arrivées, cochez `Qty to receive` et saisissez-les par fournisseur. Si vous aviez vendu des marchandises que vous n'aviez pas encore remises, cochez `Qty to deliver` et saisissez-les par client.
4. Saisissez le `Average cost` par unité. Manager affiche `Qty owned` et `Total cost`.

Ajoutez ensuite un coût unitaire à l'item pour que vos premières ventes reprennent un coût : voir [Coût de l'inventaire](/inventory/costing/).

::: warning Les anciennes factures font aussi bouger le stock
Une facture impayée que vous saisissez avec sa date d'origine prend quand même en compte ses items d'inventaire. Une ancienne facture de vente sort ses unités du stock, et une ancienne facture d'achat y fait entrer les siennes, en plus du solde d'ouverture. La quantité d'ouverture d'un item est donc la quantité **avant** ces factures :

- ajoutez à ce que vous avez compté les unités des anciennes factures de vente impayées, et
- laissez de côté les unités des anciennes factures d'achat impayées.

Si les marchandises avaient déjà été remises ou reçues, cochez `Also acts as delivery note` ou `Also acts as goods receipt` sur l'ancienne facture. Vérifiez ensuite que `Qty on hand`, dans l'onglet `Inventory Items`, correspond à ce qui se trouvait réellement en rayon à votre date de démarrage.
:::

## Immobilisations corporelles

Créez d'abord chaque immobilisation dans l'onglet `Fixed Assets`. Ensuite, sous `Starting Balances` → `Fixed Assets`, saisissez son coût d'origine dans `Acquisition cost` et, dans `Accumulated depreciation`, l'amortissement cumulé jusqu'à la date de démarrage. La différence est sa valeur comptable.

## Tout le reste du bilan

Emprunts, taxes dues, charges à payer, charges payées d'avance : créez le compte dans la liste des comptes, puis saisissez son solde sous `Balance Sheet Accounts`.

Pour `Tax payable`, le plus simple est de saisir ce que vous deviez à l'administration fiscale au démarrage comme un crédit sur ce compte.

## Comment l'équilibre se fait

Chaque solde d'ouverture porte automatiquement sa contrepartie dans `Retained earnings`. Vous ne saisissez jamais de montant d'équilibrage et rien n'est « déséquilibré » pendant que vous êtes à mi-chemin.

Lorsque vous avez tout saisi, `Retained earnings` est égal aux actifs moins les passifs moins le capital des propriétaires au démarrage, ce qui est bien le résultat attendu.

## Vérifier votre travail

1. Ouvrez `Reports` → `Balance Sheet` et créez un rapport daté de la veille de votre date de démarrage.
2. Comparez-le ligne par ligne avec le bilan de clôture de votre ancien système.
3. Comparez le total de `Accounts receivable` avec votre ancienne liste de factures clients impayées, et celui de `Accounts payable` avec les factures fournisseurs impayées.

Si `Retained earnings` diffère de l'ancien système, c'est qu'il manque quelque chose, qu'un montant a été saisi du mauvais côté ou que l'ancien bilan n'était pas équilibré. Trouvez la cause et corrigez le solde d'ouverture concerné. Ne passez pas d'ajustement sur `Retained earnings` pour forcer les chiffres à concorder : cela masque l'erreur et laisse un autre compte faux.

## Si votre ancien système peut exporter une balance générale

Servez-vous-en comme liste de contrôle. Chaque ligne de bilan qui y figure doit se retrouver dans Manager par l'une des sections ci-dessus. Les lignes de résultat d'une balance générale de fin d'exercice sont déjà comprises dans les bénéfices non distribués et ne se saisissent pas.

Si vous démarrez en cours d'exercice et que vous voulez retrouver dans Manager les revenus et les dépenses de l'exercice à ce jour, saisissez les transactions depuis le début de l'exercice, ou bien passez une seule entrée du journal, datée de la veille de votre date de démarrage, avec les totaux cumulés depuis le début de l'exercice pour chaque compte de revenus et de dépense, équilibrée par `Retained earnings`.
