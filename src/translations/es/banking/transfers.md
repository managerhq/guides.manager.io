---
title: "Transferencias entre cuentas"
description: "Mueva dinero entre sus propias cuentas bancarias y de efectivo sin que parezca un ingreso o un gasto."
sourceHash: "5e8de1d3eefe"
---
Mover dinero de una de sus cuentas a otra no hace a la empresa ni más rico ni más pobre. No debe aparecer como un ingreso en una cuenta y un gasto en la otra. Manager tiene un documento para ello: la transferencia entre cuentas.

Transferencias habituales:

- Ingresar en el banco el efectivo de la caja
- Reponer la caja chica
- Pasar dinero a una cuenta de ahorro
- Pagar una tarjeta de crédito
- Mover fondos entre una cuenta en moneda extranjera y su cuenta principal

## Registrar una transferencia

Active `Inter Account Transfers` con `Customize`. Ábrala y haga clic en `New Inter Account Transfer`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se movió el dinero |
| `Reference` | Opcional |
| `Description` | Opcional |
| `Paid from` | La cuenta de la que salió el dinero |
| `Amount` | Cuánto |
| `Received in` | La cuenta a la que llegó el dinero |

Si alguna de las dos cuentas puede tener transacciones pendientes, cada lado tiene su propio campo `Cleared`, porque el dinero puede salir de un banco el lunes y llegar al otro el miércoles.

Haga clic en `Create`. Una cuenta baja y la otra sube por el mismo importe.

Una transferencia no aparece en las pestañas `Receipts` ni `Payments`. La verá en la pestaña `Inter Account Transfers` y en las transacciones de cada una de las dos cuentas.

Registrar una transferencia no mueve ningún dinero. Usted todavía tiene que hacer la transferencia en el banco o llevar el efectivo.

## Transferencias entre monedas

Si las dos cuentas están en monedas distintas, aparece un segundo campo `Amount` junto a `Received in`. Introduzca lo que salió de la primera cuenta y lo que llegó a la segunda. El tipo de cambio que le aplicó el banco se desprende de los dos importes.

Si las dos cuentas están en monedas extranjeras, distintas entre sí, aparece además un campo `Exchange rate` para que Manager pueda valorar la transferencia en su moneda local. Consulte [Transacciones en moneda extranjera](/currencies/transactions/).

## Transferencias y extractos bancarios importados

Cuando importa los extractos de las dos cuentas, una transferencia aparece dos veces: como un pago en el extracto de una cuenta y como un recibo en el de la otra. Si categorizara uno como gasto y el otro como ingreso, ambos estarían mal.

Categorice los dos en la cuenta `Inter Account Transfers` y, en cada uno, elija la otra cuenta bancaria:

| Línea importada | Cuenta | Después elija |
|---|---|---|
| Pago de 2,000 desde la cuenta principal | `Inter Account Transfers` | Cuenta de ahorro |
| Recibo de 2,000 en la cuenta de ahorro | `Inter Account Transfers` | Cuenta principal |

Los dos se compensan entre sí. `Inter Account Transfers` es una cuenta puente: el dinero pasa por ella y su saldo debe terminar en cero.

Si solo importa los extractos de una de las dos cuentas, registre en su lugar la transferencia a mano como una transferencia entre cuentas y omita la línea importada; de lo contrario, la otra cuenta nunca recibirá su parte.

::: warning Un saldo en Transferencias entre Cuentas
Si `Inter Account Transfers` muestra un saldo en la pestaña `Summary`, falta un lado de una transferencia: se categorizó allí un pago y no el recibo correspondiente, o los importes no coinciden. Haga clic en el saldo para ver las transacciones y encontrar la que no tiene pareja.
:::

Una [regla bancaria](/banking/bank-rules/) puede hacerlo por usted. Por ejemplo: la descripción contiene `TRANSFER TO SAVINGS`, cuenta `Inter Account Transfers`.
