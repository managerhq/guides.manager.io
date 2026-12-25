---
title: "Ubicaciones, transferencias y bajas"
description: "Controle existencias en más de un lugar, muévalas de uno a otro y registre las existencias perdidas, dañadas o consumidas."
sourceHash: "83c1ffe0bb75"
---
## Ubicaciones de inventario

Si guarda existencias en más de un lugar, por ejemplo en un almacén y una tienda, en dos almacenes o en una camioneta, Manager puede llevar la cantidad disponible en cada uno.

### Configurar las ubicaciones

Vaya a `Settings` → `Inventory Locations`. Siempre hay una ubicación integrada, la predeterminada, a la que puede cambiarle el nombre. Haga clic en `New Inventory Location` para añadir otras. Cada una tiene un campo `Name` y un campo `Code` opcional.

Cuando añade sus primeras ubicaciones, todo lo que ya tiene está en la ubicación predeterminada. Cuente qué hay en cada lugar y después muévalo con [transferencias de inventario](#inventory-transfers).

Cuando deje de usar una ubicación, edítela y marque `Inactive`. Desaparece de las listas y su historial se conserva.

### Usarlas

Cuando tiene más de una ubicación, los documentos que mueven bienes físicamente preguntan dónde:

| Documento | Campo |
|---|---|
| Recibo de bienes | `To` |
| Nota de entrega | `From` |
| Factura de venta con `Also acts as delivery note` | `Inventory Location` |
| Factura de compra con `Also acts as goods receipt` | `Inventory Location` |
| Recibo, pago o rendición de gastos con un artículo de inventario | `Inventory Location` |
| Baja de inventario, orden de producción | `Inventory Location` |

Si deja el campo vacío, se usa la ubicación predeterminada.

### Ver las cantidades por ubicación

- Haga clic en la cifra de `Qty on hand` de un artículo en la pestaña `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Las ubicaciones se aplican solo a `Qty on hand`. La propiedad y el costo se controlan para el artículo en su conjunto: el costo promedio es el mismo dondequiera que esté el artículo.

## Transferencias de inventario

Una transferencia mueve existencias de una ubicación a otra. No cambia cuánto le pertenece ni cuánto vale, y no afecta a sus cuentas.

Active `Inventory Transfers` con `Customize`. Haga clic en `New Inventory Transfer`.

| Campo | Qué indicar |
|---|---|
| `Date` | Cuándo se movieron los bienes |
| `Reference` | Opcional |
| `From` | La ubicación de la que salieron |
| `To` | La ubicación a la que llegaron |
| Líneas | `Item`, `Qty` |

`Qty on hand` baja en una ubicación y sube en la otra. El total no cambia.

Una transferencia mueve lo que está físicamente allí, tanto si todavía le pertenece como si ya lo facturó a un cliente.

## Bajas de inventario

Una baja retira existencias que ya no están por un motivo distinto de una venta:

- bienes dañados, vencidos o robados,
- un faltante detectado en un conteo de existencias,
- bienes consumidos por la propia empresa o regalados como muestras.

Active `Inventory Write-offs`. Haga clic en `New Write-off`.

| Campo | Qué indicar |
|---|---|
| `Date` | Cuándo ocurrió o se detectó la pérdida |
| `Reference` | Opcional |
| `Inventory Location` | Dónde estaban las existencias |
| `Description` | El motivo |
| Líneas | `Inventory Item`, `Qty` |
| `Account` | La cuenta de gasto que absorbe el costo. Deje la predeterminada para las pérdidas ordinarias |
| `Tax Code` | Si sus normas fiscales exigen impuesto sobre los bienes retirados para uso propio |
| `Project`, `Division` | Si los usa |

### Qué hace

`Qty on hand` y `Qty owned` bajan. El costo de los artículos, a su costo unitario en esa fecha, sale de `Inventory on hand`.

Baja de 3 unidades con un costo unitario de 6.00:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Bajas de inventario | 18.00 | |
| Inventario físico | | 18.00 |

### Elegir una cuenta distinta

| Situación | Cuenta |
|---|---|
| Muestras regaladas | Una cuenta de gasto de marketing |
| Bienes consumidos en la oficina | La cuenta de gasto que corresponda |
| Existencias convertidas en equipo para la empresa | `Fixed assets, at cost`, y después el activo |
| Bienes retirados por el dueño | `Capital Accounts` → el dueño, como retiros |

## Existencias que aparecen: dar de alta

A veces tiene más de lo que dicen sus registros: un conteo encuentra unidades de más, un proveedor entregó más de lo que facturó, o reaparecen bienes que usted había dado de baja. No hay una pestaña para dar de alta existencias. Use un asiento de diario.

1. `Journal Entries` → `New Journal Entry`.
2. Marque `Column` → `Item` y `Column` → `Qty`.
3. En la primera línea, elija el artículo de inventario. La cuenta pasa a ser `Inventory on hand`. Indique en `Qty` la cantidad encontrada y, en `Debit`, el valor de esas unidades.
4. En la segunda línea, acredite el mismo importe en la cuenta que usa para los ajustes de existencias. Lo habitual es elegir la cuenta a la que van sus bajas, para que las ganancias y las pérdidas de los conteos se compensen en un solo lugar.

Manager no calcula el valor por usted. Usted lo elige:

| Situación | Valor que debe usar |
|---|---|
| Unidades de más encontradas en un conteo | Cantidad × el valor actual de `Average cost` del artículo. El promedio no cambia |
| Bienes dados de baja antes que han reaparecido | El importe de la baja original, para revertirla exactamente |
| Un artículo que no se compra desde hace mucho tiempo | Cantidad × un precio actual de proveedor, si sus normas contables lo permiten |

Alta de 2 lámparas a un costo promedio de 196.06:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Inventario físico (Lámpara de mesa, Cantidad 2) | 392.12 | |
| Bajas de inventario | | 392.12 |

Un solo asiento de diario puede dar de alta varios artículos: añada una línea de débito por cada uno y una línea de crédito por el total.

## Conteos de existencias

Cuente sus existencias con regularidad: como mínimo, al cierre del ejercicio.

1. Añada la columna `Qty on hand` a la lista de `Inventory Items` y haga clic en `Copy to clipboard` para pegarla en una hoja de cálculo y usarla como hoja de conteo.
2. Cuente.
3. Para cada artículo cuyo conteo sea **menor** que la cifra de Manager, registre una baja por la diferencia.
4. Para cada artículo cuyo conteo sea **mayor**, averigüe primero el motivo. Normalmente no se registró una compra o un recibo de bienes, o se registró una venta dos veces. Corríjalo. Si no encuentra ninguna causa, dé de alta el excedente. Consulte [Existencias que aparecen: dar de alta](#stock-you-find-writing-on).
5. Ejecute `Inventory Cost Correction`.

Para registrar muchas líneas de baja a la vez, use `Batch Create`. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).
