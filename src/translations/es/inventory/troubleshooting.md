---
title: "Problemas de inventario y cómo resolverlos"
description: "Cantidades negativas, costo de ventas en cero, un saldo en Liquidación negativa de inventario y cantidades que nunca bajan."
navTitle: "Problemas de inventario"
sourceHash: "2d39c5898243"
---
La mayoría de los problemas de inventario tienen una de estas tres causas: documentos registrados en el orden equivocado, la casilla «también actúa como» o costos unitarios desactualizados. Esta página enumera los síntomas y la solución de cada uno.

## La cantidad disponible nunca baja (o nunca sube)

**Síntoma.** Lleva meses vendiendo y `Qty on hand` no ha cambiado. `Qty to deliver` es muy alta.

**Causa.** Sus facturas de venta no tienen marcada la casilla `Also acts as delivery note` y usted no está registrando notas de entrega. Lo mismo ocurre del lado de las compras: `Qty to receive` es muy alta porque las facturas de compra no tienen marcada la casilla `Also acts as goods receipt`.

**Solución.**

1. Para el futuro, marque la casilla en `Form Defaults`, en las pestañas `Sales Invoices` y `Purchase Invoices`.
2. Para las facturas existentes, use `Batch Update` en esas pestañas para marcar la casilla en todas a la vez. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## El costo de ventas es cero, o la ganancia parece demasiado alta

**Síntoma.** La cuenta `Inventory - cost` está en cero o es demasiado baja. El informe `Inventory Profit Margin` muestra un margen cercano al 100%.

**Causa.** Los artículos no tienen costo unitario, o los costos unitarios están desactualizados.

**Solución.** Ejecute `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` y, después, `Apply Changes`. Consulte [Costeo del inventario](/inventory/costing/).

## La cantidad adquirida o la cantidad disponible es negativa

**Síntoma.** Una cantidad está por debajo de cero y se muestra en rojo.

**Causa.** Según sus registros, usted vendió o entregó más de lo que compró o recibió. Manager lo permite porque, en la práctica, la venta se registra a menudo antes que la compra. Motivos habituales:

| Motivo | Solución |
|---|---|
| La compra todavía no se ha registrado | Regístrela |
| La compra tiene una fecha posterior a la venta | Corrija la fecha |
| La compra se registró en otro artículo | Edite la compra y elija el artículo correcto |
| Una venta se registró dos veces | Elimine el duplicado |
| Había existencias antes de que empezara a usar Manager | Registre un saldo inicial para el artículo |
| Las unidades no coinciden: se compró por cajas y se vendió por unidades | Use siempre la misma unidad, o convierta con una orden de producción |

Haga clic en la cantidad para ver las transacciones en orden de fecha y encontrar dónde pasó a ser negativa por primera vez.

::: note Ventas al contado de bienes que todavía no tiene
Un recibo siempre retira los bienes del estante de inmediato. Si cobra algo que está agotado, el artículo queda en negativo y no aparece nada en `Qty to deliver` que le recuerde que el cliente sigue esperando. Lleve su propia nota de lo que debe entregar. O bien registre la venta como una factura de venta sin `Also acts as delivery note`, y un recibo aplicado a esa factura: los bienes aparecen entonces en `Qty to deliver` hasta que usted los entregue.
:::

## Un saldo en Liquidación negativa de inventario

**Síntoma.** Una cuenta llamada `Negative inventory clearing` muestra un saldo en la pestaña `Summary`.

**Qué es.** Cuando la cantidad adquirida de un artículo es cero o negativa, no hay nada en el estante que `Inventory on hand` pueda valorar. Cualquier importe de costo que siga asociado al artículo se muestra en `Negative inventory clearing`, de modo que `Inventory on hand` solo muestre siempre el valor de las existencias que realmente le pertenecen.

Un saldo en esa cuenta significa: estos artículos tienen una cantidad de cero o menos, y sus costos no se han regularizado.

**Solución.**

1. Haga clic en el saldo. Manager enumera los artículos afectados.
2. Resuelva la causa: normalmente una compra que falta o que tiene fecha tardía, como en la tabla anterior.
3. Haga clic en `Recalculate` para ejecutar `Inventory Cost Correction`.

Cuando el artículo vuelve a tener existencias y sus costos se recalculan, el saldo desaparece por sí solo.

Si queda un importe pequeño de un artículo que usted ya no maneja, la misma pantalla tiene un botón `New Journal Entry`. Prepara un asiento que traslada los saldos seleccionados a `Inventory - cost`.

## El costo total de la pestaña Artículos de inventario no coincide con el estado de situación financiera

**Revise.**

- `Negative inventory clearing`: los importes que están allí no están en `Inventory on hand`.
- Cuentas de control personalizadas: los artículos asignados a otra cuenta de control están en otra línea del estado de situación financiera.
- Fechas: la pestaña muestra la situación de hoy; su estado de situación financiera puede ser de otra fecha.

`Reports` → `Inventory Value Summary` concilia el valor inicial, los movimientos y el valor final de cada artículo.

## El costo promedio de un artículo parece incorrecto

Haga clic en la cifra de `Total cost` o de `Qty owned` del artículo para ver todas las transacciones con su importe.

| Lo que ve | Significado |
|---|---|
| Una compra con cantidad y sin importe, o con importe y sin cantidad | Una línea mal registrada. Edite el documento |
| Una compra en moneda extranjera con un valor extraño | El tipo de cambio de esa factura es incorrecto |
| Una factura de compra con precios con impuesto incluido y sin código de impuesto | El impuesto se ha incluido en el costo |
| Ventas costeadas a costos unitarios muy distintos en fechas cercanas | Los costos unitarios se escribieron a mano, o hay una corrección pendiente. Ejecute `Inventory Cost Correction` |

## Cambié una compra antigua y el costo de ventas no cambió

Los costos unitarios solo se actualizan cuando usted ejecuta `Inventory Cost Correction`. Ejecútela.

Si el período está bloqueado, sus costos unitarios no se modificarán. Consulte [Fecha de bloqueo](/accountants/lock-date/).

## No puedo eliminar un artículo de inventario

Se usa en al menos un documento. Manager los enumera. En su lugar, marque `Inactive` en el artículo: desaparece de las listas y su historial se conserva.
