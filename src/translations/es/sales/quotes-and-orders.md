---
title: "Cotizaciones de ventas y órdenes de venta"
navTitle: "Cotizaciones y órdenes"
description: "Envíe una cotización, conviértala en una orden y luego en una factura. Para qué sirve cada documento y qué significa su estado."
sourceHash: "543675053929"
---
Las cotizaciones y las órdenes van antes de la factura. Ninguna afecta a su contabilidad: registran intenciones, no ventas.

| Documento | Dice | Afecta a la contabilidad | Afecta a las cantidades en existencias |
|---|---|---|---|
| Cotización de ventas | «Esto es lo que costaría» | No | No |
| Orden de venta | «El cliente ha aceptado comprar» | No | Reserva existencias |
| Factura de venta | «El cliente nos debe» | Sí | Sí |
| Nota de entrega | «La mercancía se ha entregado» | No | Sí |

Use solo los que necesite. Muchas empresas van directamente a la factura.

## La cadena

Cada documento puede convertirse en el siguiente con `Copy to` en su pantalla de vista. Manager copia el cliente y las líneas, y vincula el documento nuevo con el anterior.

1. Cree una cotización. Envíela.
2. El cliente acepta: abra la cotización, `Copy to` → `New Sales Order`.
3. Usted está listo para facturar: abra la orden, `Copy to` → `New Sales Invoice`.
4. Usted envía la mercancía: abra la factura o la orden, `Copy to` → `New Delivery Note`.

Las fechas y los números de referencia no se copian, así que cada documento recibe los suyos. También puede saltarse pasos: una cotización puede copiarse directamente a una factura.

## Cotizaciones de ventas

Active `Sales Quotes`. Haga clic en `New Sales Quote`.

El formulario es como el de una factura, con estas diferencias:

| Campo | Significado |
|---|---|
| `Valid for` … `Days` | Cuánto tiempo se mantiene la oferta. Pasado ese plazo, la cotización aparece como caducada |
| `Cancelled` | Márquelo para señalar una cotización que el cliente rechazó o que usted retiró |
| `Hide total amount` | Para cotizaciones que indican precios por unidad sin un total general |

Otros usos, además de una simple oferta de precio:

- **Una cotización para alguien que todavía no es cliente.** Deje `Customer` vacío y escriba el nombre y la dirección en `Billing address`. Se imprimen en el lugar habitual. Si la cotización acaba en una venta, cree entonces el cliente. Hasta que lo haga, el nombre no se traslada cuando copia la cotización a una orden o a una factura.
- **Varias opciones para elegir.** Ponga cada opción en su propia línea y marque `Hide total amount`, para que la cotización no sume alternativas de las que el cliente solo elegirá una.
- **Una factura proforma, una propuesta o una lista de precios.** Marque `Custom title` y escriba el nombre que debe llevar el documento.
- **Precios actualizados para un pedido repetido.** Abra la factura anterior y use `Copy to` → `New Sales Quote`.

### Estado de la cotización

Manager determina el estado. Usted no lo define.

| Estado | Cuándo |
|---|---|
| `Active` | La cotización está abierta y dentro de su período de validez |
| `Accepted` | Se ha creado una orden de venta o una factura de venta a partir de ella |
| `Expired` | El período de validez ha pasado sin orden ni factura |
| `Cancelled` | Usted marcó `Cancelled` |

Una cotización pasa a `Accepted` solo a través de su vínculo con una orden o una factura. `Copy to` crea el vínculo. Si escribe usted mismo la orden o la factura, elija la cotización en su campo `Sales Quote`.

Las cotizaciones con estado `Active` y `Expired` son las que esperan una decisión. Mantenga la lista fiel a la realidad: cuando un cliente diga que no, marque `Cancelled` en lugar de eliminar la cotización, para conservar el registro de lo que ofreció.

## Órdenes de venta

Active `Sales Orders`. Haga clic en `New Sales Order`, o copie desde una cotización.

Una orden de venta registra que el cliente se ha comprometido. Es más útil cuando pasa tiempo entre la orden y la factura: mercancía que hay que fabricar o comprar, o entregas por etapas.

### Columnas de las órdenes

| Columna | Significado |
|---|---|
| `Order Amount` | El valor de la orden |
| `Invoice Amount` | El total de las facturas vinculadas a ella |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` o `Invoiced` |
| `Qty reserved` | Para artículos de inventario: lo que aún no se ha facturado ni entregado |
| `Status` | `Pending`, `Completed` o `Cancelled` |

`Status` le indica si la orden todavía necesita atención:

- `Pending` mientras algún artículo de inventario de la orden no se haya facturado ni entregado.
- `Completed` una vez que cada artículo de inventario de la orden se ha facturado o se ha entregado, lo que ocurra primero.
- `Cancelled` si usted marcó `Cancelled`.

Basta con cualquiera de las dos cosas, porque a partir de entonces Manager controla la mercancía para el cliente, no para la orden. La mercancía facturada pero aún no entregada aparece en `Qty to deliver`. La mercancía entregada pero aún no facturada aparece en `Qty to invoice`. Las dos son columnas de las pestañas `Customers` e `Inventory Items`. Así que una orden con el estado `Completed` todavía puede tener una entrega o una factura por llegar, y ahí es donde hay que buscarla. Para conocer las razones, consulte [Por qué funciona así](/inventory/quantities/#why-it-works-this-way).

Una orden sin artículos de inventario pasa a `Completed` una vez que sus facturas vinculadas suman el valor de `Order Amount`. Si una orden tiene artículos de inventario y también otras líneas, `Status` sigue solo a los artículos de inventario, así que revise también `Invoice Status`.

Los estados de la orden no dicen nada sobre el pago: eso se controla en la factura.

Marque `Cancelled` en una orden que no vaya a seguir adelante.

### Las órdenes y las existencias

Una orden de venta de artículos de inventario los reserva. `Qty reserved` del artículo sube y `Qty available` baja, de modo que usted puede ver que las existencias del estante ya están comprometidas. Cuando factura o entrega contra la orden, la reserva se libera, y la mercancía pasa a `Qty to deliver` o a `Qty to invoice`. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

### Facturar parte de una orden

Copie la orden a una factura y quite o reduzca las líneas que todavía no va a facturar. La orden muestra `Partially Invoiced`. Repita más adelante con el resto. Cada factura debe conservar su vínculo con la orden: el campo `Sales Order` de la factura.

`Invoice Status` compara importes, no líneas. La orden pasa a `Invoiced` cuando sus facturas vinculadas suman al menos el valor de `Order Amount`. Si termina facturando menos de lo que decía la orden, por ejemplo tras un cambio de precio, la orden sigue en `Partially Invoiced` hasta que usted la edite para que coincida. Una factura escrita desde cero y no vinculada a la orden no se cuenta en absoluto.

### Entregar por etapas

Copie la orden a una nota de entrega por lo que envía ahora. Más adelante copie cada nota de entrega a una factura, o facture la orden completa al final. Hasta entonces, lo que usted ha entregado aparece en `Qty to invoice` del cliente.

## Consejos

- Dé a las cotizaciones, las órdenes y las facturas su propia secuencia de números. Active `Automatic reference` en `Form Defaults` en cada pestaña.
- Una cotización que quiere revisar: use `Clone`, cambie la copia y marque `Cancelled` en la original.
- Las cotizaciones y las órdenes pueden ser recurrentes. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).
