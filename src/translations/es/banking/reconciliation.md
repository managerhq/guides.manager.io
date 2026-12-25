---
title: "Conciliación bancaria"
description: "Compruebe que sus registros coinciden con el extracto bancario y encuentre la diferencia cuando no es así."
sourceHash: "27eb22e19144"
---
Conciliar significa comprobar que el saldo en Manager coincide con el saldo de su extracto bancario en la misma fecha. Así se detectan transacciones que faltan, duplicados, importes erróneos y transacciones en la cuenta equivocada. Hágalo con todas las cuentas, cada vez que llegue un extracto.

## La idea

Sus libros y los registros del banco describen la misma cuenta, con una diferencia: **el momento**. Usted registra un pago el día en que lo hace. El banco lo registra el día en que lo procesa.

Manager resuelve esto con la fecha de liquidación de cada transacción (consulte [Cuentas bancarias y de efectivo](/banking/bank-accounts/)):

- **Saldo liquidado a una fecha** = todo lo que el banco había procesado hasta esa fecha. Esta es la cifra que debe ser igual a la del extracto.
- Las transacciones **pendientes** están en sus libros pero todavía no en un extracto.

Practique con el ejemplo siguiente. Empieza con un error en los libros. Cuando lo haya corregido, use el botón «+ Añadir» de la parte superior para probar con un importe mal tecleado y, después, con un cheque que el banco aún no ha procesado.

<div data-widget="reconciliation"></div>

## Conciliar una cuenta

Active la pestaña `Bank Reconciliations` con `Customize`.

1. Abra `Bank Reconciliations` y haga clic en `New Bank Reconciliation`.
2. Introduzca:
   - `Date`: la fecha de cierre del extracto bancario.
   - `Bank account`: la cuenta.
   - `Statement balance`: el saldo final impreso en el extracto.
3. Haga clic en `Create`.

Manager compara el saldo del extracto con el total de todas las transacciones de la cuenta que se habían liquidado en esa fecha o antes.

| `Status` | Significado |
|---|---|
| `Reconciled` | Los dos coinciden. Ha terminado |
| `Not reconciled` | No coinciden. La columna `Discrepancy` muestra por cuánto |

No hay que ir marcando las líneas una por una. Si los totales coinciden en la fecha del extracto, la cuenta está conciliada.

Haga clic en `View` en una conciliación para ver el detalle del cálculo, que puede imprimir para sus archivos:

| Línea | Significado |
|---|---|
| `Closing balance as per bank statement` | La cifra que usted introdujo |
| `Pending deposit`, `Pending withdrawal` | Una línea por cada transacción que estaba en sus libros en esa fecha y que el banco aún no había procesado |
| `Adjusted closing balance as per bank statement` | El saldo del extracto después de esas partidas pendientes |
| `Closing balance as per balance sheet` | El saldo de la cuenta en sus libros en esa fecha |
| `Discrepancy` | La diferencia entre las dos últimas. Es cero cuando la cuenta está conciliada |

## Encontrar una diferencia

Haga clic en el importe de `Discrepancy`. Manager le guía paso a paso en la comprobación:

1. Muestra el saldo final que usted introdujo y el de la conciliación anterior, si la hay. Asegúrese de haberlos tecleado correctamente.
2. Muestra las transacciones que siguen pendientes. Compruebe si alguna de ellas había llegado en realidad al banco antes de la fecha del extracto. Si es así, haga clic en `Edit` e introduzca la fecha de liquidación.
3. Muestra las transacciones liquidadas desde la conciliación anterior, con los botones `New Receipt` y `New Payment` para las líneas que falten. El movimiento neto de estas transacciones debe ser igual a la diferencia entre los dos saldos finales.

Compare la lista con el extracto.

| Qué encuentra | Solución |
|---|---|
| Una línea del extracto que no está en Manager | Introduzca el recibo o el pago que falta. Las comisiones y los intereses bancarios son los sospechosos habituales |
| Una transacción en Manager que no está en el extracto | Si aún no ha llegado al banco, edítela y ponga `Cleared` en `On a later date` sin fecha, para que quede pendiente. Si no debería existir, elimínela |
| La misma transacción dos veces | Elimine una |
| Un importe distinto | Corrija el importe en Manager |
| Importe correcto, cuenta equivocada | Edite la transacción y elija la cuenta bancaria correcta |
| Una fecha de liquidación posterior a la fecha del extracto, o anterior, cuando el extracto dice otra cosa | Corrija la fecha de liquidación |

Trucos útiles:

- **La diferencia es igual al importe de una transacción:** esa transacción falta o está duplicada.
- **La diferencia es el doble del importe de una transacción:** un recibo se introdujo como pago o al revés.
- **La diferencia es divisible entre 9:** se intercambiaron dos dígitos, por ejemplo 540 tecleado como 450.
- **La lista es larga:** Manager le ofrece introducir un saldo final para una fecha a mitad del período. Lea en su extracto el saldo de ese día e introdúzcalo. La mitad que coincide queda conciliada y usted solo tiene que revisar la otra mitad. Repita el proceso y pronto estará revisando unos pocos días en lugar de un mes.
- **La diferencia existe desde un extracto anterior:** concilie primero la fecha anterior. Avance a partir de la última fecha que quedó conciliada.

Una vez que haya corregido la causa, el estado cambia a `Reconciled` por sí solo. No necesita editar la conciliación.

## Cheques y depósitos en tránsito

Un cheque emitido el 28 de junio que el banco procesa el 3 de julio es correcto en los dos sitios:

- En sus libros, el dinero salió el 28 de junio. El estado de resultados de junio y el estado de situación financiera al 30 de junio lo incluyen.
- En el extracto al 30 de junio no aparece. Su fecha de liquidación es el 3 de julio, así que la conciliación al 30 de junio lo deja fuera.

Por eso la cuenta necesita tener marcada la opción `Can have pending transactions`: da a cada transacción una fecha de liquidación distinta de su propia fecha.

## Con qué frecuencia

Como mínimo cada mes, para todas las cuentas bancarias y tarjetas de crédito. Si importa extractos cada semana, comparar `Cleared balance` con el saldo del banco lleva unos segundos cada vez.

## Después de conciliar

La pestaña `Bank and Cash Accounts` muestra la fecha en `Last Bank Reconciliation`. Cuando todo un período esté conciliado y revisado, considere establecer la [fecha de bloqueo](/accountants/lock-date/).
