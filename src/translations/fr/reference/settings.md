---
title: "Tous les paramètres"
description: "Référence : tout ce qui se trouve dans l'onglet Paramètres, dans l'ordre d'affichage, avec ce que fait chaque élément et le guide qui l'explique."
sourceHash: "6cd77df801e3"
---
L'onglet `Settings` présente des tuiles par ordre alphabétique. Celles qui sont utilisées sont en haut ; celles que vous n'avez pas utilisées sont grisées, sous un trait. Certaines n'apparaissent que lorsqu'un onglet dont elles dépendent est activé.

| Paramètre | Ce qu'il fait | Nécessite | Guide |
|---|---|---|---|
| `Access Tokens` | Des secrets qui permettent à d'autres logiciels d'utiliser l'API | | [L'API](/admin/api/) |
| `Bank Rules` | Des règles qui catégorisent les transactions bancaires importées | `Receipts` ou `Payments` | [Règles bancaires](/banking/bank-rules/) |
| `Billable Expenses` | Active le suivi des frais à refacturer aux clients | `Customers` | [Temps facturable et dépenses facturables](/sales/billable-time/) |
| `Business Details` | Le nom, l'adresse et le logo imprimés sur les documents | | [Installer Manager et créer une entreprise](/start/install/) |
| `Capital subaccounts` | Des catégories à l'intérieur de chaque compte de capital, comme les retraits | `Capital Accounts` | [Comptes de capital](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | Les groupes de l'état des flux de trésorerie | `Bank and Cash Accounts` | [États financiers](/reports/financial-statements/) |
| `Chart of Accounts` | Vos comptes, groupes et totaux | | [Liste des comptes](/accountants/chart-of-accounts/) |
| `Control Accounts` | Des comptes de contrôle supplémentaires pour scinder les grands livres auxiliaires au bilan | L'onglet concerné | [Comptes de contrôle](/accountants/control-accounts/) |
| `Currencies` | La devise de base, les devises étrangères, les taux de change | | [Configurer les devises](/currencies/setup/) |
| `Custom Buttons` | Des boutons qui ouvrent une extension sur un écran choisi | | [Extensions](/customize/extensions/) |
| `Custom Fields` | Vos propres champs dans les formulaires | | [Champs personnalisés](/customize/custom-fields/) |
| `Customer Portals` | Un accès en ligne pour qu'un client consulte ses propres documents | `Customers` | [Clients](/sales/customers/) |
| `Date & Number Format` | L'affichage des dates, des heures et des nombres ; le premier jour de la semaine | | [Installer Manager et créer une entreprise](/start/install/) |
| `Divisions` | Des succursales ou des services qui font l'objet de rapports distincts | | [Divisions et projets](/accountants/divisions-and-projects/) |
| `Email Settings` | Le serveur de messagerie et les modèles de courriel | | [Courriel](/customize/email/) |
| `Expense Claim Payers` | Les personnes, autres que les employés et les propriétaires, qui paient des frais de leur poche | `Expense Claims` | [Notes de frais](/purchases/expense-claims/) |
| `Footers` | Des blocs de texte pour le bas des documents | | [Thèmes et pieds de page](/customize/themes-and-footers/) |
| `Forecasts` | Des revenus et dépenses projetés, avec un intervalle de répétition et un taux de croissance, pour le rapport `Forecast Profit & Loss Statement` | | [États financiers](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Des lots d'items vendus sur une seule ligne | `Inventory Items` | [Assemblages et ordres de production](/inventory/kits-and-production/) |
| `Inventory Locations` | Les lieux où le stock est conservé | | [Localisations, transferts et radiations](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Les coûts unitaires datés qui servent à calculer le coût des ventes ; `Inventory Cost Correction` | `Inventory Items` | [Coût de l'inventaire](/inventory/costing/) |
| `Investment Market Prices` | Les prix datés qui servent à évaluer les investissements | | [Investissements](/assets/investments/) |
| `Lock Date` | Protège les périodes terminées contre toute modification | | [Date de verrouillage](/accountants/lock-date/) |
| `Non-inventory Items` | Des lignes réutilisables pour les services et les frais | | [Factures de vente](/sales/sales-invoices/) |
| `Obsolete Features` | Des fonctionnalités conservées uniquement pour que les anciennes entreprises continuent de fonctionner | | – |
| `Payslip Items` | Les gains, les déductions et les contributions | `Payslips` | [Fiches de salaire](/payroll/payslips/) |
| `Recurring Transactions` | Des modèles pour les documents qui se répètent | | [Transactions récurrentes](/customize/recurring-transactions/) |
| `Starting Balances` | Les soldes d'ouverture quand vous venez d'un autre système | | [Soldes d'ouverture](/accountants/starting-balances/) |
| `Tax Codes` | Les taux de taxe appliqués aux lignes | | [Codes de taxation](/tax/tax-codes/) |
| `Themes` | Des mises en page pour les documents imprimés | | [Thèmes et pieds de page](/customize/themes-and-footers/) |
| `User Permissions` | Ce que chaque utilisateur restreint peut faire dans cette entreprise | Édition serveur ou cloud | [Utilisateurs et permissions](/admin/users-and-permissions/) |
| `Web Services` | La récupération des taux de change | | [Configurer les devises](/currencies/setup/) |
| `Withholding tax` | Active la retenue à la source à recevoir et à payer | | [Retenue à la source](/tax/withholding-tax/) |

## Les réglages qui se trouvent ailleurs

| Vous cherchez | Où cela se trouve |
|---|---|
| Les onglets affichés | `Customize`, sous la liste des onglets |
| Les valeurs par défaut des nouvelles fiches | `Form Defaults`, en bas de chaque liste |
| Les colonnes qu'une liste affiche | `Edit columns`, en bas de chaque liste |
| La période affichée dans `Summary` | `Edit` dans l'onglet `Summary` |
| Les utilisateurs et les mots de passe | `Users` dans la barre supérieure |
| La langue, le mode sombre | La barre supérieure |
| Le dossier des données (édition de bureau) | Le menu `File` |
| Renommer l'entreprise | `Rename`, à côté du nom de l'entreprise |
| Les sauvegardes | `Backup`, en haut à droite de l'entreprise |
