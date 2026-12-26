---
title: "Facturas de venta"
description: "Crea una factura, entiende cada opción del formulario e interpreta los estados de las facturas."
sourceHash: "dc61139d94e2"
---
Una factura de venta le dice a un cliente cuánto te debe y para cuándo. En tu contabilidad hace dos cosas en su fecha de emisión: registra el ingreso y registra que el cliente te debe ese importe.

::: note ¿Te pagan en el acto? No necesitas una factura
Una factura es para un cliente que paga más adelante. Si el cliente paga en el momento de la venta, registra en su lugar un cobro y elige en su línea tu cuenta de ventas o el artículo: consulta [Una venta al contado](/banking/receipts-and-payments/#a-cash-sale). La excepción es una venta con retención, que debe ser una factura aunque se pague en el acto.
:::

Activa `Customers` y `Sales Invoices` con `Customize`.

## Crear una factura

Abre `Sales Invoices` y haz clic en `New Sales Invoice`.

### La parte superior del formulario

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha de la factura. El ingreso cuenta desde esta fecha |
| `Due date` | `Immediate`, `Net` y un número de días después de la fecha de emisión, o `By` y una fecha fija |
| `Reference` | El número de la factura. Marca `Automatic reference` y Manager usará el número siguiente al más alto ya utilizado. Solo se leen los dígitos de las referencias existentes, así que evita prefijos como INV- con la numeración automática: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | A quién facturas. Se rellenan sus condiciones de pago y su dirección de facturación |
| `Sales Quote`, `Sales Order` | Vínculos opcionales con el presupuesto o el pedido del que procede esta factura. Aparecen después de elegir un cliente |
| `Billing address` | La del cliente. Puedes cambiarla para esta factura |
| `Exchange rate` | Solo para clientes en moneda extranjera |
| `Description` | Encabezado opcional para toda la factura |

### Las líneas

| Columna | Qué introducir |
|---|---|
| `Item` | Un artículo de existencias, un artículo fuera de existencias o un paquete de existencias. Al elegir uno se rellenan la descripción, el precio, la cuenta y el código de impuesto |
| `Account` | La cuenta de ingresos de la línea. Se rellena si has elegido un artículo |
| `Description` | Lo que cobras |
| `Qty` | Cantidad |
| `Unit price` | Precio de una unidad |
| `Discount` | Aparece si activas la columna de descuento. Un porcentaje o un importe |
| `Tax Code` | Aparece cuando ya tienes códigos de impuesto |
| `Project`, `Division` | Aparecen si los usas |

Total de la línea = `Qty` × `Unit price` − `Discount`. Haz clic en `Add line` para añadir más.

Un descuento introducido en la columna `Discount` no se contabiliza en una cuenta propia. Reduce la línea, de modo que se registra menos ingreso, exactamente igual que si hubieras escrito un precio más bajo. Si quieres ver los descuentos concedidos como una cifra en tu contabilidad, añade en su lugar una línea aparte: elige una cuenta como «Descuentos concedidos», describe el descuento e introdúcelo como un valor negativo en `Unit price`.

No necesitas artículos. En una empresa sencilla, escribe una descripción, elige tu cuenta de ventas e introduce un precio. Los artículos ahorran escritura cuando vendes lo mismo una y otra vez: consulta [Artículos fuera de existencias](#non-inventory-items) más abajo.

### Las opciones

Debajo de las líneas hay una lista de casillas. Cada una activa una función para esta factura.

| Opción | Para qué sirve |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Muestra esas columnas |
| `Amounts are tax inclusive` | Los precios que has escrito ya incluyen el impuesto. Si no está marcada, el impuesto se suma aparte |
| `Rounding` | Redondea el total de la factura. La diferencia va a `Rounding expense` |
| `Withholding tax` | Para clientes que deben practicar una retención al pagarte. Consulta [Retenciones](/tax/withholding-tax/) |
| `Early payment discount` | Ofrece un descuento si se paga dentro de un número de días |
| `Late payment fees` | Cobra un porcentaje mensual si se paga tarde. Consulta [Cargos por pago atrasado y descuentos por pronto pago](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | En las facturas en moneda extranjera, imprime también el total en tu propia moneda |
| `Custom title` | Sustituye la palabra «Factura» de la parte superior, por ejemplo por «Factura fiscal» |
| `Custom theme` | Usa un diseño distinto. Consulta [Temas y pies de página](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Los omite en la factura impresa |
| `Show item images`, `Show tax amount column` | Los añade a la factura impresa |
| `Also acts as delivery note` | Para facturas con artículos de existencias: la mercancía sale de tu almacén con esta factura. Consulta [Las cantidades que controla Manager](/inventory/quantities/) |
| `Footers` | Texto en la parte inferior, como los datos bancarios |
| `Closed invoice` | En facturas ya existentes. Oculta la factura en las listas donde se elige una factura |

Haz clic en `Create`. Verás la factura terminada.

::: tip Configúralo una sola vez
Si marcas las mismas opciones en todas las facturas, establécelas como valores predeterminados. En la lista `Sales Invoices` haz clic en `Form Defaults`, rellena el formulario tal como debe empezar una factura nueva y haz clic en `Update`. Lo habitual es fijar la numeración automática, las condiciones de pago y los pies de página. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).
:::

## Partir de un documento existente

Rara vez hace falta escribir una factura desde cero.

| Punto de partida | Cómo |
|---|---|
| Una factura anterior por lo mismo | Ábrela y haz clic en `Clone` |
| Un presupuesto, un pedido o un albarán de entrega | Ábrelo, `Copy to` → `New Sales Invoice`. Consulta [Presupuestos y pedidos](/sales/quotes-and-orders/) |
| Una factura de compra de mercancía que revendes | Ábrela, `Copy to` → `New Sales Invoice`. Las líneas se trasladan con tus precios de venta. Elige el cliente |
| Tiempo y gastos facturables | Desde la columna `Uninvoiced` de la pestaña `Customers`. Consulta [Tiempo y gastos facturables](/sales/billable-time/) |

::: tip Actualizar un precio antiguo
Una factura duplicada o copiada lleva los precios del documento del que procede. Si desde entonces has cambiado el precio de un artículo, vacía el campo `Item` de la línea y vuelve a elegir el mismo artículo. Manager rellena el precio actual del artículo, junto con su descripción, cantidad y código de impuesto habituales, así que revísalos después. Esto funciona en todos los formularios que tienen artículos.
:::

## Enviarla

Desde la pantalla de vista de la factura:

- `Print` la imprime.
- `PDF` la descarga.
- `Email` la envía como archivo PDF adjunto, una vez configurado el [correo electrónico](/customize/email/).

## Qué efecto tiene la factura en tus cuentas

Una factura de 1,000 más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar (el cliente) | 1,100.00 | |
| Ventas | | 1,000.00 |
| Impuesto a pagar | | 100.00 |

Si las líneas contienen artículos de existencias, el coste de esa mercancía pasa de `Inventory on hand` a `Inventory - cost` en la misma fecha. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

## Estados

La columna `Status` te dice en qué situación está cada factura.

| Estado | Significado |
|---|---|
| `Coming due` | Pendiente de cobro, y la fecha de vencimiento no ha pasado |
| `Overdue` | Pendiente de cobro, y la fecha de vencimiento ha pasado |
| `Paid in full` | No queda nada por pagar |
| `Overpaid` | Se ha recibido contra la factura más que su total |

`Balance due` muestra lo que sigue pendiente de cobro. Haz clic en él para ver los pagos y abonos aplicados a la factura. `Days to Due Date` y `Days overdue` te ayudan a ordenar por urgencia.

El registro del cobro se explica en [Cobrar](/sales/getting-paid/).

## Modificar o anular una factura

- **Un error, antes de que el cliente haya hecho nada con ella:** usa `Edit` en la factura y corrígela.
- **El cliente ya la tiene:** deja la factura como está y emite una [nota de crédito](/sales/credit-notes/), para que tus registros y los suyos muestren los mismos documentos.
- **Creada por error:** `Edit` y luego `Delete`. Una factura que tiene un cobro aplicado no se puede eliminar hasta que se modifique ese cobro.

Si la fecha de la factura cae en un periodo bloqueado, consulta [Fecha de bloqueo](/accountants/lock-date/).

## Artículos fuera de existencias

Si facturas los mismos servicios una y otra vez, créalos una sola vez en `Settings` → `Non-inventory Items`. Cada uno tiene un nombre, una descripción predeterminada, un precio de venta, una cuenta de ingresos y un código de impuesto. Al elegir el artículo en una línea se rellenan todos ellos.

Un artículo fuera de existencias no tiene cantidad en existencias ni coste. Para la mercancía que tienes en el almacén, usa [artículos de existencias](/inventory/basics/).

## Facturas que se repiten

Para un cliente al que facturas el mismo importe todos los meses, configura una factura de venta recurrente en `Settings` → `Recurring Transactions`, o abre una factura existente y usa `Copy to` → `New Recurring Sales Invoice`. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).

## Informes útiles

| Informe | Muestra |
|---|---|
| `Aged Receivables` | Facturas pendientes de cobro por antigüedad |
| `Sales Invoice Totals by Customer` | A quién vendiste más en un periodo |
| `Sales Invoice Totals by Item` | Qué vendiste más |
| `Sales Invoice Totals by Custom Field` | Ventas agrupadas por un campo propio, como el vendedor |

Los tres informes de totales solo cuentan facturas de venta. Una venta registrada como un cobro sin factura no figura en ellos, así que sus totales pueden ser inferiores a los de tus cuentas de ventas.

`Sales Invoice Totals by Custom Field` puede agrupar por un campo personalizado de la factura, de la línea de la factura, del cliente, del artículo de existencias o del artículo fuera de existencias. Con eso se responde a la mayoría de las preguntas: ventas por vendedor (un campo de la factura), por país (un campo del cliente), por marca (un campo del artículo). Las ventas en las que el campo está vacío quedan fuera del informe. Consulta [Campos personalizados](/customize/custom-fields/).
