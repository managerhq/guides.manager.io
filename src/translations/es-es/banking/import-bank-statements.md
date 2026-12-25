---
title: "Importar extractos bancarios"
description: "Descarga de tu banco un archivo con el extracto, impórtalo y convierte las líneas en cobros y pagos categorizados."
sourceHash: "620e975c6a2b"
---
En lugar de teclear cada cobro y cada pago, puedes descargar un archivo de tu banco y dejar que Manager los cree. Después le dices a Manager a qué correspondía cada uno.

## 1. Descarga un archivo de tu banco

En tu banca electrónica, busca «exportar» o «descargar movimientos». Elige uno de estos formatos si te lo ofrecen:

| Formato | Extensión del archivo | Notas |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiable |
| QIF | `.qif` | Fiable |
| MT940 | `.sta`, `.swi`, `.940` | Fiable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiable |
| IIF | `.iif` | Fiable |
| CSV | `.csv` | Funciona si el archivo tiene una fila de encabezados. Mira más abajo |

Los extractos en PDF no se pueden importar.

### Si usas CSV

Un archivo CSV es una tabla sencilla, y cada banco organiza la suya de una manera. Manager necesita:

- Una primera fila con los encabezados de las columnas.
- Una columna de fecha, encabezada por ejemplo con ``Date`` o ``Transaction Date``.
- Una columna de importe, encabezada por ejemplo con ``Amount``. O bien dos columnas, ``Debit`` y ``Credit``.
- Opcionalmente, ``Description``, ``Payee`` y ``Reference``.

Si el archivo de tu banco tiene otros encabezados, ábrelo en una hoja de cálculo, cambia los encabezados y guárdalo otra vez como CSV.

Un archivo CSV no dice si 03/04 es el 3 de abril o el 4 de marzo. Manager lo deduce a partir de todas las fechas del archivo. Un archivo que solo abarca los doce primeros días de un mes no le da ninguna pista, así que comprueba las fechas después de importar uno así. Usa CSV solo si tu banco no ofrece ninguno de los otros formatos.

## 2. Importa

1. Abre `Bank and Cash Accounts`.
2. Haz clic en `Import bank statement`.
3. Elige la cuenta bancaria y el archivo. Haz clic en `Next`.
4. Manager muestra un resumen: el saldo antes y después, cuántas transacciones se van a importar y cuántas ha reconocido como ya importadas.
5. Haz clic en `Import`.

También puedes empezar desde dentro de una cuenta: haz clic en su `Cleared balance` y después en `Import bank statement`. La cuenta ya está entonces elegida.

El dinero que entra se convierte en un cobro. El dinero que sale se convierte en un pago. Cada uno se crea sin cuenta, de modo que queda **sin categorizar**.

Cada uno lleva la fecha, la descripción y la referencia del extracto, y queda compensado, es decir, procesado por el banco, en su propia fecha. Quién pagó, o a quién se pagó, se deja vacío, porque un extracto no dice si un nombre es de un cliente, de un proveedor o de ninguno de los dos. Rellena `Paid by` o `Payee` con una regla bancaria o editando la transacción.

### Los extractos que se solapan no dan problemas

Si una línea del archivo tiene la misma fecha y el mismo importe que una transacción compensada que ya está en esa cuenta bancaria, Manager la considera ya importada y se la salta. Así puedes descargar «los últimos 30 días» todas las semanas sin crear duplicados.

Esa misma comprobación puede, en raras ocasiones, saltarse una línea que no es un duplicado. Si dos transacciones distintas del mismo importe se compensaron el mismo día y ya habías introducido una de ellas a mano, Manager no puede saber a cuál de las dos corresponden las líneas del archivo. Comprueba el número de transacciones reconocidas como ya importadas antes de hacer clic en `Import`, y compara después `Cleared balance` con el extracto.

### Fecha de bloqueo

Las líneas con fecha igual o anterior a la [fecha de bloqueo](/accountants/lock-date/) se omiten.

## 3. Categoriza

Después de una importación, la pestaña `Bank and Cash Accounts` muestra cuántas hay en `Uncategorized Receipts` y en `Uncategorized Payments`. Hasta que te ocupes de ellas, sus importes se quedan en la cuenta `Suspense`.

Haz clic en uno de esos números. Manager muestra las transacciones sin categorizar de esa cuenta.

Para cada línea hay tres posibilidades:

| Situación | Qué hacer |
|---|---|
| Le corresponde una regla bancaria | Manager muestra la cuenta que sugiere la regla. Marca la fila |
| No le corresponde ninguna regla y este tipo de transacción se va a repetir | Crea una regla a partir de la fila. Se rellena por ti con la descripción de la línea. Consulta [Reglas bancarias](/banking/bank-rules/) |
| Un caso único | Abre la transacción con `Edit` y elige la cuenta |

Cuando hayas marcado las filas cuyas sugerencias son correctas, haz clic en `Batch Update`. Manager aplica las cuentas sugeridas a todas ellas de una vez.

Repite lo mismo con los pagos.

## 4. Ocúpate de las líneas especiales

Algunas líneas no son simples ingresos o gastos.

| Línea del extracto | Cómo categorizarla |
|---|---|
| Un cliente que paga una factura | `Accounts receivable` → el cliente. Deja la factura en automático o elígela |
| Tú pagas la factura de un proveedor | `Accounts payable` → el proveedor |
| Una transferencia a otra de tus cuentas o desde ella | `Inter Account Transfers`. Consulta [Transferencias entre cuentas](/banking/transfers/) |
| Sueldos pagados | `Employee clearing account` → el trabajador |
| Retiros o aportaciones del propietario | `Capital Accounts` → el propietario |
| Un solo ingreso que cubre varias facturas | Edita el cobro y añade una línea por factura |

::: warning No lo registres dos veces
Si ya habías introducido a mano un cobro por el pago de un cliente y ese mismo pago llega después en una importación con otra fecha, lo tendrás dos veces. En una misma cuenta, o introduces los pagos a mano o confías en las importaciones. Si haces las dos cosas, asegúrate de que la fecha de compensación y el importe del que introdujiste a mano coincidan con el extracto, para que Manager reconozca la línea como ya importada.
:::

::: tip Importar ahorra teclear, no comprobar
Repasa lo que se ha importado y cómo se ha categorizado. Una regla puede aplicarse a una transacción en la que no pensabas cuando la escribiste.
:::

## 5. Comprueba el saldo

Después de categorizar, compara el `Cleared balance` de la cuenta con el saldo final de tu extracto bancario. Deben ser iguales. Después déjalo registrado formalmente con una [conciliación bancaria](/banking/reconciliation/).

## Deshacer una importación

Si has importado un archivo equivocado o lo has importado en una cuenta equivocada, abre `History` en la parte superior derecha de la empresa y deshaz la importación desde ahí. O usa `Batch Delete` en las pestañas `Receipts` y `Payments` para quitar las transacciones que creó.
