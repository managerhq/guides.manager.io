---
title: "Cómo lleva Manager la contabilidad por usted"
navTitle: "Cómo lleva Manager la contabilidad"
description: "Usted registra lo que ocurrió como un recibo, un pago o una factura. Manager lo convierte en partida doble. Así se conectan las dos cosas."
sourceHash: "1e9c951303ec"
---
Los sistemas contables antiguos, y la mayoría de los libros de texto, parten del diario: usted escribe un asiento y luego lo pasa al libro mayor. Manager funciona al revés. Usted registra **lo que ocurrió**, con el tipo de documento que una empresa ya tiene, y Manager deduce el asiento.

## Usted registra documentos

| Qué ocurrió | Qué introduce en Manager | Pestaña |
|---|---|---|
| Entró dinero en una cuenta bancaria o de efectivo | Un recibo | `Receipts` |
| Salió dinero de una cuenta bancaria o de efectivo | Un pago | `Payments` |
| Movió dinero entre sus propias cuentas | Una transferencia entre cuentas | `Inter Account Transfers` |
| Facturó a un cliente que pagará más tarde | Una factura de venta | `Sales Invoices` |
| Un proveedor le facturó y usted pagará más tarde | Una factura de compra | `Purchase Invoices` |
| Hizo un reembolso a un cliente o redujo lo que debe | Una nota de crédito | `Credit Notes` |
| Un proveedor redujo lo que usted le debe | Una nota de débito | `Debit Notes` |
| Alguien pagó un gasto de la empresa de su propio bolsillo | Una reclamación de gastos | `Expense Claims` |
| Calculó la paga de un empleado | Un recibo de nómina | `Payslips` |
| Cualquier cosa que no encaja en otro lugar | Un asiento de diario | `Journal Entries` |

Cada pestaña se activa solo cuando usted la necesita. Una empresa que vende al contado y no tiene inventario podría usar `Bank and Cash Accounts`, `Receipts` y `Payments`, y nada más. Consulte [Elija sus pestañas](/start/tabs/).

## Manager hace los asientos

Cada documento tiene un patrón fijo. Algunos ejemplos, cada uno por un importe de 100 sin impuestos:

**Un pago de alquiler desde la cuenta bancaria**

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Alquiler | 100.00 | |
| Efectivo y equivalentes de Efectivo | | 100.00 |

**Una factura de venta por consultoría**

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 100.00 | |
| Ingresos por consultoría | | 100.00 |

**Un recibo de ese cliente, que paga la factura**

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Efectivo y equivalentes de Efectivo | 100.00 | |
| Cuentas por cobrar | | 100.00 |

En los documentos usted solo eligió «qué cuenta bancaria», «qué cliente» y «qué cuenta de ingresos o de gastos». El otro lado venía dado por el tipo de documento.

La lista completa está en [Qué contabiliza cada transacción](/reference/postings/).

## El libro mayor está siempre al día

Manager no almacena asientos del libro mayor. Los calcula a partir de sus documentos cada vez que muestra una cifra. De ahí se siguen tres cosas útiles:

- **No hay un paso de «contabilizar».** Un documento afecta a los informes en el momento en que usted lo guarda.
- **Editar lo corrige todo.** Si cambia el importe, la fecha o la cuenta de una factura antigua, todos los informes reflejan el cambio. No hay nada que revertir ni que volver a introducir.
- **Eliminar lo quita de verdad.** Un documento eliminado no deja rastro en las cuentas.

Esa libertad es la razón por la que Manager tiene también una [fecha de bloqueo](/accountants/lock-date/): cuando un período es definitivo, usted lo bloquea para que nadie lo modifique por accidente.

## Vea los asientos que hay detrás de cualquier número

En la pestaña `Summary`, cada saldo es un enlace. Haga clic en la cifra que está junto a `Accounts receivable` y Manager muestra quién debe el dinero. Haga clic en el saldo de un cliente y aparecen las facturas y los recibos que lo componen. Haga clic en la cifra que está junto a una cuenta de gastos y verá todas las transacciones de esa cuenta, con las columnas `Debit` y `Credit`.

Cuando un número parece incorrecto, así se averigua por qué: haga clic en él y siga haciendo clic hasta llegar al documento.

## Cuentas que nunca tiene que crear

Algunas cuentas aparecen por sí solas cuando usted empieza a usar una función:

| Cuando añade | Manager añade la cuenta |
|---|---|
| Una cuenta bancaria o de efectivo | `Cash & cash equivalents` |
| Un cliente | `Accounts receivable` |
| Un proveedor | `Accounts payable` |
| Un artículo de inventario | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un empleado | `Employee clearing account` |
| Un activo fijo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un código de impuesto | `Tax payable` |

Cada una es una sola línea del estado de situación financiera que suma muchos saldos más pequeños. `Accounts receivable` es el total que deben todos los clientes; el importe de cada cliente está en la pestaña `Customers`. Los contadores las llaman **cuentas de control**. Puede cambiarles el nombre y puede dividirlas, pero no puede eliminarlas mientras la función esté en uso. Más información en [Cuentas de control](/accountants/control-accounts/).

Las cuentas de ingresos y gastos las diseña usted. Consulte [Catálogo de cuentas](/accountants/chart-of-accounts/).

## Cuando Manager no sabe dónde poner algo

Si guarda una línea sin elegir una cuenta, el importe va a una cuenta llamada `Suspense`. Aparece en la pestaña `Summary` solo cuando contiene algo. Trátela como una lista de tareas pendientes: haga clic en el saldo, abra cada transacción y elija la cuenta correcta. Una contabilidad terminada no tiene saldo en `Suspense`. Consulte [La cuenta Sin clasificar](/accountants/suspense/).
