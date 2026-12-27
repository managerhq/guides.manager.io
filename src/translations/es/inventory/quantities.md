---
title: "Las cantidades que Manager controla"
description: "Cantidad disponible, Cantidad adquirida, Cantidad a entregar, Cantidad a facturar, Cantidad a recibir, Cantidad reservada y las demás. Qué significa cada una, qué la modifica y un simulador para probarlo."
navTitle: "Tipos de cantidad"
sourceHash: "41f0388ef16c"
---
La mayoría de los sistemas de inventario guardan un solo número por artículo: cuántas unidades hay. Manager guarda varios, porque la pregunta «¿cuántas tenemos?» tiene más de una respuesta correcta.

Suponga que ayer facturó 10 sillas a un cliente y que las sillas siguen en su almacén esperando a la empresa de mensajería. ¿Cuántas sillas tiene? Hay diez allí. Ninguna es suya. Manager muestra ambos hechos.

## Dos preguntas

**¿De quién es?** La propiedad cambia con las **facturas**. Una factura de compra hace que los bienes sean suyos. Una factura de venta hace que sean del cliente. La propiedad es lo que importa para sus cuentas: el valor de las existencias en su estado de situación financiera es el valor de lo que le pertenece.

**¿Dónde está?** La ubicación cambia con los **recibos de bienes y las notas de entrega**. Un recibo de bienes pone los bienes en su estante. Una nota de entrega los retira. Estos documentos no llevan importes y nunca afectan a sus cuentas.

La diferencia entre las dos preguntas da otros dos números: los bienes que le pertenecen y que aún no han llegado, y los bienes que están en su estante y que ya no son suyos.

La diferencia también puede darse en el otro sentido, cuando los bienes se mueven antes que la factura: los bienes que están en su estante y que todavía no son suyos, y los bienes que ya salieron pero que siguen siendo suyos. Eso da otros dos.

## Las columnas de cantidades

En la pestaña `Inventory Items`, haga clic en `Edit columns` para mostrarlas.

| Columna | Significado | Cómo se calcula |
|---|---|---|
| `Qty on hand` | Lo que está físicamente en su poder | Bienes recibidos menos bienes entregados |
| `Qty to receive` | Ya se lo facturaron, pero los bienes no han llegado | Facturas de compra menos recibos de bienes |
| `Qty awaiting invoice` | Los bienes ya llegaron, pero el proveedor no se los ha facturado | Recibos de bienes menos facturas de compra |
| `Qty to deliver` | Usted ya facturó, pero no ha entregado los bienes | Facturas de venta menos notas de entrega |
| `Qty to invoice` | Usted ya entregó los bienes, pero no ha facturado | Notas de entrega menos facturas de venta |
| `Qty owned` | Lo que le pertenece | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Lo prometido en órdenes de venta que aún no se han facturado ni entregado | De las órdenes de venta |
| `Qty available` | Lo que todavía podría prometer a un cliente nuevo | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Lo incluido en órdenes de compra que aún no se han facturado ni recibido | De las órdenes de compra |
| `Qty to be available` | Lo que podrá vender cuando haya llegado todo lo que está en camino | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | El nivel de existencias que quiere mantener | El punto de reorden fijado en el artículo |
| `Qty to order` | Cuántas unidades comprar para volver al nivel deseado | `Qty desired` − `Qty to be available`, cuando el resultado es mayor que cero |

`Qty to deliver` y `Qty to invoice` son las dos caras de un mismo saldo, que se lleva para cada cliente: facturas de venta menos notas de entrega. Cuando a un cliente se le ha facturado más de lo que usted le ha entregado, la diferencia es `Qty to deliver`. Cuando usted ha entregado más de lo que ha facturado, es `Qty to invoice`. Un cliente nunca tiene las dos para el mismo artículo.

`Qty to receive` y `Qty awaiting invoice` funcionan de la misma manera para cada proveedor.

Como el saldo se lleva para cada cliente y para cada proveedor, uno no compensa a otro. Si usted debe 10 sillas a un cliente y ha entregado 4 sillas a otro sin facturar, el artículo muestra 10 en `Qty to deliver` y 4 en `Qty to invoice`.

La que conviene recordar, cuando la factura siempre llega primero:

**Cantidad adquirida = Cantidad disponible + Cantidad a recibir − Cantidad a entregar**

La versión completa, para cuando los bienes también se mueven antes que la factura:

**Cantidad adquirida = Cantidad disponible + Cantidad a recibir − Cantidad pendiente de factura − Cantidad a entregar + Cantidad a facturar**

## Pruébelo

Registre documentos para un artículo y observe los números.

El ejemplo empieza con los cuatro documentos y las cuatro cantidades que más importan. Haga clic en una factura de compra, un recibo de bienes, una factura de venta y una nota de entrega, y después pruébelos en otro orden: entregue antes de facturar, o reciba los bienes antes de que el proveedor se los facture. `Qty to invoice` y `Qty awaiting invoice` aparecen en el ejemplo la primera vez que los necesita.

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

### Cuando los bienes se mueven antes que la factura

La tabla anterior supone que la factura llega primero. Cuando los bienes se mueven primero, cambia la otra cantidad del par:

| Documento | Qué cambia |
|---|---|
| Nota de entrega por bienes aún no facturados | `Qty to invoice` +q, y `Qty to deliver` no cambia |
| Factura de venta por bienes ya entregados | `Qty to invoice` −q, y `Qty to deliver` no cambia |
| Recibo de bienes por bienes aún no facturados | `Qty awaiting invoice` +q, y `Qty to receive` no cambia |
| Factura de compra por bienes ya recibidos | `Qty awaiting invoice` −q, y `Qty to receive` no cambia |

Las cantidades adquirida y disponible cambian como en la tabla anterior.

Manager empareja las facturas y los movimientos por cliente y artículo, o por proveedor y artículo, no documento por documento. La factura de venta no tiene que mencionar la nota de entrega, y ninguna de las dos tiene que estar vinculada a una orden de venta.

Un documento puede hacer parte de cada cosa. Si a un cliente se le han facturado 6 sillas que siguen en su poder y usted entrega 10, `Qty to deliver` baja en 6 y `Qty to invoice` sube en 4.

### Cómo se liberan las órdenes

Una línea de una orden deja de contar como reservada, o como en pedido, en cuanto se factura **o** se entrega, lo que ocurra primero. A partir de entonces, la cantidad se controla para el cliente o el proveedor, no para la orden, o simplemente desaparece:

| Qué ocurrió primero | Adónde va la cantidad |
|---|---|
| Factura de venta | `Qty to deliver`, hasta que usted entregue |
| Nota de entrega | `Qty to invoice`, hasta que usted facture |
| Factura de compra | `Qty to receive`, hasta que lleguen los bienes |
| Recibo de bienes | `Qty awaiting invoice`, hasta que el proveedor le facture |

Por eso basta con cualquiera de las dos para terminar con la orden. Sea cual sea la mitad que falte, hay una cantidad que se la sigue recordando.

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

La misma venta, pero con los bienes saliendo primero. Los pasos 1 a 4 son como arriba.

| Paso | Documento | Disponible | A entregar | A facturar | Adquirida | Reservada |
|---|---|--:|--:|--:|--:|--:|
| 4 | Orden de venta por 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nota de entrega por 8, vinculada a la orden | 12 | 0 | 8 | 20 | 0 |
| 6 | Factura de venta por 8 | 12 | 0 | 0 | 12 | 0 |

Después del paso 5 las sillas ya salieron, la orden ya no reserva nada y usted sigue siendo dueño de 20: las ocho que están en `Qty to invoice` son suyas hasta que las facture.

## Ver el detalle

Cada cantidad es un enlace.

| Haga clic en | Para ver |
|---|---|
| `Qty on hand` | La cantidad en cada ubicación de inventario y, después, las transacciones |
| `Qty owned` | Todas las transacciones del artículo, con un saldo acumulado |
| `Qty to deliver` | Qué clientes están esperando |
| `Qty to invoice` | Qué clientes tienen bienes que usted no ha facturado |
| `Qty to receive` | Qué proveedores aún no han entregado |
| `Qty awaiting invoice` | Qué proveedores aún no le han facturado |
| `Qty reserved` | Las órdenes de venta |
| `Qty on order` | Las órdenes de compra |

## Reabastecimiento

Marque `Reorder point` en un artículo e indique el valor de `Qty desired`. Añada la columna `Qty to order` a la lista. Ordene por ella y tendrá una lista de compras que ya tiene en cuenta las existencias en camino y las ya prometidas.

## Por qué funciona así

Hay tres decisiones en la forma en que Manager cuenta cuyas razones conviene conocer.

### A una orden le basta una de las dos

Puede parecer que una orden debería seguir abierta hasta que esté facturada y también entregada. Manager la suelta después de la primera de las dos, por estas razones:

- **No todo el mundo usa los dos documentos.** Si usted marca `Also acts as delivery note`, o no lleva ningún control de las entregas, una regla que esperara a los dos dejaría todas las órdenes abiertas para siempre.
- **Solo un documento tiene que estar vinculado a la orden.** La segunda mitad se encuentra por cliente y artículo, así que se cuenta aunque nadie haya elegido la orden en ella.
- **No se pierde nada.** La mitad que falta no se olvida, se traslada: a `Qty to deliver` o `Qty to invoice` en una venta, a `Qty to receive` o `Qty awaiting invoice` en una compra. Esas cifras permanecen hasta que se registra el segundo documento.

Así que una orden responde a una sola pregunta: ¿queda en ella algo sobre lo que nadie haya actuado todavía? Lo que usted aún le debe a un cliente, o lo que un cliente aún le debe a usted, es una pregunta sobre el cliente, y ahí es donde Manager la responde.

### Las facturas y las entregas se emparejan por artículo, no una por una

Diez sillas del mismo tipo son intercambiables. Si usted entregó 10 a un cliente en tres viajes y se las factura de una vez a fin de mes, no importa qué línea de la factura cubre qué viaje: 10 entregadas y 10 facturadas no dejan nada pendiente.

Por eso una factura de venta no tiene que mencionar sus notas de entrega, y por eso facturar de una vez muchas entregas pequeñas funciona sin pasos adicionales.

### Cada cliente y cada proveedor se cuenta por separado

Los bienes que usted debe a un cliente no quedan cubiertos por los bienes que entregó a otro. Si los dos se sumaran, 10 sillas que aún se deben a un cliente y 10 entregadas sin factura a otro aparecerían como nada por hacer, cuando hay dos cosas por hacer. Lo mismo vale para los proveedores.

## Una cantidad disponible negativa

Manager permite que `Qty on hand` baje de cero y la muestra en rojo. Significa que, según lo que usted ha registrado, ha salido más de lo que ha llegado. Causas habituales: un recibo de bienes que no se registró, una compra registrada después de la venta, o una factura de compra sin `Also acts as goods receipt`. Consulte [Problemas de inventario](/inventory/troubleshooting/).
