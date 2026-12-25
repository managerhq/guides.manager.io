---
title: "Transferencias entre cuentas"
description: "Mueve dinero entre tus propias cuentas bancarias y de efectivo sin que parezca un ingreso o un gasto."
sourceHash: "5e8de1d3eefe"
---
Pasar dinero de una de tus cuentas a otra no hace a la empresa ni más rica ni más pobre. No debe aparecer como un ingreso en una cuenta y un gasto en la otra. Manager tiene un documento para ello: la transferencia entre cuentas.

Transferencias habituales:

- Ingresar en el banco el efectivo de la caja
- Reponer la caja para gastos menores
- Pasar dinero a una cuenta de ahorro
- Pagar una tarjeta de crédito
- Mover fondos entre una cuenta en moneda extranjera y tu cuenta principal

## Registrar una transferencia

Activa `Inter Account Transfers` con `Customize`. Ábrela y haz clic en `New Inter Account Transfer`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se movió el dinero |
| `Reference` | Opcional |
| `Description` | Opcional |
| `Paid from` | La cuenta de la que salió el dinero |
| `Amount` | Cuánto |
| `Received in` | La cuenta a la que llegó el dinero |

Si alguna de las dos cuentas puede tener transacciones pendientes, cada lado tiene su propio campo `Cleared`, porque el dinero puede salir de un banco el lunes y llegar al otro el miércoles.

Haz clic en `Create`. Una cuenta baja y la otra sube en el mismo importe.

Una transferencia no aparece en las pestañas `Receipts` ni `Payments`. La ves en la pestaña `Inter Account Transfers` y en las transacciones de cada una de las dos cuentas.

Registrar una transferencia no mueve ningún dinero. Sigues teniendo que hacer la transferencia en el banco, o llevar el efectivo.

## Transferencias entre monedas

Si las dos cuentas están en monedas distintas, aparece un segundo `Amount` junto a `Received in`. Introduce lo que salió de la primera cuenta y lo que llegó a la segunda. El tipo de cambio que te aplicó el banco se deduce de los dos importes.

Si las dos cuentas están en monedas extranjeras, distintas entre sí, aparece además un campo `Exchange rate` para que Manager pueda valorar la transferencia en tu moneda base. Consulta [Transacciones en moneda extranjera](/currencies/transactions/).

## Las transferencias y los extractos bancarios importados

Cuando importas extractos de las dos cuentas, una transferencia aparece dos veces: como un pago en el extracto de una cuenta y como un cobro en el de la otra. Si categorizaras uno como gasto y el otro como ingreso, los dos estarían mal.

Categoriza los dos en la cuenta `Inter Account Transfers` y, en cada uno, elige la otra cuenta bancaria:

| Línea importada | Cuenta | Después elige |
|---|---|---|
| Pago de 2,000 desde la cuenta principal | `Inter Account Transfers` | Cuenta de ahorro |
| Cobro de 2,000 en la cuenta de ahorro | `Inter Account Transfers` | Cuenta principal |

Los dos se compensan entre sí. `Inter Account Transfers` es una cuenta puente: el dinero pasa por ella y debe acabar a cero.

Si solo importas extractos de una de las dos cuentas, registra a mano la transferencia como una transferencia entre cuentas y sáltate la línea importada, o la otra cuenta nunca recibirá su parte.

::: warning Un saldo en Transferencias
Si `Inter Account Transfers` muestra un saldo en la pestaña `Summary` (el resumen), falta un lado de una transferencia: un pago se categorizó ahí y el cobro correspondiente no, o los importes no coinciden. Haz clic en el saldo para ver las transacciones y encontrar la que no tiene pareja.
:::

Una [regla bancaria](/banking/bank-rules/) puede hacerlo por ti. Por ejemplo: la descripción contiene `TRANSFER TO SAVINGS`, cuenta `Inter Account Transfers`.
