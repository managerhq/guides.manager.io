---
title: "Las cantidades que Manager controla"
description: "Cantidad disponible, Cantidad adquirida, Cantidad a entregar, Cantidad a recibir, Cantidad reservada y las demás. Qué significa cada una, qué la modifica y un simulador para probarlo."
navTitle: "Tipos de cantidad"
sourceHash: "7a78d14c9cc2"
---
La mayoría de los sistemas de inventario guardan un solo número por artículo: cuántas unidades hay. Manager guarda varios, porque la pregunta «¿cuántas tenemos?» tiene más de una respuesta correcta.

Suponga que ayer facturó 10 sillas a un cliente y que las sillas siguen en su almacén esperando a la empresa de mensajería. ¿Cuántas sillas tiene? Hay diez allí. Ninguna es suya. Manager muestra ambos hechos.

## Dos preguntas

**¿De quién es?** La propiedad cambia con las **facturas**. Una factura de compra hace que los bienes sean suyos. Una factura de venta hace que sean del cliente. La propiedad es lo que importa para sus cuentas: el valor de las existencias en su estado de situación financiera es el valor de lo que le pertenece.

**¿Dónde está?** La ubicación cambia con los **recibos de bienes y las notas de entrega**. Un recibo de bienes pone los bienes en su estante. Una nota de entrega los retira. Estos documentos no llevan importes y nunca afectan a sus cuentas.

La diferencia entre las dos preguntas da otros dos números: los bienes que le pertenecen y que aún no han llegado, y los bienes que están en su estante y que ya no son suyos.

## Las columnas de cantidades

En la pestaña `Inventory Items`, haga clic en `Edit columns` para mostrarlas.

| Columna | Significado | Cómo se calcula |
|---|---|---|
| `Qty on hand` | Lo que está físicamente en su poder | Bienes recibidos menos bienes entregados |
| `Qty to receive` | Ya se lo facturaron, pero los bienes no han llegado | Facturas de compra menos recibos de bienes |
| `Qty to deliver` | Usted ya facturó, pero no ha entregado los bienes | Facturas de venta menos notas de entrega |
| `Qty owned` | Lo que le pertenece | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Lo prometido en órdenes de venta que aún no se han facturado ni entregado | De las órdenes de venta |
| `Qty available` | Lo que todavía podría prometer a un cliente nuevo | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Lo incluido en órdenes de compra que aún no se han facturado ni recibido | De las órdenes de compra |
| `Qty to be available` | Lo que podrá vender cuando haya llegado todo lo que está en camino | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | El nivel de existencias que quiere mantener | El punto de reorden fijado en el artículo |
| `Qty to order` | Cuántas unidades comprar para volver al nivel deseado | `Qty desired` − `Qty to be available`, cuando el resultado es mayor que cero |

La que conviene recordar:

**Cantidad adquirida = Cantidad disponible + Cantidad a recibir − Cantidad a entregar**

## Pruébelo

Registre documentos para un artículo y observe los números.

El ejemplo empieza con los cuatro documentos y las cuatro cantidades que más importan. Haga clic en una factura de compra, un recibo de bienes, una factura de venta y una nota de entrega, y después pruébelos en otro orden: entregue antes de facturar, o facture antes de que lleguen los bienes.

Cuando eso esté claro, use el botón «+ Añadir» de la parte superior del ejemplo para incorporar facturas que mueven las existencias en un solo paso, después las órdenes y después el reabastecimiento.

<div data-widget="inventory-qty"></div>

## Qué cambia cada documento

`q` es la cantidad de la línea. Un guion significa que no hay cambio.

| Documento | Adquirida | Disponible | A recibir | A entregar | Reservada | En pedido |
|---|---|---|---|---|---|---|
| Orden de compra | – | – | – | – | – | +q |
| Factura de compra | +q | – | +q | – | – | −q si está vinculada a la orden |
| Factura de compra con `Also acts as goods receipt` | +q | +q | – | – | – | −q si está vinculada |
| Recibo de bienes | – | +q | −q | – | – | −q si está vinculado y aún no se ha facturado |
| Nota de débito (devolución al proveedor) | −q | – | −q | – | – | – |
| Nota de débito con `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Orden de venta | – | – | – | – | +q | – |
| Factura de venta | −q | – | – | +q | −q si está vinculada a la orden | – |
| Factura de venta con `Also acts as delivery note` | −q | −q | – | – | −q si está vinculada | – |
| Nota de entrega | – | −q | – | −q | −q si está vinculada y aún no se ha facturado | – |
| Nota de crédito (devolución del cliente) | +q | – | – | −q | – | – |
| Nota de crédito con `Also acts as delivery note` | +q | +q | – | – | – | – |
| Recibo con el artículo en una línea (venta al contado) | −q | −q | – | – | – | – |
| Pago o rendición de gastos con el artículo (compra al contado) | +q | +q | – | – | – | – |
| Baja de inventario | −q | −q | – | – | – | – |
| Transferencia de inventario | – | −q en una ubicación, +q en otra | – | – | – | – |
| Orden de producción | Artículo terminado +, materiales − | Lo mismo | – | – | – | – |

Las ventas y las compras al contado mueven los bienes de inmediato: no hay una etapa «a entregar» cuando el cliente sale con los bienes en la mano.

### Cómo se liberan las órdenes

Una línea de una orden deja de contar como reservada, o como en pedido, en cuanto se factura **o** se entrega, lo que ocurra primero. A partir de entonces, la cantidad se controla en `Qty to deliver` o en `Qty to receive`, o simplemente desaparece.

Para que esto funcione, la factura o la nota de entrega debe estar vinculada a la orden. Lo está cuando usted la crea con `Copy to` desde la orden, o cuando elige la orden en su formulario.

## La casilla que lo decide todo

En una factura de venta: `Also acts as delivery note`.
En una factura de compra: `Also acts as goods receipt`.

| | Casilla marcada | Casilla sin marcar |
|---|---|---|
| Factura de venta | Los bienes salen de `Qty on hand` ahora | Los bienes siguen en su poder y aparecen en `Qty to deliver` hasta que registre una nota de entrega |
| Factura de compra | Los bienes se suman a `Qty on hand` ahora | Los bienes aparecen en `Qty to receive` hasta que registre un recibo de bienes |

Es una elección que se hace en cada documento, no una configuración de la empresa ni del artículo. Manager no tiene en cuenta si las pestañas `Delivery Notes` o `Goods Receipts` están activadas.

::: warning El error de inventario más frecuente
Si nunca marca la casilla y nunca registra notas de entrega ni recibos de bienes, `Qty on hand` se queda donde empezó, mientras que `Qty to deliver` y `Qty to receive` crecen sin límite. `Qty owned` sigue siendo correcta.

Decida de qué manera trabaja y después configúrelo en `Form Defaults`:

- **Los bienes se mueven con la factura:** marque ambas casillas en `Form Defaults` de las facturas de venta y de las facturas de compra.
- **Los bienes se mueven por separado:** deje las casillas sin marcar y use las pestañas `Delivery Notes` y `Goods Receipts`.
:::

## Ejemplo práctico

Usted vende sillas. No tiene nada en existencia.

| Paso | Documento | Disponible | A recibir | A entregar | Adquirida | Reservada | En pedido |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Orden de compra por 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Factura de compra por 20, vinculada a la orden | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Recibo de bienes por 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Orden de venta por 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Factura de venta por 8, vinculada a la orden | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nota de entrega por 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Después del paso 4, `Qty available` es 12: veinte en el estante, ocho prometidas. Después del paso 5 sigue siendo 12: veinte en el estante, ocho que pertenecen a un cliente.

## Ver el detalle

Cada cantidad es un enlace.

| Haga clic en | Para ver |
|---|---|
| `Qty on hand` | La cantidad en cada ubicación de inventario y, después, las transacciones |
| `Qty owned` | Todas las transacciones del artículo, con un saldo acumulado |
| `Qty to deliver` | Qué clientes están esperando |
| `Qty to receive` | Qué proveedores aún no han entregado |
| `Qty reserved` | Las órdenes de venta |
| `Qty on order` | Las órdenes de compra |

## Reabastecimiento

Marque `Reorder point` en un artículo e indique el valor de `Qty desired`. Añada la columna `Qty to order` a la lista. Ordene por ella y tendrá una lista de compras que ya tiene en cuenta las existencias en camino y las ya prometidas.

## Una cantidad disponible negativa

Manager permite que `Qty on hand` baje de cero y la muestra en rojo. Significa que, según lo que usted ha registrado, ha salido más de lo que ha llegado. Causas habituales: un recibo de bienes que no se registró, una compra registrada después de la venta, o una factura de compra sin `Also acts as goods receipt`. Consulte [Problemas de inventario](/inventory/troubleshooting/).
