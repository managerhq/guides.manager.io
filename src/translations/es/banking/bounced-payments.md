---
title: "Pagos devueltos y revertidos"
description: "Qué hacer cuando el cheque de un cliente es devuelto sin pagar o el banco retira un depósito que usted ya había registrado."
navTitle: "Pagos devueltos"
sourceHash: "15e4fd83a520"
---
Usted registró un recibo de un cliente. Después, el cheque es devuelto sin pagar o el banco revierte el depósito. El cliente le sigue debiendo, y sus libros deben reflejarlo.

Cuál de las tres soluciones debe usar depende de una sola pregunta: **¿llegó el dinero a aparecer en su extracto bancario?**

| Qué ocurrió en el banco | Qué hacer en Manager |
|---|---|
| Nada todavía. El cheque se volverá a presentar | Deje el recibo pendiente |
| Nada. El cheque no vale nada y nunca llegó a su extracto | Elimine el recibo |
| El depósito apareció en el extracto y después fue retirado | Registre la reversión como un pago |

## Dejarlo pendiente

Use esta solución cuando el problema es temporal y el banco volverá a aceptar el cheque.

Edite el recibo, ponga `Cleared` en `On a later date` y deje la fecha vacía. El recibo queda ahora como `Pending`. Cuando el cheque por fin se cobre, introduzca la fecha.

Esto solo funciona en una cuenta bancaria que tenga marcada la opción `Can have pending transactions`. Consulte [Cuentas bancarias y de efectivo](/banking/bank-accounts/).

## Eliminar el recibo

Un cheque que nunca se llegó a pagar equivale a que no hubiera ningún pago. Si nunca apareció en su extracto bancario, elimine el recibo. La factura vuelve a quedar sin pagar.

::: warning No sirve para una venta al contado
Si el recibo era una venta al contado, sin una factura de venta detrás, el recibo es el único registro de la venta y de las existencias que salieron. Eliminarlo elimina la venta. En su lugar, reviértalo como se describe más abajo.
:::

## Registrar la reversión

Si el banco registró el depósito y después lo retiró, su extracto muestra dos líneas: una entrada y una salida de dinero. Sus libros necesitan las dos; de lo contrario, la cuenta no se podrá [conciliar](/banking/reconciliation/).

Conserve el recibo original. Registre un pago por el dinero que salió:

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha en que el banco revirtió el depósito |
| `Paid from` | La cuenta bancaria |
| `Payee` | `Customer`, y elija el cliente |
| `Account` | `Accounts receivable`, después el cliente y después la misma factura a la que se aplicó el recibo |
| Importe | El importe del cheque |
| `Description` | Por ejemplo, «Cheque 1234 devuelto sin pagar» |

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar (el cliente) | 550.00 | |
| Efectivo y equivalentes de Efectivo (la cuenta bancaria) | | 550.00 |

La factura vuelve a estar sin pagar y aparece como vencida si su fecha de vencimiento ya ha pasado.

Si importa extractos bancarios, la reversión llega por sí sola como un pago sin categorizar. Categorícela de la misma manera.

### Si no había factura

En una venta al contado no hay ninguna factura que reabrir y quizá tampoco exista una ficha del cliente. Cree el cliente y después registre el pago en `Accounts receivable` y el cliente, sin factura. La venta y el movimiento de existencias quedan como estaban, y el cliente pasa a deberle el dinero.

Cuando el cliente pague como es debido, registre un recibo en `Accounts receivable` y el cliente. Si nunca lo hace, dé de baja el saldo como deuda incobrable: consulte [Asientos de diario](/accountants/journal-entries/#write-off-a-bad-debt).

## La comisión del banco

La comisión que el banco le cobra por el cheque devuelto es un pago aparte: en `Payee`, el banco; como cuenta, su cuenta de gastos bancarios.

Si repercute la comisión al cliente, emita una factura de venta aparte por ella. No la añada a la reversión.
