---
title: "Proveedores"
description: "Añade las empresas a las que compras a crédito y lleva el control de lo que debes a cada una."
sourceHash: "d66bb6988759"
---
Un proveedor en Manager es alguien que te envía facturas que pagas más adelante. No necesitas una ficha de proveedor para lo que pagas en el momento: registra un [pago](/banking/receipts-and-payments/) y escribe el nombre.

Activa la pestaña `Suppliers` desde `Customize`.

## Añadir un proveedor

Abre `Suppliers`, haz clic en `New Supplier`, rellena el formulario y haz clic en `Create`.

| Campo | Qué hace |
|---|---|
| `Name` | El nombre del proveedor |
| `Code` | Opcional. Puedes escribirlo en lugar del nombre |
| `Credit limit` | Lo máximo que el proveedor te permite deberle. Manager muestra cuánto queda |
| `Currency` | Aparece si tienes monedas extranjeras. Los pedidos de compra, las facturas y las notas de débito del proveedor van entonces en esa moneda |
| `Address` | Se imprime en los pedidos de compra |
| `Email` | Se usa cuando envías un pedido de compra por correo electrónico |
| `Division` | Aparece si usas divisiones |
| `Control account` | Aparece si has creado cuentas de control personalizadas para proveedores |
| `Inactive` | Oculta el proveedor en las listas |

Un proveedor con transacciones no se puede eliminar, porque las transacciones se quedarían sin proveedor. En su lugar, marca `Inactive`. Los proveedores inactivos se quedan al final de la lista `Suppliers`, atenuados, y ahí puedes editarlos y volver a desmarcar la casilla.

`Code` sirve para algo más que para escribir deprisa: distingue dos proveedores con el mismo nombre, o dos departamentos de compras de una misma empresa que has dado de alta como proveedores distintos. Para anotar cualquier otro dato de un proveedor, como una persona de contacto, añade un [campo personalizado](/customize/custom-fields/).

## Leer la lista

| Columna | Significado |
|---|---|
| `Accounts payable` | Lo que debes ahora al proveedor, en su moneda. Haz clic para ver las transacciones |
| `Status` | `Paid` cuando el saldo es cero, `Unpaid` cuando le debes, `Overpaid` cuando te debe él |
| `Available credit` | `Credit limit` menos `Accounts payable` |
| `Qty to receive` | Mercancía que el proveedor ha facturado y que no ha llegado |
| `Qty awaiting invoice` | Mercancía que ha llegado pero que el proveedor no ha facturado |
| `Withholding tax payable` | Impuesto que retuviste en los pagos al proveedor y que todavía debes a la administración tributaria |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Cuántos hay de cada uno. Haz clic para verlos |

El total de la columna `Accounts payable` es la línea `Accounts payable` de tu balance de situación.

## Extractos y antigüedad de saldos

| Informe | Muestra |
|---|---|
| `Aged Payables` | Las facturas de proveedores sin pagar según lo vencidas que están. Úsalo para planificar los pagos |
| `Supplier Summary` | Saldo inicial, facturado, pagado y saldo final de cada proveedor en un periodo |
| `Supplier Statements (Unpaid Invoices)` | Las facturas sin pagar de un proveedor |
| `Supplier Statements (Transactions)` | Todo lo que ha habido con un proveedor en un periodo, para cotejarlo con el extracto que te ha enviado |

Los extractos de proveedor son para tu propio uso. Rara vez se envían al proveedor.

En `Supplier Statements (Transactions)`, el debe y el haber se ven desde el punto de vista de lo que debes: una factura es un abono, porque aumenta la deuda, y un pago es un cargo.

En un extracto solo aparece lo que pasó por `Accounts payable`. Una factura que pagaste con un pago simple a una cuenta de gasto no aparece, aunque eligieras al proveedor en `Payee`.

## Cuando no necesitas proveedores en absoluto

Si pagas cada factura en cuanto llega, puedes prescindir de `Suppliers` y de `Purchase Invoices` y registrar cada factura como un pago contra una cuenta de gasto. Pierdes la posibilidad de ver lo que debes, porque nunca debes nada durante mucho tiempo.

Puedes combinar las dos cosas: facturas para los proveedores que te dan crédito, y pagos simples para la tienda, los suministros y todo lo que compres con tarjeta. Ten en cuenta que un pago simple no consume un anticipo ni un saldo a favor que tengas con un proveedor, y no forma parte del historial de ese proveedor. Para eso, introduce una factura de compra y págala.

Usa proveedores y facturas de compra cuando:

- pagas las facturas algún tiempo después de recibirlas,
- quieres que los gastos se contabilicen en el mes al que corresponden y no en el mes en que pagas,
- compras existencias a crédito, o
- necesitas una lista de lo que debes.
