---
title: "Transacciones recurrentes"
description: "Configure facturas de venta y de compra, recibos de nómina y asientos de diario que se repiten, y créelos cada período con unos pocos clics."
sourceHash: "1a0ba54e5fab"
---
Algunas transacciones son iguales todos los meses: el alquiler, una factura de honorarios fijos, un sueldo, la cuota de un préstamo. Una transacción recurrente es una plantilla con un calendario. Cuando una vence, Manager se lo recuerda y crea el documento por usted.

## Qué puede ser recurrente

Cotizaciones de ventas, órdenes de venta, facturas de venta, órdenes de compra, facturas de compra, recibos, pagos, transferencias entre cuentas, recibos de nómina y asientos de diario. Cada tipo está disponible cuando su pestaña está activada.

## Crear una

**A partir de un documento existente** (lo más fácil): abra el documento con `View`, haga clic en `Copy to` y elija `New Recurring Sales Invoice` o la opción equivalente. Manager copia el contenido; usted añade el calendario.

**Desde cero:** vaya a `Settings` → `Recurring Transactions`, elija el tipo y haga clic en el botón `New Recurring …`.

### El calendario

| Campo | Significado |
|---|---|
| Próxima fecha de emisión | Qué fecha debe llevar el próximo documento |
| `Every` | Con qué frecuencia: una cantidad de meses, semanas o días. Para una frecuencia anual, use 12 meses |
| Día del mes | Para calendarios mensuales: el mismo día de cada mes, o el último día |
| Finaliza | `Until further notice`, o en una fecha |

El resto del formulario es igual al del documento normal: cliente o proveedor, líneas, importes, códigos de impuestos. Las facturas de venta recurrentes tienen además el plazo de pago en días.

## Cómo se crean

Las transacciones recurrentes **no se crean en silencio**. Manager espera a que usted confirme, para que nada se registre en sus libros ni se envíe a un cliente sin su conocimiento.

1. Cuando llega la próxima fecha de una plantilla, aparece un contador junto a la pestaña correspondiente, y la pestaña muestra un aviso de que hay transacciones recurrentes pendientes.
2. Haga clic en el aviso para ver la lista de pendientes.
3. Marque las que quiera crear y haga clic en `Batch Create`.

Cada documento:

- lleva la fecha programada,
- recibe el siguiente número de referencia automático y
- es un documento normal a partir de ese momento. Editarlo no cambia la plantilla.

La próxima fecha de la plantilla avanza entonces un intervalo.

::: tip Ponerse al día
Si no ha abierto Manager durante tres meses, una plantilla mensual lleva tres períodos de atraso. Cada `Batch Create` crea un período, así que repítalo hasta que no quede nada pendiente.
:::

## Cambiar o detener

Vaya a `Settings` → `Recurring Transactions`, abra la plantilla y edítela. Los cambios se aplican a los documentos creados a partir de ese momento. Para detenerla, defina una fecha de finalización o elimine la plantilla. Los documentos ya creados no se ven afectados.

Para saltarse un período, por ejemplo cuando un cliente suspende una suscripción durante un mes, edite la plantilla y adelante la próxima fecha de emisión hasta la siguiente fecha en la que sí quiera un documento.

Para cambiar un solo documento, créelo primero y luego edite el documento.

## Cosas que varían un poco

Si el importe cambia cada vez, como en una factura de electricidad, una transacción recurrente le ahorra trabajo de todos modos: créela desde la lista de pendientes y luego edite el importe en el documento.

## Ideas

| Recurrente | Para |
|---|---|
| Factura de venta | Alquiler cobrado a inquilinos, honorarios fijos, suscripciones, contratos de mantenimiento |
| Factura de compra | Alquiler, arrendamientos, cuotas de seguros, suscripciones de software |
| Pago | Cuotas de préstamos, órdenes de pago permanentes |
| Recibo de nómina | Personal con sueldo fijo |
| Asiento de diario | Imputar mes a mes un gasto pagado por anticipado, una provisión mensual de gastos devengados |
| Transferencia entre cuentas | Una transferencia periódica a una cuenta de ahorro o de reserva para impuestos |
