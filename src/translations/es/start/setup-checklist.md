---
title: "Configuración definitiva"
navTitle: "Lista de configuración"
description: "Una lista de comprobación para configurar una empresa real en Manager, en el orden que menos trabajo obliga a rehacer."
sourceHash: "f716d3b98d47"
---
Recorra esta lista una vez. La mayoría de los pasos lleva un minuto. Cada uno enlaza con la guía que lo explica.

## Antes de introducir nada

| Paso | Dónde | Guía |
|---|---|---|
| Introduzca el nombre, la dirección y el logotipo de la empresa | `Settings` → `Business Details` | [Instalar y crear una empresa](/start/install/) |
| Defina la moneda local | `Settings` → `Currencies` → `Base Currency` | [Configurar las monedas](/currencies/setup/) |
| Defina los formatos de fecha y número | `Settings` → `Date & Number Format` | |
| Active las pestañas que necesita | `Customize` | [Elija sus pestañas](/start/tabs/) |
| Instale la configuración de impuestos de su país, si existe | `Extensions` en la barra superior | [Extensiones](/customize/extensions/) |

## Construya la estructura

| Paso | Dónde | Guía |
|---|---|---|
| Cree las cuentas de ingresos y gastos | `Settings` → `Chart of Accounts` | [Catálogo de cuentas](/accountants/chart-of-accounts/) |
| Cree los códigos de impuestos, si cobra impuestos o los deduce | `Settings` → `Tax Codes` | [Códigos de impuestos](/tax/tax-codes/) |
| Añada las cuentas bancarias y de efectivo | `Bank and Cash Accounts` | [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| Añada a los propietarios | `Capital Accounts` | [Cuentas de capital](/assets/capital-accounts/) |
| Añada clientes y proveedores | `Customers`, `Suppliers` | [Clientes](/sales/customers/), [Proveedores](/purchases/suppliers/) |
| Añada artículos de inventario, si mantiene existencias | `Inventory Items` | [Conceptos básicos de inventario](/inventory/basics/) |
| Añada empleados y elementos de nómina, si tiene personal | `Employees`, `Settings` → `Payslip Items` | [Empleados](/payroll/employees/) |
| Añada los activos fijos | `Fixed Assets` | [Activos fijos y depreciación](/assets/fixed-assets/) |

## Traslade su situación inicial

Omita esta parte si la empresa es completamente nueva.

Elija una fecha de inicio, normalmente el primer día de un ejercicio o de un mes. Luego introduzca lo que la empresa tenía y debía el día anterior.

| Paso | Dónde |
|---|---|
| Saldos bancarios | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Facturas de clientes pendientes de cobro | Introduzca cada una en `Sales Invoices` con su fecha original |
| Facturas de proveedores pendientes de pago | Introduzca cada una en `Purchase Invoices` con su fecha original |
| Cantidades y costo del inventario | `Settings` → `Starting Balances` → `Inventory Items` |
| Activos fijos: costo y depreciación acumulada hasta la fecha | `Settings` → `Starting Balances` → `Fixed Assets` |
| Préstamos, saldos de los propietarios y otras cuentas del estado de situación financiera | `Settings` → `Starting Balances` |

Las instrucciones completas están en [Saldos iniciales](/accountants/starting-balances/).

## Dé a los documentos el aspecto adecuado

| Paso | Dónde | Guía |
|---|---|---|
| Active la numeración automática de facturas y las condiciones de pago predeterminadas | `Form Defaults` en la pestaña `Sales Invoices` | [Listas y herramientas masivas](/customize/lists-and-bulk-tools/) |
| Añada instrucciones de pago a las facturas | `Settings` → `Footers` | [Temas y pies de página](/customize/themes-and-footers/) |
| Configure el correo electrónico | `Settings` → `Email Settings` | [Correo electrónico](/customize/email/) |

## Proteja su trabajo

| Paso | Guía |
|---|---|
| Haga una copia de seguridad y decida con qué frecuencia la hará | [Copias de seguridad y restauración](/admin/backup/) |
| En la edición de servidor o en la nube, añada usuarios y defina lo que puede hacer cada uno | [Usuarios y permisos](/admin/users-and-permissions/) |

## Compruébelo

Abra la pestaña `Summary`.

- ¿Es `Cash & cash equivalents` igual al total de sus saldos bancarios reales en la fecha de inicio, más o menos lo que ha introducido desde entonces?
- ¿Coinciden `Accounts receivable` y `Accounts payable` con lo que le deben los clientes y con lo que usted debe a los proveedores?
- ¿Hay una línea `Suspense`? Si la hay, haga clic en ella y corrija lo que contiene. Consulte [La cuenta Sin clasificar](/accountants/suspense/).
