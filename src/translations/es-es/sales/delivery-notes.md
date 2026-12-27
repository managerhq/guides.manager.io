---
title: "Albaranes de entrega"
description: "Registra la mercancía que sale de tus instalaciones por separado de su facturación."
sourceHash: "e7ca13e9f2eb"
---
Un albarán de entrega enumera la mercancía entregada a un cliente. Lleva cantidades, pero no precios. Acompaña a la mercancía, y el cliente lo firma.

En Manager, un albarán de entrega solo cambia las cantidades en existencias. Nunca toca tus cuentas.

## ¿Necesito albaranes de entrega?

| Tu situación | ¿Usar albaranes de entrega? |
|---|---|
| Vendes servicios | No |
| La mercancía sale cuando facturas, o casi al mismo tiempo | No. En su lugar, marca `Also acts as delivery note` en tus facturas |
| Envías antes o después de facturar y necesitas saber qué queda por entregar | Sí |
| Tienes varios almacenes y necesitas registrar de cuál salió la mercancía | Sí |

::: warning Si vendes artículos de existencias, elige una de las dos opciones
En Manager, una factura de artículos de existencias no retira por sí sola la mercancía de tus estanterías. Registra que le debes mercancía al cliente (`Qty to deliver`). La mercancía sale de `Qty on hand` (la cantidad física) cuando introduces un albarán de entrega, o cuando la factura tiene marcada la casilla `Also acts as delivery note`.

Si no haces ninguna de las dos cosas, la `Qty on hand` física no baja nunca. Si no quieres albaranes de entrega, marca `Also acts as delivery note` en `Form Defaults` de las facturas de venta para que quede activada en cada factura nueva.
:::

## Crear un albarán de entrega

Activa `Delivery Notes`. Lo habitual es partir de la factura o del pedido de venta: ábrelo y usa `Copy to` → `New Delivery Note`.

| Campo | Qué introducir |
|---|---|
| `Delivery date` | Cuándo salió la mercancía |
| `Reference` | El número del albarán de entrega |
| `From` | La ubicación de existencias de la que salió la mercancía |
| `To` | El cliente |
| `Order number`, `Invoice number` | Vínculos con el pedido de venta y la factura de venta |
| `Delivery address` | De la ficha del cliente |
| Líneas | `Item`, `Description`, `Qty` |

Cosas que conviene saber sobre el formulario:

- `Delivery address` solo se rellena si el cliente tiene algo en `Delivery address` en su ficha. Manager no recurre a la dirección de facturación, así que escribe la dirección si el campo está vacío.
- Un albarán de entrega saca mercancía de una sola ubicación de existencias. Si la mercancía sale de dos ubicaciones, hacen falta dos albaranes de entrega.
- El vínculo con el pedido de venta es lo que permite a Manager liberar la `Qty reserved` del pedido y calcular su `Status`. `Copy to` rellena los vínculos por ti. Si escribes un albarán de entrega desde cero, elige tú mismo el pedido y la factura.
- `Custom title` cambia el nombre del documento, por ejemplo a «Lista de bultos».
- Mercancía que devuelve el cliente: introduce un albarán de entrega con un valor negativo en `Qty` que acompañe a la [nota de crédito](/sales/credit-notes/), salvo que la nota de crédito tenga marcada la casilla `Also acts as delivery note`.

## Qué efecto tiene

Para cada artículo de existencias del albarán:

- La `Qty on hand` física baja.
- `Qty to deliver` baja, si la mercancía ya se ha facturado al cliente.
- `Qty to invoice` sube, si no se le ha facturado. Vuelve a bajar cuando se la facturas.

`Qty owned` no cambia: la propiedad pasa al cliente con la factura, no con la entrega. Esto se explica con un ejemplo con el que puedes hacer pruebas en [Las cantidades que controla Manager](/inventory/quantities/).

## Ver qué queda por entregar

- Pestaña `Customers`, columna `Qty to deliver`: haz clic en una cifra para ver los artículos.
- Pestaña `Inventory Items`, columna `Qty to deliver`: haz clic en una cifra para ver los clientes.
- Pestaña `Sales Orders`, columna `Qty reserved`: mercancía de pedidos que no se ha facturado ni entregado.

## Ver qué queda por facturar

La mercancía que entregaste antes de facturar se olvida con facilidad. Manager la mantiene a la vista:

- Pestaña `Customers`, columna `Qty to invoice`: haz clic en una cifra para ver los artículos.
- Pestaña `Inventory Items`, columna `Qty to invoice`: haz clic en una cifra para ver los clientes.
