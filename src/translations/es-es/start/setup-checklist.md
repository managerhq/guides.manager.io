---
title: "Configura tu empresa real"
navTitle: "Lista de configuración"
description: "Una lista de comprobación para configurar una empresa real en Manager, en el orden que menos trabajo obliga a rehacer."
sourceHash: "f716d3b98d47"
---
Recorre esta lista una vez. La mayoría de los pasos llevan un minuto. Cada uno enlaza con la guía que lo explica.

## Antes de introducir nada

| Paso | Dónde | Guía |
|---|---|---|
| Introduce el nombre, la dirección y el logotipo de la empresa | `Settings` → `Business Details` | [Instalar y crear una empresa](/start/install/) |
| Define la moneda base | `Settings` → `Currencies` → `Base Currency` | [Configurar las monedas](/currencies/setup/) |
| Define los formatos de fecha y de número | `Settings` → `Date & Number Format` | |
| Activa las pestañas que necesitas | `Customize` | [Elige tus pestañas](/start/tabs/) |
| Instala la configuración de impuestos de tu país, si existe | `Extensions`, en la barra superior | [Extensiones](/customize/extensions/) |

## Monta la estructura

| Paso | Dónde | Guía |
|---|---|---|
| Crea las cuentas de ingresos y gastos | `Settings` → `Chart of Accounts` | [Cuadro de cuentas](/accountants/chart-of-accounts/) |
| Crea los códigos de impuestos, si repercutes o deduces impuestos | `Settings` → `Tax Codes` | [Códigos de impuestos](/tax/tax-codes/) |
| Añade las cuentas de banco y de efectivo | `Bank and Cash Accounts` | [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| Añade a los propietarios | `Capital Accounts` | [Cuentas de capital](/assets/capital-accounts/) |
| Añade los clientes y los proveedores | `Customers`, `Suppliers` | [Clientes](/sales/customers/), [Proveedores](/purchases/suppliers/) |
| Añade los artículos de existencias, si tienes existencias | `Inventory Items` | [Conceptos básicos de las existencias](/inventory/basics/) |
| Añade los trabajadores y los conceptos de nómina, si tienes personal | `Employees`, `Settings` → `Payslip Items` | [Trabajadores](/payroll/employees/) |
| Añade el inmovilizado material | `Fixed Assets` | [Inmovilizado material](/assets/fixed-assets/) |

## Introduce tu situación inicial

Sáltate esta parte si la empresa es totalmente nueva.

Elige una fecha de inicio, normalmente el primer día de un ejercicio o de un mes. Después introduce lo que la empresa tenía y lo que debía el día anterior.

| Paso | Dónde |
|---|---|
| Saldos bancarios | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Facturas de clientes pendientes de cobro | Introduce cada una en `Sales Invoices` con su fecha original |
| Facturas de proveedores pendientes de pago | Introduce cada una en `Purchase Invoices` con su fecha original |
| Cantidades y coste de las existencias | `Settings` → `Starting Balances` → `Inventory Items` |
| Inmovilizado material: coste y amortización hasta la fecha | `Settings` → `Starting Balances` → `Fixed Assets` |
| Préstamos, saldos de los propietarios y otras cuentas del balance | `Settings` → `Starting Balances` |

Las instrucciones completas están en [Saldos de apertura](/accountants/starting-balances/).

## Da a los documentos el aspecto adecuado

| Paso | Dónde | Guía |
|---|---|---|
| Activa la numeración automática de las facturas y las condiciones de pago predeterminadas | `Form Defaults`, en la pestaña `Sales Invoices` | [Listas y herramientas en lote](/customize/lists-and-bulk-tools/) |
| Añade las instrucciones de pago a las facturas | `Settings` → `Footers` | [Temas y pies de página](/customize/themes-and-footers/) |
| Configura el correo electrónico | `Settings` → `Email Settings` | [Correo electrónico](/customize/email/) |

## Protege tu trabajo

| Paso | Guía |
|---|---|
| Haz una copia de seguridad y decide cada cuánto vas a hacer una | [Copias de seguridad y restauración](/admin/backup/) |
| En la edición de servidor o en la nube, añade usuarios y define qué puede hacer cada uno | [Usuarios y permisos](/admin/users-and-permissions/) |

## Compruébalo

Abre la pestaña `Summary` (el resumen).

- ¿Coincide `Cash & cash equivalents` con el total de tus saldos bancarios reales en la fecha de inicio, más o menos lo que has introducido desde entonces?
- ¿Coinciden `Accounts receivable` y `Accounts payable` con lo que te deben los clientes y con lo que debes a los proveedores?
- ¿Hay una línea `Suspense`? Si la hay, haz clic en ella y corrige lo que contiene. Consulta [La cuenta «Sin clasificar»](/accountants/suspense/).
