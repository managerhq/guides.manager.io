---
title: "Proveedores"
description: "Añada las empresas a las que compra a crédito y lleve el control de lo que debe a cada una."
sourceHash: "d66bb6988759"
---
En Manager, un proveedor es alguien que le envía facturas que usted paga más adelante. No necesita un registro de proveedor para lo que paga en el momento: registre un [pago](/banking/receipts-and-payments/) y escriba el nombre.

Active la pestaña `Suppliers` con `Customize`.

## Añadir un proveedor

Abra `Suppliers`, haga clic en `New Supplier`, rellene el formulario y haga clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | El nombre del proveedor |
| `Code` | Opcional. Puede escribirlo en lugar del nombre |
| `Credit limit` | Lo máximo que el proveedor le permite deber. Manager muestra cuánto queda disponible |
| `Currency` | Aparece si tiene monedas extranjeras. Las órdenes, facturas y notas de débito del proveedor se expresan entonces en esa moneda |
| `Address` | Se imprime en las órdenes de compra |
| `Email` | Se usa cuando envía una orden de compra por correo electrónico |
| `Division` | Aparece si usa divisiones |
| `Control account` | Aparece si ha creado cuentas de control personalizadas para proveedores |
| `Inactive` | Oculta al proveedor de las listas |

Un proveedor con transacciones no se puede eliminar, porque las transacciones se quedarían sin proveedor. En su lugar, marque `Inactive`. Los proveedores inactivos permanecen al final de la lista `Suppliers`, atenuados, donde puede editarlos y volver a desmarcar la casilla.

`Code` sirve para algo más que para escribir rápido: distingue a dos proveedores con el mismo nombre, o a dos departamentos de pedidos de una misma empresa que usted ha creado como proveedores separados. Para registrar cualquier otro dato de un proveedor, como una persona de contacto, añada un [campo personalizado](/customize/custom-fields/).

## Leer la lista

| Columna | Significado |
|---|---|
| `Accounts payable` | Lo que debe ahora al proveedor, en la moneda de este. Haga clic para ver las transacciones |
| `Status` | `Paid` cuando el saldo es cero, `Unpaid` cuando usted le debe, `Overpaid` cuando el proveedor le debe a usted |
| `Available credit` | `Credit limit` menos `Accounts payable` |
| `Qty to receive` | Bienes que el proveedor ha facturado y que aún no han llegado |
| `Qty awaiting invoice` | Bienes que han llegado pero que el proveedor aún no ha facturado |
| `Withholding tax payable` | Impuesto que retuvo en los pagos al proveedor y que todavía debe a la autoridad fiscal |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Cuántos hay de cada uno. Haga clic para verlos |

El total de la columna `Accounts payable` es la línea `Accounts payable` de su estado de situación financiera.

## Estados de cuenta y antigüedad de saldos

| Informe | Muestra |
|---|---|
| `Aged Payables` | Las facturas de proveedores sin pagar, según el tiempo que llevan vencidas. Úselo para planificar los pagos |
| `Supplier Summary` | Saldo inicial, facturado, pagado y saldo final de cada proveedor en un período |
| `Supplier Statements (Unpaid Invoices)` | Las facturas sin pagar de un proveedor |
| `Supplier Statements (Transactions)` | Todo lo ocurrido con un proveedor en un período, para cotejarlo con el estado de cuenta que él le envió |

Los estados de cuenta de proveedores son para su propio uso. Rara vez se envían al proveedor.

En `Supplier Statements (Transactions)`, los débitos y los créditos se presentan desde el punto de vista de lo que usted debe: una factura es un crédito, porque aumenta la deuda, y un pago es un débito.

En un estado de cuenta solo aparece lo que pasó por `Accounts payable`. Una factura que usted pagó con un pago simple a una cuenta de gastos no aparece, aunque haya elegido al proveedor como `Payee`.

## Cuándo no necesita proveedores en absoluto

Si paga cada factura en cuanto llega, puede prescindir de `Suppliers` y `Purchase Invoices` y registrar cada factura como un pago contra una cuenta de gastos. Pierde la posibilidad de ver lo que debe, porque nunca debe nada durante mucho tiempo.

Puede combinar las dos formas: facturas para los proveedores que le dan crédito, pagos simples para la tienda, los servicios públicos y todo lo que compre con tarjeta. Tenga en cuenta que un pago simple no consume un depósito o un crédito que usted tenga con un proveedor, ni forma parte del historial de ese proveedor. Para eso, introduzca una factura de compra y páguela.

Use proveedores y facturas de compra cuando:

- paga las facturas algún tiempo después de recibirlas,
- quiere que los gastos se cuenten en el mes al que corresponden y no en el mes en que los paga,
- compra existencias a crédito, o
- necesita una lista de lo que debe.
