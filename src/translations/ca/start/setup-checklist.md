---
title: "Configurar l'empresa de debò"
navTitle: "Llista de configuració"
description: "Una llista de comprovació per configurar una empresa real a Manager, en l'ordre que obliga a refer menys feina."
sourceHash: "f716d3b98d47"
---
Repasseu aquesta llista una vegada. La majoria de passos demanen un minut. Cadascun enllaça amb la guia que l'explica.

## Abans d'introduir res

| Pas | On | Guia |
|---|---|---|
| Introduïu el nom, l'adreça i el logotip de l'empresa | `Settings` → `Business Details` | [Instal·lar i crear una empresa](/start/install/) |
| Definiu la moneda base | `Settings` → `Currencies` → `Base Currency` | [Configurar les monedes](/currencies/setup/) |
| Definiu els formats de data i de nombres | `Settings` → `Date & Number Format` | |
| Activeu les pestanyes que necessiteu | `Customize` | [Trieu les pestanyes](/start/tabs/) |
| Instal·leu la configuració fiscal del vostre país, si n'hi ha | `Extensions` a la barra superior | [Extensions](/customize/extensions/) |

## Construïu l'estructura

| Pas | On | Guia |
|---|---|---|
| Creeu els comptes d'ingressos i de despeses | `Settings` → `Chart of Accounts` | [Pla de comptes](/accountants/chart-of-accounts/) |
| Creeu els codis d'impost, si cobreu impostos o en deduïu | `Settings` → `Tax Codes` | [Codis d'impost](/tax/tax-codes/) |
| Afegiu els comptes bancaris i d'efectiu | `Bank and Cash Accounts` | [Comptes bancaris i d'efectiu](/banking/bank-accounts/) |
| Afegiu els propietaris | `Capital Accounts` | [Comptes de capital](/assets/capital-accounts/) |
| Afegiu els clients i els proveïdors | `Customers`, `Suppliers` | [Clients](/sales/customers/), [Proveïdors](/purchases/suppliers/) |
| Afegiu els articles d'inventari, si teniu existències | `Inventory Items` | [Conceptes bàsics de l'inventari](/inventory/basics/) |
| Afegiu els treballadors i els ítems de nòmina, si teniu personal | `Employees`, `Settings` → `Payslip Items` | [Treballadors](/payroll/employees/) |
| Afegiu els actius fixos | `Fixed Assets` | [Actius fixos](/assets/fixed-assets/) |

## Incorporeu la vostra situació inicial

Salteu-vos aquest apartat si l'empresa és completament nova.

Trieu una data d'inici, normalment el primer dia d'un exercici o d'un mes. Després introduïu el que l'empresa tenia i devia el dia abans.

| Pas | On |
|---|---|
| Saldos bancaris | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Factures de clients pendents de cobrament | Introduïu-les una per una a `Sales Invoices` amb la data original |
| Factures de proveïdors pendents de pagament | Introduïu-les una per una a `Purchase Invoices` amb la data original |
| Quantitats i cost de les existències | `Settings` → `Starting Balances` → `Inventory Items` |
| Actius fixos: cost i depreciació fins ara | `Settings` → `Starting Balances` → `Fixed Assets` |
| Préstecs, saldos dels propietaris i altres comptes del balanç | `Settings` → `Starting Balances` |

Les instruccions completes són a [Saldos inicials](/accountants/starting-balances/).

## Feu que els documents tinguin bon aspecte

| Pas | On | Guia |
|---|---|---|
| Activeu la numeració automàtica de les factures i les condicions de pagament per defecte | `Form Defaults` a la pestanya `Sales Invoices` | [Llistes i eines massives](/customize/lists-and-bulk-tools/) |
| Afegiu instruccions de pagament a les factures | `Settings` → `Footers` | [Temes i peus de pàgina](/customize/themes-and-footers/) |
| Configureu el correu electrònic | `Settings` → `Email Settings` | [Correu electrònic](/customize/email/) |

## Protegiu la vostra feina

| Pas | Guia |
|---|---|
| Feu una còpia de seguretat i decidiu cada quan en fareu una | [Còpies de seguretat i restauració](/admin/backup/) |
| A l'edició de servidor o al núvol, afegiu els usuaris i definiu què pot fer cadascun | [Usuaris i permisos](/admin/users-and-permissions/) |

## Comproveu-ho

Obriu la pestanya `Summary`.

- `Cash & cash equivalents` és igual al total dels vostres saldos bancaris reals a la data d'inici, més o menys el que heu introduït des d'aleshores?
- `Accounts receivable` i `Accounts payable` coincideixen amb el que us deuen els clients i el que deveu als proveïdors?
- Hi ha una línia `Suspense`? Si és així, feu-hi clic i arregleu el que hi hagi. Vegeu [El compte «Sense classificar»](/accountants/suspense/).
