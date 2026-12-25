---
title: "Conciliación bancaria"
description: "Demuestra que tus registros coinciden con el extracto bancario y encuentra la diferencia cuando no coinciden."
sourceHash: "27eb22e19144"
---
Conciliar significa comprobar que el saldo de Manager coincide con el saldo de tu extracto bancario en la misma fecha. Así se detectan transacciones que faltan, duplicados, importes erróneos y transacciones en una cuenta equivocada. Hazlo con todas las cuentas, cada vez que llegue un extracto.

## La idea

Tu contabilidad y los registros del banco describen la misma cuenta, con una diferencia: **el momento**. Tú registras un pago el día en que lo haces. El banco lo registra el día en que lo procesa.

Manager resuelve esto con la fecha de compensación de cada transacción, que es la fecha en que el banco la procesó (consulta [Cuentas bancarias y de efectivo](/banking/bank-accounts/)):

- **Saldo conciliado en una fecha** = todo lo que el banco había procesado hasta esa fecha. Esta es la cifra que debe ser igual a la del extracto.
- Las transacciones **pendientes** están en tu contabilidad, pero todavía no en un extracto.

Practica con el ejemplo de abajo. Empieza con un error en la contabilidad. Cuando lo hayas corregido, usa el botón «+ Añadir» de la parte superior para probar con un importe mal tecleado, y después con un cheque que el banco todavía no ha procesado.

<div data-widget="reconciliation"></div>

## Conciliar una cuenta

Activa la pestaña `Bank Reconciliations` con `Customize`.

1. Abre `Bank Reconciliations` y haz clic en `New Bank Reconciliation`.
2. Introduce:
   - `Date`: la fecha de cierre del extracto bancario.
   - `Bank account`: la cuenta.
   - `Statement balance`: el saldo final impreso en el extracto.
3. Haz clic en `Create`.

Manager compara el saldo del extracto con el total de todas las transacciones de la cuenta que el banco había procesado en esa fecha o antes.

| `Status` | Significado |
|---|---|
| `Reconciled` | Los dos coinciden. Has terminado |
| `Not reconciled` | No coinciden. La columna `Discrepancy` muestra en cuánto |

No hay que ir punteando las líneas una por una. Si los totales coinciden en la fecha del extracto, la cuenta está conciliada.

Haz clic en `View` en una conciliación para ver el cálculo, que puedes imprimir para tu archivo:

| Línea | Significado |
|---|---|
| `Closing balance as per bank statement` | La cifra que introdujiste |
| `Pending deposit`, `Pending withdrawal` | Una línea por cada transacción que estaba en tu contabilidad en esa fecha y que el banco todavía no había procesado |
| `Adjusted closing balance as per bank statement` | El saldo del extracto después de esas partidas pendientes |
| `Closing balance as per balance sheet` | El saldo de la cuenta en tu contabilidad en esa fecha |
| `Discrepancy` | La diferencia entre las dos últimas. Cero cuando está conciliada |

## Encontrar una discrepancia

Haz clic en el importe de `Discrepancy`. Manager te guía en la comprobación:

1. Muestra el saldo final que introdujiste y el de la conciliación anterior, si la hay. Asegúrate de haberlos tecleado bien.
2. Muestra las transacciones que siguen pendientes. Comprueba si alguna había llegado en realidad al banco en la fecha del extracto. Si es así, haz clic en `Edit` e introduce la fecha de compensación.
3. Muestra las transacciones compensadas desde la conciliación anterior, con los botones `New Receipt` y `New Payment` para las líneas que faltan. El movimiento neto de estas transacciones debe ser igual a la diferencia entre los dos saldos finales.

Compara la lista con el extracto.

| Qué encuentras | Solución |
|---|---|
| Una línea del extracto que no está en Manager | Introduce el cobro o el pago que falta. Las comisiones y los intereses bancarios son los sospechosos habituales |
| Una transacción de Manager que no está en el extracto | Si todavía no ha llegado al banco, edítala y pon `Cleared` en `On a later date` sin fecha, para que quede pendiente. Si no debería existir, elimínala |
| La misma transacción dos veces | Elimina una |
| Un importe distinto | Corrige el importe en Manager |
| Importe correcto, cuenta equivocada | Edita la transacción y elige la cuenta bancaria correcta |
| Una fecha de compensación posterior a la fecha del extracto, o anterior, cuando el extracto dice otra cosa | Corrige la fecha de compensación |

Trucos útiles:

- **La discrepancia es igual al importe de una transacción:** esa transacción falta o está duplicada.
- **La discrepancia es el doble del importe de una transacción:** un cobro se introdujo como pago o al revés.
- **La discrepancia es divisible por 9:** se han intercambiado dos cifras, por ejemplo 540 tecleado como 450.
- **La lista es larga:** Manager te ofrece introducir un saldo final para una fecha a mitad del periodo. Mira en tu extracto el saldo de ese día e introdúcelo. La mitad que coincide queda conciliada y solo tienes que comprobar la otra mitad. Repítelo y pronto tendrás delante unos pocos días en lugar de un mes.
- **La discrepancia existe desde un extracto anterior:** concilia primero la fecha anterior. Avanza a partir de la última fecha que se concilió.

Cuando hayas corregido la causa, el estado cambia solo a `Reconciled`. No hace falta que edites la conciliación.

## Cheques e ingresos en tránsito

Un cheque extendido el 28 de junio que el banco procesa el 3 de julio es correcto en los dos sitios:

- En tu contabilidad, el dinero salió el 28 de junio. La cuenta de pérdidas y ganancias de junio y el balance de situación a 30 de junio lo incluyen.
- En el extracto del 30 de junio no aparece. Su fecha de compensación es el 3 de julio, así que la conciliación del 30 de junio lo deja fuera.

Por eso la cuenta necesita tener marcado `Can have pending transactions`: da a cada transacción una fecha de compensación distinta de su propia fecha.

## Con qué frecuencia

Como mínimo una vez al mes, con cada cuenta bancaria y cada tarjeta de crédito. Si importas extractos todas las semanas, comprobar `Cleared balance` con el saldo del banco lleva unos segundos cada vez.

## Después de conciliar

La pestaña `Bank and Cash Accounts` muestra la fecha en `Last Bank Reconciliation`. Cuando todo un periodo esté conciliado y comprobado, plantéate establecer la [fecha de bloqueo](/accountants/lock-date/).
