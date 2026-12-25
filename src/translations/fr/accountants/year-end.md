---
title: "Fin d'exercice et bénéfices non distribués"
description: "Manager n'a pas d'écriture de clôture. Comment fonctionnent les bénéfices non distribués, que faire à la fin d'un exercice, et une liste de contrôle."
navTitle: "Fin d'exercice"
sourceHash: "44fa56712d7b"
---
Dans de nombreux systèmes comptables, vous « clôturez l'exercice » : un traitement vire le bénéfice de l'exercice dans les bénéfices non distribués et remet à zéro les comptes de revenus et de dépenses. Manager n'a pas de traitement de ce genre, parce qu'il n'en a pas besoin.

## Comment cela fonctionne

Chaque montant imputé à un compte de revenus ou de dépense est aussi compté, au même instant, dans `Retained earnings` au bilan.

Donc :

- **Le bilan comprend toujours le bénéfice à ce jour.** À n'importe quelle date, `Retained earnings` représente tous les bénéfices et pertes jamais enregistrés jusqu'à cette date, plus tout ce qui a été imputé directement à `Retained earnings`.
- **Le compte de résultat ne fait qu'additionner une plage de dates.** Du 1er janvier au 31 décembre, il présente cet exercice. Un nouvel exercice part de zéro parce que vous demandez d'autres dates.

::: owner
Pensez à une voiture. Le compteur kilométrique indique tous les kilomètres jamais parcourus : ce sont les bénéfices non distribués. Le compteur journalier indique les kilomètres parcourus depuis que vous avez décidé de recommencer à compter : c'est le compte de résultat. Commencer un nouvel exercice, c'est appuyer sur le bouton du compteur journalier. Il n'arrive rien au compteur kilométrique.
:::

Dans l'onglet `Summary`, `Net profit (loss)`, à droite, est déjà compris dans `Retained earnings`, à gauche.

## Ce que signifie « passer à l'exercice suivant » dans Manager

Une seule chose : changer les dates que vous consultez.

1. Dans l'onglet `Summary`, cliquez sur `Edit`.
2. Cochez `Show balances for specified period`.
3. Réglez `From` sur le premier jour du nouvel exercice.
4. Cliquez sur `Update`.

Pour les rapports, créez un nouveau rapport, ou dupliquez celui de l'exercice précédent et changez ses dates.

## Voir le bénéfice de l'exercice séparément de celui des exercices antérieurs

Le bilan présente un seul chiffre pour `Retained earnings`. Pour voir de quoi il se compose, utilisez `Reports` → `Statement of Changes in Equity`. Pour les bénéfices non distribués, ce rapport indique le solde au début de la période, le bénéfice ou la perte de la période, les autres mouvements et le solde à la fin.

## Transférer le bénéfice aux propriétaires

Ce qu'il advient du bénéfice dépend du type d'entreprise. Rien de tout cela n'est automatique.

| Entreprise | Ce qui se passe en général | Comment |
|---|---|---|
| Entrepreneur individuel | Le bénéfice appartient au propriétaire. Beaucoup le laissent dans `Retained earnings` ; certains le virent au compte de capital du propriétaire | Entrée du journal : débit de `Retained earnings`, crédit de `Capital Accounts` → propriétaire |
| Société de personnes | Le bénéfice est réparti entre les associés conformément à leur convention | Entrée du journal : débit de `Retained earnings`, crédit du compte de capital de chaque associé |
| Société de capitaux | Le bénéfice reste dans `Retained earnings` jusqu'à ce qu'un dividende soit déclaré | Entrée du journal : débit de `Retained earnings`, crédit d'un compte « Dividendes à payer » |

Vous trouverez des exemples chiffrés dans [Entrées du journal](/accountants/journal-entries/).

## Une organisation plus simple pour les entrepreneurs individuels

Si vous êtes le seul propriétaire, tout le bénéfice vous appartient, de même que tout ce qui se trouve dans `Retained earnings`. Vous pouvez alors vous passer entièrement des comptes de capital et des virements de fin d'exercice.

1. Allez dans `Settings` → `Chart of Accounts`, cliquez sur `Edit` à côté de `Retained earnings` et renommez ce compte, par exemple en « Capitaux propres du propriétaire ».
2. Lorsque vous apportez de l'argent à l'entreprise, enregistrez le reçu sur ce compte. Lorsque vous en retirez, enregistrez le paiement sur ce même compte.
3. Donnez à ces lignes une description constante, par exemple « Prélèvements » et « Apports ».

Le bilan ne comporte alors qu'une seule ligne de capitaux propres. Pour voir combien vous avez prélevé cette année, créez un `Statement of Changes in Equity` pour l'exercice : les mouvements du compte sont totalisés par description, de sorte que toutes les lignes décrites « Prélèvements » apparaissent en un seul chiffre à côté du bénéfice de l'exercice.

Cela ne convient qu'à une entreprise à propriétaire unique. Avec des associés ou des actionnaires, vous devez connaître la part de chacun, et c'est à cela que servent les [comptes de capital](/assets/capital-accounts/).

## Liste de contrôle de fin d'exercice

| Étape | Guide |
|---|---|
| Rapprocher chaque compte bancaire de son relevé à la date de fin d'exercice | [Rapprochement bancaire](/banking/reconciliation/) |
| Solder `Suspense` et traiter les transactions bancaires non catégorisées | [Le compte d'attente](/accountants/suspense/) |
| Passer en revue `Aged Receivables`. Radier les créances qui ne seront pas payées | [Clients](/sales/customers/) |
| Passer en revue `Aged Payables`. Vérifier qu'il ne reste pas de factures fournisseurs à saisir | [Fournisseurs](/purchases/suppliers/) |
| Compter le stock. Radier les manquants. Lancer `Inventory Cost Correction` | [Coût de l'inventaire](/inventory/costing/) |
| Saisir l'amortissement de l'exercice | [Immobilisations corporelles et amortissement](/assets/fixed-assets/) |
| Saisir les charges à payer et les charges payées d'avance | [Entrées du journal](/accountants/journal-entries/) |
| Saisir les taux de change à la date de fin d'exercice, si vous avez des devises étrangères | [Configurer les devises](/currencies/setup/) |
| Vérifier `Tax payable` par rapport à vos déclarations fiscales | [Rapports de taxes](/tax/tax-reports/) |
| Produire le compte de résultat, le bilan et la balance générale | [États financiers](/reports/financial-statements/) |
| Faire une sauvegarde et la conserver | [Sauvegarder et restaurer](/admin/backup/) |
| Régler la date de verrouillage sur la date de fin d'exercice | [Date de verrouillage](/accountants/lock-date/) |
| Faire passer la période de `Summary` au nouvel exercice | Ci-dessus |
