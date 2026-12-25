---
title: "Notas de crédito y reembolsos"
description: "Reduce lo que te debe un cliente por devoluciones, errores o descuentos, y devuélvele dinero."
sourceHash: "d6652e82c708"
---
Una nota de crédito es lo contrario de una factura. Reduce lo que el cliente te debe y reduce tus ingresos en el mismo importe. Úsala cuando:

- el cliente devuelve mercancía,
- le cobraste de más,
- acuerdas un descuento después de facturar, o
- una factura no debería haberse emitido y el cliente ya la tiene.

Activa `Credit Notes` con `Customize`.

## Crear una nota de crédito

Lo más rápido es partir de la factura: ábrela y usa `Copy to` → `New Credit Note`. Manager copia el cliente y las líneas, y vincula la nota de crédito a la factura. Quita las líneas que no se abonan y ajusta las cantidades o los precios.

O haz clic en `New Credit Note` en la pestaña `Credit Notes`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha del abono |
| `Reference` | El número de la nota de crédito |
| `Customer` | A quién se le abona |
| `Sales Invoice` | La factura a la que corresponde. Déjalo en `Automatic` para que Manager aplique el abono a las facturas más antiguas del cliente |
| Líneas | Lo que se abona: el mismo artículo o la misma cuenta, cantidad y precio que en la factura |
| `Amounts are tax inclusive` | Igual que en la factura |
| `Also acts as delivery note` | Para artículos de existencias devueltos: la mercancía vuelve al almacén con esta nota de crédito |

Introduce las cantidades y los importes como números positivos. Una nota de crédito ya significa «menos».

::: tip Una rebaja de precio sin devolución de mercancía
Si rebajas el precio de un artículo de existencias y el cliente se queda con la mercancía, deja `Qty` vacío en esa línea e introduce el importe de la rebaja en `Unit price`. Sin cantidad, la nota de crédito reduce los ingresos y no toca las existencias.
:::

Si usas albaranes de entrega y no marcas `Also acts as delivery note`, registra la mercancía que vuelve con un [albarán de entrega](/sales/delivery-notes/) que tenga un valor negativo en `Qty`.

## Qué efecto tiene

Una nota de crédito de 200 más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Ventas | 200.00 | |
| Impuesto a pagar | 20.00 | |
| Cuentas a cobrar (el cliente) | | 220.00 |

- Si la factura está pendiente de cobro, su saldo adeudado baja en 220.
- Si la factura ya estaba cobrada, el cliente tiene ahora un saldo a su favor de 220 en su cuenta. Su estado pasa a ser `Overpaid`.

En el caso de los artículos de existencias, la mercancía devuelta vuelve a `Inventory on hand` y el coste de ventas se revierte.

## Devolver el dinero

Si el cliente tiene un saldo a su favor y quiere que se lo devuelvas en lugar de guardarlo para la próxima vez, registra un pago:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, y elige el cliente.
3. Línea: en `Account`, `Accounts receivable`, y luego el cliente. Importe: el reembolso.
4. `Create`.

El saldo del cliente vuelve a cero. Introduce el importe como número positivo. Si el reembolso corresponde a una sola factura, elígela en `Invoice`; si no, déjalo en `Automatic`.

::: warning El pago solo mueve dinero
Un pago de reembolso a `Accounts receivable` no reduce tus ingresos ni tu impuesto, ni devuelve mercancía al almacén. Eso lo hace la nota de crédito. Si al cliente le corresponde un reembolso por una devolución o por haberle cobrado de más, emite primero la nota de crédito y después paga el saldo a favor que esta genera.
:::

## Reembolsar una venta al contado

Una venta registrada con un cobro y sin factura nunca pasó por `Accounts receivable`, así que una nota de crédito no tiene nada que reducir. Revierte la venta de la misma forma en que se registró: con un cobro, usando números negativos.

1. Abre el cobro original y haz clic en `Clone`, o empieza uno nuevo con `New Receipt`.
2. Conserva una línea por cada cosa que se reembolsa, con el mismo valor en `Item` o en `Account` y el mismo `Tax Code` que en la venta.
3. Pon en negativo `Qty` para la mercancía que vuelve. Si no hay columna `Qty`, marca `Column` → `Qty`. Para una rebaja sin devolución de mercancía, deja `Qty` vacío e introduce el importe como número negativo.
4. `Create`. El cobro tiene un total negativo: sale dinero de la cuenta bancaria, y los ingresos y el impuesto bajan.

::: warning No reembolses ventas de artículos con un pago
En un pago, un artículo de existencias significa que lo estás comprando. Un reembolso introducido así se trata como una compra: no revierte la venta ni su coste, y cambia el coste medio del artículo. Un cobro con una cantidad negativa se trata como una venta a la inversa. La mercancía vuelve a `Inventory on hand` y el coste de ventas se anula.
:::

Si el comprador al contado también está dado de alta como cliente y prefiere tener un saldo a su favor en su cuenta antes que recuperar el dinero, puedes emitir una nota de crédito en su lugar.

## Cuál usar

| Situación | Qué hacer |
|---|---|
| La factura tiene un error y no se ha enviado | Edita la factura |
| La factura se envió y hay que anular una parte | Nota de crédito por esa parte |
| La factura se envió y es totalmente errónea | Nota de crédito por el importe total y, después, una nueva factura correcta |
| Se reembolsa una venta al contado sin factura | Un cobro negativo. Consulta [Reembolsar una venta al contado](#refunding-a-cash-sale) |
| El cliente pagó de más por error | Ninguna nota de crédito. El pago de más ya es un saldo a su favor. Devuélveselo con un pago o déjalo para la siguiente factura |
| Un cliente no pagará nunca | Nota de crédito si tus normas fiscales te permiten recuperar el impuesto; si no, un [asiento del diario](/accountants/journal-entries/) por crédito incobrable |
