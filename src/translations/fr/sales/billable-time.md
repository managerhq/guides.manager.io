---
title: "Temps facturable et dépenses facturables"
navTitle: "Temps et dépenses facturables"
description: "Enregistrez au fur et à mesure les heures travaillées et les frais payés pour le compte d'un client, puis facturez-les plus tard en une seule étape."
sourceHash: "ae06c467bf8b"
---
Si vous facturez à l'heure, ou si vous payez des frais pour un client et les lui refacturez, il vous faut un endroit où accumuler ces montants jusqu'à la facturation. Manager en propose un pour chaque cas.

## Temps facturable

### Mise en place

Activez `Billable Time` à l'aide de `Customize`. Si un client a un taux horaire habituel, saisissez-le sur la fiche du client sous `Autofill` → `Billable Time` → `Hourly rate`.

### Enregistrer du temps

Ouvrez `Billable Time` et cliquez sur `New Billable Time`.

| Champ | Ce qu'il faut saisir |
|---|---|
| `Date` | Le jour où le travail a été effectué |
| `Customer` | Le client pour qui il a été effectué |
| `Description` | Ce qui a été fait. Ce texte devient celui de la ligne de facture |
| `Hourly rate` | Repris de la fiche du client |
| `Hours`, `Minutes` | Le temps passé |
| `Status` | Vaut `Uninvoiced` au départ. N'y touchez pas : la facturation le modifie pour vous |

Le temps facturable est un relevé du travail à facturer. Ce n'est pas une pointeuse : il ne comporte pas d'heures de début et de fin et n'alimente pas les fiches de salaire.

Pour enregistrer qui a effectué le travail ou de quel type de travail il s'agissait, ajoutez des [champs personnalisés](/customize/custom-fields/) au temps facturable, par exemple le nom d'un membre du personnel ou une liste de types de services. Ils peuvent apparaître comme colonnes dans l'onglet, où vous pouvez les utiliser pour rechercher et trier.

### Le facturer

1. Ouvrez l'onglet `Customers`. La colonne `Uninvoiced` indique, pour chaque client, la valeur du temps pas encore facturé.
2. Cliquez sur le montant. Manager affiche la liste des saisies.
3. Cochez celles à facturer et cliquez sur `New Sales Invoice`.

Manager crée une facture comportant une ligne par saisie et fait passer ces saisies au statut `Invoiced`. Chaque saisie indique désormais la facture sur laquelle elle figure.

Cette facture est une facture ordinaire. Utilisez `Edit` pour ajouter d'autres lignes, changer un prix ou accorder une remise avant de l'envoyer. Partez de la liste `Uninvoiced` et ajoutez les autres lignes ensuite : une facture ne comporte aucun bouton pour y importer du temps.

### Facturer moins que ce que vous avez enregistré

| Quand | Ce qu'il faut faire |
|---|---|
| Avant la facturation, vous ne le facturerez jamais | Modifiez la saisie et réglez `Status` sur `Written-off` |
| Avant la facturation, vous en facturerez une partie | Modifiez la saisie et réduisez le temps ou le taux |
| Pendant la facturation | Modifiez la nouvelle facture et baissez le prix, ou saisissez une valeur dans `Discount` sur la ligne |
| Après la facturation | Une [note de crédit](/sales/credit-notes/) avec une ligne imputée à `Billable time - invoiced`, en choisissant la facture. Si le client ne peut tout simplement pas payer, passez plutôt la créance en perte : voir [Entrées du journal](/accountants/journal-entries/) |

### Statuts

| Statut | Signification |
|---|---|
| `Uninvoiced` | Enregistré et en attente de facturation |
| `Invoiced` | Figure sur une facture de vente |
| `Written-off` | Ne sera pas facturé. Modifiez la saisie, définissez le statut et la date à laquelle vous y avez renoncé |

### Effet sur vos comptes

::: accountant
Le temps facturable est comptabilisé en revenus lorsque le travail est effectué, et non lorsqu'il est facturé.

Lorsqu'une saisie de 300 est enregistrée :

| Compte | Débit | Crédit |
|---|--:|--:|
| Temps facturable (actif) | 300.00 | |
| Temps facturable - mouvement (revenus) | | 300.00 |

Lorsqu'elle est facturée, cette écriture est contrepassée à la date de la facture et la ligne de facture crédite `Billable time - invoiced` :

| Compte | Débit | Crédit |
|---|--:|--:|
| Comptes à recevoir | 300.00 | |
| Temps facturable - facturé (revenus) | | 300.00 |
| Temps facturable - mouvement (revenus) | 300.00 | |
| Temps facturable (actif) | | 300.00 |

Le revenu net sur les deux étapes est de 300, comptabilisé au moment où le travail a été effectué. `Billable time` au bilan représente vos travaux en cours non facturés. Une radiation contrepasse la première écriture à la date de la radiation.

Si vous modifiez le prix sur la facture, seule la ligne `Billable time - invoiced` change. La contrepassation porte toujours sur les 300 enregistrés. Facturez le temps à 250 et les revenus s'établissent à 250 : les 300 comptabilisés auparavant, moins 300 contrepassés, plus 250 facturés.
:::

En clair : le temps non facturé apparaît comme un actif dans votre onglet `Summary` et compte déjà dans les revenus.

`Reports` → `Billable Time Summary` donne les totaux par client.

## Dépenses facturables

Une dépense facturable est un coût que vous payez pour un client et que vous lui refacturerez : un coursier, des frais de dépôt de dossier, des matériaux pour son chantier.

### Mise en place

Allez dans `Settings` → `Billable Expenses` et cochez `Enabled`. Manager ajoute le compte `Billable expenses`.

### En enregistrer une

Lorsque vous enregistrez le paiement, la facture d'achat ou la note de frais correspondant au coût, choisissez `Billable expenses` comme compte sur la ligne, puis choisissez une valeur dans `Customer`.

À ce stade, le coût n'est pas une dépense pour vous. Il figure au bilan comme un montant à récupérer.

Vous pouvez faire de même sur une ligne d'entrée du journal. Une [note de débit](/purchases/debit-notes/) du fournisseur concernant un coût que vous aviez rendu facturable s'impute elle aussi à `Billable expenses` et au même client. Elle apparaît comme un montant négatif à répercuter.

::: note Taxe sur le coût
- **Taxe que vous pouvez récupérer** (TVA ou TPS sur vos achats) : utilisez comme d'habitude le code de taxation sur la ligne d'achat. La taxe va sur votre compte de taxe et seul le coût hors taxe devient facturable.
- **Taxe que vous ne pouvez pas récupérer** : n'utilisez aucun code de taxation et saisissez le prix total. La taxe fait partie du coût que vous répercutez.
:::

### La facturer

Elle apparaît dans la même colonne `Uninvoiced` de l'onglet `Customers`, à côté du temps facturable. Cliquez sur le montant, cochez les dépenses et cliquez sur `New Sales Invoice`.

::: accountant
À la facturation, la ligne de facture crédite `Billable expenses - invoiced` (revenus) et le coût d'origine est transféré de l'actif `Billable expenses` vers `Billable expenses - cost` (dépenses). Le compte de résultat présente alors la refacturation et son coût sur des lignes distinctes.
:::

Si la liste comprend un montant négatif provenant d'une note de débit, cochez-le en même temps que le coût auquel il se rapporte. Sinon, vous facturez au client le coût total et vous gardez l'avoir du fournisseur.

### Majoration et minoration

La ligne de facture reprend le coût au départ. Modifiez le prix sur la facture si vous ajoutez une marge ou si vous décidez de prendre à votre charge une partie du coût. Seul le montant imputé à `Billable expenses - invoiced` change. Le montant transféré vers `Billable expenses - cost` est toujours celui que vous avez payé ; la différence entre les deux comptes est donc votre bénéfice ou votre perte sur les refacturations.

::: example
Vous avez payé 350 de matériaux pour un client et vous les lui facturez 400. `Billable expenses - invoiced` affiche 400, `Billable expenses - cost` affiche 350, et le bénéfice est de 50.
:::

### Un coût que vous ne récupérerez pas

| Quand | Ce qu'il faut faire |
|---|---|
| Avant la facturation | Modifiez le paiement ou la facture d'achat et remplacez, sur la ligne, le compte `Billable expenses` par un compte de dépenses ordinaire. Le coût devient votre propre dépense |
| Pendant la facturation | Baissez le prix ou saisissez une valeur dans `Discount` sur la ligne de facture. Une remise de 100 % revient à offrir le coût |
| Après la facturation | Une [note de crédit](/sales/credit-notes/) avec une ligne imputée à `Billable expenses - invoiced`. Elle réduit ce que le client doit et laisse le coût tel quel. Vous ne pouvez pas choisir `Billable expenses` lui-même sur une note de crédit |

### Mettre un coût sur une facture à la main

La liste `Uninvoiced` est la voie la plus sûre. Si vous saisissez vous-même la refacturation sur une facture, choisissez `Billable expenses - invoiced` comme compte sur la ligne. Indiquez ensuite à Manager à quel coût elle correspond :

- **Le coût était déjà enregistré.** Modifiez le paiement ou la facture d'achat. Sur la ligne `Billable expenses`, remplacez dans `Invoice` la valeur `Uninvoiced` par cette facture de vente.
- **Le coût arrive plus tard.** Lorsque vous l'enregistrez, choisissez `Billable expenses`, le client, et cette facture de vente dans `Invoice`.

::: warning
Si vous sautez cette étape, le coût reste dans `Billable expenses` comme s'il était encore à facturer. Vos actifs et votre bénéfice sont alors tous deux surévalués tant que vous n'avez pas fait le lien.
:::
