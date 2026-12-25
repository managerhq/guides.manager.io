---
title: "Tiempo facturable y gastos facturables"
navTitle: "Tiempo y gastos facturables"
description: "Registre sobre la marcha las horas trabajadas y los costos pagados por cuenta de un cliente, y factúrelos más adelante en un solo paso."
sourceHash: "ae06c467bf8b"
---
Si cobra por hora, o paga costos por un cliente y luego se los factura, necesita un lugar donde reunir esos importes hasta que facture. Manager tiene uno para cada caso.

## Tiempo facturable

### Configurarlo

Active `Billable Time` con `Customize`. Si un cliente tiene una tarifa por hora habitual, introdúzcala en el cliente, en `Autofill` → `Billable Time` → `Hourly rate`.

### Registrar tiempo

Abra `Billable Time` y haga clic en `New Billable Time`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se hizo el trabajo |
| `Customer` | Para quién fue |
| `Description` | Qué se hizo. Este será el texto de la línea de la factura |
| `Hourly rate` | Se rellena a partir del cliente |
| `Hours`, `Minutes` | Tiempo dedicado |
| `Status` | Empieza como `Uninvoiced`. No lo toque: la facturación lo cambia por usted |

El tiempo facturable es un registro del trabajo que se va a cobrar. No es un reloj de control de asistencia: no tiene horas de inicio y de fin y no alimenta los recibos de nómina.

Para registrar quién hizo el trabajo o de qué tipo de trabajo se trató, añada [campos personalizados](/customize/custom-fields/) al tiempo facturable, por ejemplo el nombre de un miembro del personal o una lista de tipos de servicio. Pueden mostrarse como columnas en la pestaña, donde puede buscar y ordenar por ellos.

### Facturarlo

1. Abra la pestaña `Customers`. La columna `Uninvoiced` muestra el valor del tiempo aún no facturado de cada cliente.
2. Haga clic en el importe. Manager enumera los registros.
3. Marque los que quiera facturar y haga clic en `New Sales Invoice`.

Manager crea una factura con una línea por cada registro y cambia esos registros a `Invoiced`. Cada registro muestra ahora la factura en la que se incluyó.

La factura es una factura normal. Use `Edit` para añadir otras líneas, cambiar un precio o conceder un descuento antes de enviarla. Empiece por la lista `Uninvoiced` y añada después las demás líneas: en una factura no hay ningún botón para incorporar tiempo.

### Cobrar menos de lo registrado

| Cuándo | Qué hacer |
|---|---|
| Antes de facturar, y nunca lo va a facturar | Edite el registro y ponga `Status` en `Written-off` |
| Antes de facturar, y va a facturar una parte | Edite el registro y reduzca el tiempo o la tarifa |
| Al facturar | Edite la factura nueva y baje el precio o introduzca un valor en `Discount` en la línea |
| Después de facturar | Una [nota de crédito](/sales/credit-notes/) con una línea a `Billable time - invoiced`, con la factura elegida. Si el cliente simplemente no puede pagar, dé de baja la deuda: consulte [Asientos de diario](/accountants/journal-entries/) |

### Estados

| Estado | Significado |
|---|---|
| `Uninvoiced` | Registrado y a la espera de facturarse |
| `Invoiced` | Incluido en una factura de venta |
| `Written-off` | No se facturará. Edite el registro, defina el estado y la fecha en que renunció a cobrarlo |

### Qué efecto tiene en su contabilidad

::: accountant
El tiempo facturable se reconoce como ingreso cuando se hace el trabajo, no cuando se factura.

Cuando se registra un tiempo de 300:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Tiempo Facturable (activo) | 300.00 | |
| Tiempo Facturable - movimiento (ingresos) | | 300.00 |

Cuando se factura, ese asiento se revierte en la fecha de la factura y la línea de la factura se acredita a `Billable time - invoiced`:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 300.00 | |
| Tiempo Facturable - facturado (ingresos) | | 300.00 |
| Tiempo Facturable - movimiento (ingresos) | 300.00 | |
| Tiempo Facturable (activo) | | 300.00 |

El ingreso neto de los dos pasos es 300, reconocido cuando se hizo el trabajo. `Billable time` en el estado de situación financiera es su trabajo en curso sin facturar. Una baja revierte el primer asiento en la fecha de la baja.

Si cambia el precio en la factura, solo cambia la línea de `Billable time - invoiced`. La reversión siempre es por los 300 registrados. Si factura el tiempo a 250, el ingreso queda en 250: los 300 reconocidos antes, menos 300 revertidos, más 250 facturados.
:::

En palabras sencillas: el tiempo sin facturar aparece como un activo en su pestaña `Summary` y ya cuenta como ingreso.

`Reports` → `Billable Time Summary` muestra los totales por cliente.

## Gastos facturables

Un gasto facturable es un costo que usted paga por un cliente y que le va a cobrar: un servicio de mensajería, una tasa de registro, materiales para su trabajo.

### Configurarlo

Vaya a `Settings` → `Billable Expenses` y marque `Enabled`. Manager añade la cuenta `Billable expenses`.

### Registrar un gasto

Cuando registre el pago, la factura de compra o la rendición de gastos correspondiente al costo, elija `Billable expenses` como cuenta en la línea y luego elija el cliente en `Customer`.

En este momento el costo no es un gasto suyo. Queda en el estado de situación financiera como algo por recuperar.

Puede hacer lo mismo en una línea de un asiento de diario. Una [nota de débito](/purchases/debit-notes/) del proveedor por un costo que usted había marcado como facturable va también a `Billable expenses` y al mismo cliente. Aparece como un importe negativo que trasladar al cliente.

::: note El impuesto sobre el costo
- **Impuesto que puede recuperar** (IVA o GST sobre sus compras): use el código de impuesto en la línea de la compra como de costumbre. El impuesto va a su cuenta de impuestos y solo el costo neto pasa a ser facturable.
- **Impuesto que no puede recuperar**: no use ningún código de impuesto e introduzca el precio completo. El impuesto forma parte del costo que usted traslada al cliente.
:::

### Facturarlo

Aparece en la misma columna `Uninvoiced` de la pestaña `Customers`, junto al tiempo facturable. Haga clic en el importe, marque los gastos y haga clic en `New Sales Invoice`.

::: accountant
Al facturar, la línea de la factura se acredita a `Billable expenses - invoiced` (ingresos) y el costo original se traslada del activo `Billable expenses` a `Billable expenses - cost` (gastos). El estado de resultados muestra entonces la refacturación y su costo en líneas separadas.
:::

Si la lista incluye un importe negativo procedente de una nota de débito, márquelo junto con el costo al que corresponde. De lo contrario, usted le factura al cliente el costo completo y se queda con el abono del proveedor.

### Margen y rebaja

La línea de la factura empieza con el costo. Cambie el precio en la factura si añade un margen o si decide asumir parte del costo. Solo cambia el importe que va a `Billable expenses - invoiced`. El importe que se traslada a `Billable expenses - cost` es siempre lo que usted pagó, de modo que la diferencia entre las dos cuentas es su ganancia o pérdida en las refacturaciones.

::: example
Usted pagó 350 por materiales para un cliente y se los factura a 400. `Billable expenses - invoiced` muestra 400, `Billable expenses - cost` muestra 350, y la ganancia es de 50.
:::

### Un costo que no va a recuperar

| Cuándo | Qué hacer |
|---|---|
| Antes de facturar | Edite el pago o la factura de compra y cambie la cuenta de la línea de `Billable expenses` a una cuenta de gasto normal. Pasa a ser un gasto propio |
| Al facturar | Baje el precio o introduzca un valor en `Discount` en la línea de la factura. Un descuento del 100% regala el costo |
| Después de facturar | Una [nota de crédito](/sales/credit-notes/) con una línea a `Billable expenses - invoiced`. Esto reduce lo que debe el cliente y deja el costo como estaba. En una nota de crédito no se puede elegir la propia cuenta `Billable expenses` |

### Poner un costo en una factura a mano

La lista `Uninvoiced` es el camino seguro. Si escribe usted mismo la refacturación en una factura, elija `Billable expenses - invoiced` como cuenta en la línea. Después indique a Manager a qué costo corresponde:

- **El costo ya estaba registrado.** Edite el pago o la factura de compra. En la línea de `Billable expenses`, cambie `Invoice` de `Uninvoiced` a esa factura de venta.
- **El costo llega después.** Cuando lo registre, elija `Billable expenses`, el cliente y esa factura de venta en `Invoice`.

::: warning
Si omite este paso, el costo se queda en `Billable expenses` como si todavía estuviera por facturar. Sus activos y su ganancia quedan sobrevalorados hasta que lo vincule.
:::
