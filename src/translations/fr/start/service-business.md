---
title: "Configurer une entreprise de services d'une seule personne"
navTitle: "Une entreprise de services d'une seule personne"
description: "Une configuration pour les indépendants, les consultants, les artisans et les autres travailleurs indépendants qui vendent leur temps. Quels onglets activer, quels comptes créer et ce qu'il faut laisser de côté."
sourceHash: "dbb04d141310"
---
Cette configuration vous convient si vous travaillez à votre compte et vendez des services : comptable, avocat, consultant, plombier, menuisier, réparateur, graphiste, développeur. Vous n'avez ni stock ni employés, vous payez en général vos achats au moment où vous les faites, et vous n'avez pas d'associés.

Vous voulez établir des devis, facturer, enregistrer le temps et les coûts de chaque mission, facturer la taxe si vous y êtes tenu, et voir ce que vous avez gagné. Tout ce qui suit prend environ une demi-heure.

## 1. Créer l'entreprise

Créez-la et saisissez vos coordonnées et votre logo : voir [Installer et créer une entreprise](/start/install/).

## 2. Activer les onglets

Cliquez sur `Customize` et cochez ceux-ci.

| Onglet | Pourquoi |
|---|---|
| `Bank and Cash Accounts` | Toute entreprise a besoin d'au moins un endroit où se trouve l'argent, même si c'est votre propre poche |
| `Receipts`, `Payments` | L'argent qui entre et l'argent qui sort |
| `Customers`, `Sales Invoices` | Pour facturer vos clients et voir qui vous doit encore de l'argent |
| `Capital Accounts` | Pour enregistrer l'argent que vous apportez à l'entreprise et celui que vous en retirez |

N'ajoutez ceux-ci que s'ils vous concernent.

| Onglet ou paramètre | Ajoutez-le si |
|---|---|
| `Sales Quotes` | Vos clients attendent un devis, une estimation ou une proposition avant que vous commenciez |
| `Billable Time` | Vous facturez à l'heure. Voir [Temps facturable et dépenses facturables](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Vous payez des matériaux ou d'autres frais pour le compte d'un client et vous les lui refacturez |
| `Expense Claims` | Vous payez souvent des frais de l'entreprise avec votre argent personnel. Voir [Notes de frais](/purchases/expense-claims/) |
| `Inter Account Transfers` | Vous avez plusieurs comptes bancaires ou de trésorerie et vous déplacez de l'argent de l'un à l'autre |
| `Fixed Assets` | Vous possédez du matériel, des outils ou un véhicule que vous amortissez. Voir [Immobilisations corporelles](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Vous achetez à crédit et payez les factures des fournisseurs plus tard |

Si vous avez un doute sur un onglet, laissez-le désactivé. Vous pourrez l'ajouter le jour où vous en aurez besoin.

## 3. Ajouter votre compte bancaire

Ajoutez chaque compte que l'entreprise utilise : voir [Comptes bancaires et de trésorerie](/banking/bank-accounts/). Une carte de crédit professionnelle et une petite caisse s'ajoutent de la même façon.

## 4. Créer vos comptes

Allez dans `Settings` → `Chart of Accounts` et créez les comptes de revenus et de dépenses dont vous avez besoin. Gardez la liste courte.

| Type | Exemples |
|---|---|
| Revenus | « Honoraires », ou bien « Travail à l'heure » et « Travail au forfait » si vous voulez les voir séparément. « Autres revenus » pour les cas isolés |
| Dépenses | « Loyer », « Téléphone et Internet », « Déplacements », « Outils et matériel », « Assurances », « Honoraires professionnels », « Frais bancaires » |

::: tip Calquez-vous sur votre déclaration fiscale
Regardez les catégories de dépenses de la déclaration fiscale que vous déposez en tant que travailleur indépendant, et donnez leurs noms à vos comptes de dépenses. À la fin de l'année, les chiffres se reportent directement.
:::

Les comptes dont les onglets ont besoin sont ajoutés par Manager à la première utilisation de l'onglet : `Accounts receivable` avec votre première facture, `Billable time` avec votre première saisie de temps. Vous pouvez les renommer, mais pas les supprimer tant qu'ils sont utilisés. Pour un propriétaire unique, `Retained earnings` désigne simplement le bénéfice que vous avez laissé dans l'entreprise. Vous pouvez renommer ce compte, par exemple en « Capitaux propres du propriétaire ». Voir [Liste des comptes](/accountants/chart-of-accounts/).

## 5. Vous ajouter comme propriétaire

Ouvrez `Capital Accounts` et ajoutez un compte de capital à votre nom. L'argent que vous apportez est un reçu imputé à ce compte. L'argent que vous retirez pour vous-même est un paiement imputé à ce compte. Ni l'un ni l'autre n'est un revenu ou une dépense. Voir [Comptes de capital](/assets/capital-accounts/).

## 6. Les taxes, si vous en facturez

Si vous devez facturer une taxe de vente, la TVA ou la TPS sur vos services, créez les codes de taxation sous `Settings` → `Tax Codes` avant votre première facture : voir [Codes de taxation](/tax/tax-codes/). Consultez d'abord `Extensions` dans la barre du haut, au cas où une configuration existerait pour votre pays. Si vos services ne sont pas taxés, sautez cette étape et les champs de taxe ne vous encombreront pas.

## 7. Soigner la présentation des factures

- Définissez la numérotation automatique des factures et vos conditions de paiement habituelles avec `Form Defaults` dans l'onglet `Sales Invoices`.
- Mettez vos coordonnées bancaires et vos instructions de paiement dans un pied de page : voir [Thèmes et pieds de page](/customize/themes-and-footers/).
- Configurez le [courriel](/customize/email/) pour pouvoir envoyer les factures depuis Manager.

## Au quotidien

| Ce qui se passe | Ce que vous enregistrez |
|---|---|
| Un client demande un prix | Un devis. Quand il l'accepte, utilisez `Copy to` pour créer la facture |
| Vous travaillez à l'heure | Du temps facturable, au fur et à mesure. Facturez-le quand vous facturez le client |
| Vous terminez une mission | Une facture de vente |
| Le client paie | Un reçu imputé à la facture. Voir [Se faire payer](/sales/getting-paid/) |
| Vous achetez quelque chose pour l'entreprise avec le compte de l'entreprise | Un paiement, imputé au compte de dépenses |
| Vous achetez quelque chose pour l'entreprise avec votre propre argent | Une note de frais avec vous-même dans le champ `Paid by` |
| Vous achetez des matériaux pour la mission d'un client | Un paiement imputé au compte `Billable expenses`, avec le client sélectionné |
| Vous prenez de l'argent pour vous-même | Un paiement imputé à votre compte de capital |

## Rester simple

- Si tous vos clients paient sur-le-champ et que personne n'a besoin de facture, vous pouvez vous passer de `Customers` et de `Sales Invoices` et enregistrer chaque vente comme un reçu.
- Si vous démarrez en cours d'année, ou si vous venez d'un autre logiciel, saisissez votre situation d'ouverture : voir [Configurer votre vraie entreprise](/start/setup-checklist/).
- Vous ne savez pas comment quelque chose va se comporter ? Essayez-le d'abord dans une [entreprise de test](/start/practice-business/).
