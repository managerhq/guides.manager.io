---
title: "Trieu les pestanyes"
description: "Una empresa nova té quatre pestanyes. Activeu les altres a mesura que les necessiteu. Quines convé triar per als tipus d'empresa més habituals."
sourceHash: "6e2cf40a48ff"
---
Manager pot fer moltes coses, i la majoria d'empreses només en necessiten una part. Per això una empresa nova mostra quatre pestanyes que hi són sempre:

- `Summary`: la vostra situació financera i el benefici d'un cop d'ull.
- `Journal Entries`: per als ajustos comptables.
- `Reports`: tots els informes.
- `Settings`: com està configurada l'empresa.

Tota la resta s'activa amb `Customize`.

## Activeu i desactiveu pestanyes

1. Feu clic a `Customize`, sota les pestanyes de l'esquerra.
2. Marqueu les pestanyes que voleu.
3. Feu clic a `Update`.

Algunes pestanyes només apareixen a la llista després de marcar aquella de la qual depenen. `Receipts` i `Payments` necessiten `Bank and Cash Accounts`. `Sales Invoices` necessita `Customers`. `Credit Notes` necessita `Sales Invoices`.

Desactivar una pestanya no esborra mai res. Una pestanya que conté registres continua visible encara que la desmarqueu.

## Suggeriments segons el tipus d'empresa

| Sou | Comenceu amb aquestes pestanyes |
|---|---|
| Un professional independent o un consultor | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Vegeu [Una empresa de serveis unipersonal](/start/service-business/) |
| Una botiga que ven al comptat | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Una empresa comercial o majorista | Les anteriors més `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Una empresa amb personal | Afegiu `Employees` i `Payslips` |
| Una empresa amb equips o vehicles | Afegiu `Fixed Assets` i `Depreciation Entries` |
| Una societat de diversos socis, o un propietari únic que posa i treu diners | Afegiu `Capital Accounts` |

Comenceu amb poc. Podeu afegir una pestanya en qualsevol moment, i els registres anteriors no en queden afectats.

Menys pestanyes també vol dir un programa més senzill a tot arreu. Els comptes, els informes, les opcions de configuració i els camps de formulari que pertanyen a una pestanya només apareixen quan la pestanya està activada.

## Pestanyes que potser no necessiteu

| Pestanya | Podeu prescindir-ne si |
|---|---|
| `Customers`, `Sales Invoices` | Tothom us paga al moment. Registreu un rebut i escriviu el nom del comprador |
| `Suppliers`, `Purchase Invoices` | Ho pagueu tot quan ho compreu, encara que el venedor us doni una factura. Registreu un pagament |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | No us cal la paperassa. Cap d'aquests documents canvia els vostres comptes |
| `Inter Account Transfers` | Teniu un sol compte bancari o d'efectiu |
| `Inventory Transfers` | Totes les existències són en un sol lloc |
| `Production Orders` | Tot el que veneu ho compreu ja fet |
| `Employees`, `Payslips` | Algú altre us porta les nòmines i només en registreu els totals |
| `Capital Accounts` | L'empresa és una societat amb accionistes. Vegeu [Comptes de capital](/assets/capital-accounts/) |

## Totes les pestanyes

| Pestanya | Per a què serveix | Necessita |
|---|---|---|
| `Summary` | El balanç general i el compte de pèrdues i guanys en una sola pantalla | Sempre activada |
| `Bank and Cash Accounts` | Els vostres comptes bancaris, caixes i targetes de crèdit | |
| `Receipts` | Diners rebuts | `Bank and Cash Accounts` |
| `Payments` | Diners pagats | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Diners moguts entre els vostres propis comptes | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Comprovació dels vostres registres amb els extractes bancaris | `Bank and Cash Accounts` |
| `Expense Claims` | Costos de l'empresa que algú ha pagat de la seva butxaca | |
| `Customers` | Persones i empreses a qui veneu a crèdit | |
| `Sales Quotes` | Ofertes que envieu als clients | `Customers` |
| `Sales Orders` | Comandes que han fet els clients | `Customers` |
| `Sales Invoices` | Factures que envieu als clients | `Customers` |
| `Credit Notes` | Reduccions del que deu un client | `Sales Invoices` |
| `Late Payment Fees` | Recàrrecs sobre factures vençudes | `Sales Invoices` |
| `Delivery Notes` | Mercaderies lliurades als clients | `Customers` |
| `Billable Time` | Hores treballades per als clients, per facturar-les més endavant | `Sales Invoices` |
| `Withholding Tax Receipts` | Certificats dels impostos que els clients han retingut dels pagaments | `Sales Invoices` |
| `Suppliers` | Persones i empreses a qui compreu a crèdit | |
| `Purchase Quotes` | Ofertes que rebeu dels proveïdors o que els demaneu | `Suppliers` |
| `Purchase Orders` | Comandes que feu als proveïdors | `Suppliers` |
| `Purchase Invoices` | Factures que rebeu dels proveïdors | `Suppliers` |
| `Debit Notes` | Reduccions del que deveu a un proveïdor | `Purchase Invoices` |
| `Goods Receipts` | Mercaderies que han arribat dels proveïdors | `Suppliers` |
| `Inventory Items` | Mercaderies que compreu, fabriqueu i veneu | |
| `Inventory Transfers` | Existències mogudes d'una ubicació a una altra | `Inventory Items` |
| `Inventory Write-offs` | Existències perdudes, malmeses o consumides | `Inventory Items` |
| `Production Orders` | Transformació de materials en productes acabats | `Inventory Items` |
| `Projects` | Ingressos i costos de feines concretes | |
| `Employees` | Les persones a qui pagueu un sou | |
| `Payslips` | El que ha guanyat cada treballador en un període de pagament | `Employees` |
| `Investments` | Accions i altres valors que té l'empresa | |
| `Fixed Assets` | Equips, vehicles, edificis | |
| `Depreciation Entries` | El desgast anual dels actius fixos | `Fixed Assets` |
| `Intangible Assets` | Programari, llicències, patents | |
| `Amortization Entries` | El consum anual dels actius intangibles | `Intangible Assets` |
| `Capital Accounts` | La participació de cada propietari en l'empresa | |
| `Special Accounts` | Préstecs, dipòsits i altres comptes dels quals en necessiteu molts | |
| `Journal Entries` | Càrrecs i abonaments manuals | Sempre activada |
| `Folders` | Agrupació de registres relacionats | |
| `Reports` | Tots els informes | Sempre activada |
| `Settings` | Configuració | Sempre activada |

Cada pestanya s'explica en la seva pròpia guia. Vegeu [Totes les pestanyes](/reference/tabs/) per trobar-ne els enllaços.
