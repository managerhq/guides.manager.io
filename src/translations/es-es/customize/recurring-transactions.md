---
title: "Transacciones recurrentes"
description: "Configura facturas de venta y de compra, recibos de nómina y asientos del diario que se repiten, y créalos cada periodo con unos pocos clics."
sourceHash: "1a0ba54e5fab"
---
Algunas transacciones son iguales todos los meses: el alquiler, una factura de iguala, un sueldo, la cuota de un préstamo. Una transacción recurrente es una plantilla con un calendario. Cuando llega su fecha, Manager te lo recuerda y crea el documento por ti.

## Qué puede ser recurrente

Presupuestos, pedidos de venta, facturas de venta, pedidos de compra, facturas de compra, cobros, pagos, transferencias entre cuentas, recibos de nómina y asientos del diario. Cada uno está disponible una vez activada su pestaña.

## Crear una

**A partir de un documento existente** (lo más fácil): abre el documento con `View`, haz clic en `Copy to` y elige `New Recurring Sales Invoice` o su equivalente. Manager copia el contenido; tú añades el calendario.

**Desde cero:** ve a `Settings` → `Recurring Transactions`, elige la clase y haz clic en el botón `New Recurring …`.

### El calendario

| Campo | Significado |
|---|---|
| Fecha de la próxima emisión | La fecha que debe llevar el próximo documento |
| `Every` | Con qué frecuencia: un número de meses, semanas o días. Si es anual, pon 12 meses |
| Día del mes | En los calendarios mensuales: el mismo día de cada mes, o el último día |
| Finaliza | `Until further notice`, o en una fecha |

El resto del formulario es igual que el del documento normal: cliente o proveedor, líneas, importes, códigos de impuestos. Las facturas de venta recurrentes tienen además el plazo de pago en días.

## Cómo se crean

Las transacciones recurrentes **no se crean sin que te enteres**. Manager espera a que confirmes, para que nada se contabilice en tus libros ni se envíe a un cliente sin tu conocimiento.

1. Cuando llega la próxima fecha de una plantilla, aparece un contador junto a la pestaña correspondiente, y la pestaña muestra un aviso de que hay transacciones recurrentes pendientes.
2. Haz clic en el aviso para ver la lista de pendientes.
3. Marca las que quieras crear y haz clic en `Batch Create`.

Cada documento:

- lleva la fecha que le corresponde según el calendario,
- recibe el siguiente número de referencia automático, y
- es un documento normal a partir de ese momento. Editarlo no cambia la plantilla.

La próxima fecha de la plantilla avanza entonces un intervalo.

::: tip Ponerse al día
Si llevas tres meses sin abrir Manager, una plantilla mensual lleva tres periodos de retraso. Cada `Batch Create` crea un periodo, así que repítelo hasta que no quede nada pendiente.
:::

## Cambiar o detener

Ve a `Settings` → `Recurring Transactions`, abre la plantilla y edítala. Los cambios se aplican a los documentos que se creen a partir de entonces. Para detenerla, pon una fecha de finalización o elimina la plantilla. Los documentos ya creados no se ven afectados.

Para saltarte un periodo, por ejemplo cuando un cliente suspende una suscripción durante un mes, edita la plantilla y adelanta la fecha de la próxima emisión hasta la siguiente fecha en la que sí quieres un documento.

Para cambiar un solo documento, créalo primero y edita después el documento.

## Cosas que varían un poco

Si el importe cambia cada vez, como en una factura de la luz, una transacción recurrente ahorra trabajo igualmente: créala desde la lista de pendientes y edita después el importe en el documento.

## Ideas

| Recurrente | Para |
|---|---|
| Factura de venta | Alquileres cobrados a inquilinos, igualas, suscripciones, contratos de mantenimiento |
| Factura de compra | Alquileres, arrendamientos, cuotas de seguros, suscripciones de software |
| Pago | Cuotas de préstamos, órdenes permanentes |
| Recibo de nómina | Personal con sueldo fijo |
| Asiento del diario | Imputar mes a mes un gasto anticipado, una periodificación mensual |
| Transferencia entre cuentas | Un traspaso periódico a una cuenta de ahorro o de reserva para impuestos |
