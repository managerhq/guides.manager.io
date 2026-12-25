---
title: "Cálculo del coste de las existencias"
description: "Cómo determina Manager lo que te costaron las mercancías que has vendido. El coste medio, los costes por unidad y la corrección del coste de las existencias que tienes que ejecutar."
sourceHash: "88594c6d35e8"
---
Cuando vendes un artículo, Manager necesita saber cuánto te costó para poder mostrar el beneficio. Si has comprado el mismo artículo a precios distintos a lo largo del tiempo, ¿qué precio se aplica?

## Coste medio

Manager usa un **coste medio ponderado móvil**. Todas las unidades de un artículo se tratan como un único conjunto. Cada compra añade al conjunto su cantidad y su coste. El coste de una unidad es el coste total del conjunto dividido entre su cantidad. Cada venta saca unidades a ese coste medio.

::: example
Compras 10 a 5.00 y después 10 a 7.00. Tienes 20 unidades que costaron 120.00, así que el coste medio es 6.00. Vendes 8: su coste es 48.00. Te quedan 12 unidades a 6.00, que valen 72.00.
:::

Pruébalo. Compra a precios distintos, vende y observa el coste medio.

<div data-widget="average-cost"></div>

Fíjate en lo siguiente:

- Una compra a un precio nuevo mueve el coste medio de todo lo que hay en existencias.
- Una venta no mueve el coste medio.
- El precio de venta no tiene nada que ver con el coste.

## Dónde guarda Manager el coste: los costes por unidad

Manager guarda el coste por unidad de cada artículo como una lista con fechas, en `Settings` → `Inventory Unit Costs`. Cada entrada tiene una `Date`, un `Inventory Item` y un `Unit cost` en tu moneda base.

Cuando vendes un artículo, lo das de baja o lo usas en producción, Manager busca los costes por unidad del artículo **con fecha igual o anterior a la de la transacción** y usa el más reciente. Una entrada sigue en vigor hasta que la sustituye otra con fecha posterior.

| Si | Entonces |
|---|---|
| El artículo tiene un coste por unidad con fecha igual o anterior a la de la venta | Coste de la venta = cantidad × ese coste por unidad |
| El artículo no tiene ningún coste por unidad | Coste de la venta = cero. Las cantidades se mueven igualmente. Tu beneficio queda sobrevalorado hasta que lo corrijas |

## Corrección del coste de las existencias

Los costes por unidad **no** se actualizan automáticamente cada vez que compras. Los actualizas tú al ejecutar `Inventory Cost Correction`.

Esta función recorre por orden de fecha todas las compras, ventas, bajas y órdenes de producción de cada artículo, calcula el coste medio móvil en cada momento y compara el resultado con los costes por unidad que tienes. Después te muestra los cambios que propone.

### Ejecutarla

1. Ve a `Settings` → `Inventory Unit Costs` y haz clic en `Inventory Cost Correction`. O bien, en la pestaña `Inventory Items`, haz clic en `Recalculate` encima de la columna `Total cost`.
2. Manager enumera, artículo por artículo, los costes por unidad que crearía, actualizaría o eliminaría.
3. Deja marcados los que aceptes y haz clic en `Apply Changes`.

Tus informes cambian al instante: el coste de las ventas, el beneficio y el valor de las existencias usan los nuevos costes por unidad.

### Cuándo ejecutarla

- Antes de consultar el beneficio de un periodo: como mínimo, una vez al mes.
- Después de introducir o corregir compras con fecha pasada.
- Después de introducir órdenes de producción.
- Al cierre del ejercicio, antes de bloquear el periodo.

### Por qué no es automática

Un cambio en una sola compra puede cambiar el coste de todas las ventas posteriores de ese artículo, y de todo lo que se haya fabricado con él. Hacerlo en silencio, cada vez que guardas un documento, haría que las cifras del pasado se movieran sin avisar. Al ejecutarla tú, decides cuándo cambian los números.

Respeta la [fecha de bloqueo](/accountants/lock-date/): los costes por unidad de un periodo bloqueado no se tocan.

### También puedes fijar los costes por unidad a mano

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Es útil para trabajar con costes estándar, o para dar a un artículo su primer coste el día en que empiezas.

## El mismo ejemplo con fechas

| Fecha | Documento | Cantidad | Valor | Cant. poseída | Coste total | Coste medio |
|---|---|--:|--:|--:|--:|--:|
| 1 mar | Factura de compra, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar | Factura de compra, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar | Factura de venta, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` crea un único coste por unidad para el artículo: 15 de marzo, 6.00. La venta del 15 de marzo genera entonces este asiento:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 96.00 | |
| Existencias - ventas | | 96.00 |
| Existencias - coste | 48.00 | |
| Existencias físicas | | 48.00 |

Hasta que la ejecutes, el artículo no tiene coste por unidad y las dos últimas líneas valen cero.

## Qué forma parte del coste

| Documento | Efecto en el coste |
|---|---|
| Factura de compra, pago o reclamación de gastos con el artículo | Suma a `Inventory on hand` el importe de la línea, convertido a la moneda base al tipo de cambio del documento |
| `Freight-in` en una factura de compra | Suma el transporte, los aranceles y otros costes similares a los artículos de existencias de esa factura, repartidos en proporción al valor de cada línea |
| Una línea de compra con el artículo y la `Qty` vacía | Suma el importe al valor del artículo sin cambiar la cantidad. Consulta [Transporte facturado por un tercero](#freight-billed-by-someone-else) |
| Nota de débito | Resta el importe devuelto |
| Orden de producción | El coste del artículo acabado es el de los materiales utilizados más cualquier otro coste que añadas. Consulta [Paquetes y órdenes de producción](/inventory/kits-and-production/) |
| Saldo de apertura | Cantidad poseída × el coste medio que introduzcas |

El impuesto que puedes deducirte no forma parte del coste.

### Ejemplo de portes

Una factura de compra tiene dos líneas: el artículo A por 600 y el artículo B por 400. El transporte cuesta 100. Marca `Freight-in` y añade una línea de 100.

- El coste del artículo A pasa a ser 600 + 60 = 660.
- El coste del artículo B pasa a ser 400 + 40 = 440.

### Transporte facturado por un tercero

`Freight-in` solo funciona cuando el transporte está en la misma factura de compra que las mercancías. Muchas veces no es así: una empresa de transporte, un agente de aduanas o la propia aduana te facturan aparte, o les pagas en el acto.

Añade tú mismo esos costes a los artículos. En la factura de compra o en el pago del transporte:

1. Añade una línea y elige el artículo de existencias al que corresponde el coste.
2. Borra el campo `Qty`, de modo que quede vacío.
3. Introduce el coste como importe e indica en la descripción de qué se trata.

El importe se suma al valor del artículo en `Inventory on hand`. La cantidad no cambia, así que el coste medio del artículo sube. Añade una línea por cada artículo que participe en el coste.

::: example
Compras 100 unidades a 4.00 a un proveedor. Una empresa de mensajería te factura 20.00 por entregarlas. En la factura de la empresa de mensajería, añade una línea con el artículo, sin cantidad y con 20.00. El artículo tiene ahora 100 unidades que costaron 420.00: un coste medio de 4.20.
:::

El mismo tipo de línea sirve en la factura del propio proveedor, en lugar de `Freight-in`, cuando el coste no deba repartirse en proporción al valor. A un artículo pesado y barato puede corresponderle más transporte que a uno ligero y caro. El reparto lo decides tú.

Los dos documentos pueden tener fechas distintas. El coste adicional cuenta desde la fecha del documento del transporte. Ejecuta `Inventory Cost Correction` después.

## Cuándo se reconoce el coste

El coste de las ventas se registra en la **fecha de la factura** (o en la fecha del cobro, si es una venta al contado), no en la fecha de entrega. El ingreso y su coste caen en el mismo periodo.

## Un saldo de apertura también necesita un coste por unidad

Un saldo de apertura fija la cantidad y el valor con los que empiezas. No crea un coste por unidad. Después de introducir los saldos de apertura, ejecuta `Inventory Cost Correction` cuando tengas algunas transacciones, o añade a cada artículo un coste por unidad con la fecha de inicio, igual a su coste medio inicial.

## El campo Método de valoración

Cada artículo tiene un `Valuation method` con las opciones `First in, first out`, `Weighted average cost` y `Manual`. Deja constancia del método que usas para el artículo y puede mostrarse como columna. `Inventory Cost Correction` calcula un coste medio ponderado móvil.

El informe `Inventory Costing Calculation Worksheet` puede valorar tus existencias finales en una fecha por el método de primera entrada, primera salida (FIFO) o por el del coste medio ponderado. Es una ayuda de cálculo y no modifica tu contabilidad.

## Para contables

::: accountant
- El sistema es de inventario permanente. Las compras se activan en la cuenta de control de existencias; el coste de las ventas se imputa en la fecha de la venta al coste por unidad vigente en esa fecha.
- El coste por unidad es una serie temporal de datos maestros, no una capa a nivel de transacción. Cambiar o eliminar un registro de coste por unidad recalcula el coste de todas las salidas de su intervalo.
- La corrección recorre cada artículo cronológicamente, mantiene la cantidad y el valor acumulados, fija el coste por unidad de cada día con salidas en valor ÷ cantidad y agrupa en uno los costes iguales consecutivos. Itera hasta que las cadenas de órdenes de producción convergen.
- A las salidas que dejarían la cantidad por debajo de cero se les asigna el coste cuando entradas posteriores restablecen una cantidad no negativa.
- Al generar los informes, si un artículo tiene una cantidad poseída nula o negativa y un valor residual, ese valor se traslada a `Negative inventory clearing`. Consulta [Problemas con las existencias](/inventory/troubleshooting/).
- `Inventory Value Summary` debe coincidir con las cuentas de control de existencias del balance de situación.
:::
