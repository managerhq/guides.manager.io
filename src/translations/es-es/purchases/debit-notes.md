---
title: "Notas de débito"
description: "Registra una reducción de lo que debes a un proveedor por devoluciones, cobros de más y rappels."
sourceHash: "c7f8e7cf32bd"
---
Una nota de débito es el equivalente, en el lado de las compras, de una nota de crédito. Reduce lo que debes a un proveedor y reduce el gasto o las existencias que registraste.

Los proveedores suelen llamar «nota de crédito» al documento que te envían, porque desde su lado lo es. En Manager lo introduces como nota de débito.

Úsala cuando:

- devuelves mercancía al proveedor,
- el proveedor te cobró de más y lo corrige, o
- el proveedor te concede un rappel después de facturar.

Activa `Debit Notes` desde `Customize`.

## Crear una nota de débito

Desde la factura de compra: `Copy to` → `New Debit Note`. Quita las líneas que no estén afectadas y ajusta el resto.

O haz clic en `New Debit Note`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha del abono del proveedor |
| `Reference` | El número del documento del proveedor |
| `Supplier` | De quién procede |
| `Purchase Invoice` | La factura a la que se refiere, o déjalo en `Automatic` |
| Líneas | Los mismos artículos o cuentas que en la factura, con las cantidades y los precios que se anulan |
| `Also acts as goods receipt` | Para artículos de existencias devueltos: la mercancía sale de tus existencias con esta nota de débito |

Introduce números positivos.

Si usas entradas de materiales y la mercancía devuelta se había recibido con una, puedes dejar sin marcar `Also acts as goods receipt` y registrar la salida de la mercancía con una entrada de materiales de cantidad negativa.

Una nota de débito es para tus propios registros. Normalmente no se envía al proveedor.

## Qué hace

Una nota de débito de 100 más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a pagar (el proveedor) | 110.00 | |
| La cuenta de gasto, o Existencias físicas | | 100.00 |
| Impuesto a pagar | | 10.00 |

- Si la factura está sin pagar, su saldo baja.
- Si ya habías pagado, el proveedor te debe dinero. Su estado pasa a ser `Overpaid`. El saldo a tu favor se aplica a su siguiente factura.

Si elegiste una factura ya pagada en `Purchase Invoice`, el saldo a tu favor se queda en esa factura y es la propia factura la que muestra `Overpaid`. Deja el campo en `Automatic` si quieres que el saldo pase a la siguiente factura. Consulta [Facturas de compra](/purchases/purchase-invoices/).

::: note Si la compra no fue una factura
Una nota de débito reduce `Accounts payable`. Si compraste con un pago simple, nada pasó por `Accounts payable`, así que no uses una. Cuando te devuelvan el dinero, registra un cobro en la misma cuenta de gasto o el mismo artículo que la compra.
:::

## Recuperar el dinero

Si el proveedor te devuelve el dinero en lugar de dejarte un saldo a favor:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, y elígelo.
3. Línea: `Accounts payable` → el proveedor. Importe: lo devuelto.
