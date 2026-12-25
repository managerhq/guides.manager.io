---
title: "Notas de crédito y reembolsos"
description: "Reduzca lo que debe un cliente por devoluciones, errores o descuentos, y devuelva dinero."
sourceHash: "d6652e82c708"
---
Una nota de crédito es lo contrario de una factura. Reduce lo que el cliente le debe y reduce sus ingresos por el mismo importe. Úsela cuando:

- el cliente devuelve mercancía,
- usted cobró de más,
- usted acuerda un descuento después de facturar, o
- una factura no debió emitirse y el cliente ya la tiene.

Active `Credit Notes` con `Customize`.

## Crear una nota de crédito

La forma más rápida es partir de la factura: ábrala y use `Copy to` → `New Credit Note`. Manager copia el cliente y las líneas, y vincula la nota de crédito con la factura. Quite las líneas que no se van a abonar y ajuste las cantidades o los precios.

O haga clic en `New Credit Note` en la pestaña `Credit Notes`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha del abono |
| `Reference` | El número de la nota de crédito |
| `Customer` | A quién se le abona |
| `Sales Invoice` | La factura a la que corresponde. Déjelo en `Automatic` para que Manager aplique el crédito a las facturas más antiguas del cliente |
| Líneas | Lo que se abona: el mismo artículo o cuenta, cantidad y precio que en la factura |
| `Amounts are tax inclusive` | Igual que en la factura |
| `Also acts as delivery note` | Para artículos de inventario devueltos: la mercancía vuelve a las existencias con esta nota de crédito |

Introduzca las cantidades y los importes como números positivos. Una nota de crédito ya significa «menos».

::: tip Una rebaja de precio sin devolución de mercancía
Si rebaja el precio de un artículo de inventario y el cliente se queda con la mercancía, deje `Qty` vacío en esa línea e introduzca el importe de la rebaja en `Unit price`. Sin cantidad, la nota de crédito reduce los ingresos y no toca las existencias.
:::

Si usa notas de entrega y no marca `Also acts as delivery note`, registre la mercancía devuelta con una [nota de entrega](/sales/delivery-notes/) que tenga un valor negativo en `Qty`.

## Qué efecto tiene

Una nota de crédito de 200 más un 10% de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Ventas | 200.00 | |
| Impuestos a pagar | 20.00 | |
| Cuentas por cobrar (el cliente) | | 220.00 |

- Si la factura está pendiente de pago, su saldo adeudado baja en 220.
- Si la factura ya estaba pagada, el cliente tiene ahora un saldo a favor de 220 en su cuenta. Su estado pasa a ser `Overpaid`.

En el caso de los artículos de inventario, la mercancía devuelta vuelve a `Inventory on hand` y el costo de ventas se revierte.

## Devolver el dinero

Si el cliente tiene un saldo a favor y quiere un reembolso en lugar de conservarlo para la próxima vez, registre un pago:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, y elija el cliente.
3. Línea: en `Account`, `Accounts receivable`, y luego el cliente. Importe: el reembolso.
4. `Create`.

El saldo del cliente vuelve a cero. Introduzca el importe como un número positivo. Si el reembolso corresponde a una sola factura, elíjala en `Invoice`; si no, déjelo en `Automatic`.

::: warning El pago solo mueve dinero
Un pago de reembolso a `Accounts receivable` no reduce sus ingresos ni su impuesto, ni devuelve mercancía a las existencias. Eso lo hace la nota de crédito. Si al cliente le corresponde un reembolso por una devolución o por un cobro de más, emita primero la nota de crédito y después pague el saldo a favor que esta genera.
:::

## Reembolsar una venta al contado

Una venta registrada con un recibo y sin factura nunca pasó por `Accounts receivable`, así que una nota de crédito no tiene nada que reducir. Revierta la venta de la misma forma en que se registró: con un recibo, usando números negativos.

1. Abra el recibo original y haga clic en `Clone`, o empiece con `New Receipt`.
2. Conserve una línea por cada cosa que se reembolsa, con el mismo valor en `Item` o `Account` y el mismo `Tax Code` que en la venta.
3. Ponga un valor negativo en `Qty` para la mercancía que se devuelve. Si no hay columna `Qty`, marque `Column` → `Qty`. Para una rebaja sin devolución, deje `Qty` vacío e introduzca el importe como un número negativo.
4. `Create`. El recibo tiene un total negativo: sale dinero de la cuenta bancaria, y los ingresos y el impuesto bajan.

::: warning No reembolse ventas de artículos con un pago
En un pago, un artículo de inventario significa que usted lo está comprando. Un reembolso introducido así se trata como una compra: no revierte la venta ni su costo, y cambia el costo promedio del artículo. Un recibo con cantidad negativa se trata como una venta a la inversa. La mercancía vuelve a `Inventory on hand` y el costo de ventas se revierte.
:::

Si el comprador al contado también está dado de alta como cliente y prefiere un saldo a favor en su cuenta antes que la devolución del dinero, puede emitir una nota de crédito en su lugar.

## Cuál usar

| Situación | Qué hacer |
|---|---|
| La factura tiene un error y no se ha enviado | Edite la factura |
| La factura se envió y hay que revertir una parte | Nota de crédito por esa parte |
| La factura se envió y es totalmente incorrecta | Nota de crédito por el importe completo y luego una nueva factura correcta |
| Se reembolsa una venta al contado sin factura | Un recibo negativo. Consulte [Reembolsar una venta al contado](#refunding-a-cash-sale) |
| El cliente pagó de más por error | Sin nota de crédito. El pago en exceso ya es un saldo a favor. Reembólselo con un pago o déjelo para la próxima factura |
| Un cliente no pagará nunca | Nota de crédito si sus normas fiscales le permiten recuperar el impuesto; si no, un [asiento de diario](/accountants/journal-entries/) por deuda incobrable |
