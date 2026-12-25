---
title: "Configura una empresa de servicios unipersonal"
navTitle: "Una empresa de servicios unipersonal"
description: "Una configuración para autónomos, consultores, profesionales de oficios y otras personas que trabajan por cuenta propia y venden su tiempo. Qué pestañas activar, qué cuentas crear y qué dejar fuera."
sourceHash: "dbb04d141310"
---
Esta configuración te sirve si trabajas por tu cuenta y vendes servicios: un asesor contable, un abogado, un consultor, un fontanero, un carpintero, un técnico de reparaciones, un diseñador, un programador. No tienes existencias ni empleados, normalmente pagas las cosas en el momento de comprarlas y no tienes socios.

Quieres hacer presupuestos, facturar, registrar el tiempo y los costes de cada trabajo, repercutir impuestos si estás obligado y ver cuánto has ganado. Todo lo que sigue lleva más o menos media hora.

## 1. Crea la empresa

Créala e introduce tus datos y tu logotipo: consulta [Instalar y crear una empresa](/start/install/).

## 2. Activa las pestañas

Haz clic en `Customize` y marca estas.

| Pestaña | Por qué |
|---|---|
| `Bank and Cash Accounts` | Toda empresa necesita al menos un sitio donde esté el dinero, aunque sea tu propio bolsillo |
| `Receipts`, `Payments` | El dinero que entra y el que sale |
| `Customers`, `Sales Invoices` | Para facturar a los clientes y ver quién te debe todavía |
| `Capital Accounts` | Para registrar el dinero que pones en la empresa y el que sacas de ella |

Añade estas solo si te hacen falta.

| Pestaña u opción | Añádela si |
|---|---|
| `Sales Quotes` | Los clientes esperan un presupuesto, una estimación o una propuesta antes de que empieces |
| `Billable Time` | Cobras por horas. Consulta [Tiempo facturable y gastos facturables](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Pagas materiales u otros costes por cuenta de un cliente y se los repercutes |
| `Expense Claims` | Pagas a menudo gastos de la empresa con dinero personal. Consulta [Reclamaciones de gastos](/purchases/expense-claims/) |
| `Inter Account Transfers` | Tienes más de una cuenta de banco o de efectivo y mueves dinero entre ellas |
| `Fixed Assets` | Tienes equipos, herramientas o un vehículo que amortizas. Consulta [Inmovilizado material](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Compras a crédito y pagas más tarde las facturas de los proveedores |

Si no estás seguro de una pestaña, déjala desactivada. Puedes añadirla el día que la necesites.

## 3. Añade tu cuenta bancaria

Añade cada cuenta que usa la empresa: consulta [Cuentas bancarias y de efectivo](/banking/bank-accounts/). Una tarjeta de crédito de la empresa y una caja para gastos menores se añaden de la misma manera.

## 4. Crea tus cuentas

Ve a `Settings` → `Chart of Accounts` y crea las cuentas de ingresos y gastos que necesites. Procura que la lista sea corta.

| Tipo | Ejemplos |
|---|---|
| Ingresos | «Honorarios», o bien «Trabajo por horas» y «Trabajo a precio cerrado» si quieres verlos por separado. «Otros ingresos» para alguna partida ocasional |
| Gastos | «Alquileres», «Teléfono e internet», «Viajes», «Herramientas y equipos», «Seguros», «Servicios profesionales», «Gastos bancarios» |

::: tip Sigue tu declaración de impuestos
Mira las categorías de gastos de la declaración de impuestos que presentas como autónomo y pon a tus cuentas de gastos esos mismos nombres. Al final del año, las cifras encajan directamente.
:::

Las cuentas que necesitan las pestañas las añade Manager la primera vez que usas la pestaña: `Accounts receivable` con tu primera factura, `Billable time` con tu primer registro de tiempo. Puedes cambiarles el nombre, pero no eliminarlas mientras estén en uso. Para un único propietario, `Retained earnings` significa sencillamente el beneficio que has dejado en la empresa. Puedes cambiarle el nombre por algo como «Capital del propietario». Consulta [Cuadro de cuentas](/accountants/chart-of-accounts/).

## 5. Añádete como propietario

Abre `Capital Accounts` y añade una cuenta de capital a tu nombre. El dinero que pones es un cobro en esa cuenta. El dinero que sacas para ti es un pago con cargo a ella. Ninguno de los dos es un ingreso ni un gasto. Consulta [Cuentas de capital](/assets/capital-accounts/).

## 6. Los impuestos, si los repercutes

Si tienes que repercutir el impuesto sobre las ventas, el IVA o el GST en tus servicios, crea los códigos de impuestos en `Settings` → `Tax Codes` antes de tu primera factura: consulta [Códigos de impuestos](/tax/tax-codes/). Mira antes en `Extensions`, en la barra superior, por si existe una configuración para tu país. Si tus servicios no llevan impuestos, sáltate este paso y los campos de impuestos no te estorbarán.

## 7. Da a las facturas el aspecto adecuado

- Define la numeración automática de las facturas y tus condiciones de pago habituales con `Form Defaults`, en la pestaña `Sales Invoices`.
- Pon tus datos bancarios y las instrucciones de pago en un pie de página: consulta [Temas y pies de página](/customize/themes-and-footers/).
- Configura el [correo electrónico](/customize/email/) para poder enviar las facturas desde Manager.

## El día a día

| Qué ocurre | Qué registras |
|---|---|
| Un cliente te pide precio | Un presupuesto. Cuando lo acepte, usa `Copy to` para hacer la factura |
| Trabajas por horas | Tiempo facturable, sobre la marcha. Inclúyelo en la factura cuando factures al cliente |
| Terminas un trabajo | Una factura de venta |
| El cliente paga | Un cobro aplicado a la factura. Consulta [Cobrar](/sales/getting-paid/) |
| Compras algo para la empresa desde la cuenta de la empresa | Un pago, en la cuenta de gastos |
| Compras algo para la empresa con tu propio dinero | Una reclamación de gastos en la que tú figuras en `Paid by` |
| Compras materiales para el trabajo de un cliente | Un pago en `Billable expenses`, con el cliente elegido |
| Sacas dinero para ti | Un pago en tu cuenta de capital |

## Para no complicarte

- Si todos los clientes pagan en el acto y nadie necesita factura, puedes prescindir de `Customers` y `Sales Invoices` y registrar cada venta como un cobro.
- Si empiezas a mitad de año, o vienes de otro programa, introduce tu situación inicial: consulta [Configura tu empresa real](/start/setup-checklist/).
- ¿No estás seguro de cómo se comportará algo? Pruébalo antes en una [empresa de prueba](/start/practice-business/).
