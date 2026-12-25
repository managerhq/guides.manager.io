---
title: "Cómo lleva Manager la contabilidad por ti"
navTitle: "Cómo lleva Manager la contabilidad"
description: "Tú registras lo que ha ocurrido como un cobro, un pago o una factura. Manager lo convierte en partida doble. Así se relacionan las dos cosas."
sourceHash: "1e9c951303ec"
---
Los sistemas de contabilidad más antiguos, y la mayoría de los manuales, parten del libro diario: escribes un asiento y luego lo pasas al libro mayor. Manager funciona al revés. Tú registras **lo que ha ocurrido**, con el tipo de documento que una empresa ya tiene, y Manager deduce el asiento.

## Tú registras documentos

| Qué ha ocurrido | Qué introduces en Manager | Pestaña |
|---|---|---|
| Ha entrado dinero en una cuenta de banco o de efectivo | Un cobro | `Receipts` |
| Ha salido dinero de una cuenta de banco o de efectivo | Un pago | `Payments` |
| Has movido dinero entre tus propias cuentas | Una transferencia entre cuentas | `Inter Account Transfers` |
| Has facturado a un cliente que pagará más adelante | Una factura de venta | `Sales Invoices` |
| Un proveedor te ha facturado y pagarás más adelante | Una factura de compra | `Purchase Invoices` |
| Has hecho una devolución a un cliente o has reducido lo que debe | Una nota de crédito | `Credit Notes` |
| Un proveedor ha reducido lo que le debes | Una nota de débito | `Debit Notes` |
| Alguien ha pagado de su bolsillo un gasto de la empresa | Una reclamación de gastos | `Expense Claims` |
| Has calculado la paga de un trabajador | Un recibo de nómina | `Payslips` |
| Cualquier cosa que no encaja en ningún otro sitio | Un asiento del diario | `Journal Entries` |

Cada pestaña se activa solo cuando la necesitas. Una empresa que vende al contado y no tiene existencias puede usar `Bank and Cash Accounts`, `Receipts` y `Payments` y nada más. Consulta [Elige tus pestañas](/start/tabs/).

## Manager hace los asientos

Cada documento tiene un esquema fijo. Unos cuantos ejemplos, cada uno por un importe de 100 y sin impuestos:

**Un pago de alquiler desde la cuenta bancaria**

| Cuenta | Debe | Haber |
|---|--:|--:|
| Alquileres | 100.00 | |
| Efectivo y equivalentes de efectivo | | 100.00 |

**Una factura de venta por servicios de consultoría**

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 100.00 | |
| Ingresos por consultoría | | 100.00 |

**Un cobro de ese cliente, que paga la factura**

| Cuenta | Debe | Haber |
|---|--:|--:|
| Efectivo y equivalentes de efectivo | 100.00 | |
| Cuentas a cobrar | | 100.00 |

En los documentos solo elegiste «qué cuenta bancaria», «qué cliente» y «qué cuenta de ingresos o de gastos». El otro lado venía dado por el tipo de documento.

La lista completa está en [Qué contabiliza cada transacción](/reference/postings/).

## El libro mayor está siempre al día

Manager no guarda los apuntes del libro mayor. Los calcula a partir de tus documentos cada vez que muestra una cifra. De ahí se siguen tres cosas útiles:

- **No hay un paso de «contabilizar».** Un documento afecta a los informes en el momento en que lo guardas.
- **Editar lo corrige todo.** Si cambias el importe, la fecha o la cuenta de una factura antigua, todos los informes reflejan el cambio. No hay nada que anular y volver a introducir.
- **Eliminar lo quita de verdad.** Un documento eliminado no deja rastro en las cuentas.

Por esa libertad Manager tiene también una [fecha de bloqueo](/accountants/lock-date/): cuando un periodo es definitivo, lo bloqueas para que nadie lo modifique por error.

## Mira los asientos que hay detrás de cualquier número

En la pestaña `Summary` (el resumen), cada saldo es un enlace. Haz clic en la cifra que hay junto a `Accounts receivable` y Manager muestra quién debe el dinero. Haz clic en el saldo de un cliente y aparecen las facturas y los cobros que lo componen. Haz clic en la cifra que hay junto a una cuenta de gastos y ves todas las transacciones de esa cuenta, con las columnas `Debit` y `Credit`.

Cuando un número parece incorrecto, así se averigua por qué: haz clic en él y sigue haciendo clic hasta llegar al documento.

## Cuentas que nunca tienes que crear

Algunas cuentas aparecen solas cuando empiezas a usar una función:

| Cuando añades | Manager añade la cuenta |
|---|---|
| Una cuenta de banco o de efectivo | `Cash & cash equivalents` |
| Un cliente | `Accounts receivable` |
| Un proveedor | `Accounts payable` |
| Un artículo de existencias | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un trabajador | `Employee clearing account` |
| Un elemento del inmovilizado material | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un código de impuesto | `Tax payable` |

Cada una es una sola línea del balance que suma muchos saldos más pequeños. `Accounts receivable` es el total que deben todos los clientes; el importe de cada cliente está en la pestaña `Customers`. Los contables las llaman **cuentas de control**. Puedes cambiarles el nombre y puedes dividirlas, pero no puedes eliminarlas mientras la función esté en uso. Más información en [Cuentas de control](/accountants/control-accounts/).

Las cuentas de ingresos y gastos las diseñas tú. Consulta [Cuadro de cuentas](/accountants/chart-of-accounts/).

## Cuando Manager no sabe dónde poner algo

Si guardas una línea sin elegir una cuenta, el importe va a una cuenta llamada `Suspense`. Aparece en la pestaña `Summary` solo cuando contiene algo. Tómala como una lista de tareas pendientes: haz clic en el saldo, abre cada transacción y elige la cuenta correcta. Una contabilidad terminada no tiene saldo en `Suspense`. Consulta [La cuenta «Sin clasificar»](/accountants/suspense/).
