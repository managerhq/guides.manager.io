---
title: "Configurer votre vraie entreprise"
navTitle: "Liste de contrôle de configuration"
description: "Une liste de contrôle pour configurer une vraie entreprise dans Manager, dans l'ordre qui oblige le moins à revenir en arrière."
sourceHash: "f716d3b98d47"
---
Parcourez cette liste une fois. La plupart des étapes prennent une minute. Chacune renvoie au guide qui l'explique.

## Avant de saisir quoi que ce soit

| Étape | Où | Guide |
|---|---|---|
| Saisir le nom, l'adresse et le logo de l'entreprise | `Settings` → `Business Details` | [Installer et créer une entreprise](/start/install/) |
| Définir la devise de base | `Settings` → `Currencies` → `Base Currency` | [Configurer les devises](/currencies/setup/) |
| Définir les formats de date et de nombre | `Settings` → `Date & Number Format` | |
| Activer les onglets dont vous avez besoin | `Customize` | [Choisir vos onglets](/start/tabs/) |
| Installer la configuration fiscale de votre pays, s'il en existe une | `Extensions` dans la barre du haut | [Extensions](/customize/extensions/) |

## Construire la structure

| Étape | Où | Guide |
|---|---|---|
| Créer les comptes de revenus et de dépenses | `Settings` → `Chart of Accounts` | [Liste des comptes](/accountants/chart-of-accounts/) |
| Créer les codes de taxation, si vous facturez ou récupérez des taxes | `Settings` → `Tax Codes` | [Codes de taxation](/tax/tax-codes/) |
| Ajouter les comptes bancaires et de trésorerie | `Bank and Cash Accounts` | [Comptes bancaires et de trésorerie](/banking/bank-accounts/) |
| Ajouter les propriétaires | `Capital Accounts` | [Comptes de capital](/assets/capital-accounts/) |
| Ajouter les clients et les fournisseurs | `Customers`, `Suppliers` | [Clients](/sales/customers/), [Fournisseurs](/purchases/suppliers/) |
| Ajouter les items d'inventaire, si vous avez du stock | `Inventory Items` | [Les bases de l'inventaire](/inventory/basics/) |
| Ajouter les employés et les items de fiche de salaire, si vous avez du personnel | `Employees`, `Settings` → `Payslip Items` | [Employés](/payroll/employees/) |
| Ajouter les immobilisations corporelles | `Fixed Assets` | [Immobilisations corporelles](/assets/fixed-assets/) |

## Reprendre votre situation d'ouverture

Sautez cette partie si l'entreprise est toute nouvelle.

Choisissez une date de démarrage, en général le premier jour d'un exercice ou d'un mois. Saisissez ensuite ce que l'entreprise possédait et devait la veille de cette date.

| Étape | Où |
|---|---|
| Soldes bancaires | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Factures clients impayées | Saisissez chacune dans `Sales Invoices` avec sa date d'origine |
| Factures fournisseurs impayées | Saisissez chacune dans `Purchase Invoices` avec sa date d'origine |
| Quantités et coût du stock | `Settings` → `Starting Balances` → `Inventory Items` |
| Immobilisations corporelles : coût et amortissement à ce jour | `Settings` → `Starting Balances` → `Fixed Assets` |
| Prêts, soldes des propriétaires et autres comptes du bilan | `Settings` → `Starting Balances` |

Les instructions complètes se trouvent dans [Soldes d'ouverture](/accountants/starting-balances/).

## Soigner la présentation des documents

| Étape | Où | Guide |
|---|---|---|
| Activer la numérotation automatique des factures et les conditions de paiement par défaut | `Form Defaults` dans l'onglet `Sales Invoices` | [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/) |
| Ajouter des instructions de paiement aux factures | `Settings` → `Footers` | [Thèmes et pieds de page](/customize/themes-and-footers/) |
| Configurer le courriel | `Settings` → `Email Settings` | [Courriel](/customize/email/) |

## Protéger votre travail

| Étape | Guide |
|---|---|
| Faire une sauvegarde et décider à quelle fréquence vous en ferez | [Sauvegarder et restaurer](/admin/backup/) |
| Dans l'édition serveur ou cloud, ajouter les utilisateurs et définir ce que chacun peut faire | [Utilisateurs et permissions](/admin/users-and-permissions/) |

## Vérifier

Ouvrez l'onglet `Summary`.

- Le compte `Cash & cash equivalents` est-il égal au total de vos soldes bancaires réels à la date de démarrage, augmenté ou diminué de ce que vous avez saisi depuis ?
- Les comptes `Accounts receivable` et `Accounts payable` correspondent-ils à ce que les clients vous doivent et à ce que vous devez aux fournisseurs ?
- Y a-t-il une ligne `Suspense` ? Si oui, cliquez dessus et corrigez ce qu'elle contient. Voir [Le compte d'attente](/accountants/suspense/).
