---
title: "Cuentas bancarias y de efectivo"
description: "Añada sus cuentas bancarias, cajas y tarjetas de crédito, y entienda los saldos que Manager muestra para cada una."
sourceHash: "cf1b30d7cb99"
---
En Manager, una cuenta bancaria o de efectivo es cualquier lugar donde la empresa guarda dinero: una cuenta corriente, una cuenta de ahorro, una caja registradora, la caja chica, un servicio de pago como PayPal o una tarjeta de crédito. Manager las trata todas de la misma manera.

Active la pestaña `Bank and Cash Accounts` con `Customize` si aún no lo ha hecho.

## Añadir una cuenta

1. Abra `Bank and Cash Accounts` y haga clic en `New Bank or Cash Account`.
2. Rellene el formulario y haga clic en `Create`.

| Campo | Qué introducir |
|---|---|
| `Name` | El nombre que usted da a la cuenta, por ejemplo «Cuenta de empresa ANZ» o «Caja de la tienda» |
| `Code` | Código corto opcional |
| `Currency` | Solo aparece si tiene monedas extranjeras. Déjelo vacío para su moneda local |
| `Division` | Solo aparece si usa divisiones |
| `Control account` | Solo aparece si ha creado cuentas de control personalizadas para cuentas bancarias. Úselo para mostrar una tarjeta de crédito como pasivo: consulte [Cuentas de control](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Márquelo para registrar el IBAN |
| `Can have pending transactions` | Márquelo en las cuentas en las que un pago puede registrarse antes de que el banco lo procese. Se explica más abajo |
| `Credit limit` | Márquelo para registrar un límite de descubierto o de tarjeta |
| `Inactive` | Oculta de las listas una cuenta cerrada |

Una cuenta nueva tiene saldo cero. Para introducir el dinero que ya hay en ella, vaya a `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Consulte [Saldos iniciales](/accountants/starting-balances/).

::: note Añada solo cuentas que pertenezcan a la empresa
No añada una cuenta bancaria personal ni una tarjeta personal que solo se use para la empresa de vez en cuando. En su lugar, registre lo que se compró con ella como una [reclamación de gastos](/purchases/expense-claims/).
:::

Al añadir su primera cuenta se crean dos cuentas en su catálogo de cuentas: `Cash & cash equivalents`, que suma todas sus cuentas bancarias y de efectivo en el estado de situación financiera, e `Inter Account Transfers`, que se explica en [Transferencias entre cuentas](/banking/transfers/).

## Entradas y salidas de dinero

Tres pestañas registran los movimientos de una cuenta bancaria o de efectivo:

| Pestaña | Qué registra |
|---|---|
| `Receipts` | Dinero recibido |
| `Payments` | Dinero pagado |
| `Inter Account Transfers` | Dinero movido de una de sus cuentas a otra |

Consulte [Recibos y pagos](/banking/receipts-and-payments/).

## Las columnas

| Columna | Significado |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transacciones importadas a las que todavía falta asignar una cuenta. Haga clic en el número para ocuparse de ellas |
| `Cleared balance` | El total de las transacciones que el banco ha procesado. Debe coincidir con su extracto bancario |
| `Pending deposits` | Dinero que usted ha registrado como recibido y que el banco aún no ha procesado |
| `Pending withdrawals` | Pagos que usted ha registrado y que el banco aún no ha procesado |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Lo que tendrá la cuenta cuando todo se haya procesado. Este es el saldo en sus libros |
| `Last Bank Reconciliation` | La fecha de la conciliación más reciente de la cuenta |

Use `Edit columns` para elegir cuáles se muestran.

## Pendientes y liquidadas

Algunas transacciones llevan su tiempo. Usted emite un cheque el día 28 y el proveedor lo ingresa en el banco el día 4. Usted cobra con tarjeta el viernes y el dinero llega a su cuenta el lunes.

Si en la cuenta está marcada la opción `Can have pending transactions`, cada recibo, pago y transferencia de esa cuenta tiene un campo `Cleared`:

| Opción | Significado |
|---|---|
| `On the same date` | El banco la procesó en la fecha de la transacción |
| `On a later date` | Introduzca la fecha en que apareció en el extracto bancario. Deje la fecha vacía mientras siga esperando: la transacción queda entonces como `Pending` |

En sus libros, la transacción cuenta desde su propia fecha. Para cuadrar con el extracto bancario, cuenta desde su fecha de liquidación. Esa diferencia es lo que hace que la [conciliación bancaria](/banking/reconciliation/) funcione.

Para una caja de efectivo, deje sin marcar `Can have pending transactions`. El efectivo nunca está pendiente. También puede dejarlo sin marcar en una cuenta bancaria que solo alimenta importando extractos: las transacciones importadas siempre quedan liquidadas en su propia fecha.

### Cuando una transacción pendiente se liquida

En la pestaña `Bank and Cash Accounts`, haga clic en la cifra que aparece bajo `Pending deposits` o `Pending withdrawals` para la cuenta. Manager muestra las transacciones que siguen en espera. Haga clic en `Edit` en la que ya ha llegado al banco e introduzca la fecha del extracto.

## Cuentas de efectivo

Cree una cuenta de efectivo para cada lugar donde guarde dinero físico: «Caja de la tienda», «Caja chica». Registre las ventas al contado como recibos en la caja, y el ingreso de la recaudación en el banco como una transferencia entre cuentas de la caja a la cuenta bancaria.

Cuente el efectivo con regularidad y compárelo con el saldo en Manager. Si no coinciden, registre un pago (faltante de caja) o un recibo (sobrante de caja) contra una cuenta como «Faltantes y sobrantes de caja».

## Tarjetas de crédito

Una tarjeta de crédito que pertenece a la empresa es una cuenta bancaria con saldo negativo. Las compras son pagos desde la tarjeta, así que el saldo baja. Los reembolsos y el pago de la factura de la tarjeta lo vuelven a subir.

1. Añada la tarjeta como una cuenta bancaria. Marque `Credit limit` para registrar el límite de la tarjeta.
2. Registre cada compra como un pago desde la tarjeta.
3. Registre el pago de la factura de la tarjeta como una transferencia entre cuentas de su cuenta bancaria a la tarjeta.

Si ya debía dinero en la tarjeta cuando empezó a usar Manager, introduzca su saldo inicial como un importe negativo.

Puede mostrar la tarjeta en el estado de situación financiera de dos maneras. Ambas son correctas.

| Dónde aparece la tarjeta | Cómo | Adecuado para |
|---|---|---|
| Dentro de `Cash & cash equivalents`, reduciendo su importe | No haga nada. Es la opción predeterminada | Ver de un vistazo cuánto dinero le queda una vez pagada la tarjeta |
| Como pasivo | Cree una cuenta de control personalizada para cuentas bancarias dentro de los pasivos, llamada por ejemplo «Tarjetas de crédito», y elíjala en `Control account` en la tarjeta. Consulte [Cuentas de control](/accountants/control-accounts/) | Ver por separado lo que tiene y lo que debe. Es mejor si no liquida la tarjeta todos los meses |

En la pestaña `Bank and Cash Accounts`, el saldo de la tarjeta es negativo en ambos casos. Dentro de los pasivos, en la pestaña `Summary`, el mismo saldo se muestra como un importe positivo adeudado.

## Importar extractos en lugar de teclear

Si su banco le permite descargar extractos, puede importarlos y categorizar las líneas, en lugar de introducir a mano cada recibo y cada pago. Consulte [Importar extractos bancarios](/banking/import-bank-statements/).
