---
title: "Presupuestos de ventas y pedidos de venta"
navTitle: "Presupuestos y pedidos"
description: "Envía un presupuesto, conviértelo en pedido y luego en factura. Para qué sirve cada documento y qué significa su estado."
sourceHash: "543675053929"
---
Los presupuestos y los pedidos van antes de la factura. Ninguno de los dos afecta a tus cuentas: registran intenciones, no ventas.

| Documento | Qué dice | Afecta a las cuentas | Afecta a las cantidades en existencias |
|---|---|---|---|
| Presupuesto de ventas | «Esto es lo que costaría» | No | No |
| Pedido de venta | «El cliente ha aceptado comprar» | No | Reserva existencias |
| Factura de venta | «El cliente nos debe» | Sí | Sí |
| Albarán de entrega | «La mercancía se ha entregado» | No | Sí |

Usa solo los que necesites. Muchas empresas van directamente a la factura.

## La cadena

Cada documento se puede convertir en el siguiente con `Copy to` en su pantalla de vista. Manager copia el cliente y las líneas, y vincula el documento nuevo al anterior.

1. Crea un presupuesto. Envíalo.
2. El cliente acepta: abre el presupuesto, `Copy to` → `New Sales Order`.
3. Ya puedes facturar: abre el pedido, `Copy to` → `New Sales Invoice`.
4. Haces el envío: abre la factura o el pedido, `Copy to` → `New Delivery Note`.

Las fechas y los números de referencia no se copian, así que cada documento recibe los suyos. También puedes saltarte pasos: un presupuesto se puede copiar directamente a una factura.

## Presupuestos de ventas

Activa `Sales Quotes`. Haz clic en `New Sales Quote`.

El formulario es como el de una factura, con estas diferencias:

| Campo | Significado |
|---|---|
| `Valid for` … `Days` | Cuánto tiempo se mantiene la oferta. Pasado ese plazo, el presupuesto aparece como caducado |
| `Cancelled` | Márcalo para señalar un presupuesto que el cliente rechazó o que tú retiraste |
| `Hide total amount` | Para presupuestos que indican precios por unidad sin un total general |

Usos que van más allá de una simple oferta de precio:

- **Un presupuesto para alguien que todavía no es cliente.** Deja `Customer` vacío y escribe el nombre y la dirección en `Billing address`. Se imprimen en el lugar habitual. Si el presupuesto acaba en una venta, crea entonces el cliente. Hasta que lo hagas, el nombre no se traslada cuando copias el presupuesto a un pedido o a una factura.
- **Varias opciones para elegir.** Pon cada opción en su propia línea y marca `Hide total amount`, para que el presupuesto no sume alternativas de las que el cliente solo elegirá una.
- **Una factura proforma, una propuesta o una lista de precios.** Marca `Custom title` y escribe el nombre que debe llevar el documento.
- **Precios actualizados para un pedido que se repite.** Abre la factura anterior y usa `Copy to` → `New Sales Quote`.

### Estado del presupuesto

El estado lo calcula Manager. Tú no lo fijas.

| Estado | Cuándo |
|---|---|
| `Active` | El presupuesto está abierto y dentro de su plazo de validez |
| `Accepted` | Se ha creado un pedido de venta o una factura de venta a partir de él |
| `Expired` | El plazo de validez ha pasado sin pedido ni factura |
| `Cancelled` | Has marcado `Cancelled` |

Un presupuesto solo pasa a `Accepted` a través de su vínculo con un pedido o una factura. `Copy to` crea el vínculo. Si escribes tú mismo el pedido o la factura, elige el presupuesto en su campo `Sales Quote`.

Los presupuestos con estado `Active` y `Expired` son los que esperan una decisión. Mantén la lista fiel a la realidad: cuando un cliente diga que no, marca `Cancelled` en lugar de eliminar el presupuesto, y así conservas constancia de lo que ofreciste.

## Pedidos de venta

Activa `Sales Orders`. Haz clic en `New Sales Order`, o copia desde un presupuesto.

Un pedido de venta registra que el cliente se ha comprometido. Es especialmente útil cuando pasa un tiempo entre el pedido y la factura: mercancía que hay que fabricar o comprar, o entregas por etapas.

### Columnas de los pedidos

| Columna | Significado |
|---|---|
| `Order Amount` | El valor del pedido |
| `Invoice Amount` | El total de las facturas vinculadas a él |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty reserved` | Para artículos de existencias: lo que todavía no se ha facturado ni entregado |
| `Status` | `Pending`, `Completed` o `Cancelled` |

`Status` te dice si el pedido todavía necesita atención:

- `Pending` mientras algún artículo de existencias del pedido no se haya facturado ni entregado.
- `Completed` cuando todos los artículos de existencias del pedido se han facturado o se han entregado, lo que ocurra primero.
- `Cancelled` si has marcado `Cancelled`.

Basta con cualquiera de las dos cosas, porque a partir de ahí Manager sigue la mercancía por cliente, no por pedido. La mercancía facturada pero aún no entregada aparece en `Qty to deliver`. La mercancía entregada pero aún no facturada aparece en `Qty to invoice`. Las dos son columnas de las pestañas `Customers` e `Inventory Items`. Así que un pedido con el estado `Completed` puede tener todavía una entrega o una factura pendiente, y ahí es donde hay que buscarla. Para conocer las razones, consulta [Por qué funciona así](/inventory/quantities/#why-it-works-this-way).

Un pedido sin artículos de existencias pasa a `Completed` cuando sus facturas vinculadas suman el valor de `Order Amount`. Si un pedido tiene artículos de existencias y también otras líneas, `Status` sigue solo a los artículos de existencias, así que comprueba también `Invoice Status`.

Los estados del pedido no dicen nada sobre el cobro: de eso se lleva el control en la factura.

Marca `Cancelled` en un pedido que no vaya a seguir adelante.

### Pedidos y existencias

Un pedido de venta de artículos de existencias los reserva. `Qty reserved` del artículo sube y `Qty available` (la que aún puedes prometer, no la física, aunque Manager da a las dos el mismo nombre) baja, y así ves que la mercancía que hay en la estantería ya está comprometida. Cuando facturas o entregas contra el pedido, la reserva se libera, y la mercancía pasa a `Qty to deliver` o a `Qty to invoice`. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

### Facturar parte de un pedido

Copia el pedido a una factura y quita o reduce las líneas que todavía no vas a facturar. El pedido muestra `Partially Invoiced`. Repite más adelante con el resto. Cada factura debe conservar su vínculo con el pedido: el campo `Sales Order` de la factura.

`Invoice Status` compara importes, no líneas. El pedido pasa a `Invoiced` cuando sus facturas vinculadas suman al menos el valor de `Order Amount`. Si acabas facturando menos de lo que decía el pedido, por ejemplo tras un cambio de precio, el pedido se queda en `Partially Invoiced` hasta que lo edites para que coincida. Una factura escrita desde cero y no vinculada al pedido no se cuenta en absoluto.

### Entregar por etapas

Copia el pedido a un albarán de entrega con lo que envías ahora. Más adelante copia cada albarán de entrega a una factura, o factura el pedido completo al final. Hasta entonces, lo que has entregado aparece en la `Qty to invoice` del cliente.

## Consejos

- Da a los presupuestos, los pedidos y las facturas sus propias series de numeración. Activa `Automatic reference` en `Form Defaults` en cada pestaña.
- Un presupuesto que quieres revisar: usa `Clone`, cambia la copia y marca `Cancelled` en el original.
- Los presupuestos y los pedidos pueden ser recurrentes. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).
