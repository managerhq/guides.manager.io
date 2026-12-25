---
title: "Presupuestos de compra, pedidos de compra y entradas de materiales"
navTitle: "Pedidos y entradas de materiales"
description: "Pide precios a los proveedores, haz pedidos y registra la llegada de la mercancía por separado de la factura."
sourceHash: "a1ae255f2e3c"
---
Estos tres documentos rodean a la factura de compra. Ninguno de ellos afecta a tus cuentas.

| Documento | Qué dice | Afecta a las cuentas | Afecta a las cantidades de existencias |
|---|---|---|---|
| Presupuesto de compra | «¿Cuánto costaría esto?» o «Esto es lo que ha ofrecido el proveedor» | No | No |
| Pedido de compra | «Pedimos esto» | No | `Qty on order` |
| Factura de compra | «Le debemos al proveedor» | Sí | Sí |
| Entrada de materiales | «La mercancía ha llegado» | No | Sí |

Usa solo lo que necesites. Una empresa que compra en el mostrador no necesita ninguno.

## La cadena

Cada uno se puede copiar al siguiente con `Copy to`:

1. Presupuesto de compra → `New Purchase Order`
2. Pedido de compra → `New Goods Receipt` cuando llega la mercancía
3. Pedido de compra → `New Purchase Invoice` cuando llega la factura

El documento nuevo queda vinculado a aquel del que procede.

`Copy to` también sirve para pasar de ventas a compras. Si solo compras la mercancía cuando un cliente ya la ha pedido, abre el presupuesto de ventas, el pedido de venta o la factura de venta y usa `Copy to` → `New Purchase Order`. Las líneas se copian y tú eliges el proveedor. Cuando las líneas corresponden a varios proveedores, copia una vez por cada uno y elimina las líneas que no correspondan.

## Presupuestos de compra

Activa `Purchase Quotes`. Úsalos para registrar ofertas de proveedores o para enviar una solicitud.

Marca `Request for quotation` para generar un documento que enumera lo que quieres, sin precios, y enviarlo a los proveedores.

Cuando el proveedor responda, puedes editar la solicitud, desmarcar `Request for quotation` y rellenar sus precios, o bien dejar la solicitud como está e introducir su oferta como un segundo presupuesto de compra. De la segunda forma queda constancia de las dos cosas.

| Estado | Cuándo |
|---|---|
| `Active` | Abierto |
| `Accepted` | Se ha creado a partir de él un pedido de compra o una factura de compra |
| `Cancelled` | Has marcado `Cancelled` |

## Pedidos de compra

Activa `Purchase Orders`. Haz clic en `New Purchase Order`, introduce el proveedor y las líneas, y envíalo al proveedor con `Email`, `PDF` o `Print`. En algunos botones y campos Manager llama a este mismo documento «orden de compra».

| Columna | Significado |
|---|---|
| `Order Amount` | El valor del pedido |
| `Invoice Amount` | El total de las facturas de compra vinculadas a él |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty on order` | Para artículos de existencias: lo que todavía está por llegar |
| `Delivery Status` | `Pending` mientras `Qty on order` no sea cero; después, `Delivered` |

Un pedido de compra de artículos de existencias aumenta la `Qty on order` de esos artículos, lo que te avisa de que hay mercancía en camino antes de que vuelvas a pedir por error.

Las líneas de un pedido de compra pueden llevar un `Project`. La pestaña [Proyectos](/accountants/divisions-and-projects/) muestra los pedidos de compra sin facturar como costes comprometidos.

Marca `Cancelled` en un pedido que no se vaya a servir.

## Entradas de materiales

Una entrada de materiales registra que la mercancía ha llegado físicamente. Lleva cantidades y no lleva precios.

### ¿Necesito entradas de materiales?

| Tu situación | ¿Usar entradas de materiales? |
|---|---|
| No tienes existencias | No |
| La mercancía y la factura llegan juntas, o casi | No. Marca `Also acts as goods receipt` en las facturas de compra |
| La mercancía llega antes o después de la factura, y necesitas saber qué no ha llegado | Sí |
| Tienes varias ubicaciones y necesitas registrar adónde fue la mercancía | Sí |

::: warning Si compras artículos de existencias, elige una de las dos opciones
Una factura de compra de artículos de existencias hace que la mercancía sea tuya en Manager, pero no la coloca en tu estantería. Espera en `Qty to receive` hasta que se introduce una entrada de materiales o se marca `Also acts as goods receipt` en la factura.

Si no quieres usar entradas de materiales, marca `Also acts as goods receipt` en `Form Defaults` para las facturas de compra.
:::

### Crear una entrada de materiales

Activa `Goods Receipts`. Copia desde el pedido de compra o la factura, o haz clic en `New Goods Receipt`.

| Campo | Qué introducir |
|---|---|
| `Date` | Cuándo llegó la mercancía |
| `Reference` | Tu número, o el número del albarán del proveedor |
| `From` | El proveedor |
| `To` | La ubicación de existencias en la que entró la mercancía |
| Vínculos con el pedido y la factura | El pedido de compra y la factura de compra |
| Líneas | `Item`, `Qty` |

Aumenta `Qty on hand` y reduce `Qty to receive`. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## Entregas incompletas

El proveedor envía 80 de las 100 unidades pedidas.

1. Entrada de materiales por 80. `Qty on hand` sube en 80.
2. Si factura las 100, `Qty to receive` muestra 20 hasta que llega el resto.
3. Si factura solo 80, el pedido muestra `Partially Invoiced` y `Qty on order` muestra 20.
