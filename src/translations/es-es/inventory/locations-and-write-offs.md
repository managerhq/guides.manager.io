---
title: "Ubicaciones, transferencias y bajas"
description: "Controla las existencias en más de un lugar, muévelas de uno a otro y registra las que se pierden, se estropean o se consumen."
sourceHash: "83c1ffe0bb75"
---
## Ubicaciones de existencias

Si guardas existencias en más de un lugar, por ejemplo en un almacén y una tienda, en dos almacenes o en una furgoneta, Manager puede llevar la cantidad que hay físicamente en cada uno.

### Configurar las ubicaciones

Ve a `Settings` → `Inventory Locations`. Siempre hay una ubicación integrada, la predeterminada, a la que puedes cambiar el nombre. Haz clic en `New Inventory Location` para añadir otras. Cada una tiene un `Name` y un `Code` opcional.

Cuando añades tus primeras ubicaciones, todo lo que ya tienes está en la ubicación predeterminada. Cuenta qué hay en cada sitio y después muévelo con [transferencias de existencias](#inventory-transfers).

Cuando dejes de usar una ubicación, edítala y marca `Inactive`. Desaparece de las listas y su historial se conserva.

### Usarlas

En cuanto tienes más de una ubicación, los documentos que mueven físicamente las mercancías te preguntan dónde:

| Documento | Campo |
|---|---|
| Entrada de materiales | `To` |
| Albarán de entrega | `From` |
| Factura de venta con `Also acts as delivery note` | `Inventory Location` |
| Factura de compra con `Also acts as goods receipt` | `Inventory Location` |
| Cobro, pago o reclamación de gastos con un artículo de existencias | `Inventory Location` |
| Baja de existencias, orden de producción | `Inventory Location` |

Si lo dejas vacío, se usa la ubicación predeterminada.

### Ver las cantidades por ubicación

- Haz clic en la `Qty on hand` de un artículo en la pestaña `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Las ubicaciones solo se aplican a la `Qty on hand`. La propiedad y el coste se llevan para el artículo en su conjunto: el coste medio es el mismo esté donde esté el artículo.

## Transferencias de existencias

Una transferencia mueve existencias de una ubicación a otra. No cambia cuánto es tuyo ni cuánto vale, y no toca tus cuentas.

Activa `Inventory Transfers` con `Customize`. Haz clic en `New Inventory Transfer`.

| Campo | Qué introducir |
|---|---|
| `Date` | Cuándo se movieron las mercancías |
| `Reference` | Opcional |
| `From` | La ubicación de la que salieron |
| `To` | La ubicación a la que fueron |
| Líneas | `Item`, `Qty` |

La `Qty on hand` baja en una ubicación y sube en la otra. El total no cambia.

Una transferencia mueve lo que haya físicamente allí, tanto si sigue siendo tuyo como si ya se lo has facturado a un cliente.

## Bajas de existencias

Una baja retira las existencias que han desaparecido por un motivo distinto de una venta:

- mercancías estropeadas, caducadas o robadas,
- un faltante detectado en un recuento de existencias,
- mercancías consumidas por la propia empresa o regaladas como muestras.

Activa `Inventory Write-offs`. Haz clic en `New Write-off`.

| Campo | Qué introducir |
|---|---|
| `Date` | Cuándo se produjo o se detectó la pérdida |
| `Reference` | Opcional |
| `Inventory Location` | Dónde estaban las existencias |
| `Description` | El motivo |
| Líneas | `Inventory Item`, `Qty` |
| `Account` | La cuenta de gasto que asume el coste. Deja la predeterminada para las pérdidas corrientes |
| `Tax Code` | Si tus normas fiscales exigen aplicar impuesto a las mercancías destinadas al consumo propio |
| `Project`, `Division` | Si los usas |

### Qué hace

La `Qty on hand` y la `Qty owned` bajan. El coste de los artículos, a su coste por unidad en esa fecha, sale de `Inventory on hand`.

Baja de 3 unidades con un coste por unidad de 6.00:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Bajas de existencias | 18.00 | |
| Existencias físicas | | 18.00 |

### Elegir otra cuenta

| Situación | Cuenta |
|---|---|
| Muestras regaladas | Una cuenta de gastos de marketing |
| Mercancías consumidas en la oficina | La cuenta de gasto que corresponda |
| Existencias convertidas en equipo para la empresa | `Fixed assets, at cost` y después el activo |
| Mercancías que se lleva el propietario | `Capital Accounts` → el propietario, como retiros |

## Existencias que aparecen: darlas de alta

A veces tienes más de lo que dicen tus registros: en un recuento salen unidades de más, un proveedor ha entregado más de lo que ha facturado, o reaparecen mercancías que habías dado de baja. No existe una pestaña de altas. Usa un asiento del diario.

1. `Journal Entries` → `New Journal Entry`.
2. Marca `Column` → `Item` y `Column` → `Qty`.
3. En la primera línea, elige el artículo de existencias. La cuenta pasa a ser `Inventory on hand`. Introduce la `Qty` encontrada y, en el `Debit`, el valor de esas unidades.
4. En la segunda línea, anota el mismo importe en el haber de la cuenta que uses para los ajustes de existencias. Lo habitual es elegir la cuenta a la que van tus bajas, para que las ganancias y las pérdidas de los recuentos se compensen en un mismo lugar.

Manager no calcula el valor por ti. Lo eliges tú:

| Situación | Valor que usar |
|---|---|
| Unidades de más encontradas en un recuento | Cantidad × el `Average cost` actual del artículo. El coste medio no cambia |
| Mercancías dadas de baja anteriormente que han reaparecido | El importe de la baja original, para anularla exactamente |
| Un artículo que no se compra desde hace mucho tiempo | Cantidad × un precio actual de proveedor, si tus normas contables lo permiten |

Alta de 2 lámparas a un coste medio de 196.06:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Existencias físicas (Lámpara de mesa, Cantidad 2) | 392.12 | |
| Bajas de existencias | | 392.12 |

Un solo asiento del diario puede dar de alta varios artículos: añade una línea en el debe por cada uno y una línea en el haber por el total.

## Recuentos de existencias

Haz recuento de tus existencias con regularidad: como mínimo, al cierre del ejercicio.

1. Añade la columna `Qty on hand` a la lista `Inventory Items` y haz clic en `Copy to clipboard` para pegarla en una hoja de cálculo que te sirva de hoja de recuento.
2. Cuenta.
3. Para cada artículo cuyo recuento sea **inferior** a la cifra de Manager, introduce una baja por la diferencia.
4. Para cada artículo cuyo recuento sea **superior**, averigua primero el motivo. Lo normal es que no se haya introducido una compra o una entrada de materiales, o que una venta se haya introducido dos veces. Corrígelo. Si no encuentras ninguna causa, da de alta el sobrante. Consulta [Existencias que aparecen: darlas de alta](#stock-you-find-writing-on).
5. Ejecuta `Inventory Cost Correction`.

Para introducir muchas líneas de baja de una vez, usa `Batch Create`. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).
