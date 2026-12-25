---
title: "Notas de débito"
description: "Registre una reducción de lo que debe a un proveedor por devoluciones, cobros en exceso y bonificaciones."
sourceHash: "c7f8e7cf32bd"
---
Una nota de débito es el equivalente, en el lado de las compras, de una nota de crédito. Reduce lo que usted debe a un proveedor y reduce el gasto o las existencias que registró.

Los proveedores suelen llamar «nota de crédito» al documento que le envían, porque desde su lado lo es. En Manager usted lo introduce como nota de débito.

Úsela cuando:

- devuelve bienes al proveedor,
- el proveedor le cobró de más y lo corrige, o
- el proveedor le concede una bonificación después de facturar.

Active `Debit Notes` con `Customize`.

## Crear una nota de débito

Desde la factura de compra: `Copy to` → `New Debit Note`. Quite las líneas que no estén afectadas y ajuste las demás.

O haga clic en `New Debit Note`.

| Campo | Qué introducir |
|---|---|
| `Issue date` | La fecha del documento de crédito del proveedor |
| `Reference` | El número de documento del proveedor |
| `Supplier` | De quién es |
| `Purchase Invoice` | La factura a la que se refiere, o déjelo en `Automatic` |
| Líneas | Los mismos artículos o cuentas que en la factura, con las cantidades y los precios que se revierten |
| `Also acts as goods receipt` | Para artículos de inventario devueltos: los bienes salen de sus existencias con esta nota de débito |

Introduzca números positivos.

Si usa recibos de bienes y los bienes devueltos se habían recibido con uno, puede en cambio dejar `Also acts as goods receipt` sin marcar y registrar la salida de los bienes con un recibo de bienes de cantidad negativa.

Una nota de débito es para sus propios registros. Normalmente no se envía al proveedor.

## Qué efecto tiene

Una nota de débito de 100 más un 10 % de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por pagar (el proveedor) | 110.00 | |
| La cuenta de gastos, o Inventario físico | | 100.00 |
| Impuestos a pagar | | 10.00 |

- Si la factura está sin pagar, su saldo baja.
- Si usted ya había pagado, el proveedor le debe. Su estado pasa a ser `Overpaid`. El crédito se usa en su siguiente factura.

Si eligió una factura pagada en `Purchase Invoice`, el crédito se queda en esa factura y la propia factura muestra `Overpaid`. Deje el campo en `Automatic` si quiere que el crédito pase a la siguiente factura. Consulte [Facturas de compra](/purchases/purchase-invoices/).

::: note Si la compra no fue con factura
Una nota de débito reduce `Accounts payable`. Si usted compró con un pago simple, nada pasó por `Accounts payable`, así que no la use. Cuando le devuelvan el dinero, registre un recibo a la misma cuenta de gastos o al mismo artículo que la compra.
:::

## Recuperar el dinero

Si el proveedor le reembolsa en lugar de dejarle un crédito:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, y elíjalo.
3. Línea: `Accounts payable` → el proveedor. Importe: el reembolso.
