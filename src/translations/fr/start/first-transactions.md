---
title: "Vos premières transactions"
description: "Un parcours guidé d'une demi-heure. Ajoutez un compte bancaire, enregistrez un paiement et un reçu, facturez un client, encaissez son paiement et lisez le résultat dans l'onglet Sommaire."
sourceHash: "a1d2e2c4a81c"
---
Ce parcours guidé fait passer une entreprise neuve et vide par ce que la plupart des entreprises font chaque semaine. Utilisez une entreprise de test si vous le souhaitez : créez-en une appelée « Exercice » depuis l'écran `Businesses` et supprimez-la ensuite. Voir [S'exercer dans une entreprise de test](/start/practice-business/).

## 1. Activer les onglets

Cliquez sur `Customize` et cochez `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` et `Sales Invoices`. Cliquez sur `Update`.

## 2. Ajouter un compte bancaire

1. Ouvrez `Bank and Cash Accounts` et cliquez sur `New Bank or Cash Account`.
2. Dans le champ `Name`, saisissez le nom que vous donnez au compte, par exemple « Compte courant professionnel ».
3. Cliquez sur `Create`.

Le compte démarre à zéro. Si votre vrai compte contient déjà de l'argent, vous l'indiquez à Manager sous `Settings` → `Starting Balances`. Voir [Soldes d'ouverture](/accountants/starting-balances/). Pour ce parcours, laissez-le à zéro.

Regardez maintenant l'onglet `Summary`. Une nouvelle ligne est apparue sous `Assets` : `Cash & cash equivalents`. Manager a ajouté ce compte pour vous.

## 3. Enregistrer l'argent apporté par le propriétaire

Vous ne pouvez pas dépenser à partir d'un compte vide. Enregistrez donc d'abord l'argent du propriétaire.

1. Activez l'onglet `Capital Accounts` avec `Customize`, ouvrez-le, cliquez sur `New Capital Account`, saisissez le nom du propriétaire et cliquez sur `Create`.
2. Ouvrez `Receipts` et cliquez sur `New Receipt`.
3. Renseignez le champ `Date`. Choisissez votre compte bancaire dans `Received in`.
4. Sur la première ligne, choisissez `Capital Accounts` dans le champ `Account`, puis choisissez le propriétaire.
5. Saisissez 5,000 comme montant. Cliquez sur `Create`.

Dans l'onglet `Summary`, le compte `Cash & cash equivalents` est à 5,000.00, tout comme `Capital Accounts` sous `Equity`. Le bénéfice est toujours à zéro : l'argent du propriétaire n'est pas un revenu.

## 4. Créer un compte de dépenses et payer une facture

Manager n'est pas livré avec une liste de comptes de revenus et de dépenses. Vous créez ceux dont votre entreprise a besoin.

1. Allez dans `Settings` → `Chart of Accounts`.
2. Du côté `Profit and Loss Statement`, cliquez sur `New Account`.
3. Nommez-le « Loyer » et cliquez sur `Create`. Faites de même pour « Ventes » et « Fournitures de bureau ».

Payez maintenant le loyer :

1. Ouvrez `Payments` et cliquez sur `New Payment`.
2. Renseignez le champ `Date` et choisissez le compte bancaire dans `Paid from`.
3. Dans le champ `Payee`, choisissez `Other` et saisissez le nom du bailleur.
4. Sur la ligne, choisissez `Rent` dans le champ `Account` et saisissez 800.
5. Cliquez sur `Create`.

L'onglet `Summary` affiche maintenant le compte `Rent` à 800.00 dans les dépenses, une perte nette de 800.00 et 4,200.00 en banque.

## 5. Facturer un client

1. Ouvrez `Customers`, cliquez sur `New Customer`, saisissez un nom et cliquez sur `Create`.
2. Ouvrez `Sales Invoices` et cliquez sur `New Sales Invoice`.
3. Renseignez le champ `Issue date` et choisissez le client dans le champ `Customer`.
4. Sur la ligne, saisissez un texte dans `Description`, choisissez `Sales` dans le champ `Account`, puis saisissez 1 dans `Qty` et 1,500 dans `Unit price`.
5. Cliquez sur `Create`.

Vous voyez maintenant la facture telle que le client la verra. Utilisez `Print`, `PDF` ou `Email` pour l'envoyer.

Vérifiez l'onglet `Summary` : le compte `Accounts receivable` est à 1,500.00 et le compte `Sales` à 1,500.00. Vous avez un bénéfice de 700.00 et le solde bancaire n'a pas changé. La vente compte à partir de la date de la facture, que vous ayez été payé ou non.

Dans la liste de l'onglet `Sales Invoices`, la facture affiche 1,500.00 dans la colonne `Balance due`.

## 6. Encaisser le paiement

1. Ouvrez la facture avec `View`.
2. Cliquez sur `Copy to`, puis sur `New Receipt`.
3. Manager renseigne le client, le compte `Accounts receivable`, la facture et le montant restant dû. Choisissez le compte bancaire dans `Received in` et renseignez le champ `Date`.
4. Cliquez sur `Create`.

Le statut de la facture est maintenant `Paid in full`. Dans l'onglet `Summary`, le compte `Accounts receivable` est revenu à zéro et la banque contient 5,700.00. Le bénéfice est toujours de 700.00, car le paiement n'a fait que transformer un actif (une créance sur le client) en un autre (de l'argent).

## 7. Lire le résultat

Votre onglet `Summary` devrait afficher :

| Bilan | | Compte de résultat | |
|---|--:|---|--:|
| Encaisse | 5,700.00 | Ventes | 1,500.00 |
| Compte de capital | 5,000.00 | Loyer | 800.00 |
| Bénéfices non distribués | 700.00 | Profit net (pertes nettes) | 700.00 |

`Retained earnings` est le nom que Manager donne au bénéfice que l'entreprise a conservé. Ce compte est toujours égal à la totalité du bénéfice réalisé jusqu'ici, si bien que le bilan est équilibré : 5,700 d'actifs, 5,000 venant du propriétaire plus 700 gagnés.

Cliquez sur n'importe lequel de ces chiffres. Chacun ouvre les transactions qui le composent.

## Ce que vous avez appris

- L'argent qui entre est un **reçu**. L'argent qui sort est un **paiement**. Chacun a besoin d'un compte bancaire ou de trésorerie et d'un compte qui dit à quoi il correspondait.
- Une **facture de vente** enregistre un revenu le jour où vous facturez, ainsi qu'une dette du client envers vous. Un **reçu** imputé au compte `Accounts receivable` solde cette dette.
- Certains comptes sont créés par Manager. Les comptes de revenus et de dépenses sont créés par vous.
- L'onglet `Summary` affiche toujours la situation actuelle. Rien n'a besoin d'être reporté ni clôturé.

## Et ensuite

- [Configurer votre vraie entreprise](/start/setup-checklist/)
- [Comptes bancaires et de trésorerie](/banking/bank-accounts/)
- [Factures de vente](/sales/sales-invoices/)
- [La comptabilité en dix minutes](/concepts/the-big-picture/), si les mots ci-dessus étaient nouveaux pour vous
