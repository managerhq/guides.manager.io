---
title: "Cotizaciones de ventas y órdenes de venta"
navTitle: "Cotizaciones y órdenes"
description: "Envíe una cotización, conviértala en una orden y luego en una factura. Para qué sirve cada documento y qué significa su estado."
sourceHash: "a3e31f9e1ec4"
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
| `Delivery Status` | Para órdenes con artículos de inventario: `Pending` hasta que todo se haya facturado o entregado, y después `Delivered` |

Una orden está terminada cuando sus estados son `Invoiced` y `Delivered`. Los estados de la orden no dicen nada sobre el pago: eso se controla en la factura.

Marque `Cancelled` en una orden que no vaya a seguir adelante.

### Las órdenes y las existencias

Una orden de venta de artículos de inventario los reserva. `Qty reserved` del artículo sube y `Qty available` baja, de modo que usted puede ver que las existencias del estante ya están comprometidas. Cuando factura o entrega contra la orden, la reserva se libera. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

### Facturar parte de una orden

Copie la orden a una factura y quite o reduzca las líneas que todavía no va a facturar. La orden muestra `Partially Invoiced`. Repita más adelante con el resto. Cada factura debe conservar su vínculo con la orden: el campo `Sales Order` de la factura.

`Invoice Status` compara importes, no líneas. La orden pasa a `Invoiced` cuando sus facturas vinculadas suman al menos el valor de `Order Amount`. Si termina facturando menos de lo que decía la orden, por ejemplo tras un cambio de precio, la orden sigue en `Partially Invoiced` hasta que usted la edite para que coincida. Una factura escrita desde cero y no vinculada a la orden no se cuenta en absoluto.

### Entregar por etapas

Copie la orden a una nota de entrega por lo que envía ahora. Más adelante copie cada nota de entrega a una factura, o facture la orden completa al final.

## Consejos

- Dé a las cotizaciones, las órdenes y las facturas su propia secuencia de números. Active `Automatic reference` en `Form Defaults` en cada pestaña.
- Una cotización que quiere revisar: use `Clone`, cambie la copia y marque `Cancelled` en la original.
- Las cotizaciones y las órdenes pueden ser recurrentes. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).
