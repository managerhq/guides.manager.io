---
title: "Pagar a los proveedores"
description: "Registre el pago de las facturas de proveedores, los pagos parciales, los pagos por adelantado y las compensaciones."
sourceHash: "f6985db32757"
---
Cuando paga la factura de un proveedor, registra un pago a `Accounts payable`. El gasto ya se contó cuando introdujo la factura de compra, así que el pago no debe ir otra vez a una cuenta de gastos.

## La forma rápida

1. Abra la factura de compra con `View`.
2. Haga clic en `Copy to` → `New Payment`.
3. Manager rellena el proveedor, la cuenta, la factura y el saldo adeudado. Indique la `Date` y elija la cuenta en `Paid from`.
4. Haga clic en `Create`.

## La forma larga

En un pago nuevo:

1. `Payee`: `Supplier`, y elija el proveedor.
2. En la línea, `Account`: `Accounts payable`. Después elija el `Supplier` y la `Invoice`, o déjela en `Automatic`.
3. Introduzca el importe.

## Qué efecto tiene

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por pagar (el proveedor) | 550.00 | |
| Efectivo y equivalentes de Efectivo (la cuenta bancaria) | | 550.00 |

## Varias facturas en un solo pago

Añada una línea por factura, o use una sola línea con `Invoice` en `Automatic`. La asignación automática funciona igual que con los clientes: el dinero se aplica a las facturas sin pagar del proveedor por orden de fecha de vencimiento. Consulte [Cobrar](/sales/getting-paid/) para ver la regla y un ejemplo que puede probar.

Para pagar todo lo que debe a un proveedor, indicando cada factura: abra `Reports` → `Supplier Statements (Unpaid Invoices)`, vea el estado de cuenta del proveedor y haga clic en `Copy to` → `New Payment`. El pago tiene una línea por cada factura sin pagar. Quite las líneas que no vaya a pagar, elija la cuenta en `Paid from` y haga clic en `Create`.

## Pagos parciales

Introduzca lo que pagó. La factura conserva un `Balance due` por el resto.

## Pagar por adelantado

Algunos proveedores piden un depósito antes de entregar.

1. Registre un pago a `Accounts payable` → el proveedor, sin factura.
2. El estado del proveedor pasa a ser `Overpaid`: le debe a usted los bienes o el dinero.
3. Cuando llegue su factura y usted la introduzca, el depósito se le aplicará automáticamente.

En el depósito:

- No elija un `Item`, aunque el depósito sea para existencias. Todavía no se ha comprado nada. Los bienes los registra la factura de compra.
- Deje `Tax Code` vacío, salvo que sus normas fiscales consideren gravable el propio depósito. Pregunte a su contador si no está seguro.

El mismo tratamiento sirve para el depósito de un hotel, un pago anticipado a una empresa de servicios públicos o la fianza que un inquilino paga al arrendador, siempre que el proveedor le vaya a facturar más adelante. El depósito solo se consume con una factura de compra. Un pago simple a una cuenta de gastos lo deja ahí, sin usar.

## Descuentos por pronto pago

Un proveedor ofrece un 5 % de descuento si usted paga en un plazo de 10 días. Usted lo aprovecha. El descuento es una reducción del precio, y hay que indicárselo a Manager; de lo contrario, la factura queda con un 5 % sin pagar.

Una factura de 300.00 más un 10 % de impuesto suma 330.00. Usted paga 313.50. El descuento es de 16.50.

**Con una nota de débito.** Introduzca una [nota de débito](/purchases/debit-notes/) para el proveedor, con la factura elegida en `Purchase Invoice`:

- Línea: la misma cuenta de gastos que la factura, o una cuenta propia como «Descuentos recibidos» si quiere ver cuánto ahorra. `Unit price` 16.50, el mismo `Tax Code` y la casilla `Amounts are tax inclusive` marcada.

El saldo de la factura baja a 313.50. Pague esa cantidad.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por pagar (el proveedor) | 16.50 | |
| La cuenta de gastos | | 15.00 |
| Impuestos a pagar | | 1.50 |

**Sin nota de débito.** Ponga el descuento en el propio pago, como una segunda línea con importe negativo:

| Línea | Cuenta | Código de impuesto | Importe |
|---|---|---|--:|
| 1 | `Accounts payable` → el proveedor → la factura | | 330.00 |
| 2 | La cuenta de gastos | 10% | −16.50 |

El pago suma 313.50, la factura queda pagada por completo y los asientos son los mismos.

Si la factura tenía líneas con distintas tasas de impuesto, use una línea de descuento por cada tasa.

::: warning ¿El descuento reduce el impuesto?
En la mayoría de los lugares, un descuento por pronto pago rebaja el precio, de modo que también rebaja el impuesto que usted puede recuperar, como en el ejemplo anterior. En algunos no es así. En ese caso, no ponga código de impuesto en la línea del descuento. Compruebe la norma de su país.
:::

## Un proveedor le concede un crédito

Si el proveedor reduce lo que usted le debe, introduzca una [nota de débito](/purchases/debit-notes/). Si le devuelve dinero, registre un recibo del proveedor a `Accounts payable`.

## Compensar con el saldo de un cliente

Cuando la misma parte es a la vez cliente y proveedor y ustedes acuerdan compensar los dos saldos, use un asiento de diario:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por pagar → el proveedor | 300.00 | |
| Cuentas por cobrar → el cliente | | 300.00 |

## Planificar qué pagar

`Reports` → `Aged Payables` muestra las facturas sin pagar por antigüedad. En la pestaña `Purchase Invoices`, ordene por `Due date` o por `Days overdue`.

## Pagos que llegan en una importación bancaria

Si paga desde la banca en línea e importa el extracto, el pago llega sin categorizar. Categorícelo en `Accounts payable` → el proveedor. Una [regla bancaria](/banking/bank-rules/) puede hacerlo por usted con los proveedores a los que paga con regularidad.
