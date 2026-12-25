---
title: "Choisir vos onglets"
description: "Une nouvelle entreprise a quatre onglets. Activez les autres à mesure que vous en avez besoin. Lesquels choisir pour les types d'entreprise courants."
sourceHash: "6e2cf40a48ff"
---
Manager sait faire beaucoup de choses, et la plupart des entreprises n'en utilisent qu'une partie. Une nouvelle entreprise affiche donc quatre onglets qui sont toujours présents :

- `Summary` : votre situation financière et votre bénéfice en un coup d'œil.
- `Journal Entries` : pour les ajustements comptables.
- `Reports` : tous les rapports.
- `Settings` : la configuration de l'entreprise.

Tout le reste s'active avec `Customize`.

## Activer et désactiver des onglets

1. Cliquez sur `Customize`, sous les onglets à gauche.
2. Cochez les onglets que vous voulez.
3. Cliquez sur `Update`.

Certains onglets n'apparaissent dans la liste qu'une fois coché celui dont ils dépendent. Les onglets `Receipts` et `Payments` ont besoin de `Bank and Cash Accounts`. L'onglet `Sales Invoices` a besoin de `Customers`. L'onglet `Credit Notes` a besoin de `Sales Invoices`.

Désactiver un onglet ne supprime jamais rien. Un onglet qui contient des enregistrements reste visible même si vous le décochez.

## Suggestions par type d'entreprise

| Vous êtes | Commencez par ces onglets |
|---|---|
| Un travailleur indépendant ou un consultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Voir [Une entreprise de services d'une seule personne](/start/service-business/) |
| Un magasin qui vend au comptant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Une entreprise de négoce ou de vente en gros | Les mêmes, plus `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Une entreprise avec du personnel | Ajoutez `Employees` et `Payslips` |
| Une entreprise avec du matériel ou des véhicules | Ajoutez `Fixed Assets` et `Depreciation Entries` |
| Une société de personnes, ou un propriétaire unique qui apporte et retire de l'argent | Ajoutez `Capital Accounts` |

Commencez petit. Vous pouvez ajouter un onglet à tout moment, sans effet sur les enregistrements antérieurs.

Moins d'onglets, c'est aussi un programme plus simple partout ailleurs. Les comptes, les rapports, les paramètres et les champs de formulaire qui appartiennent à un onglet n'apparaissent qu'une fois l'onglet activé.

## Les onglets dont vous n'avez peut-être pas besoin

| Onglet | Vous pouvez vous en passer si |
|---|---|
| `Customers`, `Sales Invoices` | Tout le monde vous paie sur-le-champ. Enregistrez un reçu et saisissez le nom de l'acheteur |
| `Suppliers`, `Purchase Invoices` | Vous payez tout au moment de l'achat, même si le vendeur vous remet une facture. Enregistrez un paiement |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Vous n'avez pas besoin de ces documents. Aucun d'eux ne modifie vos comptes |
| `Inter Account Transfers` | Vous avez un seul compte bancaire ou de trésorerie |
| `Inventory Transfers` | Tout le stock est au même endroit |
| `Production Orders` | Vous achetez déjà fini tout ce que vous vendez |
| `Employees`, `Payslips` | Quelqu'un d'autre s'occupe de votre paie et vous n'enregistrez que les totaux |
| `Capital Accounts` | L'entreprise est une société avec des actionnaires. Voir [Comptes de capital](/assets/capital-accounts/) |

## Tous les onglets

| Onglet | À quoi il sert | A besoin de |
|---|---|---|
| `Summary` | Le bilan et le compte de résultat sur un seul écran | Toujours activé |
| `Bank and Cash Accounts` | Vos comptes bancaires, caisses, cartes de crédit | |
| `Receipts` | L'argent reçu | `Bank and Cash Accounts` |
| `Payments` | L'argent payé | `Bank and Cash Accounts` |
| `Inter Account Transfers` | L'argent déplacé entre vos propres comptes | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Le contrôle de vos enregistrements par rapport aux relevés bancaires | `Bank and Cash Accounts` |
| `Expense Claims` | Les frais de l'entreprise que quelqu'un a payés de sa poche | |
| `Customers` | Les personnes et les entreprises à qui vous vendez à crédit | |
| `Sales Quotes` | Les offres que vous envoyez aux clients | `Customers` |
| `Sales Orders` | Les commandes que les clients ont passées | `Customers` |
| `Sales Invoices` | Les factures que vous envoyez aux clients | `Customers` |
| `Credit Notes` | Les réductions de ce qu'un client doit | `Sales Invoices` |
| `Late Payment Fees` | Les frais sur les factures en retard | `Sales Invoices` |
| `Delivery Notes` | Les marchandises remises aux clients | `Customers` |
| `Billable Time` | Les heures travaillées pour des clients, à facturer plus tard | `Sales Invoices` |
| `Withholding Tax Receipts` | Les attestations des taxes que les clients ont retenues sur leurs paiements | `Sales Invoices` |
| `Suppliers` | Les personnes et les entreprises à qui vous achetez à crédit | |
| `Purchase Quotes` | Les offres que vous recevez ou demandez aux fournisseurs | `Suppliers` |
| `Purchase Orders` | Les commandes que vous passez aux fournisseurs | `Suppliers` |
| `Purchase Invoices` | Les factures que vous recevez des fournisseurs | `Suppliers` |
| `Debit Notes` | Les réductions de ce que vous devez à un fournisseur | `Purchase Invoices` |
| `Goods Receipts` | Les marchandises arrivées de chez les fournisseurs | `Suppliers` |
| `Inventory Items` | Les marchandises que vous achetez, fabriquez et vendez | |
| `Inventory Transfers` | Le stock déplacé d'une localisation à une autre | `Inventory Items` |
| `Inventory Write-offs` | Le stock perdu, endommagé ou consommé | `Inventory Items` |
| `Production Orders` | La transformation de matières en produits finis | `Inventory Items` |
| `Projects` | Les revenus et les coûts de chaque chantier ou mission | |
| `Employees` | Les personnes que vous payez | |
| `Payslips` | Ce que chaque employé a gagné sur une période de paie | `Employees` |
| `Investments` | Les actions et autres titres que l'entreprise détient | |
| `Fixed Assets` | Le matériel, les véhicules, les bâtiments | |
| `Depreciation Entries` | L'usure annuelle des immobilisations corporelles | `Fixed Assets` |
| `Intangible Assets` | Les logiciels, les licences, les brevets | |
| `Amortization Entries` | La consommation annuelle des actifs incorporels | `Intangible Assets` |
| `Capital Accounts` | La part de chaque propriétaire dans l'entreprise | |
| `Special Accounts` | Les prêts, les dépôts et les autres comptes dont il vous faut un grand nombre | |
| `Journal Entries` | Les débits et les crédits saisis à la main | Toujours activé |
| `Folders` | Le regroupement d'enregistrements liés | |
| `Reports` | Tous les rapports | Toujours activé |
| `Settings` | La configuration | Toujours activé |

Chaque onglet est expliqué dans son propre guide. Voir [Tous les onglets](/reference/tabs/) pour les liens.
