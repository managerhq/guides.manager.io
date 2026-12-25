---
title: "Costeo del inventario"
description: "Cómo determina Manager cuánto le costaron los bienes que vendió. El costo promedio, los costos unitarios y la Corrección del Costo del Inventario que usted debe ejecutar."
sourceHash: "88594c6d35e8"
---
Cuando vende un artículo, Manager necesita saber cuánto le costó para poder mostrar la ganancia. Si compró el mismo artículo a distintos precios a lo largo del tiempo, ¿qué precio se aplica?

## Costo promedio

Manager usa un **promedio ponderado móvil**. Todas las unidades de un artículo se tratan como un solo conjunto. Cada compra suma su cantidad y su costo al conjunto. El costo de una unidad es el costo total del conjunto dividido entre su cantidad. Cada venta retira unidades a ese promedio.

::: example
Compra 10 a 5.00 y luego 10 a 7.00. Tiene 20 unidades que costaron 120.00, así que el promedio es 6.00. Vende 8: su costo es 48.00. Le quedan 12 unidades a 6.00, que valen 72.00.
:::

Pruébelo. Compre a distintos precios, venda y observe el promedio.

<div data-widget="average-cost"></div>

Observe lo siguiente:

- Una compra a un precio nuevo mueve el promedio de todo lo que hay en existencia.
- Una venta no mueve el promedio.
- El precio de venta no tiene nada que ver con el costo.

## Dónde guarda Manager el costo: los costos unitarios

Manager guarda el costo por unidad de cada artículo en una lista con fechas, en `Settings` → `Inventory Unit Costs`. Cada registro tiene los campos `Date`, `Inventory Item` y `Unit cost`, este último en su moneda local.

Cuando vende un artículo, lo da de baja o lo usa en producción, Manager busca el costo unitario del artículo **en la fecha de la transacción o antes** y usa el más reciente. Un registro sigue vigente hasta que lo reemplaza otro con fecha posterior.

| Si | Entonces |
|---|---|
| El artículo tiene un costo unitario en la fecha de la venta o antes | Costo de la venta = cantidad × ese costo unitario |
| El artículo no tiene ningún costo unitario | Costo de la venta = cero. Las cantidades se mueven igualmente. Su ganancia queda sobrevalorada hasta que lo corrija |

## Corrección del costo del inventario

Los costos unitarios **no** se actualizan automáticamente cada vez que compra. Usted los actualiza ejecutando `Inventory Cost Correction`.

Esta función recorre en orden de fecha todas las compras, ventas, bajas y órdenes de producción de cada artículo, calcula el promedio móvil en cada punto y compara el resultado con los costos unitarios que usted tiene. Después le muestra los cambios que propone.

### Cómo ejecutarla

1. Vaya a `Settings` → `Inventory Unit Costs` y haga clic en `Inventory Cost Correction`. O bien, en la pestaña `Inventory Items`, haga clic en `Recalculate`, encima de la columna `Total cost`.
2. Manager enumera, artículo por artículo, los costos unitarios que crearía, actualizaría o eliminaría.
3. Deje marcados los que acepta y haga clic en `Apply Changes`.

Sus informes cambian al instante: el costo de ventas, la ganancia y el valor de las existencias usan los nuevos costos unitarios.

### Cuándo ejecutarla

- Antes de revisar la ganancia de un período: como mínimo, una vez al mes.
- Después de registrar o corregir compras con fecha pasada.
- Después de registrar órdenes de producción.
- Al cierre del ejercicio, antes de bloquear el período.

### Por qué no es automática

Un cambio en una sola compra puede cambiar el costo de todas las ventas posteriores de ese artículo y de todo lo que se haya fabricado con él. Si eso ocurriera en silencio cada vez que usted guarda un documento, las cifras pasadas se moverían sin previo aviso. Al ejecutarla usted mismo, decide cuándo cambian los números.

La corrección respeta la [fecha de bloqueo](/accountants/lock-date/): los costos unitarios de un período bloqueado no se tocan.

### También puede fijar los costos unitarios a mano

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Es útil para el costeo estándar, o para dar a un artículo su primer costo el día en que usted empieza.

## El mismo ejemplo con fechas

| Fecha | Documento | Cantidad | Valor | Cantidad adquirida | Costo total | Promedio |
|---|---|--:|--:|--:|--:|--:|
| 1 mar | Factura de compra, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar | Factura de compra, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar | Factura de venta, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` crea un costo unitario para el artículo: 15 de marzo, 6.00. La venta del 15 de marzo genera entonces este asiento:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 96.00 | |
| Ventas de Inventarios | | 96.00 |
| Costos de Inventarios | 48.00 | |
| Inventario físico | | 48.00 |

Hasta que usted la ejecute, el artículo no tiene costo unitario y las dos últimas líneas valen cero.

## Qué forma parte del costo

| Documento | Efecto en el costo |
|---|---|
| Factura de compra, pago o rendición de gastos con el artículo | Suma a `Inventory on hand` el importe de la línea, convertido a la moneda local al tipo de cambio del documento |
| `Freight-in` en una factura de compra | Suma el transporte, los aranceles y otros costos similares a los artículos de inventario de esa factura, repartidos en proporción al valor de cada línea |
| Una línea de compra con el artículo y el campo `Qty` vacío | Suma el importe al valor del artículo sin cambiar la cantidad. Consulte [Fletes facturados por un tercero](#freight-billed-by-someone-else) |
| Nota de débito | Resta el importe devuelto |
| Orden de producción | El costo del artículo terminado es el de los materiales usados más cualquier otro costo que usted añada. Consulte [Paquetes y órdenes de producción](/inventory/kits-and-production/) |
| Saldo inicial | Cantidad adquirida × el costo promedio que usted indique |

El impuesto que usted puede recuperar no forma parte del costo.

### Ejemplo de fletes

Una factura de compra tiene dos líneas: el artículo A por 600 y el artículo B por 400. El transporte cuesta 100. Marque `Freight-in` y añada una línea de 100.

- El costo del artículo A pasa a ser 600 + 60 = 660.
- El costo del artículo B pasa a ser 400 + 40 = 440.

### Fletes facturados por un tercero

`Freight-in` solo funciona cuando el transporte está en la misma factura de compra que los bienes. A menudo no es así: una empresa de transporte, un agente de aduanas o la propia aduana le facturan por separado, o usted les paga en el momento.

Añada usted mismo esos costos a los artículos. En la factura de compra o en el pago correspondiente al flete:

1. Añada una línea y elija el artículo de inventario al que corresponde el costo.
2. Borre el contenido del campo `Qty`, para que quede vacío.
3. Escriba el costo como importe e indique en la descripción de qué se trata.

El importe se suma al valor del artículo en `Inventory on hand`. La cantidad no cambia, así que el costo promedio del artículo sube. Añada una línea por cada artículo que comparte el costo.

::: example
Compra 100 unidades a 4.00 a un proveedor. Una empresa de mensajería le factura 20.00 por entregarlas. En la factura de la empresa de mensajería, añada una línea con el artículo, sin cantidad y con 20.00. El artículo tiene ahora 100 unidades que costaron 420.00: un promedio de 4.20.
:::

El mismo tipo de línea sirve en la factura del propio proveedor, en lugar de `Freight-in`, cuando el costo no debe repartirse en proporción al valor. A un artículo pesado y barato puede corresponderle una parte mayor del transporte que a uno ligero y caro. Usted decide el reparto.

Los dos documentos pueden tener fechas distintas. El costo adicional cuenta a partir de la fecha del documento del flete. Ejecute `Inventory Cost Correction` después.

## Cuándo se reconoce el costo

El costo de ventas se registra en la **fecha de la factura** (o en la fecha del recibo, si es una venta al contado), no en la fecha de entrega. El ingreso y su costo quedan en el mismo período.

## Un saldo inicial también necesita un costo unitario

Un saldo inicial fija la cantidad y el valor con los que usted empieza. No crea un costo unitario. Después de registrar los saldos iniciales, ejecute `Inventory Cost Correction` cuando ya tenga algunas transacciones, o añada para cada artículo un costo unitario con la fecha de inicio, igual a su costo promedio inicial.

## El campo Método de valuación

Cada artículo tiene un campo `Valuation method` con las opciones `First in, first out`, `Weighted average cost` y `Manual`. Deja constancia del método que usted usa para el artículo y puede mostrarse como columna. `Inventory Cost Correction` calcula un promedio ponderado móvil.

El informe `Inventory Costing Calculation Worksheet` puede valorar sus existencias finales a una fecha, ya sea por el método de primero en entrar, primero en salir o por el de promedio ponderado. Es una ayuda de cálculo y no cambia sus cuentas.

## Para contadores

::: accountant
- El sistema es de inventario perpetuo. Las compras se capitalizan en la cuenta de control de inventario; el costo de ventas se reconoce en la fecha de la venta, al costo unitario vigente en esa fecha.
- El costo unitario es una serie temporal de datos maestros, no una capa a nivel de transacción. Cambiar o eliminar un registro de costo unitario vuelve a costear todas las salidas de su intervalo de vigencia.
- La corrección recorre cada artículo en orden cronológico, lleva la cantidad y el valor acumulados, fija el costo unitario de cada día con salidas en valor ÷ cantidad y fusiona los costos iguales consecutivos. Itera para que las cadenas de órdenes de producción converjan.
- Las salidas que dejarían la cantidad por debajo de cero se costean cuando entradas posteriores restablecen una cantidad no negativa.
- Al generar los informes, si un artículo tiene una cantidad adquirida igual a cero o negativa y un valor residual, ese valor se traslada a `Negative inventory clearing`. Consulte [Problemas de inventario](/inventory/troubleshooting/).
- `Inventory Value Summary` debe coincidir con las cuentas de control de inventario del estado de situación financiera.
:::
