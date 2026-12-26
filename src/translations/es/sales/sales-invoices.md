---
title: "Facturas de venta"
description: "Cree una factura, entienda cada opción del formulario e interprete los estados de las facturas."
sourceHash: "dc61139d94e2"
---
Una factura de venta le dice a un cliente cuánto le debe a usted y hasta cuándo puede pagar. En sus libros hace dos cosas en su fecha de emisión: registra el ingreso y registra que el cliente le debe.

::: note ¿Le pagan en el acto? No necesita una factura
Una factura es para un cliente que paga más adelante. Si el cliente paga en el momento de la venta, registre en su lugar un recibo y elija en su línea su cuenta de ventas o el artículo: consulte [Una venta al contado](/banking/receipts-and-payments/#a-cash-sale). La excepción es una venta con retención de impuestos, que debe ser una factura aunque se pague en el acto.
:::

Active `Customers` y `Sales Invoices` con `Customize`.

## Crear una factura

Abra `Sales Invoices` y haga clic en `New Sales Invoice`.

### La parte superior del formulario

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha de la factura. El ingreso cuenta desde esta fecha |
| `Due date` | `Immediate`, `Net` y un número de días después de la fecha de emisión, o `By` y una fecha fija |
| `Reference` | El número de la factura. Marque `Automatic reference` y Manager usará el número siguiente al más alto ya utilizado. Solo se leen los dígitos de las referencias existentes, así que evite prefijos como INV- con la numeración automática: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | A quién factura. Se rellenan sus condiciones de pago y su dirección de facturación |
| `Sales Quote`, `Sales Order` | Vínculos opcionales con la cotización o la orden de la que procede esta factura. Aparecen después de elegir un cliente |
| `Billing address` | Del cliente. Puede cambiarla para esta factura |
| `Exchange rate` | Solo para clientes en moneda extranjera |
| `Description` | Encabezado opcional para toda la factura |

### Las líneas

| Columna | Qué introducir |
|---|---|
| `Item` | Un artículo de inventario, un artículo fuera de inventario o un paquete. Al elegir uno se rellenan la descripción, el precio, la cuenta y el código de impuesto |
| `Account` | La cuenta de ingresos de la línea. Se rellena si eligió un artículo |
| `Description` | Qué está cobrando |
| `Qty` | Cantidad |
| `Unit price` | Precio de una unidad |
| `Discount` | Aparece si activa la columna de descuento. Un porcentaje o un importe |
| `Tax Code` | Aparece cuando ya tiene códigos de impuestos |
| `Project`, `Division` | Aparecen si los usa |

Total de la línea = `Qty` × `Unit price` − `Discount`. Haga clic en `Add line` para añadir más.

Un descuento introducido en la columna `Discount` no se contabiliza en una cuenta propia. Reduce la línea, de modo que se registra menos ingreso, exactamente igual que si usted hubiera escrito un precio más bajo. Si quiere ver los descuentos concedidos como una cifra en su contabilidad, añada en su lugar una línea aparte: elija una cuenta como «Descuentos concedidos», describa el descuento e introdúzcalo como un valor negativo en `Unit price`.

No necesita artículos. Para una empresa sencilla, escriba una descripción, elija su cuenta de ventas e introduzca un precio. Los artículos ahorran escritura cuando vende lo mismo una y otra vez: consulte [Artículos fuera de inventario](#non-inventory-items) más abajo.

### Las opciones

Debajo de las líneas hay una lista de casillas. Cada una activa una función para esta factura.

| Opción | Para qué sirve |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Muestra esas columnas |
| `Amounts are tax inclusive` | Los precios que escribió ya incluyen el impuesto. Si no está marcada, el impuesto se suma aparte |
| `Rounding` | Redondea el total de la factura. La diferencia va a `Rounding expense` |
| `Withholding tax` | Para clientes que deben retener impuesto al pagarle. Consulte [Retención de impuestos](/tax/withholding-tax/) |
| `Early payment discount` | Ofrece un descuento si se paga dentro de un número de días |
| `Late payment fees` | Cobra un porcentaje mensual si se paga tarde. Consulte [Cargos por pago atrasado y descuentos por pago anticipado](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | En facturas en moneda extranjera, imprime también el total en su propia moneda |
| `Custom title` | Sustituye la palabra «Factura» de la parte superior, por ejemplo por «Factura fiscal» |
| `Custom theme` | Usa un diseño distinto. Consulte [Temas y pies de página](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | No los incluye en la factura impresa |
| `Show item images`, `Show tax amount column` | Los añade a la factura impresa |
| `Also acts as delivery note` | Para facturas con artículos de inventario: la mercancía sale de sus existencias con esta factura. Consulte [Las cantidades que Manager controla](/inventory/quantities/) |
| `Footers` | Texto al pie, como los datos bancarios |
| `Closed invoice` | En facturas existentes. Oculta la factura de las listas en las que se elige una factura |

Haga clic en `Create`. Verá la factura terminada.

::: tip Defínalo una sola vez
Si marca las mismas opciones en cada factura, defínalas como valores predeterminados. En la lista `Sales Invoices`, haga clic en `Form Defaults`, complete el formulario tal como debe empezar una factura nueva y haga clic en `Update`. La numeración automática, las condiciones de pago y los pies de página son los más habituales. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).
:::

## Partir de un documento existente

Rara vez necesita escribir una factura desde cero.

| Punto de partida | Cómo |
|---|---|
| Una factura anterior por lo mismo | Ábrala y haga clic en `Clone` |
| Una cotización, una orden o una nota de entrega | Ábrala, `Copy to` → `New Sales Invoice`. Consulte [Cotizaciones y órdenes](/sales/quotes-and-orders/) |
| Una factura de compra de mercancía que usted revende | Ábrala, `Copy to` → `New Sales Invoice`. Las líneas se copian con sus precios de venta. Elija el cliente |
| Tiempo y gastos facturables | Desde la columna `Uninvoiced` de la pestaña `Customers`. Consulte [Tiempo y gastos facturables](/sales/billable-time/) |

::: tip Actualizar un precio antiguo
Una factura duplicada o copiada lleva los precios del documento del que procede. Si desde entonces ha cambiado el precio de un artículo, vacíe el campo `Item` de la línea y vuelva a elegir el mismo artículo. Manager rellena el precio actual del artículo, junto con su descripción, cantidad y código de impuesto habituales, así que revíselos después. Esto funciona en todos los formularios que tienen artículos.
:::

## Enviarla

Desde la pantalla de vista de la factura:

- `Print` la imprime.
- `PDF` la descarga.
- `Email` la envía como archivo PDF adjunto, una vez configurado el [correo electrónico](/customize/email/).

## Qué efecto tiene la factura en su contabilidad

Una factura de 1,000 más un 10% de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar (el cliente) | 1,100.00 | |
| Ventas | | 1,000.00 |
| Impuestos a pagar | | 100.00 |

Si las líneas contienen artículos de inventario, el costo de esa mercancía pasa de `Inventory on hand` a `Inventory - cost` en la misma fecha. Consulte [Costeo del inventario](/inventory/costing/).

## Estados

La columna `Status` le indica en qué situación está cada factura.

| Estado | Significado |
|---|---|
| `Coming due` | Pendiente de pago, y la fecha de vencimiento no ha pasado |
| `Overdue` | Pendiente de pago, y la fecha de vencimiento ha pasado |
| `Paid in full` | No queda nada por pagar |
| `Overpaid` | Se ha recibido contra la factura más que su total |

`Balance due` muestra lo que sigue pendiente de pago. Haga clic para ver los pagos y los créditos aplicados a la factura. `Days to Due Date` y `Days overdue` le ayudan a ordenar por urgencia.

El registro de los pagos se explica en [Cobrar](/sales/getting-paid/).

## Cambiar o anular una factura

- **Un error, antes de que el cliente haya actuado en consecuencia:** use `Edit` en la factura y corríjala.
- **El cliente ya la tiene:** deje la factura como está y emita una [nota de crédito](/sales/credit-notes/), para que sus registros y los del cliente muestren los mismos documentos.
- **Creada por error:** `Edit` y luego `Delete`. Una factura que tiene un pago aplicado no puede eliminarse hasta que se cambie el pago.

Si la fecha de la factura cae en un período bloqueado, consulte [Fecha de bloqueo](/accountants/lock-date/).

## Artículos fuera de inventario

Si factura los mismos servicios una y otra vez, créelos una sola vez en `Settings` → `Non-inventory Items`. Cada uno tiene un nombre, una descripción predeterminada, un precio de venta, una cuenta de ingresos y un código de impuesto. Al elegir el artículo en una línea se rellenan todos ellos.

Un artículo fuera de inventario no tiene cantidad en existencias ni costo. Para la mercancía que mantiene en existencias, use [artículos de inventario](/inventory/basics/).

## Facturas que se repiten

Para un cliente al que factura el mismo importe cada mes, configure una factura de venta recurrente en `Settings` → `Recurring Transactions`, o abra una factura existente y use `Copy to` → `New Recurring Sales Invoice`. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).

## Informes útiles

| Informe | Muestra |
|---|---|
| `Aged Receivables` | Las facturas pendientes de pago por antigüedad |
| `Sales Invoice Totals by Customer` | A quién le vendió más en un período |
| `Sales Invoice Totals by Item` | Qué vendió más |
| `Sales Invoice Totals by Custom Field` | Las ventas agrupadas por un campo propio, como el vendedor |

Los tres informes de totales cuentan solo las facturas de venta. Una venta registrada como un recibo sin factura no figura en ellos, así que sus totales pueden ser inferiores a los de sus cuentas de ventas.

`Sales Invoice Totals by Custom Field` puede agrupar por un campo personalizado de la factura, de la línea de la factura, del cliente, del artículo de inventario o del artículo fuera de inventario. Eso cubre la mayoría de las preguntas: ventas por vendedor (un campo de la factura), por país (un campo del cliente), por marca (un campo del artículo). Las ventas en las que el campo está vacío quedan fuera del informe. Consulte [Campos personalizados](/customize/custom-fields/).
