---
title: "Configurar una empresa unipersonal de servicios"
navTitle: "Una empresa unipersonal de servicios"
description: "Una configuración para profesionales independientes, consultores, técnicos de oficios y otros trabajadores por cuenta propia que venden su tiempo. Qué pestañas activar, qué cuentas crear y qué dejar fuera."
sourceHash: "dbb04d141310"
---
Esta configuración le conviene si trabaja por cuenta propia y vende servicios: un contador, un abogado, un consultor, un plomero, un carpintero, un técnico de reparaciones, un diseñador, un programador. No mantiene inventario, no tiene empleados, por lo general paga las cosas en el momento de comprarlas y no tiene socios.

Usted quiere cotizar, facturar, registrar el tiempo y los costos de cada trabajo, cobrar impuestos si está obligado, y ver cuánto ganó. Todo lo que sigue lleva alrededor de media hora.

## 1. Cree la empresa

Créela e introduzca sus datos y su logotipo: consulte [Instalar y crear una empresa](/start/install/).

## 2. Active las pestañas

Haga clic en `Customize` y marque estas.

| Pestaña | Por qué |
|---|---|
| `Bank and Cash Accounts` | Toda empresa necesita al menos un lugar donde está el dinero, aunque sea su propio bolsillo |
| `Receipts`, `Payments` | El dinero que entra y el que sale |
| `Customers`, `Sales Invoices` | Para facturar a los clientes y ver quién le debe todavía |
| `Capital Accounts` | Para registrar el dinero que usted aporta a la empresa y el que retira de ella |

Añada estas solo si corresponden a su caso.

| Pestaña u opción | Añádala si |
|---|---|
| `Sales Quotes` | Los clientes esperan una cotización, un presupuesto o una propuesta antes de que usted empiece |
| `Billable Time` | Cobra por hora. Consulte [Tiempo facturable y gastos facturables](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Paga materiales u otros costos por cuenta de un cliente y luego se los cobra |
| `Expense Claims` | Paga con frecuencia gastos de la empresa con dinero personal. Consulte [Reclamaciones de gastos](/purchases/expense-claims/) |
| `Inter Account Transfers` | Tiene más de una cuenta bancaria o de efectivo y mueve dinero entre ellas |
| `Fixed Assets` | Posee equipos, herramientas o un vehículo que deprecia. Consulte [Activos fijos y depreciación](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Compra a crédito y paga más tarde las facturas de los proveedores |

Si tiene dudas sobre una pestaña, déjela desactivada. Puede añadirla el día que la necesite.

## 3. Añada su cuenta bancaria

Añada cada cuenta que usa la empresa: consulte [Cuentas bancarias y de efectivo](/banking/bank-accounts/). Una tarjeta de crédito de la empresa y una caja chica se añaden de la misma manera.

## 4. Cree sus cuentas

Vaya a `Settings` → `Chart of Accounts` y cree las cuentas de ingresos y gastos que necesita. Mantenga la lista corta.

| Tipo | Ejemplos |
|---|---|
| Ingresos | «Honorarios», o bien «Trabajo por hora» y «Trabajo a precio fijo» si quiere verlos por separado. «Otros ingresos» para alguna partida ocasional |
| Gastos | «Alquiler», «Teléfono e internet», «Viajes», «Herramientas y equipos», «Seguros», «Honorarios profesionales», «Comisiones bancarias» |

::: tip Siga su declaración de impuestos
Mire las categorías de gastos de la declaración de impuestos que presenta como trabajador por cuenta propia, y dé esos mismos nombres a sus cuentas de gastos. Al final del año, las cifras encajan directamente.
:::

Las cuentas que necesitan las pestañas las añade Manager la primera vez que usted usa la pestaña: `Accounts receivable` con su primera factura, `Billable time` con su primer registro de tiempo. Puede cambiarles el nombre, pero no eliminarlas mientras estén en uso. Para un propietario único, `Retained earnings` significa sencillamente la ganancia que ha dejado en la empresa. Puede cambiarle el nombre por algo como «Patrimonio del propietario». Consulte [Catálogo de cuentas](/accountants/chart-of-accounts/).

## 5. Añádase como propietario

Abra `Capital Accounts` y añada una cuenta de capital a su nombre. El dinero que usted aporta es un recibo en esa cuenta. El dinero que retira para usted es un pago contra ella. Ninguno de los dos es un ingreso ni un gasto. Consulte [Cuentas de capital](/assets/capital-accounts/).

## 6. Impuestos, si los cobra

Si debe cobrar impuesto sobre las ventas, IVA o GST por sus servicios, cree los códigos de impuestos en `Settings` → `Tax Codes` antes de su primera factura: consulte [Códigos de impuestos](/tax/tax-codes/). Revise antes `Extensions`, en la barra superior, por si existe una configuración para su país. Si sus servicios no están gravados, omita este paso y los campos de impuestos no le estorbarán.

## 7. Dé a las facturas el aspecto adecuado

- Defina la numeración automática de las facturas y sus condiciones de pago habituales con `Form Defaults` en la pestaña `Sales Invoices`.
- Ponga sus datos bancarios y las instrucciones de pago en un pie de página: consulte [Temas y pies de página](/customize/themes-and-footers/).
- Configure el [correo electrónico](/customize/email/) para poder enviar facturas desde Manager.

## El día a día

| Qué ocurre | Qué registra usted |
|---|---|
| Un cliente pide un precio | Una cotización de ventas. Cuando la acepte, use `Copy to` para crear la factura |
| Trabaja por hora | Tiempo facturable, sobre la marcha. Factúrelo cuando le facture al cliente |
| Termina un trabajo | Una factura de venta |
| El cliente paga | Un recibo aplicado a la factura. Consulte [Cobrar](/sales/getting-paid/) |
| Compra algo para la empresa con la cuenta de la empresa | Un pago, a la cuenta de gastos |
| Compra algo para la empresa con su propio dinero | Una reclamación de gastos con usted mismo en `Paid by` |
| Compra materiales para el trabajo de un cliente | Un pago a `Billable expenses`, con el cliente elegido |
| Retira dinero para usted | Un pago a su cuenta de capital |

## Manténgalo sencillo

- Si todos los clientes pagan en el acto y nadie necesita factura, puede prescindir de `Customers` y `Sales Invoices` y registrar cada venta como un recibo.
- Si empieza a mitad de un año, o viene de otro programa, introduzca su situación inicial: consulte [Configuración definitiva](/start/setup-checklist/).
- ¿No sabe cómo se comportará algo? Pruébelo primero en una [empresa de prueba](/start/practice-business/).
