---
title: "Problemas con las existencias y cómo resolverlos"
navTitle: "Problemas con las existencias"
description: "Cantidades negativas, coste de las ventas a cero, un saldo en Liquidación de inventario negativo y cantidades que nunca bajan."
sourceHash: "2d39c5898243"
---
La mayoría de los problemas con las existencias se deben a una de estas tres causas: documentos introducidos en un orden equivocado, la casilla «actúa también como», o costes por unidad desactualizados. Esta página enumera los síntomas y la solución de cada uno.

## La «Cantidad disponible» física nunca baja (o nunca sube)

**Síntoma.** Llevas meses vendiendo y la `Qty on hand` física no ha cambiado. La `Qty to deliver` es grande.

**Causa.** Tus facturas de venta no tienen marcada la casilla `Also acts as delivery note`, y no introduces albaranes de entrega. La versión del lado de las compras: la `Qty to receive` es grande porque las facturas de compra no tienen marcada la casilla `Also acts as goods receipt`.

**Solución.**

1. Para el futuro, marca la casilla en `Form Defaults` en las pestañas `Sales Invoices` y `Purchase Invoices`.
2. Para las facturas existentes, usa `Batch Update` en esas pestañas para marcar la casilla en todas a la vez. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## El coste de las ventas es cero, o el beneficio parece demasiado alto

**Síntoma.** `Inventory - cost` está a cero o es demasiado bajo. `Inventory Profit Margin` muestra un margen cercano al 100%.

**Causa.** Los artículos no tienen coste por unidad, o los costes por unidad están desactualizados.

**Solución.** Ejecuta `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` y después `Apply Changes`. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

## La «Cant. poseída» o la «Cantidad disponible» física es negativa

**Síntoma.** Una cantidad está por debajo de cero y se muestra en rojo.

**Causa.** Según tus registros, has vendido o entregado más de lo que has comprado o recibido en total. Manager lo permite porque, en la vida real, la venta se introduce muchas veces antes que la compra. Motivos habituales:

| Motivo | Solución |
|---|---|
| La compra aún no se ha introducido | Introdúcela |
| La compra tiene fecha posterior a la venta | Corrige la fecha |
| La compra se introdujo en otro artículo | Edita la compra y elige el artículo correcto |
| Una venta se introdujo dos veces | Elimina el duplicado |
| Había existencias antes de que empezaras a usar Manager | Introduce un saldo de apertura para el artículo |
| Las unidades no coinciden: se compra por cajas y se vende por unidades sueltas | Usa siempre la misma unidad, o convierte con una orden de producción |

Haz clic en la cantidad para ver las transacciones por orden de fecha y encontrar dónde pasó a ser negativa por primera vez.

::: note Ventas al contado de mercancías que aún no tienes
Un cobro siempre saca las mercancías de la estantería al instante. Si cobras algo que está agotado, el artículo queda en negativo, y no aparece nada en `Qty to deliver` que te recuerde que el cliente sigue esperando. Lleva tu propia anotación de lo que debes entregar. O bien registra la venta como una factura de venta sin `Also acts as delivery note` y un cobro contra esa factura: las mercancías aparecen entonces en `Qty to deliver` hasta que las entregues.
:::

## Un saldo en Liquidación de inventario negativo

**Síntoma.** Una cuenta llamada `Negative inventory clearing` muestra un saldo en la pestaña `Summary` (el resumen).

**Qué es.** Cuando la cantidad poseída de un artículo es cero o negativa, no hay nada en la estantería que `Inventory on hand` pueda valorar. Cualquier importe de coste que siga asociado al artículo se muestra en `Negative inventory clearing`, de modo que `Inventory on hand` solo muestre siempre el valor de las existencias que realmente son tuyas.

Un saldo ahí significa: estos artículos tienen una cantidad de cero o menos, y sus costes no se han regularizado.

**Solución.**

1. Haz clic en el saldo. Manager enumera los artículos afectados.
2. Resuelve la causa: normalmente una compra que falta o que llegó tarde, como en la tabla anterior.
3. Haz clic en `Recalculate` para ejecutar `Inventory Cost Correction`.

Cuando el artículo vuelve a tener existencias y sus costes se recalculan, el saldo desaparece por sí solo.

Si queda un importe pequeño de un artículo que ya no trabajas, la misma pantalla tiene un botón `New Journal Entry`. Prepara un asiento que traslada los saldos seleccionados a `Inventory - cost`.

## El coste total de la pestaña Artículos de existencias no coincide con el balance de situación

**Comprueba lo siguiente.**

- `Negative inventory clearing`: los importes que hay ahí no están en `Inventory on hand`.
- Cuentas de control personalizadas: los artículos asignados a otra cuenta de control están en una línea distinta del balance de situación.
- Fechas: la pestaña muestra la situación de hoy; tu balance de situación puede ser de otra fecha.

`Reports` → `Inventory Value Summary` concilia el valor inicial, los movimientos y el valor final de cada artículo.

## El coste medio de un artículo parece incorrecto

Haz clic en el `Total cost` o en la `Qty owned` del artículo para ver todas las transacciones con su importe.

| Lo que ves | Significado |
|---|---|
| Una compra con cantidad y sin importe, o con importe y sin cantidad | Una línea mal introducida. Edita el documento |
| Una compra en moneda extranjera con un valor extraño | El tipo de cambio de esa factura es incorrecto |
| Una factura de compra con precios con impuestos incluidos y sin código de impuesto | El impuesto se ha incluido en el coste |
| Ventas con costes por unidad muy distintos en fechas cercanas | Los costes por unidad se introdujeron a mano, o hay una corrección pendiente. Ejecuta `Inventory Cost Correction` |

## He cambiado una compra antigua y el coste de las ventas no se ha movido

Los costes por unidad solo se actualizan cuando ejecutas `Inventory Cost Correction`. Ejecútala.

Si el periodo está bloqueado, sus costes por unidad no se modificarán. Consulta [Fecha de bloqueo](/accountants/lock-date/).

## No puedo eliminar un artículo de existencias

Se usa en al menos un documento. Manager te los enumera. En su lugar, marca `Inactive` en el artículo: desaparece de las listas y su historial se conserva.
