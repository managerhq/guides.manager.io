---
title: "Las cantidades que controla Manager"
navTitle: "Tipos de cantidad"
description: "Cantidad disponible, Cant. poseída, Cant. a entregar, Cantidad a facturar, Cant. a recibir, Cantidad reservada y las demás. Qué significa cada una, qué la modifica y un simulador para probarlo."
sourceHash: "41f0388ef16c"
---
La mayoría de los sistemas de almacén guardan un solo número por artículo: cuántas unidades hay. Manager guarda varios, porque la pregunta «¿cuántas tenemos?» tiene más de una respuesta correcta.

Supón que ayer facturaste 10 sillas a un cliente y que las sillas siguen en tu almacén esperando al transportista. ¿Cuántas sillas tienes? Ahí hay diez. Ninguna es tuya. Manager muestra los dos hechos.

## Dos preguntas

**¿De quién es?** La propiedad cambia con las **facturas**. Una factura de compra hace que las mercancías sean tuyas. Una factura de venta hace que sean del cliente. La propiedad es lo que importa a tu contabilidad: el valor de las existencias en tu balance de situación es el valor de lo que es tuyo.

**¿Dónde está?** La ubicación cambia con las **entradas de materiales y los albaranes de entrega**. Una entrada de materiales pone las mercancías en tu estantería. Un albarán de entrega las saca de ella. Estos documentos no llevan dinero y nunca tocan tus cuentas.

La distancia entre las dos preguntas da dos números más: mercancías que son tuyas y aún no han llegado, y mercancías que están en tu estantería y ya no son tuyas.

La distancia también puede ir en el otro sentido, cuando las mercancías se mueven antes que la factura: mercancías que están en tu estantería y todavía no son tuyas, y mercancías que han salido pero siguen siendo tuyas. Eso da dos más.

## Las columnas de cantidades

En la pestaña `Inventory Items`, haz clic en `Edit columns` para mostrarlas. Manager muestra el mismo nombre, «Cantidad disponible», para dos columnas distintas: la cantidad física que está en tu poder y la cantidad que aún puedes prometer. En esta guía la primera lleva la aclaración «(física)» y la segunda, «(para prometer)».

| Columna | Significado | Cómo se calcula |
|---|---|---|
| `Qty on hand` (física) | La cantidad física: lo que está materialmente en tu poder | Mercancías recibidas menos mercancías entregadas |
| `Qty to receive` | Te lo han facturado, pero las mercancías no han llegado | Facturas de compra menos entradas de materiales |
| `Qty awaiting invoice` | Las mercancías han llegado, pero el proveedor no te las ha facturado | Entradas de materiales menos facturas de compra |
| `Qty to deliver` | Lo has facturado, pero no has entregado las mercancías | Facturas de venta menos albaranes de entrega |
| `Qty to invoice` | Has entregado las mercancías, pero no las has facturado | Albaranes de entrega menos facturas de venta |
| `Qty owned` | Lo que te pertenece | `Qty on hand` (física) + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Comprometido en pedidos de venta que aún no se han facturado ni entregado | De los pedidos de venta |
| `Qty available` (para prometer) | Lo que todavía podrías prometer a un cliente nuevo | `Qty on hand` (física) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | En pedidos de compra que aún no se han facturado ni recibido | De los pedidos de compra |
| `Qty to be available` | Lo que podrás vender cuando haya llegado todo lo que está en camino | `Qty available` (para prometer) + `Qty to receive` + `Qty on order` |
| `Qty desired` | El nivel de existencias que quieres mantener | El punto de reorden fijado en el artículo |
| `Qty to order` | Cuántas unidades comprar para volver al nivel deseado | `Qty desired` − `Qty to be available`, cuando el resultado es mayor que cero |

`Qty to deliver` y `Qty to invoice` son las dos caras de un mismo saldo, que se lleva por cada cliente: facturas de venta menos albaranes de entrega. Cuando a un cliente se le ha facturado más de lo que le has entregado, la diferencia es `Qty to deliver`. Cuando le has entregado más de lo que le has facturado, es `Qty to invoice`. Un cliente nunca tiene las dos para el mismo artículo.

`Qty to receive` y `Qty awaiting invoice` funcionan igual por cada proveedor.

Como el saldo se lleva por cada cliente y por cada proveedor, uno no compensa a otro. Si debes 10 sillas a un cliente y has entregado 4 sillas a otro sin facturarlas, el artículo muestra `Qty to deliver` 10 y `Qty to invoice` 4.

La que hay que recordar, cuando la factura siempre va primero:

**Cant. poseída = Cantidad disponible (física) + Cant. a recibir − Cant. a entregar**

La versión completa, para cuando las mercancías también se mueven antes que la factura:

**Cant. poseída = Cantidad disponible (física) + Cant. a recibir − Qty awaiting invoice − Cant. a entregar + Cantidad a facturar**

## Pruébalo

Registra documentos de un artículo y observa los números.

El ejemplo empieza con los cuatro documentos y las cuatro cantidades que más importan. Haz clic en una factura de compra, una entrada de materiales, una factura de venta y un albarán de entrega, y después pruébalos en otro orden: entrega antes de facturar, o recibe mercancías antes de que el proveedor te las facture. `Qty to invoice` y `Qty awaiting invoice` aparecen en el ejemplo la primera vez que las necesitas.

Cuando eso esté claro, usa el botón «+ Añadir» de la parte superior del ejemplo para incorporar facturas que mueven las existencias en un solo paso, después pedidos y después la reposición.

<div data-widget="inventory-qty"></div>

## Qué cambia cada documento

`q` es la cantidad de la línea. Un guion significa que no hay cambio.

| Documento | Poseída | Física | A recibir | A entregar | Reservada | En pedido |
|---|---|---|---|---|---|---|
| Pedido de compra | – | – | – | – | – | +q |
| Factura de compra | +q | – | +q | – | – | −q si está vinculada al pedido |
| Factura de compra con `Also acts as goods receipt` | +q | +q | – | – | – | −q si está vinculada |
| Entrada de materiales | – | +q | −q | – | – | −q si está vinculada y aún no se ha facturado |
| Nota de débito (devolución al proveedor) | −q | – | −q | – | – | – |
| Nota de débito con `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pedido de venta | – | – | – | – | +q | – |
| Factura de venta | −q | – | – | +q | −q si está vinculada al pedido | – |
| Factura de venta con `Also acts as delivery note` | −q | −q | – | – | −q si está vinculada | – |
| Albarán de entrega | – | −q | – | −q | −q si está vinculado y aún no se ha facturado | – |
| Nota de crédito (devolución del cliente) | +q | – | – | −q | – | – |
| Nota de crédito con `Also acts as delivery note` | +q | +q | – | – | – | – |
| Cobro con el artículo en una línea (venta al contado) | −q | −q | – | – | – | – |
| Pago o reclamación de gastos con el artículo (compra al contado) | +q | +q | – | – | – | – |
| Baja de existencias | −q | −q | – | – | – | – |
| Transferencia de existencias | – | −q en una ubicación, +q en otra | – | – | – | – |
| Orden de producción | Artículo acabado +, materiales − | Lo mismo | – | – | – | – |

Las ventas y las compras al contado mueven las mercancías al instante: no hay ninguna fase «a entregar» cuando el cliente sale por la puerta con las mercancías.

### Cuando las mercancías se mueven antes que la factura

La tabla anterior supone que la factura va primero. Cuando las mercancías se mueven primero, cambia la otra cantidad de la pareja:

| Documento | Qué cambia |
|---|---|
| Albarán de entrega de mercancías aún no facturadas | `Qty to invoice` +q, y `Qty to deliver` no cambia |
| Factura de venta de mercancías ya entregadas | `Qty to invoice` −q, y `Qty to deliver` no cambia |
| Entrada de materiales de mercancías aún no facturadas | `Qty awaiting invoice` +q, y `Qty to receive` no cambia |
| Factura de compra de mercancías ya recibidas | `Qty awaiting invoice` −q, y `Qty to receive` no cambia |

La poseída y la física cambian como en la tabla anterior.

Manager casa las facturas y los movimientos por cliente y artículo, o por proveedor y artículo, no documento a documento. La factura de venta no tiene que indicar el albarán de entrega, y ninguno de los dos tiene que estar vinculado a un pedido de venta.

Un documento puede hacer parte de cada cosa. Si a un cliente se le han facturado 6 sillas que siguen en tu poder y le entregas 10, `Qty to deliver` baja en 6 y `Qty to invoice` sube en 4.

### Cómo se liberan los pedidos

Una línea de pedido deja de contar como reservada, o como en pedido, en cuanto se factura **o** se entrega, lo que ocurra primero. A partir de ahí la cantidad se sigue por cliente o por proveedor, no por pedido, o sencillamente desaparece:

| Qué ocurrió primero | Adónde va la cantidad |
|---|---|
| Factura de venta | `Qty to deliver`, hasta que entregues |
| Albarán de entrega | `Qty to invoice`, hasta que factures |
| Factura de compra | `Qty to receive`, hasta que lleguen las mercancías |
| Entrada de materiales | `Qty awaiting invoice`, hasta que el proveedor te facture |

Por eso basta con cualquiera de las dos cosas para terminar con el pedido. Sea cual sea la mitad que falte, hay una cantidad que te la sigue recordando.

Para que esto funcione, la factura o el albarán de entrega tienen que estar vinculados al pedido. Lo están cuando los creas con `Copy to` desde el pedido, o cuando eliges el pedido en su formulario.

## La casilla que lo decide todo

En una factura de venta: `Also acts as delivery note`.
En una factura de compra: `Also acts as goods receipt`.

| | Casilla marcada | Casilla sin marcar |
|---|---|---|
| Factura de venta | Las mercancías salen ya de la `Qty on hand` física | Las mercancías siguen físicamente en tu poder y aparecen en `Qty to deliver` hasta que introduzcas un albarán de entrega |
| Factura de compra | Las mercancías se suman ya a la `Qty on hand` física | Las mercancías aparecen en `Qty to receive` hasta que introduzcas una entrada de materiales |

Es una elección de cada documento, no un ajuste de la empresa ni del artículo. Manager no mira si las pestañas `Delivery Notes` o `Goods Receipts` están activadas.

::: warning El error más frecuente con las existencias
Si nunca marcas la casilla y nunca introduces albaranes de entrega ni entradas de materiales, la `Qty on hand` física se queda donde empezó, mientras que `Qty to deliver` y `Qty to receive` crecen sin límite. La `Qty owned` sigue siendo correcta.

Decide de qué manera trabajas y después fíjalo en `Form Defaults`:

- **Las mercancías se mueven con la factura:** marca las dos casillas en `Form Defaults` de las facturas de venta y de las facturas de compra.
- **Las mercancías se mueven por separado:** deja las casillas sin marcar y usa las pestañas `Delivery Notes` y `Goods Receipts`.
:::

## Ejemplo práctico

Vendes sillas. No tienes nada en existencias.

| Paso | Documento | Física | A recibir | A entregar | Poseída | Reservada | En pedido |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Pedido de compra de 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Factura de compra de 20, vinculada al pedido | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Entrada de materiales de 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pedido de venta de 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Factura de venta de 8, vinculada al pedido | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Albarán de entrega de 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Después del paso 4, la `Qty available` (para prometer) es 12: veinte en la estantería, ocho comprometidas. Después del paso 5 sigue siendo 12: veinte en la estantería, ocho que pertenecen a un cliente.

La misma venta, con las mercancías saliendo primero. Los pasos 1 a 4 son como arriba.

| Paso | Documento | Física | A entregar | A facturar | Poseída | Reservada |
|---|---|--:|--:|--:|--:|--:|
| 4 | Pedido de venta de 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Albarán de entrega de 8, vinculado al pedido | 12 | 0 | 8 | 20 | 0 |
| 6 | Factura de venta de 8 | 12 | 0 | 0 | 12 | 0 |

Después del paso 5 las sillas han salido, el pedido ya no reserva nada y sigues siendo dueño de 20: las ocho de `Qty to invoice` son tuyas hasta que las factures.

## Ver el detalle

Cada cantidad es un enlace.

| Haz clic en | Para ver |
|---|---|
| `Qty on hand` (física) | La cantidad en cada ubicación de existencias y, después, las transacciones |
| `Qty owned` | Todas las transacciones del artículo, con un total acumulado |
| `Qty to deliver` | Qué clientes están esperando |
| `Qty to invoice` | Qué clientes tienen mercancías que no has facturado |
| `Qty to receive` | Qué proveedores tienen entregas pendientes |
| `Qty awaiting invoice` | Qué proveedores aún no te han facturado |
| `Qty reserved` | Los pedidos de venta |
| `Qty on order` | Los pedidos de compra |

## Reposición

Marca `Reorder point` en un artículo e introduce la `Qty desired`. Añade la columna `Qty to order` a la lista. Ordena por ella y tendrás una lista de la compra que ya tiene en cuenta las existencias en camino y las ya comprometidas.

## Por qué funciona así

Hay tres decisiones en la forma de contar de Manager cuyas razones conviene conocer.

### A un pedido le basta una de las dos cosas

Puede parecer que un pedido debería seguir abierto hasta que esté facturado y también entregado. Manager lo suelta después de la primera de las dos cosas, por estas razones:

- **No todo el mundo usa los dos documentos.** Si marcas `Also acts as delivery note`, o si no llevas ningún control de las entregas, una regla que esperase a los dos dejaría todos los pedidos abiertos para siempre.
- **Solo un documento tiene que estar vinculado al pedido.** La segunda mitad se encuentra por cliente y artículo, así que se cuenta aunque nadie haya elegido el pedido en ella.
- **No se pierde nada.** La mitad que falta no se olvida, se traslada: a `Qty to deliver` o a `Qty to invoice` en una venta, a `Qty to receive` o a `Qty awaiting invoice` en una compra. Esas cifras permanecen hasta que se introduce el segundo documento.

Así que un pedido responde a una sola pregunta: ¿queda en él algo sobre lo que nadie ha actuado todavía? Lo que aún debes a un cliente, o lo que un cliente aún te debe, es una pregunta sobre el cliente, y ahí es donde Manager la responde.

### Las facturas y las entregas se casan por artículo, no una a una

Diez sillas del mismo tipo son intercambiables. Si entregaste 10 a un cliente en tres viajes y se las facturas de una vez a final de mes, no importa qué línea de factura cubre qué viaje: 10 entregadas y 10 facturadas no dejan nada pendiente.

Por eso una factura de venta no tiene que indicar sus albaranes de entrega, y por eso facturar en bloque muchas entregas pequeñas funciona sin pasos adicionales.

### Cada cliente y cada proveedor se cuenta por separado

Las mercancías que debes a un cliente no quedan cubiertas por las que entregaste a otro. Si las dos se sumaran, 10 sillas que aún se deben a un cliente y 10 entregadas sin factura a otro aparecerían como si no hubiera nada que hacer, cuando hay dos cosas que hacer. Lo mismo vale para los proveedores.

## Una «Cantidad disponible» física negativa

Manager permite que la `Qty on hand` física baje de cero y la muestra en rojo. Significa que, según lo que has introducido, ha salido más de lo que ha entrado. Causas habituales: una entrada de materiales que no se introdujo, una compra introducida después de la venta, o una factura de compra sin `Also acts as goods receipt`. Consulta [Problemas con las existencias](/inventory/troubleshooting/).
