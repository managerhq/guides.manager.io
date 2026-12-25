---
title: "Recibos y pagos"
description: "Registre el dinero que entra y el que sale. Todos los campos de los formularios, con los casos más habituales explicados paso a paso."
sourceHash: "1afc8d0c0824"
---
Un **recibo** registra dinero que llega a una cuenta bancaria o de efectivo. Un **pago** registra dinero que sale de una. Entre los dos cubren la mayor parte de lo que registra una pequeña empresa.

Los dos formularios son simétricos, así que esta guía describe el recibo e indica en qué se diferencia el pago.

## Registrar un recibo

Abra `Receipts` y haga clic en `New Receipt`.

| Campo | Qué introducir |
|---|---|
| `Date` | El día en que se recibió el dinero |
| `Reference` | Opcional: un número de recibo o la referencia del extracto bancario |
| `Paid by` | Quién pagó: `Customer`, `Supplier` u `Other`. Con `Other` puede escribir cualquier nombre |
| `Received in` | La cuenta bancaria o de efectivo en la que entró el dinero |
| `Cleared` | Solo para cuentas que pueden tener transacciones pendientes. Consulte [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| `Description` | Resumen opcional de todo el recibo |

Después vienen las líneas. Cada línea indica a qué correspondía una parte del dinero.

| Columna | Qué introducir |
|---|---|
| `Item` | Opcional. Un artículo de inventario o un artículo fuera de inventario. Rellena el resto de la línea |
| `Account` | A qué correspondía el dinero |
| `Description` | Detalle opcional |
| `Qty`, `Unit price` | Aparecen si activa esas columnas. De lo contrario, hay una sola columna `Amount` |
| `Tax Code` | Aparece cuando ya tiene códigos de impuestos |
| `Project`, `Division` | Aparecen si los usa y la cuenta los admite |

Haga clic en `Add line` para repartir un recibo entre varias cuentas. Haga clic en `Create` cuando termine.

En un **pago**, `Paid by` pasa a ser `Payee` y `Received in` pasa a ser `Paid from`. Todo lo demás es igual.

## Elegir la cuenta

La cuenta responde a la pregunta «¿a qué correspondía este dinero?».

| Situación | Cuenta que debe elegir |
|---|---|
| Una venta al contado | Su cuenta de ingresos por ventas, o elija el artículo de inventario |
| Un cliente que paga una factura | `Accounts receivable`, después el cliente y después la factura |
| El pago de la factura de un proveedor | `Accounts payable`, después el proveedor y después la factura |
| El pago de un gasto que nunca introdujo como factura | La cuenta de gastos: alquiler, electricidad, combustible |
| El propietario aporta o retira dinero | `Capital Accounts`, después el propietario |
| El pago del salario de un empleado | `Employee clearing account`, después el empleado |
| La compra de equipo | `Fixed assets, at cost`, después el activo |
| El pago de impuestos al fisco | `Tax payable` |
| Un préstamo recibido o devuelto | La cuenta del préstamo |
| Intereses bancarios recibidos, comisiones bancarias pagadas | Una cuenta de ingresos, una cuenta de gastos |

Si no está seguro de si algo es siquiera un ingreso o un gasto, lea [Lo que no es ni ingreso ni gasto](/concepts/not-income-not-expense/).

Si deja `Account` vacío, el importe va a `Suspense` hasta que usted vuelva y elija una cuenta.

## Impuestos en recibos y pagos

Los importes de los recibos y los pagos se consideran con el impuesto **incluido**, salvo que usted indique lo contrario. Si recibió 110 y el código de impuesto es del 10%, introduzca 110 y Manager calcula que 100 son ingresos y 10 son impuesto.

Marque `Amounts are tax exclusive` si los importes que está escribiendo son antes de impuestos.

Es lo contrario de lo que ocurre en las facturas, donde los importes no incluyen el impuesto salvo que marque `Amounts are tax inclusive`. Consulte [Impuestos en las transacciones](/tax/tax-on-transactions/).

## Opciones debajo de las líneas

| Opción | Qué hace |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Añade esas columnas a las líneas |
| `Amounts are tax exclusive` | El impuesto se suma a los importes |
| `Fixed total` | Usted introduce el total que realmente se movió en el banco. Si las líneas suman otra cifra, la diferencia va a `Suspense`. Es útil cuando conoce el total pero aún no ha calculado el reparto |
| `Custom title` | Cambia el título del documento impreso |
| `Footers` | Añade texto al pie del documento impreso |

## Ejemplos prácticos

### Una venta al contado

Un cliente compra mercancía por 55.00, con un impuesto del 10% incluido, y paga en efectivo.

- `Received in`: Caja de la tienda. `Paid by`: `Other`.
- Línea: `Account` Ventas, `Tax Code` 10%, importe 55.00.

Manager registra 50.00 de ventas y 5.00 de impuesto adeudado.

Una venta al contado no tiene por qué pagarse con billetes y monedas. Es cualquier venta en la que el cliente paga en el momento, de modo que no hace falta factura. Una tienda con muchas ventas pequeñas puede introducir un solo recibo por la recaudación de todo el día en lugar de uno por venta.

::: note Lo que una venta al contado deja fuera
Un recibo que va directamente a una cuenta de ingresos o a un artículo nunca pasa por `Accounts receivable`. Por eso no consume un saldo a favor que el cliente tenga con usted ni aparece en el estado de cuenta del cliente, aunque elija el cliente en `Paid by`. Si necesita cualquiera de las dos cosas, emita una factura de venta y registre el recibo contra ella. Lo mismo ocurre al comprar a un proveedor con un simple pago.
:::

### Un cliente paga una factura

La forma rápida: abra la factura, haga clic en `Copy to` → `New Receipt`, elija la cuenta bancaria y haga clic en `Create`. Consulte [Cobrar](/sales/getting-paid/).

### Un pago que cubre varias cosas

Usted paga 1,340 a una ferretería: 900 de materiales para un trabajo, 240 de herramientas y 200 de artículos de limpieza.

- Tres líneas, cada una con su propia cuenta y su propio importe.

El extracto bancario muestra un solo retiro de 1,340, y Manager también, mientras que sus gastos quedan repartidos correctamente.

### Un reembolso de un proveedor

- `Paid by`: `Supplier`, y elija el proveedor.
- Línea: la misma cuenta de gastos a la que fue la compra original. El reembolso reduce ese gasto.

Si la compra original fue una factura de compra con una nota de débito, use en su lugar `Accounts payable` y el proveedor. Consulte [Notas de débito](/purchases/debit-notes/).

### Un pago devuelto

El cheque de un cliente es devuelto sin pagar, o el banco retira un depósito. Consulte [Pagos devueltos y revertidos](/banking/bounced-payments/).

## Las listas

Las listas `Receipts` y `Payments` muestran la fecha, cuándo se liquidó la transacción, la referencia, quién pagó o a quién se pagó, la cuenta bancaria, la descripción, las cuentas utilizadas y el importe. Use `Search` para encontrar una transacción por importe, nombre o referencia.

Las transferencias entre cuentas no están en estas listas. Tienen su propia pestaña. Los tres tipos aparecen juntos cuando hace clic en el saldo de una cuenta en la pestaña `Bank and Cash Accounts`.

## Mover muchas líneas a otra cuenta

`Find & recode`, en la parte inferior de las pestañas `Receipts` y `Payments`, cambia la cuenta o el código de impuesto de muchas líneas a la vez.

1. Haga clic en `Find & recode`. Manager muestra las líneas de los recibos (o de los pagos), una fila por línea, de modo que se puede cambiar una línea de una transacción dividida sin tocar las demás.
2. Escriba en el cuadro de búsqueda para acotar la lista. Busca en la fecha, la cuenta bancaria, la descripción, la cuenta y el código de impuesto.
3. Marque las líneas que quiere cambiar.
4. En la parte inferior, elija el nuevo valor de `Account`, el nuevo código de impuesto o ambos. Lo que deje vacío se queda como está.
5. Haga clic en `Bulk Update`.

Las líneas con un artículo no aparecen en la lista, porque es el artículo el que determina su cuenta.

::: example Dividir una cuenta de ingresos en tres
Una empresaria de catering ha registrado todas sus ventas en una sola cuenta, «Ventas». Ahora quiere ver por separado las bodas y los eventos privados. Cambia el nombre de «Ventas» a «Catering para empresas», añade dos cuentas de ingresos, busca los recibos de bodas en `Find & recode`, los marca y los mueve a «Bodas». Después hace lo mismo con los eventos privados.
:::

También es la solución rápida cuando una [regla bancaria](/banking/bank-rules/) envió líneas importadas a la cuenta equivocada, o cuando su contador decide al cierre del ejercicio que todo un grupo de pagos corresponde a otra cuenta de gastos.

## Recibos y pagos que usted no teclea

- **Los extractos bancarios importados** crean los recibos y los pagos por usted. Consulte [Importar extractos bancarios](/banking/import-bank-statements/).
- **Los recibos y pagos recurrentes**, como el alquiler, se pueden configurar una sola vez. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).
- **Copiar a**, desde una factura, rellena un recibo o un pago para ella.
