---
title: "Tiempo facturable y gastos facturables"
navTitle: "Tiempo y gastos facturables"
description: "Registra sobre la marcha las horas trabajadas y los costes pagados por cuenta de un cliente, y factúralos más adelante en un solo paso."
sourceHash: "ae06c467bf8b"
---
Si cobras por horas, o pagas costes por un cliente y luego se los repercutes, necesitas un lugar donde ir reuniendo esos importes hasta que factures. Manager tiene uno para cada caso.

## Tiempo facturable

### Configurarlo

Activa `Billable Time` con `Customize`. Si un cliente tiene una tarifa por hora habitual, introdúcela en el cliente, en `Autofill` → `Billable Time` → `Hourly rate`.

### Registrar el tiempo

Abre `Billable Time` y haz clic en `New Billable Time`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se hizo el trabajo |
| `Customer` | Para quién fue |
| `Description` | Lo que se hizo. Será el texto de la línea de la factura |
| `Hourly rate` | Se rellena a partir del cliente |
| `Hours`, `Minutes` | Tiempo dedicado |
| `Status` | Empieza como `Uninvoiced`. No lo toques: al facturar cambia solo |

El tiempo facturable es un registro de trabajo por cobrar. No es un reloj de fichar: no tiene horas de inicio y fin, y no alimenta los recibos de nómina.

Para registrar quién hizo el trabajo o qué tipo de trabajo fue, añade [campos personalizados](/customize/custom-fields/) al tiempo facturable, por ejemplo el nombre de un miembro del personal o una lista de tipos de servicio. Pueden mostrarse como columnas en la pestaña, donde puedes buscar y ordenar por ellos.

### Facturarlo

1. Abre la pestaña `Customers`. La columna `Uninvoiced` muestra, para cada cliente, el valor del tiempo que aún no se ha facturado.
2. Haz clic en el importe. Manager muestra la lista de registros.
3. Marca los que quieras facturar y haz clic en `New Sales Invoice`.

Manager crea una factura con una línea por cada registro y cambia esos registros a `Invoiced`. Cada registro muestra ahora la factura en la que se incluyó.

La factura es una factura normal. Usa `Edit` para añadir otras líneas, cambiar un precio o aplicar un descuento antes de enviarla. Parte de la lista `Uninvoiced` y añade después las demás líneas: en una factura no hay ningún botón para incorporar tiempo.

### Cobrar menos de lo que registraste

| Cuándo | Qué hacer |
|---|---|
| Antes de facturar, y no lo vas a facturar nunca | Edita el registro y pon `Status` en `Written-off` |
| Antes de facturar, y vas a facturar una parte | Edita el registro y reduce el tiempo o la tarifa |
| Al facturar | Edita la nueva factura y baja el precio o introduce un valor en `Discount` en la línea |
| Después de facturar | Una [nota de crédito](/sales/credit-notes/) con una línea a `Billable time - invoiced`, con la factura elegida. Si el cliente sencillamente no puede pagar, da de baja la deuda: consulta [Asientos del diario](/accountants/journal-entries/) |

### Estados

| Estado | Significado |
|---|---|
| `Uninvoiced` | Registrado y a la espera de facturarse |
| `Invoiced` | Incluido en una factura de venta |
| `Written-off` | No se facturará. Edita el registro, fija el estado y la fecha en que renunciaste a cobrarlo |

### Qué efecto tiene en tus cuentas

::: accountant
El tiempo facturable se reconoce como ingreso cuando se hace el trabajo, no cuando se factura.

Cuando se anota un registro de 300:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Tiempo Facturable (activo) | 300.00 | |
| Tiempo Facturable - movimiento (ingresos) | | 300.00 |

Cuando se factura, ese asiento se revierte en la fecha de la factura y la línea de la factura se abona en `Billable time - invoiced`:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 300.00 | |
| Tiempo Facturable - facturado (ingresos) | | 300.00 |
| Tiempo Facturable - movimiento (ingresos) | 300.00 | |
| Tiempo Facturable (activo) | | 300.00 |

El ingreso neto de los dos pasos es 300, reconocido cuando se hizo el trabajo. `Billable time` en el balance de situación es tu trabajo en curso sin facturar. Una baja revierte el primer asiento en la fecha de la baja.

Si cambias el precio en la factura, solo cambia la línea de `Billable time - invoiced`. La reversión es siempre por los 300 registrados. Si facturas el tiempo a 250, el ingreso acaba siendo 250: los 300 reconocidos antes, menos los 300 revertidos, más los 250 facturados.
:::

Dicho llanamente: el tiempo sin facturar aparece como un activo en tu pestaña `Summary` (el resumen) y ya cuenta como ingreso.

`Reports` → `Billable Time Summary` da los totales por cliente.

## Gastos facturables

Un gasto facturable es un coste que pagas por un cliente y que luego le vas a repercutir: un mensajero, una tasa de registro, materiales para su trabajo.

### Configurarlo

Ve a `Settings` → `Billable Expenses` y marca `Enabled`. Manager añade la cuenta `Billable expenses`.

### Registrar uno

Cuando registres el pago, la factura de compra o la reclamación de gastos correspondiente al coste, elige `Billable expenses` como cuenta en la línea y después elige el cliente en `Customer`.

En ese momento el coste no es un gasto tuyo. Queda en el balance de situación como algo por recuperar.

Puedes hacer lo mismo en una línea de un asiento del diario. Una [nota de débito](/purchases/debit-notes/) del proveedor por un coste que habías hecho facturable va también a `Billable expenses` y al mismo cliente. Aparece como un importe negativo por repercutir.

::: note El impuesto sobre el coste
- **Impuesto que puedes recuperar** (IVA o GST de tus compras): usa el código de impuesto en la línea de compra como de costumbre. El impuesto va a tu cuenta de impuestos y solo el coste neto pasa a ser facturable.
- **Impuesto que no puedes recuperar**: no uses ningún código de impuesto e introduce el precio completo. El impuesto forma parte del coste que repercutes.
:::

### Facturarlo

Aparece en la misma columna `Uninvoiced` de la pestaña `Customers`, junto con el tiempo facturable. Haz clic en el importe, marca los gastos y haz clic en `New Sales Invoice`.

::: accountant
Al facturar, la línea de la factura se abona en `Billable expenses - invoiced` (ingresos) y el coste original se traspasa del activo `Billable expenses` a `Billable expenses - cost` (gastos). La cuenta de pérdidas y ganancias muestra entonces la refacturación y su coste en líneas separadas.
:::

Si la lista incluye un importe negativo procedente de una nota de débito, márcalo junto con el coste al que corresponde. De lo contrario, le facturas al cliente el coste íntegro y te quedas con el abono del proveedor.

### Margen y rebaja

La línea de la factura empieza con el importe del coste. Cambia el precio en la factura si añades un margen o decides asumir parte del coste. Solo cambia el importe que va a `Billable expenses - invoiced`. El importe que se traspasa a `Billable expenses - cost` es siempre lo que pagaste, así que la diferencia entre las dos cuentas es tu beneficio o tu pérdida en las refacturaciones.

::: example
Pagaste 350 por materiales para un cliente y se los facturas a 400. `Billable expenses - invoiced` muestra 400, `Billable expenses - cost` muestra 350 y el beneficio es 50.
:::

### Un coste que no vas a recuperar

| Cuándo | Qué hacer |
|---|---|
| Antes de facturar | Edita el pago o la factura de compra y cambia la cuenta de la línea de `Billable expenses` a una cuenta de gastos normal. Pasa a ser un gasto tuyo |
| Al facturar | Baja el precio o introduce un valor en `Discount` en la línea de la factura. Un descuento del 100% regala el coste |
| Después de facturar | Una [nota de crédito](/sales/credit-notes/) con una línea a `Billable expenses - invoiced`. Reduce lo que debe el cliente y deja el coste como estaba. En una nota de crédito no puedes elegir la propia cuenta `Billable expenses` |

### Poner un coste en una factura a mano

La lista `Uninvoiced` es el camino seguro. Si escribes tú mismo la refacturación en una factura, elige `Billable expenses - invoiced` como cuenta en la línea. Después, indica a Manager a qué coste corresponde:

- **El coste ya estaba registrado.** Edita el pago o la factura de compra. En la línea de `Billable expenses`, cambia `Invoice` de `Uninvoiced` a esa factura de venta.
- **El coste llega más adelante.** Cuando lo registres, elige `Billable expenses`, el cliente y esa factura de venta en `Invoice`.

::: warning
Si te saltas este paso, el coste se queda en `Billable expenses` como si todavía estuviera por facturar. Tu activo y tu beneficio quedan sobrevalorados hasta que lo vincules.
:::
