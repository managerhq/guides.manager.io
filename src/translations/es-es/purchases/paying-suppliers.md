---
title: "Pagar a proveedores"
description: "Registra el pago de las facturas de los proveedores, los pagos parciales, los pagos por adelantado y las compensaciones."
sourceHash: "f6985db32757"
---
Cuando pagas la factura de un proveedor, registras un pago en `Accounts payable`. El gasto ya se contabilizó cuando introdujiste la factura de compra, así que el pago no debe ir otra vez a una cuenta de gasto.

## La forma rápida

1. Abre la factura de compra con `View`.
2. Haz clic en `Copy to` → `New Payment`.
3. Manager rellena el proveedor, la cuenta, la factura y el saldo pendiente. Indica la fecha en `Date` y elige la cuenta en `Paid from`.
4. Haz clic en `Create`.

## La forma larga

En un pago nuevo:

1. `Payee`: `Supplier`, y elige el proveedor.
2. En la línea, `Account`: `Accounts payable`. Después elige el proveedor en `Supplier` y la factura en `Invoice`, o deja este campo en `Automatic`.
3. Introduce el importe.

## Qué hace

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a pagar (el proveedor) | 550.00 | |
| Efectivo y equivalentes de efectivo (la cuenta bancaria) | | 550.00 |

## Varias facturas en un solo pago

Añade una línea por factura, o usa una sola línea con `Invoice` en `Automatic`. La asignación automática funciona igual que con los clientes: el dinero va a las facturas sin pagar del proveedor por orden de fecha de vencimiento. Consulta [Cobrar](/sales/getting-paid/) para ver la regla y un ejemplo que puedes probar.

Para pagar todo lo que debes a un proveedor, indicando cada factura: abre `Reports` → `Supplier Statements (Unpaid Invoices)`, consulta el extracto del proveedor y haz clic en `Copy to` → `New Payment`. El pago tiene una línea por cada factura sin pagar. Quita las líneas que no vayas a pagar, elige la cuenta en `Paid from` y haz clic en `Create`.

## Pagos parciales

Introduce lo que has pagado. La factura conserva un `Balance due` por el resto.

## Pagar por adelantado

Algunos proveedores piden un anticipo antes de entregar.

1. Registra un pago en `Accounts payable` → el proveedor, sin factura.
2. El estado del proveedor pasa a ser `Overpaid`: te debe la mercancía o el dinero.
3. Cuando llegue su factura y la introduzcas, el anticipo se le aplicará automáticamente.

En el anticipo:

- No elijas nada en `Item`, aunque el anticipo sea para existencias. Todavía no se ha comprado nada. La mercancía la registra la factura de compra.
- Deja `Tax Code` vacío, salvo que tus normas fiscales consideren que el propio anticipo está sujeto a impuesto. Pregunta a tu asesor contable si no estás seguro.

El mismo tratamiento vale para la señal de un hotel, un pago anticipado a una compañía de suministros o la fianza que un inquilino paga al arrendador, siempre que el proveedor te vaya a facturar más adelante. El anticipo solo se consume con una factura de compra. Un pago simple a una cuenta de gasto lo deja ahí sin aplicar.

## Descuentos por pronto pago

Un proveedor ofrece un 5% de descuento si pagas en 10 días. Lo aprovechas. El descuento es una reducción del precio, y hay que decírselo a Manager; si no, la factura se queda con un 5% sin pagar.

Una factura de 300.00 más un 10% de impuesto suma 330.00. Pagas 313.50. El descuento es de 16.50.

**Con una nota de débito.** Introduce una [nota de débito](/purchases/debit-notes/) para el proveedor, con la factura elegida en `Purchase Invoice`:

- Línea: la misma cuenta de gasto que la factura, o una cuenta propia como «Descuentos obtenidos» si quieres ver cuánto ahorras. `Unit price` 16.50, el mismo `Tax Code`, y la casilla `Amounts are tax inclusive` marcada.

El saldo de la factura baja a 313.50. Paga esa cantidad.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a pagar (el proveedor) | 16.50 | |
| La cuenta de gasto | | 15.00 |
| Impuesto a pagar | | 1.50 |

**Sin nota de débito.** Pon el descuento en el propio pago, como una segunda línea con un importe negativo:

| Línea | Cuenta | Código de impuesto | Importe |
|---|---|---|--:|
| 1 | `Accounts payable` → el proveedor → la factura | | 330.00 |
| 2 | La cuenta de gasto | 10% | −16.50 |

El pago suma 313.50, la factura queda pagada por completo y los apuntes contables son los mismos.

Si la factura tenía líneas con distintos tipos impositivos, usa una línea de descuento por cada tipo.

::: warning ¿El descuento reduce el impuesto?
En la mayoría de los países, un descuento por pronto pago rebaja el precio, de modo que rebaja también el impuesto que puedes deducir, como en el ejemplo anterior. En algunos no es así. En ese caso, no pongas código de impuesto en la línea del descuento. Comprueba la norma que se aplica en tu país.
:::

## Un proveedor te hace un abono

Si el proveedor reduce lo que le debes, introduce una [nota de débito](/purchases/debit-notes/). Si te devuelve dinero, registra un cobro del proveedor en `Accounts payable`.

## Compensar con el saldo de un cliente

Cuando la misma empresa o persona es a la vez cliente y proveedor y acordáis compensar los dos saldos, usa un asiento del diario:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a pagar → el proveedor | 300.00 | |
| Cuentas a cobrar → el cliente | | 300.00 |

## Planificar qué pagar

`Reports` → `Aged Payables` muestra las facturas sin pagar por antigüedad. En la pestaña `Purchase Invoices`, ordena por `Due date` o por `Days overdue`.

## Pagos que llegan en una importación bancaria

Si pagas desde la banca electrónica e importas el extracto, el pago llega sin categorizar. Categorízalo en `Accounts payable` → el proveedor. Una [regla bancaria](/banking/bank-rules/) puede hacerlo por ti con los proveedores a los que pagas con regularidad.
