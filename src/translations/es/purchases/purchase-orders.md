---
title: "Cotizaciones de compra, órdenes de compra y recibos de bienes"
navTitle: "Órdenes y recibos de bienes"
description: "Pida precios a los proveedores, haga pedidos y registre la llegada de los bienes por separado de la factura."
sourceHash: "5aa6aea78fda"
---
Estos tres documentos acompañan a la factura de compra. Ninguno de ellos afecta a sus cuentas.

| Documento | Lo que dice | Afecta a las cuentas | Afecta a las cantidades en existencia |
|---|---|---|---|
| Cotización de compra | «¿Cuánto costaría esto?» o «Esto es lo que ofreció el proveedor» | No | No |
| Orden de compra | «Pedimos esto» | No | `Qty on order` |
| Factura de compra | «Le debemos al proveedor» | Sí | Sí |
| Recibo de bienes | «Los bienes han llegado» | No | Sí |

Use solo lo que necesite. Una empresa que compra en el mostrador no necesita ninguno.

## La cadena

Cada uno se puede copiar al siguiente con `Copy to`:

1. Cotización de compra → `New Purchase Order`
2. Orden de compra → `New Goods Receipt` cuando llegan los bienes
3. Orden de compra → `New Purchase Invoice` cuando llega la factura

El documento nuevo queda vinculado a aquel del que procede.

`Copy to` también permite pasar de ventas a compras. Si usted compra los bienes solo cuando un cliente ya los ha pedido, abra la cotización de ventas, la orden de venta o la factura de venta y use `Copy to` → `New Purchase Order`. Las líneas se copian y usted elige el proveedor. Cuando las líneas corresponden a varios proveedores, copie una vez por cada uno y elimine las líneas que no correspondan.

## Cotizaciones de compra

Active `Purchase Quotes`. Úselas para registrar las ofertas de los proveedores o para enviar una solicitud.

Marque `Request for quotation` para generar un documento que enumera lo que usted quiere, sin precios, y enviarlo a los proveedores.

Cuando el proveedor responda, puede editar la solicitud, desmarcar `Request for quotation` y rellenar sus precios, o bien dejar la solicitud como está e introducir su oferta como una segunda cotización de compra. De la segunda manera queda constancia de ambas.

| Estado | Cuándo |
|---|---|
| `Active` | Abierta |
| `Accepted` | Se ha creado a partir de ella una orden de compra o una factura de compra |
| `Cancelled` | Usted marcó `Cancelled` |

## Órdenes de compra

Active `Purchase Orders`. Haga clic en `New Purchase Order`, introduzca el proveedor y las líneas, y envíela al proveedor con `Email`, `PDF` o `Print`.

| Columna | Significado |
|---|---|
| `Order Amount` | El valor de la orden |
| `Invoice Amount` | El total de las facturas de compra vinculadas a ella |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty on order` | Para artículos de inventario: lo que aún no se ha facturado ni recibido |
| `Status` | `Pending`, `Completed` o `Cancelled` |

Una orden de compra de artículos de inventario aumenta `Qty on order` de esos artículos, lo que le indica que hay existencias en camino antes de que vuelva a pedir por error.

`Status` le indica si la orden todavía necesita atención:

- `Pending` mientras algún artículo de inventario de la orden no se haya facturado ni recibido.
- `Completed` una vez que cada artículo de inventario de la orden se ha facturado o se ha recibido, lo que ocurra primero.
- `Cancelled` si usted marcó `Cancelled`.

Basta con cualquiera de las dos cosas, porque a partir de entonces Manager controla los bienes para el proveedor, no para la orden. Los bienes facturados pero aún no recibidos aparecen en `Qty to receive`. Los bienes recibidos pero aún no facturados aparecen en `Qty awaiting invoice`. Las dos son columnas de las pestañas `Suppliers` e `Inventory Items`. Así que una orden con el estado `Completed` todavía puede tener bienes o una factura por llegar, y ahí es donde hay que buscarlos. Para conocer las razones, consulte [Por qué funciona así](/inventory/quantities/#why-it-works-this-way).

Una orden sin artículos de inventario pasa a `Completed` una vez que sus facturas vinculadas suman el valor de `Order Amount`. Si una orden tiene artículos de inventario y también otras líneas, `Status` sigue solo a los artículos de inventario, así que revise también `Invoice Status`.

Las líneas de una orden de compra pueden llevar un `Project`. La pestaña [Proyectos](/accountants/divisions-and-projects/) muestra las órdenes de compra sin facturar como costos comprometidos.

Marque `Cancelled` en una orden que no se vaya a cumplir.

## Recibos de bienes

Un recibo de bienes registra que los bienes llegaron físicamente. Tiene cantidades y no tiene precios.

### ¿Necesito recibos de bienes?

| Su situación | ¿Usar recibos de bienes? |
|---|---|
| No mantiene existencias | No |
| Los bienes y la factura llegan juntos, o casi | No. Marque `Also acts as goods receipt` en las facturas de compra |
| Los bienes llegan antes o después de la factura, y usted necesita saber qué no ha llegado | Sí |
| Tiene varias ubicaciones y necesita registrar adónde fueron los bienes | Sí |

::: warning Si compra artículos de inventario, elija una de las dos opciones
Una factura de compra de artículos de inventario hace que los bienes sean suyos en Manager, pero no los pone en su estante. Esperan en `Qty to receive` hasta que se introduce un recibo de bienes o hasta que la factura tiene marcada la opción `Also acts as goods receipt`.

Si no quiere usar recibos de bienes, marque `Also acts as goods receipt` en `Form Defaults` para las facturas de compra.
:::

### Crear un recibo de bienes

Active `Goods Receipts`. Copie desde la orden de compra o la factura, o haga clic en `New Goods Receipt`.

| Campo | Qué introducir |
|---|---|
| `Date` | Cuándo llegaron los bienes |
| `Reference` | Su número, o el número del albarán de entrega del proveedor |
| `From` | El proveedor |
| `To` | La ubicación del inventario a la que fueron los bienes |
| Vínculos con la orden y la factura | La orden de compra y la factura de compra |
| Líneas | `Item`, `Qty` |

Aumenta `Qty on hand`. Si el proveedor ya facturó los bienes, reduce `Qty to receive`. Si no, aumenta `Qty awaiting invoice`, que vuelve a bajar cuando usted introduce la factura de compra. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## Entregas incompletas

El proveedor envía 80 de las 100 unidades pedidas.

1. Recibo de bienes por 80. `Qty on hand` aumenta en 80, y `Qty awaiting invoice` muestra 80 hasta que se introduce la factura.
2. Si factura las 100, `Qty to receive` muestra 20 hasta que llegue el resto.
3. Si factura solo 80, la orden muestra `Partially Invoiced` y `Qty on order` muestra 20.
