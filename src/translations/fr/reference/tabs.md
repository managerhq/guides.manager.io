---
title: "Tous les onglets"
description: "Référence : tous les onglets dans leur ordre d'apparition, à quoi sert chacun, ce qu'il nécessite et le guide qui l'explique."
---
Les onglets s'activent et se désactivent avec `Customize`, sous la liste des onglets. Quatre sont toujours activés. Un onglet qui contient des fiches reste visible même s'il est décoché. Voir [Choisir vos onglets](/start/tabs/).

| Onglet | Enregistre | Modifie les comptes | Nécessite | Guide |
|---|---|---|---|---|
| `Summary` | – | – | Toujours activé | [L'onglet Sommaire](/reports/summary/) |
| `Bank and Cash Accounts` | Les comptes bancaires, les caisses, les cartes | – | | [Comptes bancaires et de trésorerie](/banking/bank-accounts/) |
| `Receipts` | L'argent reçu | Oui | `Bank and Cash Accounts` | [Reçus et paiements](/banking/receipts-and-payments/) |
| `Payments` | L'argent payé | Oui | `Bank and Cash Accounts` | [Reçus et paiements](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | L'argent déplacé entre vos comptes | Oui | `Bank and Cash Accounts` | [Transferts entre comptes](/banking/transfers/) |
| `Bank Reconciliations` | Les soldes de relevés à vérifier | Non | `Bank and Cash Accounts` | [Rapprochement bancaire](/banking/reconciliation/) |
| `Expense Claims` | Les frais payés par quelqu'un de sa poche | Oui | | [Notes de frais](/purchases/expense-claims/) |
| `Customers` | Les personnes à qui vous vendez à crédit | – | | [Clients](/sales/customers/) |
| `Sales Quotes` | Les offres faites aux clients | Non | `Customers` | [Devis et commandes clients](/sales/quotes-and-orders/) |
| `Sales Orders` | Les commandes des clients | Non | `Customers` | [Devis et commandes clients](/sales/quotes-and-orders/) |
| `Sales Invoices` | Les factures adressées aux clients | Oui | `Customers` | [Factures de vente](/sales/sales-invoices/) |
| `Credit Notes` | Les réductions des dettes des clients | Oui | `Sales Invoices` | [Notes de crédit et remboursements](/sales/credit-notes/) |
| `Late Payment Fees` | Les frais sur les factures en retard | Oui | `Sales Invoices` | [Frais de retard et escomptes](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Les marchandises remises aux clients | Non | `Customers` | [Bons de livraison](/sales/delivery-notes/) |
| `Billable Time` | Les heures à facturer | Oui | `Sales Invoices` | [Temps facturable et dépenses facturables](/sales/billable-time/) |
| `Withholding Tax Receipts` | Les attestations de retenue reçues des clients | Oui | `Sales Invoices` | [Retenue à la source](/tax/withholding-tax/) |
| `Suppliers` | Les personnes à qui vous achetez à crédit | – | | [Fournisseurs](/purchases/suppliers/) |
| `Purchase Quotes` | Les offres des fournisseurs | Non | `Suppliers` | [Bons de commande et réceptions de marchandises](/purchases/purchase-orders/) |
| `Purchase Orders` | Vos commandes aux fournisseurs | Non | `Suppliers` | [Bons de commande et réceptions de marchandises](/purchases/purchase-orders/) |
| `Purchase Invoices` | Les factures des fournisseurs | Oui | `Suppliers` | [Factures d'achat](/purchases/purchase-invoices/) |
| `Debit Notes` | Les réductions de ce que vous devez | Oui | `Purchase Invoices` | [Notes de débit](/purchases/debit-notes/) |
| `Goods Receipts` | Les marchandises arrivées | Non | `Suppliers` | [Bons de commande et réceptions de marchandises](/purchases/purchase-orders/) |
| `Inventory Items` | Les marchandises que vous tenez en stock | – | | [Les bases de l'inventaire](/inventory/basics/) |
| `Inventory Transfers` | Le stock déplacé d'une localisation à une autre | Non | `Inventory Items` | [Localisations, transferts et radiations](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Le stock perdu ou consommé | Oui | `Inventory Items` | [Localisations, transferts et radiations](/inventory/locations-and-write-offs/) |
| `Production Orders` | Les marchandises fabriquées | Oui | `Inventory Items` | [Assemblages et ordres de production](/inventory/kits-and-production/) |
| `Projects` | Les travaux dont vous voulez mesurer le bénéfice | – | | [Divisions et projets](/accountants/divisions-and-projects/) |
| `Employees` | Les personnes que vous payez | – | | [Employés](/payroll/employees/) |
| `Payslips` | La paie d'une période | Oui | `Employees` | [Fiches de salaire](/payroll/payslips/) |
| `Investments` | Les titres détenus | – | | [Investissements](/assets/investments/) |
| `Fixed Assets` | Le matériel, les véhicules, les bâtiments | – | | [Immobilisations corporelles](/assets/fixed-assets/) |
| `Depreciation Entries` | L'amortissement comptabilisé | Oui | `Fixed Assets` | [Immobilisations corporelles](/assets/fixed-assets/) |
| `Intangible Assets` | Les logiciels, les licences, le fonds commercial | – | | [Actifs incorporels](/assets/intangible-assets/) |
| `Amortization Entries` | L'amortissement comptabilisé | Oui | `Intangible Assets` | [Actifs incorporels](/assets/intangible-assets/) |
| `Capital Accounts` | Les parts des propriétaires | – | | [Comptes de capital](/assets/capital-accounts/) |
| `Special Accounts` | Les emprunts, les dépôts et autres comptes semblables | – | | [Comptes spéciaux](/assets/special-accounts/) |
| `Journal Entries` | Des débits et crédits saisis à la main | Oui | Toujours activé | [Entrées de journal](/accountants/journal-entries/) |
| `Folders` | Des endroits où joindre les fichiers qui ne se rattachent pas à une transaction précise | Non | | [Listes et outils de traitement en lot](/customize/lists-and-bulk-tools/) |
| `Reports` | Les rapports enregistrés | – | Toujours activé | [Tous les rapports](/reports/all-reports/) |
| `Settings` | La configuration | – | Toujours activé | [Tous les paramètres](/reference/settings/) |

La colonne « Modifie les comptes » indique si les fiches de l'onglet changent les soldes de vos états financiers. Les onglets marqués « – » contiennent des fiches de base (clients, items, actifs) ou des écrans, pas des transactions.

## Quand l'onglet n'est pas un onglet

Certaines choses que l'on cherche parmi les onglets sont des paramètres ou des comptes :

| Vous cherchez | C'est |
|---|---|
| Les dépenses facturables | Un compte, activé dans `Settings` → `Billable Expenses` |
| Les items hors-inventaire, les assemblages d'items | `Settings` |
| Les transactions récurrentes | `Settings` → `Recurring Transactions` |
| Les codes de taxation, les devises, la liste des comptes | `Settings` |
| Les règles bancaires | `Settings` → `Bank Rules` |
| Les utilisateurs | La barre supérieure, dans les éditions serveur et cloud |
