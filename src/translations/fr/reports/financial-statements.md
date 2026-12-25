---
title: "États financiers"
description: "Créez un compte de résultat, un bilan, un état des flux de trésorerie et un tableau de variation des capitaux propres, avec des colonnes comparatives."
sourceHash: "3a6493047119"
---
Les états financiers sont les rapports que vous remettez aux propriétaires, aux banques et à l'administration fiscale. Ils se trouvent dans l'onglet `Reports`, sous `Financial Statements`.

## Comment fonctionnent les rapports dans Manager

Les rapports sont enregistrés, comme les documents.

1. Cliquez sur le nom d'un rapport. Vous voyez les rapports de ce type que vous avez déjà créés.
2. Cliquez sur `New Report`.
3. Remplissez le formulaire et cliquez sur `Create`.

Le rapport est recalculé chaque fois que vous l'ouvrez, il reflète donc toujours vos données actuelles. Pour établir la version de cette année, ouvrez celle de l'an dernier, cliquez sur `Clone` et changez les dates.

Ce que Manager enregistre, c'est la définition du rapport : ses dates, son titre, ses colonnes et ses options. Il n'enregistre pas les chiffres. Il en découle deux choses :

- Supprimer un rapport enregistré ne fait rien perdre. Vous pouvez le créer de nouveau et obtenir les mêmes chiffres, puisque les transactions sont intactes.
- Vous pouvez préparer un rapport pour toute l'année dès le premier jour de l'année. Chaque fois que vous l'ouvrez, il montre l'année écoulée jusqu'à ce jour.

Vous pouvez cliquer sur chaque chiffre d'un rapport pour voir les transactions qui le composent. À partir d'un rapport, vous pouvez utiliser `Print`, produire un `PDF`, l'envoyer avec `Email`, ou utiliser `Copy to clipboard` pour le coller dans un tableur.

## Options communes à la plupart des rapports

| Option | Ce qu'elle fait |
|---|---|
| `Title`, `Description` | L'en-tête du rapport |
| Colonnes | Une ou plusieurs périodes. Voir ci-dessous |
| `Accounting method` | `Accrual basis` ou `Cash basis`. Voir [Le bénéfice n'est pas la trésorerie](/concepts/profit-vs-cash/) |
| `Rounding` | Arrondit les chiffres, par exemple à l'unité ou au millier |
| `Groups to collapse` | Affiche un groupe de comptes sur une seule ligne |
| `Show account codes` | Affiche les codes à côté des noms des comptes |
| `Exclude zero balances` | Laisse de côté les comptes vides |
| `Footer` | Un texte en bas du rapport |

## Colonnes comparatives

Un rapport peut avoir plusieurs colonnes. Chaque colonne a ses propres dates et, dans certains rapports, sa propre division.

Cliquez sur `Add comparative column` pour en ajouter une. Exemples d'utilisation :

| Vous voulez | Colonnes |
|---|---|
| Cette année comparée à l'an dernier | Deux colonnes avec les dates de chaque année |
| Mois par mois | Douze colonnes, une par mois |
| Succursale par succursale | Une colonne par [division](/accountants/divisions-and-projects/), mêmes dates |
| Le mois et le cumul | Une colonne pour le mois, une pour le cumul depuis le début de l'année |

## Compte de résultat

Les revenus moins les dépenses d'une période. Chaque colonne a des dates `From` et `To`, un nom facultatif et une division facultative.

Sa présentation, y compris les sous-totaux comme la marge brute, vient de la partie compte de résultat de votre [liste des comptes](/accountants/chart-of-accounts/).

Comment le lire :

| Ligne | Question à laquelle elle répond |
|---|---|
| Ventes moins coût des ventes = marge brute | Vendez-vous plus cher que ce que les marchandises vous coûtent ? |
| Marge brute moins dépenses d'exploitation | Cette marge couvre-t-elle les frais de fonctionnement de l'entreprise ? |
| `Net profit (loss)` | Ce qui reste |

Le rapport `Profit and Loss Statement by Group` montre le détail d'un groupe, ce qui est utile quand ce groupe est replié dans le rapport principal.

## Bilan

Les actifs, les passifs et les capitaux propres à une date. Chaque colonne a une seule date, dans `Date`.

`Layout` détermine la disposition :

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

Le compte `Retained earnings` comprend tout le bénéfice jusqu'à la date du rapport. Il n'y a pas de ligne distincte « résultat de l'exercice » : pour cette ventilation, utilisez le tableau de variation des capitaux propres.

Le rapport `Balance Sheet by Group` montre le détail d'un groupe.

## État des flux de trésorerie

Il explique pourquoi le solde bancaire a changé au cours d'une période, en trois sections :

| Section | Contenu habituel |
|---|---|
| Activités d'exploitation | L'argent reçu des clients, l'argent versé aux fournisseurs et au personnel, la taxe |
| Activités d'investissement | Les achats et ventes de matériel et d'investissements |
| Activités de financement | Les emprunts reçus et remboursés, les apports et les retraits des propriétaires |

Il existe sous deux formes : `Direct method`, qui énumère l'argent reçu et payé, et `Indirect method`, qui part du bénéfice et le corrige des éléments sans effet sur la trésorerie.

La section dans laquelle tombent les mouvements d'un compte se règle sur le compte, dans le champ `Cash Flow Statement`. Les groupes de cet état se créent dans `Settings` → `Cash Flow Statement Groups`.

## Tableau de variation des capitaux propres

Pour chaque compte de capitaux propres sur une période : le solde au début, les mouvements, le solde à la fin. Pour `Retained earnings`, il présente le bénéfice ou la perte de la période sur une ligne à part. C'est là que vous voyez le bénéfice de l'année séparément de celui des années précédentes.

## Balance générale et grand livre

Sous `General Ledger` :

| Rapport | Montre |
|---|---|
| `Trial Balance` | Tous les comptes avec leur solde débiteur ou créditeur. Le total des débits est égal au total des crédits |
| `General Ledger Summary` | Pour chaque compte : le solde d'ouverture, les débits, les crédits, le solde de fermeture |
| `General Ledger Transactions` | Toutes les écritures, pour tous les comptes ou pour un seul |

Ce sont les rapports que demandera un comptable ou un auditeur.

## Des états à partir de chiffres que vous avez déjà

Il vous faut parfois un état pour une période qui n'a jamais été saisie dans Manager : une banque demande le compte de résultat de l'an dernier, ou vous voulez les années précédentes en colonnes comparatives. Si vous connaissez les totaux, par exemple grâce à un tableur, vous n'avez pas à saisir chaque transaction.

1. Créez une seule entrée du journal datée du dernier jour de la période.
2. Créditez chaque compte de revenus de son total pour la période et débitez chaque compte de dépenses de son total.
3. Équilibrez l'entrée avec `Retained earnings` : au débit si la période a dégagé un bénéfice.
4. Créez le rapport `Profit and Loss Statement` pour cette période. Recommencez pour chaque période antérieure et ajoutez-les comme colonnes comparatives.

Le bilan n'est pas modifié, puisque le bénéfice fait de toute façon partie de `Retained earnings`. Voir [Entrées du journal](/accountants/journal-entries/).

## Budgets et prévisions

Sous `Forecasts`, dans l'onglet `Reports`, il y a deux rapports. Ils fonctionnent différemment.

### Budget

Un budget est un plan pour une période, que vous comparez avec ce qui s'est réellement passé. Il se saisit dans le rapport lui-même.

1. Cliquez sur `Profit and Loss Statement (Actual vs Budget)`, puis sur `New Report`.
2. Renseignez `From` et `To`, choisissez une option dans `Accounting method`, et une division dans `Division` si le budget concerne une seule division.
3. Ajoutez une ligne pour chaque compte de revenus et de dépenses que vous budgétez, avec son montant pour la période dans `Amount`. Saisissez les revenus en nombres positifs et les dépenses en nombres négatifs.
4. Cochez si vous le souhaitez `Exclude zero balances` et `Round decimals`. Cliquez sur `Create`.

Le rapport présente côte à côte les chiffres réels et les chiffres budgétés pour cette période. Un rapport contient un seul budget. Pour un budget par mois, créez le premier, puis utilisez `Clone` pour chaque mois suivant et changez les dates et les montants.

Constituez d'abord votre [liste des comptes](/accountants/chart-of-accounts/) : vous ne pouvez budgéter que des comptes qui existent.

### Prévision

Une prévision projette les revenus et les dépenses dans l'avenir à partir d'un montant de départ et d'un taux de croissance.

1. Allez dans `Settings` → `Forecasts` et cliquez sur `New Forecast`.
2. Dans `Date`, saisissez la date du premier montant prévu, puis choisissez sa fréquence de répétition dans `Repeat`, de `Every day` à `Every year`, ou `Never` pour un montant unique.
3. S'il se répète, renseignez `Growth` : le pourcentage dont chaque montant dépasse le précédent. Utilisez un chiffre négatif pour une baisse.
4. Ajoutez une ligne pour chaque compte avec son montant de départ dans `Amount`. Les revenus sont positifs, les dépenses sont négatives.
5. Allez dans `Reports` → `Forecast Profit & Loss Statement` → `New Report` et ajoutez une colonne pour chaque période que vous voulez voir. Ce rapport apparaît dès que vous avez une prévision.

::: example
Une prévision datée du 1er avril, avec `Every month`, `Growth` à 5 % et des ventes de 10,000, donne 10,000 en avril, 10,500 en mai et 11,025 en juin.
:::

À savoir :

- **Chaque prévision compte dans chaque rapport de prévision.** Vous ne pouvez pas choisir celles qu'un rapport utilise. Cochez `Inactive` sur une prévision pour l'exclure.
- Vous pouvez en tirer parti. Créez une prévision pour des revenus qui augmentent de 5 % et une autre pour des dépenses qui augmentent de 2 %, et le rapport les combine.
- Faites correspondre `Repeat` aux colonnes que vous comptez afficher. Pour des colonnes mensuelles, saisissez des montants mensuels qui se répètent avec `Every month`.

Quand une prévision vous convient, reportez ses chiffres dans un rapport de budget pour suivre les résultats réels par rapport à elle.

## Partager les états

Donnez des titres clairs aux rapports et indiquez-y la période. Si vous envoyez le même jeu de rapports chaque mois, conservez un rapport enregistré de chaque type et dupliquez-le chaque mois.
