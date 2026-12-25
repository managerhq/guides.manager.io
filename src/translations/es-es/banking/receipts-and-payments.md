---
title: "Cobros y pagos"
description: "Registra el dinero que entra y el que sale. Todos los campos de los formularios, con los casos más habituales explicados paso a paso."
sourceHash: "1afc8d0c0824"
---
Un **cobro** registra dinero que llega a una cuenta bancaria o de efectivo. Un **pago** registra dinero que sale de una. Entre los dos cubren la mayor parte de lo que registra una pequeña empresa.

Los dos formularios son simétricos, así que esta guía describe el cobro e indica en qué se diferencia el pago.

## Registrar un cobro

Abre `Receipts` y haz clic en `New Receipt`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se recibió el dinero |
| `Reference` | Opcional: un número de recibo o la referencia del extracto bancario |
| `Paid by` | Quién pagó: `Customer`, `Supplier` u `Other`. Con `Other` puedes escribir cualquier nombre |
| `Received in` | La cuenta bancaria o de efectivo en la que entró el dinero |
| `Cleared` | Solo en cuentas que pueden tener transacciones pendientes. Consulta [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| `Description` | Resumen opcional de todo el cobro |

Después vienen las líneas. Cada línea dice a qué correspondía una parte del dinero.

| Columna | Qué introducir |
|---|---|
| `Item` | Opcional. Un artículo de existencias o un artículo fuera de existencias. Rellena el resto de la línea |
| `Account` | A qué correspondía el dinero |
| `Description` | Detalle opcional |
| `Qty`, `Unit price` | Aparecen si activas esas columnas. Si no, hay un único `Amount` |
| `Tax Code` | Aparece cuando ya tienes códigos de impuestos |
| `Project`, `Division` | Aparecen si los usas y la cuenta los admite |

Haz clic en `Add line` para repartir un cobro entre varias cuentas. Haz clic en `Create` cuando termines.

En un **pago**, `Paid by` pasa a ser `Payee` y `Received in` pasa a ser `Paid from`. Todo lo demás es igual.

## Elegir la cuenta

La cuenta responde a la pregunta «¿a qué correspondía este dinero?».

| Situación | Cuenta que elegir |
|---|---|
| Una venta al contado | Tu cuenta de ingresos por ventas, o elige el artículo de existencias |
| Un cliente que paga una factura | `Accounts receivable`, después el cliente y después la factura |
| Pagar la factura de un proveedor | `Accounts payable`, después el proveedor y después la factura |
| Pagar un recibo que nunca introdujiste como factura | La cuenta de gastos: alquiler, electricidad, combustible |
| El propietario que aporta o retira dinero | `Capital Accounts`, después el propietario |
| Pagar el sueldo de un trabajador | `Employee clearing account`, después el trabajador |
| Comprar equipos | `Fixed assets, at cost`, después el activo |
| Pagar impuestos a Hacienda | `Tax payable` |
| Un préstamo recibido o devuelto | La cuenta del préstamo |
| Intereses bancarios cobrados, comisiones bancarias pagadas | Una cuenta de ingresos, una cuenta de gastos |

Si no tienes claro siquiera si algo es un ingreso o un gasto, lee [Lo que no es ni ingreso ni gasto](/concepts/not-income-not-expense/).

Si dejas `Account` vacío, el importe va a `Suspense` hasta que vuelvas y elijas una cuenta.

## Los impuestos en cobros y pagos

Los importes de los cobros y pagos se entienden con el impuesto **incluido**, salvo que indiques lo contrario. Si recibiste 110 y el código de impuesto es del 10%, introduce 110 y Manager calcula que 100 son ingresos y 10 son impuesto.

Marca `Amounts are tax exclusive` si los importes que tecleas son antes de impuestos.

Es lo contrario de las facturas, donde los importes no incluyen el impuesto salvo que marques `Amounts are tax inclusive`. Consulta [Impuestos en las transacciones](/tax/tax-on-transactions/).

## Opciones debajo de las líneas

| Opción | Qué hace |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Añade esas columnas a las líneas |
| `Amounts are tax exclusive` | El impuesto se suma a los importes |
| `Fixed total` | Introduces el total que se movió realmente en el banco. Si las líneas suman otra cosa, la diferencia va a `Suspense`. Útil cuando conoces el total pero todavía no has calculado el reparto |
| `Custom title` | Cambia el encabezado del documento impreso |
| `Footers` | Añade texto al pie del documento impreso |

## Ejemplos prácticos

### Una venta al contado

Un cliente compra mercancía por 55.00, con un 10% de impuesto incluido, y paga en efectivo.

- `Received in`: Caja de la tienda. `Paid by`: `Other`.
- Línea: `Account` Ventas, `Tax Code` 10%, importe 55.00.

Manager registra 50.00 de ventas y 5.00 de impuesto a pagar.

Una venta al contado no tiene por qué pagarse con billetes y monedas. Es cualquier venta en la que el cliente paga en el acto, de modo que no hace falta factura. Una tienda con muchas ventas pequeñas puede introducir un solo cobro por la recaudación de todo el día en lugar de uno por venta.

::: note Lo que una venta al contado deja fuera
Un cobro que va directamente a una cuenta de ingresos o a un artículo nunca pasa por `Accounts receivable`. Por eso no consume un saldo a favor que el cliente tenga contigo y no aparece en el extracto del cliente, aunque elijas al cliente en `Paid by`. Si necesitas alguna de las dos cosas, emite una factura de venta y registra el cobro contra ella. Lo mismo vale al comprar a un proveedor con un simple pago.
:::

### Un cliente paga una factura

La forma rápida: abre la factura, haz clic en `Copy to` → `New Receipt`, elige la cuenta bancaria y haz clic en `Create`. Consulta [Cobrar](/sales/getting-paid/).

### Un pago que cubre varias cosas

Pagas 1,340 a una ferretería: 900 de materiales para un trabajo, 240 de herramientas y 200 de productos de limpieza.

- Tres líneas, cada una con su cuenta y su importe.

El extracto bancario muestra un solo cargo de 1,340 y Manager también, mientras que tus gastos quedan repartidos correctamente.

### Una devolución de un proveedor

- `Paid by`: `Supplier`, y elige el proveedor.
- Línea: la misma cuenta de gastos a la que fue la compra original. La devolución reduce ese gasto.

Si la compra original era una factura de compra con una nota de débito, usa en su lugar `Accounts payable` y el proveedor. Consulta [Notas de débito](/purchases/debit-notes/).

### Un pago que se devuelve

El cheque de un cliente se devuelve impagado, o el banco retira un ingreso. Consulta [Pagos devueltos y anulados](/banking/bounced-payments/).

## Las listas

Las listas `Receipts` y `Payments` muestran la fecha, cuándo procesó el banco la transacción, la referencia, quién pagó o a quién se pagó, la cuenta bancaria, la descripción, las cuentas usadas y el importe. Usa `Search` para encontrar una transacción por importe, nombre o referencia.

Las transferencias entre cuentas no están en estas listas. Tienen su propia pestaña. Los tres tipos aparecen juntos cuando haces clic en el saldo de una cuenta en la pestaña `Bank and Cash Accounts`.

## Pasar muchas líneas a otra cuenta

`Find & recode`, en la parte inferior de las pestañas `Receipts` y `Payments`, cambia la cuenta o el código de impuesto de muchas líneas a la vez.

1. Haz clic en `Find & recode`. Manager muestra las líneas de los cobros (o de los pagos), una fila por línea, de modo que se puede cambiar una línea de una transacción repartida sin tocar las demás.
2. Escribe en el cuadro de búsqueda para acotar la lista. Busca en la fecha, la cuenta bancaria, la descripción, la cuenta y el código de impuesto.
3. Marca las líneas que quieres cambiar.
4. En la parte inferior, elige la nueva `Account`, el nuevo código de impuesto o ambos. Lo que dejes vacío se queda como está.
5. Haz clic en `Bulk Update`.

Las líneas con un artículo no aparecen, porque es el artículo el que decide su cuenta.

::: example Dividir una cuenta de ingresos en tres
Una empresaria de catering ha registrado todas sus ventas en una sola cuenta, «Ventas». Ahora quiere ver por separado las bodas y los eventos privados. Cambia el nombre de «Ventas» a «Catering para empresas», añade dos cuentas de ingresos, busca los cobros de bodas en `Find & recode`, los marca y los pasa a «Bodas». Después hace lo mismo con los eventos privados.
:::

También es la solución rápida cuando una [regla bancaria](/banking/bank-rules/) ha enviado líneas importadas a una cuenta equivocada, o cuando tu asesor contable decide al cierre del ejercicio que todo un grupo de pagos debe ir a otra cuenta de gastos.

## Cobros y pagos que no tecleas

- **Los extractos bancarios importados** crean cobros y pagos por ti. Consulta [Importar extractos bancarios](/banking/import-bank-statements/).
- **Los cobros y pagos recurrentes**, como el alquiler, se pueden configurar una sola vez. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).
- **Copiar a**, desde una factura, rellena un cobro o un pago para ella.
