---
title: "Notas de entrega"
description: "Registre la salida de mercancía de sus instalaciones por separado de su facturación."
sourceHash: "e7ca13e9f2eb"
---
Una nota de entrega enumera la mercancía entregada a un cliente. Tiene cantidades y no tiene precios. Acompaña a la mercancía, y el cliente la firma.

En Manager, una nota de entrega solo cambia las cantidades en existencias. Nunca afecta a su contabilidad.

## ¿Necesito notas de entrega?

| Su situación | ¿Usar notas de entrega? |
|---|---|
| Usted vende servicios | No |
| La mercancía sale cuando usted factura, o casi al mismo tiempo | No. En su lugar, marque `Also acts as delivery note` en sus facturas |
| Usted envía antes o después de facturar y necesita saber qué queda por entregar | Sí |
| Usted tiene varios almacenes y necesita registrar de cuál salió la mercancía | Sí |

::: warning Si vende artículos de inventario, elija una de las dos opciones
En Manager, una factura de artículos de inventario no retira por sí sola la mercancía de su estante. Registra que usted le debe mercancía al cliente (`Qty to deliver`). La mercancía sale de `Qty on hand` cuando usted introduce una nota de entrega, o cuando la factura tiene marcada la opción `Also acts as delivery note`.

Si no hace ninguna de las dos cosas, `Qty on hand` nunca baja. Si no quiere notas de entrega, marque `Also acts as delivery note` en `Form Defaults` de las facturas de venta para que esté activada en cada factura nueva.
:::

## Crear una nota de entrega

Active `Delivery Notes`. Lo habitual es partir de la factura o de la orden de venta: ábrala y use `Copy to` → `New Delivery Note`.

| Campo | Qué introducir |
|---|---|
| `Delivery date` | Cuándo salió la mercancía |
| `Reference` | El número de la nota de entrega |
| `From` | La ubicación de inventario de la que salió la mercancía |
| `To` | El cliente |
| `Order number`, `Invoice number` | Vínculos con la orden de venta y la factura de venta |
| `Delivery address` | De la ficha del cliente |
| Líneas | `Item`, `Description`, `Qty` |

Cosas que conviene saber sobre el formulario:

- `Delivery address` se rellena solo si el cliente tiene un valor en `Delivery address` en su ficha. Manager no recurre a la dirección de facturación, así que escriba la dirección si el campo está vacío.
- Una nota de entrega saca mercancía de una sola ubicación de inventario. Si la mercancía sale de dos ubicaciones, hacen falta dos notas de entrega.
- El vínculo con la orden de venta es lo que permite a Manager liberar el valor de `Qty reserved` de la orden y determinar su `Status`. `Copy to` rellena los vínculos por usted. Si escribe una nota de entrega desde cero, elija usted mismo la orden y la factura.
- `Custom title` cambia el nombre del documento, por ejemplo a «Lista de empaque».
- Mercancía que devuelve el cliente: introduzca una nota de entrega con un valor negativo en `Qty` que acompañe a la [nota de crédito](/sales/credit-notes/), salvo que la nota de crédito tenga marcada la opción `Also acts as delivery note`.

## Qué efecto tiene

Para cada artículo de inventario de la nota:

- `Qty on hand` baja.
- `Qty to deliver` baja, si al cliente ya se le ha facturado la mercancía.
- `Qty to invoice` sube, si no se le ha facturado. Vuelve a bajar cuando usted se la factura.

`Qty owned` no cambia: la propiedad pasa al cliente con la factura, no con la entrega. Esto se explica con un ejemplo interactivo en [Las cantidades que Manager controla](/inventory/quantities/).

## Ver qué queda por entregar

- Pestaña `Customers`, columna `Qty to deliver`: haga clic en una cifra para ver los artículos.
- Pestaña `Inventory Items`, columna `Qty to deliver`: haga clic en una cifra para ver los clientes.
- Pestaña `Sales Orders`, columna `Qty reserved`: mercancía de órdenes que no se ha facturado ni entregado.

## Ver qué queda por facturar

La mercancía que usted entregó antes de facturar es fácil de olvidar. Manager la mantiene a la vista:

- Pestaña `Customers`, columna `Qty to invoice`: haga clic en una cifra para ver los artículos.
- Pestaña `Inventory Items`, columna `Qty to invoice`: haga clic en una cifra para ver los clientes.
