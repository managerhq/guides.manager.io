---
title: "Divisions et projets"
description: "Deux façons de voir le bénéfice d'une partie de l'entreprise. Les divisions pour les parties permanentes, comme les succursales, les projets pour les travaux qui ont un début et une fin."
sourceHash: "bb71ad9292a0"
---
Un seul jeu de livres peut tout de même répondre à des questions comme « comment se porte la succursale de Sydney ? » ou « avons-nous gagné de l'argent sur la rénovation Smith ? ». Manager offre deux outils pour cela.

| | Divisions | Projets |
|---|---|---|
| Pour | Les parties permanentes de l'entreprise : succursales, services, fonds, gammes de produits | Les travaux qui ont un début et une fin : un contrat de construction, un événement, une mission pour un client |
| Suit | Les revenus, les dépenses, ainsi que les actifs et les passifs | Les revenus et les dépenses uniquement |
| Se configure dans | `Settings` → `Divisions` | L'onglet `Projects` |
| Vous donne | Un compte de résultat et un bilan par division, côte à côte | Un chiffre de bénéfice par projet |

Vous pouvez utiliser les deux en même temps.

## Divisions

### Les créer

`Settings` → `Divisions` → `New Division`. Saisissez un `Name` et, facultativement, un `Code`.

Lorsqu'une division ferme, modifiez-la et cochez `Inactive`. Elle n'est plus proposée dans les nouvelles transactions et reste dans les rapports des périodes antérieures.

### Marquer les transactions

Dès qu'une division existe, un champ `Division` apparaît à deux types d'endroits.

**Sur les lignes des transactions**, lorsque le compte de la ligne est un compte de revenus ou de dépense, un compte de bilan que vous avez créé ou `Retained earnings`. Vous choisissez la division pour cette ligne.

**Sur les enregistrements**, pour ce qui appartient en entier à une seule division. Vous définissez la division une fois sur l'enregistrement et toutes ses transactions suivent :

- comptes bancaires et de trésorerie
- clients et fournisseurs
- employés
- immobilisations corporelles et actifs incorporels
- items d'inventaire
- comptes de capital et comptes spéciaux
- payeurs de notes de frais

Un enregistrement sans division appartient à l'entreprise dans son ensemble. Son solde apparaît dans les états de l'ensemble de l'entreprise et dans la colonne d'aucune division.

Pour répartir un coût entre plusieurs divisions, saisissez-le sur plusieurs lignes, une par division, chacune avec sa part du montant.

::: tip Ajouter des divisions à une entreprise existante
Vous n'avez pas besoin de tout recommencer. Créez les divisions, puis modifiez chaque compte bancaire, client, fournisseur, immobilisation ou autre enregistrement et choisissez sa division. Leurs transactions antérieures suivent.
:::

### Quand les divisions traitent entre elles

Si le compte bancaire d'une division paie la dépense d'une autre division, la première a prêté de l'argent à la seconde. Manager maintient l'équilibre de chaque division en portant la différence dans un compte appelé `Interdivisional loan`. Il figure au bilan de la division et son solde est nul à l'échelle de l'entreprise entière.

### Rapports par division

Dans les rapports `Profit and Loss Statement`, `Balance Sheet` et `Trial Balance`, chaque colonne peut être réglée sur une division. Ajoutez une colonne par division pour les comparer côte à côte, et laissez `Division` vide dans une colonne supplémentaire pour afficher l'ensemble de l'entreprise. Voir [États financiers](/reports/financial-statements/).

La colonne d'une division ne contient que ce qui est marqué de cette division. Les revenus et les dépenses non marqués n'apparaissent que dans la colonne de l'ensemble de l'entreprise : la somme des colonnes des divisions peut donc ne pas lui être égale.

`Reports` → `Division Exception Report` retrouve ce que vous avez oublié de marquer. Pour une période donnée, il énumère les comptes de revenus et de dépenses qui comportent des montants sans division. Cliquez sur un montant pour voir les transactions, et ouvrez chacune avec `Edit` pour ajouter la division. Le rapport peut seulement vous dire qu'une division manque, pas que celle qui a été choisie est la bonne.

## Projets

### Les créer

Activez l'onglet `Projects` avec `Customize`. Cliquez sur `New Project` et saisissez un `Name`.

### Marquer les transactions

Un champ `Project` apparaît sur les lignes des reçus, des paiements, des factures de vente et d'achat, des notes de crédit et de débit, des entrées du journal, des notes de frais, des fiches de salaire, des radiations de stock et des bons de commande. Il est proposé lorsque la ligne est un revenu ou une dépense. Les lignes qui ne font que déplacer de l'argent entre des comptes de bilan, comme le paiement d'une facture, ne sont pas marquées. Le revenu ou la dépense a déjà été marqué sur la facture, et marquer aussi le paiement le compterait deux fois.

N'ajoutez pas de comptes à votre liste des comptes pour un projet. Les projets se terminent, et les comptes restent dans vos états pour de bon.

### Lire l'onglet Projets

| Colonne | Signification |
|---|---|
| `Income` | Les revenus marqués du projet |
| `Expenses` | Les dépenses marquées du projet |
| `Profit` | Les revenus moins les dépenses. Cliquez dessus pour obtenir un état du bénéfice du projet |
| `Purchase Orders` | Les bons de commande du projet qui n'ont pas encore été facturés : des coûts sur lesquels vous vous êtes engagé |
| `Revised profit` | Le bénéfice moins ces engagements |

Lorsqu'un projet est terminé, cochez `Inactive` sur celui-ci. Il disparaît des listes et conserve son historique.

## Lequel utiliser ?

- Si vous pouvez un jour en vouloir un **bilan**, ou s'il doit exister aussi longtemps que l'entreprise : une division.
- S'il a une fin et que vous voulez seulement savoir s'il a rapporté de l'argent : un projet.
- Si vous voulez seulement étiqueter des choses, par exemple savoir quel vendeur a réalisé une vente, utilisez plutôt un [champ personnalisé](/customize/custom-fields/).
