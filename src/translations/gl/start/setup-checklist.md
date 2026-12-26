---
title: "Configurar a empresa de verdade"
navTitle: "Lista de comprobación da configuración"
description: "Unha lista de comprobación para configurar unha empresa real en Manager, na orde que obriga a refacer menos traballo."
sourceHash: "f716d3b98d47"
---
Percorre esta lista unha vez. A maioría dos pasos levan un minuto. Cada un enlaza coa guía que o explica.

## Antes de introducir nada

| Paso | Onde | Guía |
|---|---|---|
| Introducir o nome, o enderezo e o logotipo da empresa | `Settings` → `Business Details` | [Instalar e crear unha empresa](/start/install/) |
| Establecer a moeda base | `Settings` → `Currencies` → `Base Currency` | [Configurar as moedas](/currencies/setup/) |
| Establecer os formatos de data e de número | `Settings` → `Date & Number Format` | |
| Activar as pestanas que necesitas | `Customize` | [Escolle as túas pestanas](/start/tabs/) |
| Instalar a configuración de impostos do teu país, se existe | `Extensions` na barra superior | [Extensións](/customize/extensions/) |

## Montar a estrutura

| Paso | Onde | Guía |
|---|---|---|
| Crear as contas de ingresos e de gastos | `Settings` → `Chart of Accounts` | [Plan de contas](/accountants/chart-of-accounts/) |
| Crear os códigos de imposto, se cobras ou deduces impostos | `Settings` → `Tax Codes` | [Códigos de imposto](/tax/tax-codes/) |
| Engadir as contas bancarias e de efectivo | `Bank and Cash Accounts` | [Contas bancarias e de efectivo](/banking/bank-accounts/) |
| Engadir os propietarios | `Capital Accounts` | [Contas de capital](/assets/capital-accounts/) |
| Engadir os clientes e os provedores | `Customers`, `Suppliers` | [Clientes](/sales/customers/), [Provedores](/purchases/suppliers/) |
| Engadir os artigos de inventario, se tes existencias | `Inventory Items` | [Conceptos básicos do inventario](/inventory/basics/) |
| Engadir os empregados e os conceptos de nómina, se tes persoal | `Employees`, `Settings` → `Payslip Items` | [Empregados](/payroll/employees/) |
| Engadir os activos fixos | `Fixed Assets` | [Activos fixos](/assets/fixed-assets/) |

## Incorporar a túa situación inicial

Sáltate isto se a empresa é completamente nova.

Escolle unha data de inicio, normalmente o primeiro día dun exercicio ou dun mes. Despois introduce o que a empresa tiña e o que debía o día anterior.

| Paso | Onde |
|---|---|
| Saldos bancarios | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Facturas de clientes sen cobrar | Introduce cada unha en `Sales Invoices` coa súa data orixinal |
| Facturas de provedores sen pagar | Introduce cada unha en `Purchase Invoices` coa súa data orixinal |
| Cantidades e custo das existencias | `Settings` → `Starting Balances` → `Inventory Items` |
| Activos fixos: custo e depreciación acumulada ata a data | `Settings` → `Starting Balances` → `Fixed Assets` |
| Préstamos, saldos dos propietarios e outras contas do balance de situación | `Settings` → `Starting Balances` |

As instrucións completas están en [Saldos iniciais](/accountants/starting-balances/).

## Darlles bo aspecto aos documentos

| Paso | Onde | Guía |
|---|---|---|
| Activar a numeración automática das facturas e as condicións de pagamento predeterminadas | `Form Defaults` na pestana `Sales Invoices` | [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/) |
| Engadir instrucións de pagamento ás facturas | `Settings` → `Footers` | [Temas e pés de páxina](/customize/themes-and-footers/) |
| Configurar o correo electrónico | `Settings` → `Email Settings` | [Correo electrónico](/customize/email/) |

## Protexer o teu traballo

| Paso | Guía |
|---|---|
| Facer unha copia de seguridade e decidir cada canto tempo farás unha | [Copias de seguridade e restauración](/admin/backup/) |
| Na edición de servidor ou na nube, engadir usuarios e establecer o que pode facer cada un | [Usuarios e permisos](/admin/users-and-permissions/) |

## Comprobalo

Abre a pestana `Summary`.

- É `Cash & cash equivalents` igual ao total dos teus saldos bancarios reais na data de inicio, máis ou menos o que introduciches desde entón?
- Coinciden `Accounts receivable` e `Accounts payable` co que che deben os clientes e co que lles debes aos provedores?
- Hai unha liña `Suspense`? Se a hai, fai clic nela e corrixe o que contén. Consulta [A conta «Temporal»](/accountants/suspense/).
