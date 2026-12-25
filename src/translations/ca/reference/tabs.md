---
title: "Totes les pestanyes"
description: "Referència: totes les pestanyes en l'ordre en què apareixen, per a què serveix cadascuna, què requereix i la guia que l'explica."
sourceHash: "befda6fa3c38"
---
Les pestanyes s'activen i es desactiven amb `Customize`, sota la llista de pestanyes. Quatre estan sempre activades. Una pestanya que conté registres continua visible encara que estigui desmarcada. Consulteu [Trieu les pestanyes](/start/tabs/).

| Pestanya | Què s'hi registra | Afecta els comptes | Requereix | Guia |
|---|---|---|---|---|
| `Summary` | – | – | Sempre activada | [La pestanya Resum](/reports/summary/) |
| `Bank and Cash Accounts` | Comptes bancaris, caixes d'efectiu, targetes | – | | [Comptes bancaris i d'efectiu](/banking/bank-accounts/) |
| `Receipts` | Diners rebuts | Sí | `Bank and Cash Accounts` | [Rebuts i pagaments](/banking/receipts-and-payments/) |
| `Payments` | Diners pagats | Sí | `Bank and Cash Accounts` | [Rebuts i pagaments](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Diners moguts entre els vostres comptes | Sí | `Bank and Cash Accounts` | [Transferències entre comptes](/banking/transfers/) |
| `Bank Reconciliations` | Saldos d'extracte amb què comparar | No | `Bank and Cash Accounts` | [Conciliació bancària](/banking/reconciliation/) |
| `Expense Claims` | Costos que algú ha pagat de la seva butxaca | Sí | | [Declaracions de despeses](/purchases/expense-claims/) |
| `Customers` | Persones a qui veneu a crèdit | – | | [Clients](/sales/customers/) |
| `Sales Quotes` | Ofertes als clients | No | `Customers` | [Pressupostos i comandes](/sales/quotes-and-orders/) |
| `Sales Orders` | Comandes dels clients | No | `Customers` | [Pressupostos i comandes](/sales/quotes-and-orders/) |
| `Sales Invoices` | Factures als clients | Sí | `Customers` | [Factures de venda](/sales/sales-invoices/) |
| `Credit Notes` | Reduccions dels deutes dels clients | Sí | `Sales Invoices` | [Notes de crèdit i reemborsaments](/sales/credit-notes/) |
| `Late Payment Fees` | Càrrecs sobre factures vençudes | Sí | `Sales Invoices` | [Recàrrecs per demora i descomptes](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Mercaderies lliurades als clients | No | `Customers` | [Notes d'entrega](/sales/delivery-notes/) |
| `Billable Time` | Hores per facturar | Sí | `Sales Invoices` | [Temps i despeses facturables](/sales/billable-time/) |
| `Withholding Tax Receipts` | Certificats de retenció dels clients | Sí | `Sales Invoices` | [Retenció d'impostos](/tax/withholding-tax/) |
| `Suppliers` | Persones a qui compreu a crèdit | – | | [Proveïdors](/purchases/suppliers/) |
| `Purchase Quotes` | Ofertes dels proveïdors | No | `Suppliers` | [Comandes de compra i rebuts de mercaderies](/purchases/purchase-orders/) |
| `Purchase Orders` | Les vostres comandes als proveïdors | No | `Suppliers` | [Comandes de compra i rebuts de mercaderies](/purchases/purchase-orders/) |
| `Purchase Invoices` | Factures dels proveïdors | Sí | `Suppliers` | [Factures de compra](/purchases/purchase-invoices/) |
| `Debit Notes` | Reduccions del que deveu | Sí | `Purchase Invoices` | [Notes de dèbit](/purchases/debit-notes/) |
| `Goods Receipts` | Mercaderies que han arribat | No | `Suppliers` | [Comandes de compra i rebuts de mercaderies](/purchases/purchase-orders/) |
| `Inventory Items` | Mercaderies que teniu en existències | – | | [Conceptes bàsics de l'inventari](/inventory/basics/) |
| `Inventory Transfers` | Existències mogudes entre ubicacions | No | `Inventory Items` | [Ubicacions, transferències i baixes](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Existències perdudes o consumides | Sí | `Inventory Items` | [Ubicacions, transferències i baixes](/inventory/locations-and-write-offs/) |
| `Production Orders` | Mercaderies fabricades | Sí | `Inventory Items` | [Kits i ordres de producció](/inventory/kits-and-production/) |
| `Projects` | Encàrrecs dels quals voleu mesurar el benefici | – | | [Divisions i projectes](/accountants/divisions-and-projects/) |
| `Employees` | Persones a qui pagueu un sou | – | | [Treballadors](/payroll/employees/) |
| `Payslips` | El sou d'un període | Sí | `Employees` | [Rebuts de sou](/payroll/payslips/) |
| `Investments` | Valors en cartera | – | | [Inversions](/assets/investments/) |
| `Fixed Assets` | Equips, vehicles, edificis | – | | [Actius fixos](/assets/fixed-assets/) |
| `Depreciation Entries` | Depreciació carregada dels actius fixos | Sí | `Fixed Assets` | [Actius fixos](/assets/fixed-assets/) |
| `Intangible Assets` | Programes informàtics, llicències, fons de comerç | – | | [Actius intangibles](/assets/intangible-assets/) |
| `Amortization Entries` | Amortització carregada dels intangibles | Sí | `Intangible Assets` | [Actius intangibles](/assets/intangible-assets/) |
| `Capital Accounts` | Participacions dels propietaris | – | | [Comptes de capital](/assets/capital-accounts/) |
| `Special Accounts` | Préstecs, dipòsits i similars | – | | [Comptes especials](/assets/special-accounts/) |
| `Journal Entries` | Càrrecs i abonaments manuals | Sí | Sempre activada | [Assentaments comptables](/accountants/journal-entries/) |
| `Folders` | Llocs on adjuntar fitxers que no pertanyen a una sola transacció | No | | [Llistes i eines massives](/customize/lists-and-bulk-tools/) |
| `Reports` | Informes desats | – | Sempre activada | [Tots els informes](/reports/all-reports/) |
| `Settings` | Configuració | – | Sempre activada | [Totes les opcions de configuració](/reference/settings/) |

«Afecta els comptes» indica si els registres de la pestanya canvien saldos dels vostres estats financers. Les pestanyes marcades amb «–» contenen registres mestres (clients, articles, actius) o pantalles, no transaccions.

## Quan la pestanya no és una pestanya

Algunes coses que la gent busca com a pestanyes són opcions de configuració o comptes:

| Què busqueu | Què és |
|---|---|
| Despeses facturables | Un compte, que s'activa a `Settings` → `Billable Expenses` |
| Articles fora d'inventari, kits d'inventari | `Settings` |
| Transaccions recurrents | `Settings` → `Recurring Transactions` |
| Codis d'impost, monedes, pla de comptes | `Settings` |
| Regles bancàries | `Settings` → `Bank Rules` |
| Usuaris | La barra superior, a les edicions de servidor i al núvol |
