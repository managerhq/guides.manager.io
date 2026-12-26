---
title: "Facturas de compra"
description: "Introduzca las facturas que le envían los proveedores, para que el gasto cuente en la fecha correcta y usted sepa lo que debe."
sourceHash: "508da6b0f6c5"
---
Una factura de compra es la factura de un proveedor que usted pagará más adelante. Usted no la crea: lo hace el proveedor. La introduce en Manager para que sus libros muestren el gasto y la deuda.

::: note ¿Paga en el acto? No necesita una factura de compra
Si paga en el momento de comprar, no hay ninguna deuda que registrar. Introduzca en su lugar un pago y elija en su línea la cuenta de gastos o el artículo: consulte [Elegir la cuenta](/banking/receipts-and-payments/#choosing-the-account). La excepción es una compra con retención de impuestos, que debe ser una factura aunque se pague en el acto.
:::

Active `Suppliers` y `Purchase Invoices` con `Customize`.

## Introducir una factura de compra

Abra `Purchase Invoices` y haga clic en `New Purchase Invoice`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha impresa en la factura del proveedor |
| `Due date` | `Immediate`, `Net` con un número de días, o `By` con una fecha |
| `Reference` | El número de factura del proveedor |
| `Supplier` | De quién es la factura |
| `Purchase Quote`, `Purchase Order` | Vínculos opcionales |
| `Description` | Opcional |

Las líneas:

| Columna | Qué introducir |
|---|---|
| `Item` | Un artículo de inventario o un artículo fuera de inventario, si los usa. Los artículos fuera de inventario también sirven para las compras: asigne a uno una cuenta de compra y un precio en `Settings` → `Non-inventory Items`, para algo que compra con regularidad, y al elegirlo la línea se rellena sola |
| `Account` | En qué consistió la compra: una cuenta de gastos, o un activo como `Fixed assets, at cost` |
| `Description` | Detalle opcional |
| `Qty`, `Unit price` | Cantidad y precio por unidad |
| `Discount` | Si la columna de descuento está activada |
| `Tax Code` | El impuesto de la línea, si puede recuperarlo |
| `Project`, `Division` | Si los usa |

Opciones debajo de las líneas:

| Opción | Para qué sirve |
|---|---|
| `Amounts are tax inclusive` | Los precios que escribió incluyen el impuesto |
| `Freight-in` | Suma el transporte y otros costos similares al costo de los artículos de inventario de la factura. Consulte [Costeo del inventario](/inventory/costing/). Si el transporte lo factura alguien distinto del proveedor de los bienes, consulte [Flete facturado por otra empresa](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Si debe retener impuestos al pagar a este proveedor |
| `Also acts as goods receipt` | Para artículos de inventario: los bienes llegaron con esta factura. Consulte [Las cantidades que Manager controla](/inventory/quantities/) |
| `Closed invoice` | Oculta la factura de las listas en las que se elige una factura |

Haga clic en `Create`.

::: warning Los números del proveedor o los suyos, no ambos
`Reference` puede contener el número de factura del proveedor, o bien puede marcar `Automatic reference` y dejar que Manager numere las facturas. La numeración automática toma el número más alto ya utilizado y le suma uno, de modo que un solo número de factura de proveedor como 884213 hace que el siguiente número automático sea 884214. Elija un método y manténgalo.
:::

Para una factura parecida a otra que ya introdujo, abra la factura anterior y haga clic en `Clone`. Si emitió una orden de compra, ábrala y use `Copy to` → `New Purchase Invoice`. Consulte [Cotizaciones de compra, órdenes de compra y recibos de bienes](/purchases/purchase-orders/).

::: tip Adjunte el original
Después de guardar, adjunte un escaneo o una foto de la factura del proveedor desde la pantalla de visualización. Siempre podrá encontrarla, y su contador podrá verla sin tener que pedírsela.
:::

## Qué efecto tiene en sus cuentas

Una factura de 500 por reparaciones más un 10 % de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Reparaciones y mantenimiento | 500.00 | |
| Impuestos a pagar | 50.00 | |
| Cuentas por pagar (el proveedor) | | 550.00 |

El impuesto que usted pagó reduce lo que debe a la autoridad fiscal, y por eso se anota en el debe de `Tax payable`.

Si una línea tiene un artículo de inventario, el importe va a `Inventory on hand` en lugar de a un gasto. Se convierte en gasto cuando los bienes se venden.

## Qué elegir como cuenta

| La factura es por | Cuenta |
|---|---|
| Un gasto corriente: alquiler, electricidad, teléfono, reparaciones | La cuenta de gastos |
| Bienes para la reventa que usted controla como existencias | Elija el artículo de inventario en la línea |
| Equipos, vehículos, mobiliario | `Fixed assets, at cost` y, a continuación, el activo. Cree primero el activo en la pestaña `Fixed Assets` |
| Algo que usted cobrará después a un cliente | `Billable expenses` y, a continuación, el cliente. Consulte [Tiempo y gastos facturables](/sales/billable-time/) |
| Un costo que cubre meses futuros, como un seguro anual | Una cuenta de activo «Gastos pagados por anticipado», que se va imputando mes a mes con un [asiento de diario](/accountants/journal-entries/) |

## Estados

Los mismos que en las facturas de venta, vistos desde su lado:

| Estado | Significado |
|---|---|
| `Coming due` | Sin pagar, aún no vencida |
| `Overdue` | Sin pagar, pasada la fecha de vencimiento |
| `Paid in full` | No queda nada por pagar |
| `Overpaid` | Usted pagó más que el total de la factura |

El pago se explica en [Pagar a los proveedores](/purchases/paying-suppliers/).

### Una factura que aparece como Sobrepagado

`Overpaid` en una factura significa que se le ha aplicado más que su total. Haga clic en el `Balance due` de la factura para ver todas las transacciones aplicadas a ella. La causa suele ser una de estas:

| Causa | Solución |
|---|---|
| El pago se escribió con un importe equivocado | Edite el pago |
| El pago se aplicó a la factura equivocada | Edite el pago y elija la factura correcta |
| De verdad pagó de más | Edite el pago y divídalo en dos líneas: una por el total de la factura, con la factura elegida, y otra por el exceso, con `Invoice` en `Automatic`. El exceso se aplica a las demás facturas sin pagar del proveedor, empezando por la de vencimiento más antiguo, o queda como crédito a la espera de la siguiente |
| Llegó una nota de débito después de pagar la factura | Obtenga un reembolso y registre el recibo contra la factura, o bien edite la nota de débito y vacíe su campo `Purchase Invoice` para que el crédito se reserve para la siguiente factura |

Indique al proveedor qué prefiere: un reembolso o que el crédito se mantenga en su cuenta.

## Cuando su total difiere del total del proveedor en un centavo

Manager calcula el descuento y el impuesto línea por línea y redondea cada línea. Algunos proveedores suman primero las líneas y luego aplican el descuento o el impuesto una sola vez. Los dos métodos pueden diferir en uno o dos centavos.

::: example
Dos líneas de 11.55 y 24.59 con un descuento del 3 %.

- Línea por línea: 11.20 + 23.85 = **35.05**
- Sobre el total: 36.14 × 0.97 = 35.0558, redondeado a **35.06**
:::

Su factura debe coincidir con la del proveedor; de lo contrario, el estado de cuenta de este y sus `Accounts payable` nunca cuadrarán. En este caso no use un descuento porcentual. Puede hacer una de estas dos cosas:

- escribir los precios ya descontados en `Unit price` y sumar el centavo que falta a uno de ellos, o
- cambiar la columna `Discount` a `Exact amount` e introducir descuentos que sumen la cifra del proveedor.

No importa a qué línea vaya el centavo.

Si la diferencia proviene del impuesto, marque `Amounts are tax inclusive` e introduzca los precios con impuesto incluido de la factura del proveedor.

## Facturas que se repiten

Los alquileres, las suscripciones y los arrendamientos se pueden configurar como facturas de compra recurrentes en `Settings` → `Recurring Transactions`. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).

## Introducir muchas facturas rápidamente

`Batch Create`, en la pestaña `Purchase Invoices`, le permite pegar filas desde una hoja de cálculo. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).
