---
title: "Importer des relevés bancaires"
description: "Téléchargez un fichier de relevé auprès de votre banque, importez-le et transformez les lignes en reçus et en paiements catégorisés."
sourceHash: "620e975c6a2b"
---
Au lieu de saisir chaque reçu et chaque paiement, vous pouvez télécharger un fichier auprès de votre banque et laisser Manager les créer. Vous indiquez ensuite à Manager à quoi correspond chacun d'eux.

## 1. Télécharger un fichier auprès de votre banque

Dans votre banque en ligne, cherchez « exporter » ou « télécharger les transactions ». Choisissez l'un de ces formats s'il est proposé :

| Format | Extension du fichier | Remarques |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiable |
| QIF | `.qif` | Fiable |
| MT940 | `.sta`, `.swi`, `.940` | Fiable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiable |
| IIF | `.iif` | Fiable |
| CSV | `.csv` | Fonctionne si le fichier comporte une ligne d'en-têtes. Voir ci-dessous |

Les relevés au format PDF ne peuvent pas être importés.

### Si vous utilisez le format CSV

Un fichier CSV est un simple tableau, et chaque banque organise le sien à sa manière. Manager a besoin :

- D'une première ligne contenant les en-têtes de colonnes.
- D'une colonne de date, intitulée par exemple ``Date`` ou ``Transaction Date``.
- D'une colonne de montant, intitulée par exemple ``Amount``. Ou de deux colonnes, ``Debit`` et ``Credit``.
- Éventuellement de ``Description``, ``Payee`` et ``Reference``.

Si le fichier de votre banque a d'autres en-têtes, ouvrez-le dans un tableur, renommez les en-têtes et enregistrez-le de nouveau au format CSV.

Un fichier CSV ne dit pas si 03/04 désigne le 3 avril ou le 4 mars. Manager le déduit de l'ensemble des dates du fichier. Un fichier qui ne couvre que les douze premiers jours d'un mois ne lui donne aucun indice : vérifiez donc les dates après avoir importé un tel fichier. N'utilisez le format CSV que si votre banque ne propose aucun des autres formats.

## 2. Importer

1. Ouvrez `Bank and Cash Accounts`.
2. Cliquez sur `Import bank statement`.
3. Choisissez le compte bancaire et le fichier. Cliquez sur `Next`.
4. Manager affiche un récapitulatif : le solde avant et après, le nombre de transactions qui seront importées et le nombre de celles qu'il a reconnues comme déjà importées.
5. Cliquez sur `Import`.

Vous pouvez aussi partir de l'intérieur d'un compte : cliquez sur son `Cleared balance`, puis sur `Import bank statement`. Le compte est alors déjà choisi.

Une entrée d'argent devient un reçu. Une sortie d'argent devient un paiement. Chacun est créé sans compte : il est donc **non catégorisé**.

Chacun reprend la date, la description et la référence du relevé, et il est compensé à sa propre date. La personne qui a payé, ou qui a été payée, reste vide, car un relevé ne dit pas si un nom est celui d'un client, d'un fournisseur ou ni l'un ni l'autre. Renseignez `Paid by` ou `Payee` avec une règle bancaire, ou en modifiant la transaction.

### Les relevés qui se chevauchent ne posent pas de problème

Si une ligne du fichier a la même date et le même montant qu'une transaction compensée qui se trouve déjà dans ce compte bancaire, Manager la considère comme déjà importée et l'ignore. Vous pouvez donc télécharger « les 30 derniers jours » chaque semaine sans créer de doublons.

Ce même test peut, rarement, ignorer une ligne qui n'est pas un doublon. Si deux transactions différentes du même montant ont été compensées le même jour et que vous aviez déjà saisi l'une d'elles à la main, Manager ne peut pas savoir à laquelle des deux correspondent les lignes du fichier. Vérifiez le nombre de transactions reconnues comme déjà importées avant de cliquer sur `Import`, et comparez ensuite `Cleared balance` avec le relevé.

### Date de verrouillage

Les lignes dont la date est égale ou antérieure à la [date de verrouillage](/accountants/lock-date/) sont ignorées.

## 3. Catégoriser

Après un import, l'onglet `Bank and Cash Accounts` affiche des nombres sous `Uncategorized Receipts` et `Uncategorized Payments`. Tant que vous ne les avez pas traités, leurs montants restent affectés à `Suspense`.

Cliquez sur un nombre. Manager dresse la liste des transactions non catégorisées de ce compte.

Pour chaque ligne, il y a trois possibilités :

| Situation | Que faire |
|---|---|
| Une règle bancaire correspond | Manager affiche le compte que la règle propose. Cochez la ligne |
| Aucune règle ne correspond et ce type de transaction se reproduira | Créez une règle à partir de la ligne. Elle est déjà remplie pour vous avec la description de la ligne. Voir [Règles bancaires](/banking/bank-rules/) |
| Une opération ponctuelle | Ouvrez la transaction avec `Edit` et choisissez le compte |

Lorsque vous avez coché les lignes dont les propositions sont justes, cliquez sur `Batch Update`. Manager applique les comptes proposés à toutes ces lignes en une seule fois.

Recommencez pour les paiements.

## 4. Traiter les lignes particulières

Certaines lignes ne sont pas de simples revenus ou dépenses.

| Ligne du relevé | Comment la catégoriser |
|---|---|
| Un client qui paie une facture | `Accounts receivable` → le client. Laissez la facture sur automatique, ou choisissez-la |
| Vous payez la facture d'un fournisseur | `Accounts payable` → le fournisseur |
| Un transfert vers ou depuis un autre de vos comptes | `Inter Account Transfers`. Voir [Transferts entre comptes](/banking/transfers/) |
| Des salaires payés | `Employee clearing account` → l'employé |
| Les retraits ou les apports du propriétaire | `Capital Accounts` → le propriétaire |
| Un seul dépôt couvrant plusieurs factures | Modifiez le reçu et ajoutez une ligne par facture |

::: warning Ne l'enregistrez pas deux fois
Si vous avez déjà saisi à la main un reçu pour le paiement d'un client, et que le même paiement arrive ensuite dans un import avec une date différente, vous l'aurez en double. Pour un compte donné, saisissez les paiements à la main ou bien fiez-vous aux imports. Si vous faites les deux, veillez à ce que la date de compensation et le montant de la transaction saisie à la main correspondent au relevé, afin que Manager reconnaisse la ligne comme déjà importée.
:::

::: tip Importer évite la saisie, pas la vérification
Relisez ce qui a été importé et la façon dont cela a été catégorisé. Une règle peut correspondre à une transaction à laquelle vous ne pensiez pas en l'écrivant.
:::

## 5. Vérifier le solde

Après la catégorisation, comparez `Cleared balance` pour le compte avec le solde de clôture de votre relevé bancaire. Ils doivent être égaux. Enregistrez-le ensuite officiellement au moyen d'un [rapprochement bancaire](/banking/reconciliation/).

## Annuler un import

Si vous avez importé le mauvais fichier ou choisi le mauvais compte, ouvrez `History` en haut à droite de l'entreprise et annulez l'import à partir de là. Ou utilisez `Batch Delete` dans les onglets `Receipts` et `Payments` pour supprimer les transactions qu'il a créées.
