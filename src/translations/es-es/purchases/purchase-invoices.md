---
title: "Facturas de compra"
description: "Introduce las facturas que te envían los proveedores, para que el gasto se contabilice en la fecha correcta y sepas lo que debes."
sourceHash: "508da6b0f6c5"
---
Una factura de compra es una factura de un proveedor que pagarás más adelante. No la creas tú: la crea el proveedor. La introduces en Manager para que tu contabilidad refleje el gasto y la deuda.

::: note ¿Pagas en el acto? No necesitas una factura de compra
Si pagas en el momento de comprar, no hay ninguna deuda que registrar. Introduce en su lugar un pago y elige en su línea la cuenta de gastos o el artículo: consulta [Elegir la cuenta](/banking/receipts-and-payments/#choosing-the-account). La excepción es una compra con retención, que debe ser una factura aunque se pague en el acto.
:::

Activa `Suppliers` y `Purchase Invoices` desde `Customize`.

## Introducir una factura de compra

Abre `Purchase Invoices` y haz clic en `New Purchase Invoice`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha impresa en la factura del proveedor |
| `Due date` | `Immediate`, `Net` un número de días, o `By` una fecha |
| `Reference` | El número de factura del proveedor |
| `Supplier` | De quién procede |
| `Purchase Quote`, `Purchase Order` | Vínculos opcionales |
| `Description` | Opcional |

Las líneas:

| Columna | Qué introducir |
|---|---|
| `Item` | Un artículo de existencias o un artículo fuera de existencias, si los usas. Los artículos fuera de existencias sirven también para las compras: asígnale a uno una cuenta de compra y un precio en `Settings` → `Non-inventory Items`, para algo que compres con regularidad, y al elegirlo se rellenará la línea |
| `Account` | Qué fue la compra: una cuenta de gasto, o un activo como `Fixed assets, at cost` |
| `Description` | Detalle opcional |
| `Qty`, `Unit price` | Cantidad y precio por unidad |
| `Discount` | Si la columna de descuento está activada |
| `Tax Code` | El impuesto de la línea, si puedes deducirlo |
| `Project`, `Division` | Si los usas |

Opciones debajo de las líneas:

| Opción | Qué hace |
|---|---|
| `Amounts are tax inclusive` | Los precios que has escrito incluyen el impuesto |
| `Freight-in` | Añade el transporte y otros gastos similares al coste de los artículos de existencias de la factura. Consulta [Cálculo del coste de las existencias](/inventory/costing/). Si el transporte lo factura alguien distinto del proveedor de la mercancía, consulta [Portes facturados por otra empresa](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Si tienes que practicar una retención al pagar a este proveedor |
| `Also acts as goods receipt` | Para artículos de existencias: la mercancía llegó con esta factura. Consulta [Las cantidades que controla Manager](/inventory/quantities/) |
| `Closed invoice` | Oculta la factura en las listas en las que se elige una factura |

Haz clic en `Create`.

::: warning Los números del proveedor o los tuyos, no ambos
`Reference` puede contener el número de factura del proveedor, o puedes marcar `Automatic reference` y dejar que Manager numere las facturas. La numeración automática toma el número más alto ya utilizado y le suma uno, de modo que un solo número de factura de proveedor como 884213 hace que el siguiente número automático sea 884214. Elige un método y mantenlo.
:::

Para una factura parecida a otra que ya introdujiste, abre la factura anterior y haz clic en `Clone`. Si emitiste un pedido de compra, ábrelo y usa `Copy to` → `New Purchase Invoice`. Consulta [Presupuestos de compra, pedidos de compra y entradas de materiales](/purchases/purchase-orders/).

::: tip Adjunta el original
Después de guardar, adjunta un escaneo o una foto de la factura del proveedor desde la pantalla de consulta. Siempre podrás encontrarla, y tu asesor contable podrá verla sin tener que pedírtela.
:::

## Qué hace en tus cuentas

Una factura de 500 de reparaciones más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Reparaciones y mantenimiento | 500.00 | |
| Impuesto a pagar | 50.00 | |
| Cuentas a pagar (el proveedor) | | 550.00 |

El impuesto que has pagado reduce lo que debes a la administración tributaria, y por eso es un cargo en `Tax payable`.

Si una línea tiene un artículo de existencias, el importe va a `Inventory on hand` en lugar de a un gasto. Se convierte en gasto cuando la mercancía se vende.

## Qué elegir como cuenta

| La factura es por | Cuenta |
|---|---|
| Un gasto corriente: alquiler, luz, teléfono, reparaciones | La cuenta de gasto |
| Mercancía para revender que controlas como existencias | Elige el artículo de existencias en la línea |
| Equipos, vehículos, mobiliario | `Fixed assets, at cost`, y después el activo. Crea antes el activo en la pestaña `Fixed Assets` |
| Algo que vas a repercutir a un cliente | `Billable expenses`, y después el cliente. Consulta [Tiempo y gastos facturables](/sales/billable-time/) |
| Un gasto que cubre meses futuros, como un seguro anual | Una cuenta de activo «Gastos anticipados», que se va imputando mes a mes con un [asiento del diario](/accountants/journal-entries/) |

## Estados

Los mismos que en las facturas de venta, vistos desde tu lado:

| Estado | Significado |
|---|---|
| `Coming due` | Sin pagar, todavía no vencida |
| `Overdue` | Sin pagar, pasada la fecha de vencimiento |
| `Paid in full` | No queda nada por pagar |
| `Overpaid` | Has pagado más que el total de la factura |

El pago se explica en [Pagar a proveedores](/purchases/paying-suppliers/).

### Una factura que muestra Pagado de más

`Overpaid` en una factura significa que se le ha aplicado más que su total. Haz clic en el `Balance due` de la factura para ver todas las transacciones aplicadas a ella. La causa suele ser una de estas:

| Causa | Solución |
|---|---|
| El pago se escribió con un importe equivocado | Edita el pago |
| El pago se aplicó a una factura equivocada | Edita el pago y elige la factura correcta |
| De verdad pagaste de más | Edita el pago y divídelo en dos líneas: una por el total de la factura con la factura elegida, y otra por el exceso con `Invoice` en `Automatic`. El exceso va a las demás facturas sin pagar del proveedor, empezando por la de vencimiento más antiguo, o queda como saldo a tu favor para la siguiente |
| Llegó una nota de débito después de pagar la factura | O bien consigues que te devuelvan el dinero y registras el cobro contra la factura, o bien editas la nota de débito y vacías su campo `Purchase Invoice` para que el saldo a tu favor se reserve para la siguiente factura |

Dile al proveedor qué prefieres: que te devuelva el dinero o que mantenga el saldo a tu favor en tu cuenta.

## Cuando tu total difiere del del proveedor en un céntimo

Manager calcula el descuento y el impuesto línea a línea y redondea cada línea. Algunos proveedores suman primero las líneas y después aplican el descuento o el impuesto una sola vez. Los dos métodos pueden diferir en uno o dos céntimos.

::: example
Dos líneas de 11.55 y 24.59 con un descuento del 3%.

- Línea a línea: 11.20 + 23.85 = **35.05**
- Sobre el total: 36.14 × 0.97 = 35.0558, redondeado a **35.06**
:::

Tu factura tiene que coincidir con la del proveedor; si no, su extracto y tu `Accounts payable` no cuadrarán nunca. No uses un descuento porcentual en este caso. Tienes dos opciones:

- escribir los precios ya descontados en `Unit price` y añadir a uno de ellos el céntimo que falta, o
- cambiar la columna `Discount` a `Exact amount` e introducir descuentos que sumen la cifra del proveedor.

No importa qué línea se lleva el céntimo.

Si la diferencia viene del impuesto, marca `Amounts are tax inclusive` e introduce los precios con impuesto incluido de la factura del proveedor.

## Facturas que se repiten

Los alquileres, las suscripciones y los arrendamientos se pueden configurar como facturas de compra recurrentes en `Settings` → `Recurring Transactions`. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).

## Introducir muchas facturas rápidamente

`Batch Create`, en la pestaña `Purchase Invoices`, te permite pegar filas de una hoja de cálculo. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).
