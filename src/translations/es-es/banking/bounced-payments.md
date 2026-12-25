---
title: "Pagos devueltos y anulados"
navTitle: "Pagos devueltos"
description: "Qué hacer cuando el cheque de un cliente se devuelve impagado o el banco retira un ingreso que ya habías registrado."
sourceHash: "15e4fd83a520"
---
Registraste un cobro de un cliente. Después, el cheque se devuelve impagado o el banco anula el ingreso. El cliente te sigue debiendo el dinero, y tu contabilidad tiene que reflejarlo.

Cuál de las tres soluciones usar depende de una pregunta: **¿llegó a aparecer el dinero en tu extracto bancario?**

| Qué ocurrió en el banco | Qué hacer en Manager |
|---|---|
| Nada todavía. El cheque se volverá a presentar | Dejar el cobro pendiente |
| Nada. El cheque no vale nada y nunca llegó a tu extracto | Eliminar el cobro |
| El ingreso apareció en el extracto y después se retiró | Registrar la anulación como un pago |

## Dejarlo pendiente

Usa esta opción cuando el problema es temporal y el banco volverá a aceptar el cheque.

Edita el cobro, pon `Cleared` en `On a later date` y deja la fecha vacía. El cobro queda ahora como `Pending`. Cuando el cheque por fin se cobre, introduce la fecha.

Esto solo funciona en una cuenta bancaria que tenga marcado `Can have pending transactions`. Consulta [Cuentas bancarias y de efectivo](/banking/bank-accounts/).

## Eliminar el cobro

Un cheque que nunca se atendió equivale a que no hubiera ningún pago. Si nunca apareció en tu extracto bancario, elimina el cobro. La factura vuelve a estar pendiente de cobro.

::: warning No vale para una venta al contado
Si el cobro era una venta al contado, sin factura de venta detrás, el cobro es el único registro de la venta y de las existencias que salieron. Eliminarlo elimina la venta. En ese caso anúlalo, como se describe más abajo.
:::

## Registrar la anulación

Si el banco registró el ingreso y después lo retiró, tu extracto muestra dos líneas: dinero que entra y dinero que sale. Tu contabilidad necesita las dos, o la cuenta no se podrá [conciliar](/banking/reconciliation/).

Conserva el cobro original. Registra un pago por el dinero que salió:

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha en que el banco anuló el ingreso |
| `Paid from` | La cuenta bancaria |
| `Payee` | `Customer`, y elige el cliente |
| `Account` | `Accounts receivable`, después el cliente y después la misma factura a la que se aplicó el cobro |
| Importe | El importe del cheque |
| `Description` | Por ejemplo «Cheque 1234 devuelto impagado» |

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar (el cliente) | 550.00 | |
| Efectivo y equivalentes de efectivo (la cuenta bancaria) | | 550.00 |

La factura vuelve a estar pendiente de cobro y aparece como vencida si ya ha pasado su fecha de vencimiento.

Si importas extractos bancarios, la anulación llega sola como un pago sin categorizar. Categorízala de la misma manera.

### Si no había factura

En una venta al contado no hay factura que reabrir y puede que tampoco haya ficha de cliente. Crea el cliente y después registra el pago en `Accounts receivable` y el cliente, sin factura. La venta y el movimiento de existencias se quedan como estaban, y el cliente pasa a deberte el dinero.

Cuando pague como es debido, registra un cobro en `Accounts receivable` y el cliente. Si nunca lo hace, da de baja el saldo como incobrable: consulta [Asientos del diario](/accountants/journal-entries/#write-off-a-bad-debt).

## La comisión del banco

La comisión que el banco te cobra por el cheque devuelto es un pago aparte: `Payee` el banco, y como cuenta tu cuenta de gastos bancarios.

Si repercutes la comisión al cliente, emite una factura de venta aparte por ella. No la añadas a la anulación.
