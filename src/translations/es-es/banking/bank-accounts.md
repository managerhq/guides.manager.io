---
title: "Cuentas bancarias y de efectivo"
description: "Añade tus cuentas bancarias, cajas y tarjetas de crédito, y entiende los saldos que Manager muestra de cada una."
sourceHash: "cf1b30d7cb99"
---
En Manager, una cuenta bancaria o de efectivo es cualquier lugar donde la empresa guarda dinero: una cuenta corriente, una cuenta de ahorro, una caja registradora, una caja para gastos menores, un servicio de pago como PayPal o una tarjeta de crédito. Manager las trata a todas igual.

Activa la pestaña `Bank and Cash Accounts` con `Customize` si todavía no lo has hecho.

## Añadir una cuenta

1. Abre `Bank and Cash Accounts` y haz clic en `New Bank or Cash Account`.
2. Rellena el formulario y haz clic en `Create`.

| Campo | Qué introducir |
|---|---|
| `Name` | Cómo llamas a la cuenta, por ejemplo «Cuenta de empresa ANZ» o «Caja de la tienda» |
| `Code` | Código corto opcional |
| `Currency` | Solo aparece si tienes monedas extranjeras. Déjalo vacío para tu moneda base |
| `Division` | Solo aparece si usas divisiones |
| `Control account` | Solo aparece si has creado cuentas de control personalizadas para cuentas bancarias. Úsalo para mostrar una tarjeta de crédito como pasivo: consulta [Cuentas de control](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Márcalo para registrar el IBAN |
| `Can have pending transactions` | Márcalo en las cuentas en las que un pago puede registrarse antes de que el banco lo procese. Se explica más abajo |
| `Credit limit` | Márcalo para registrar el límite de un descubierto o de una tarjeta |
| `Inactive` | Oculta de las listas una cuenta cerrada |

Una cuenta nueva tiene saldo cero. Para introducir el dinero que ya hay en ella, ve a `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Consulta [Saldos de apertura](/accountants/starting-balances/).

::: note Añade solo cuentas que pertenezcan a la empresa
No añadas una cuenta bancaria personal ni una tarjeta personal que solo se use para la empresa de vez en cuando. Lo que se haya comprado con ella regístralo como una [reclamación de gastos](/purchases/expense-claims/).
:::

Al añadir tu primera cuenta se crean dos cuentas en tu cuadro de cuentas: `Cash & cash equivalents`, que suma en el balance de situación todas tus cuentas bancarias y de efectivo, e `Inter Account Transfers`, que se explica en [Transferencias entre cuentas](/banking/transfers/).

## Dinero que entra, dinero que sale

Tres pestañas registran los movimientos de una cuenta bancaria o de efectivo:

| Pestaña | Registra |
|---|---|
| `Receipts` | Dinero recibido |
| `Payments` | Dinero pagado |
| `Inter Account Transfers` | Dinero que pasa de una de tus cuentas a otra |

Consulta [Cobros y pagos](/banking/receipts-and-payments/).

## Las columnas

| Columna | Significado |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transacciones importadas a las que todavía les falta una cuenta. Haz clic en el número para ocuparte de ellas |
| `Cleared balance` | El total de las transacciones que el banco ya ha procesado. Debe coincidir con tu extracto bancario |
| `Pending deposits` | Dinero que has registrado como recibido y que el banco todavía no ha procesado |
| `Pending withdrawals` | Pagos que has registrado y que el banco todavía no ha procesado |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Lo que habrá en la cuenta cuando todo se haya procesado. Este es el saldo de tu contabilidad |
| `Last Bank Reconciliation` | La fecha de la última conciliación de la cuenta |

Usa `Edit columns` para elegir cuáles se muestran.

## Pendientes y compensadas

Algunas transacciones tardan. Extiendes un cheque el día 28 y el proveedor lo ingresa el día 4. Cobras con tarjeta el viernes y el dinero llega a tu cuenta el lunes.

Si en la cuenta está marcado `Can have pending transactions`, cada cobro, pago y transferencia de esa cuenta tiene un campo `Cleared`, que indica cuándo la compensó el banco, es decir, cuándo la procesó:

| Opción | Significado |
|---|---|
| `On the same date` | El banco la procesó en la fecha de la transacción |
| `On a later date` | Introduce la fecha en que apareció en el extracto bancario. Deja la fecha vacía mientras sigas esperando: la transacción queda entonces como `Pending` |

En tu contabilidad, la transacción cuenta desde su propia fecha. Para cuadrar con el extracto bancario, cuenta desde su fecha de compensación. Esa diferencia es lo que hace que la [conciliación bancaria](/banking/reconciliation/) funcione. En pantalla, Manager usa la misma palabra, «Conciliado», para este campo y para la conciliación; en estas guías, «compensada» quiere decir procesada por el banco, y «conciliada», comprobada con el extracto.

En una caja de efectivo, deja `Can have pending transactions` sin marcar. El efectivo nunca está pendiente. También puedes dejarlo sin marcar en una cuenta bancaria que solo alimentas importando extractos: las transacciones importadas siempre quedan compensadas en su propia fecha.

### Cuando una transacción pendiente se compensa

En la pestaña `Bank and Cash Accounts`, haz clic en la cifra que aparece en `Pending deposits` o en `Pending withdrawals` de la cuenta. Manager muestra las transacciones que siguen a la espera. Haz clic en `Edit` en la que ya ha llegado al banco e introduce la fecha del extracto.

## Cuentas de efectivo

Crea una cuenta de efectivo por cada lugar donde guardes dinero en metálico: «Caja de la tienda», «Caja para gastos menores». Registra las ventas al contado como cobros en la caja, y el ingreso de la recaudación en el banco como una transferencia entre cuentas de la caja a la cuenta bancaria.

Cuenta el efectivo con regularidad y compáralo con el saldo de Manager. Si no coinciden, registra un pago (falta efectivo) o un cobro (sobra efectivo) contra una cuenta como «Diferencias de caja».

## Tarjetas de crédito

Una tarjeta de crédito que pertenece a la empresa es una cuenta bancaria con saldo negativo. Las compras son pagos desde la tarjeta, así que el saldo baja. Las devoluciones y el pago de la liquidación de la tarjeta lo hacen subir de nuevo.

1. Añade la tarjeta como una cuenta bancaria. Marca `Credit limit` para registrar el límite de la tarjeta.
2. Registra cada compra como un pago desde la tarjeta.
3. Registra el pago de la liquidación de la tarjeta como una transferencia entre cuentas de tu cuenta bancaria a la tarjeta.

Si ya debías dinero en la tarjeta cuando empezaste a usar Manager, introduce su saldo de apertura como un importe negativo.

Puedes mostrar la tarjeta en el balance de situación de dos maneras. Las dos son correctas.

| Dónde aparece la tarjeta | Cómo | Útil para |
|---|---|---|
| Dentro de `Cash & cash equivalents`, restando | No hagas nada. Es lo predeterminado | Ver de un vistazo cuánto dinero te queda una vez pagada la tarjeta |
| Como pasivo | Crea en el pasivo una cuenta de control personalizada para cuentas bancarias, llamada por ejemplo «Tarjetas de crédito», y elígela en `Control account` en la tarjeta. Consulta [Cuentas de control](/accountants/control-accounts/) | Ver por separado lo que tienes y lo que debes. Mejor si no liquidas la tarjeta todos los meses |

En la pestaña `Bank and Cash Accounts`, el saldo de la tarjeta es negativo en ambos casos. En el pasivo de la pestaña `Summary` (el resumen), ese mismo saldo se muestra como un importe positivo que debes.

## Importar extractos en lugar de teclear

Si tu banco te permite descargar extractos, puedes importarlos y categorizar las líneas, en lugar de introducir a mano cada cobro y cada pago. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).
