---
title: "Importar extractos bancarios"
description: "Descargue de su banco un archivo de extracto, impórtelo y convierta las líneas en recibos y pagos categorizados."
sourceHash: "620e975c6a2b"
---
En lugar de teclear cada recibo y cada pago, puede descargar un archivo de su banco y dejar que Manager los cree. Después, usted le indica a Manager a qué correspondía cada uno.

## 1. Descargar un archivo de su banco

En su banca en línea, busque «exportar» o «descargar transacciones». Elija uno de estos formatos si se lo ofrecen:

| Formato | Extensión del archivo | Notas |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiable |
| QIF | `.qif` | Fiable |
| MT940 | `.sta`, `.swi`, `.940` | Fiable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiable |
| IIF | `.iif` | Fiable |
| CSV | `.csv` | Funciona si el archivo tiene una fila de encabezados. Véase más abajo |

Los extractos en PDF no se pueden importar.

### Si usa CSV

Un archivo CSV es una tabla sencilla, y cada banco organiza la suya de forma distinta. Manager necesita:

- Una primera fila con los encabezados de las columnas.
- Una columna de fecha, con un encabezado como ``Date`` o ``Transaction Date``.
- Una columna de importe, con un encabezado como ``Amount``. O bien dos columnas, ``Debit`` y ``Credit``.
- Opcionalmente, ``Description``, ``Payee`` y ``Reference``.

Si el archivo de su banco tiene otros encabezados, ábralo en una hoja de cálculo, cambie los nombres de los encabezados y guárdelo de nuevo como CSV.

Un archivo CSV no indica si 03/04 es el 3 de abril o el 4 de marzo. Manager lo deduce a partir de todas las fechas del archivo. Un archivo que solo abarca los doce primeros días de un mes no le da ninguna pista, así que compruebe las fechas después de importar uno de esos. Use CSV solo si su banco no ofrece ninguno de los otros formatos.

## 2. Importar

1. Abra `Bank and Cash Accounts`.
2. Haga clic en `Import bank statement`.
3. Elija la cuenta bancaria y el archivo. Haga clic en `Next`.
4. Manager muestra un resumen: el saldo antes y después, cuántas transacciones se importarán y cuántas ha reconocido como ya importadas.
5. Haga clic en `Import`.

También puede empezar desde dentro de una cuenta: haga clic en su `Cleared balance` y después en `Import bank statement`. La cuenta queda entonces ya elegida.

Cada entrada de dinero se convierte en un recibo. Cada salida de dinero se convierte en un pago. Todos se crean sin cuenta, de modo que quedan **sin categorizar**.

Cada uno lleva la fecha, la descripción y la referencia del extracto, y queda liquidado en su propia fecha. Quién pagó, o a quién se pagó, se deja vacío, porque un extracto no dice si un nombre corresponde a un cliente, a un proveedor o a ninguno de los dos. Rellene `Paid by` o `Payee` con una regla bancaria o editando la transacción.

### Los extractos que se solapan no causan problemas

Si una línea del archivo tiene la misma fecha y el mismo importe que una transacción liquidada que ya está en esa cuenta bancaria, Manager la considera ya importada y la omite. Así puede descargar «los últimos 30 días» cada semana sin crear duplicados.

En raras ocasiones, esa misma comprobación puede omitir una línea que no es un duplicado. Si dos transacciones distintas del mismo importe se liquidaron el mismo día y usted ya había introducido una de ellas a mano, Manager no puede saber a cuál de las dos corresponden las líneas del archivo. Compruebe el número de transacciones reconocidas como ya importadas antes de hacer clic en `Import`, y después compare `Cleared balance` con el extracto.

### Fecha de bloqueo

Las líneas con fecha igual o anterior a la [fecha de bloqueo](/accountants/lock-date/) se omiten.

## 3. Categorizar

Después de una importación, la pestaña `Bank and Cash Accounts` muestra cantidades bajo `Uncategorized Receipts` y `Uncategorized Payments`. Hasta que se ocupe de ellas, sus importes permanecen en la cuenta `Suspense`.

Haga clic en una de las cantidades. Manager muestra las transacciones sin categorizar de esa cuenta.

Para cada línea hay tres posibilidades:

| Situación | Qué hacer |
|---|---|
| Coincide una regla bancaria | Manager muestra la cuenta que sugiere la regla. Marque la fila |
| No coincide ninguna regla y este tipo de transacción se repetirá | Cree una regla a partir de la fila. Se rellena por usted con la descripción de la línea. Consulte [Reglas bancarias](/banking/bank-rules/) |
| Un caso único | Abra la transacción con `Edit` y elija la cuenta |

Cuando haya marcado las filas cuyas sugerencias son correctas, haga clic en `Batch Update`. Manager aplica las cuentas sugeridas a todas ellas de una vez.

Repita el proceso con los pagos.

## 4. Ocuparse de las líneas especiales

Algunas líneas no son simples ingresos o gastos.

| Línea del extracto | Cómo categorizarla |
|---|---|
| Un cliente que paga una factura | `Accounts receivable` → el cliente. Deje la factura en automático o elíjala |
| Usted paga la factura de un proveedor | `Accounts payable` → el proveedor |
| Una transferencia hacia o desde otra de sus cuentas | `Inter Account Transfers`. Consulte [Transferencias entre cuentas](/banking/transfers/) |
| Salarios pagados | `Employee clearing account` → el empleado |
| Retiros o aportaciones del propietario | `Capital Accounts` → el propietario |
| Un depósito que cubre varias facturas | Edite el recibo y añada una línea por factura |

::: warning No lo registre dos veces
Si ya introdujo a mano un recibo por el pago de un cliente y después ese mismo pago llega en una importación con una fecha distinta, lo tendrá dos veces. Para una cuenta determinada, introduzca los pagos a mano o bien confíe en las importaciones. Si hace las dos cosas, asegúrese de que la fecha de liquidación y el importe del que introdujo a mano coincidan con el extracto, para que Manager reconozca la línea como ya importada.
:::

::: tip Importar ahorra teclear, no revisar
Repase lo que se ha importado y cómo se ha categorizado. Una regla puede coincidir con una transacción en la que usted no pensaba cuando la escribió.
:::

## 5. Comprobar el saldo

Después de categorizar, compare `Cleared balance` de la cuenta con el saldo final de su extracto bancario. Deben ser iguales. Después, déjelo registrado formalmente con una [conciliación bancaria](/banking/reconciliation/).

## Deshacer una importación

Si importó el archivo equivocado o lo importó en la cuenta equivocada, abra `History` en la parte superior derecha de la empresa y deshaga la importación desde allí. O bien use `Batch Delete` en las pestañas `Receipts` y `Payments` para quitar las transacciones que creó.
