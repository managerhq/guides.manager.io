---
title: "Cobrar"
description: "Registra el pago de un cliente contra una factura. Pagos parciales, un pago para varias facturas, anticipos y cómo Manager asigna los pagos por sí solo."
sourceHash: "1d26f8855b38"
---
Cuando un cliente paga una factura, registras un cobro. El cobro va a `Accounts receivable`, no a una cuenta de ventas: la venta ya se contó cuando emitiste la factura. Registrarlo otra vez como venta la contaría dos veces.

## La forma rápida

1. Abre la factura con `View`.
2. Haz clic en `Copy to` → `New Receipt`.
3. Manager rellena el cliente, la cuenta, la factura y el saldo adeudado. Pon la fecha en `Date`, elige la cuenta en `Received in` y cambia el importe si es un pago parcial.
4. Haz clic en `Create`.

## La forma larga

En un cobro nuevo:

1. `Paid by`: `Customer`, y elige el cliente.
2. En la línea, `Account`: `Accounts receivable`.
3. Aparecen dos campos más. `Customer`: elige el cliente. `Invoice`: elige la factura, o déjalo en `Automatic`.
4. Introduce el importe.

## Qué efecto tiene en tus cuentas

| Cuenta | Debe | Haber |
|---|--:|--:|
| Efectivo y equivalentes de efectivo (la cuenta bancaria) | 1,100.00 | |
| Cuentas a cobrar (el cliente) | | 1,100.00 |

El beneficio no se ve afectado.

## Pagos parciales

Introduce el importe realmente recibido. La factura sigue en `Coming due` o en `Overdue`, con un valor menor en `Balance due`. Registra el siguiente pago de la misma manera.

## Un pago para varias facturas

Puedes:

- añadir una línea por cada factura, cada una con `Accounts receivable`, el cliente, la factura y el importe de esa factura; o
- usar una sola línea, dejar `Invoice` en `Automatic` y dejar que Manager reparta el dinero.

Desde un informe `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crea un cobro con una línea por cada factura pendiente de cobro.

## Asignación automática

Cuando se abona dinero a un cliente sin indicar una factura, Manager lo aplica por ti:

1. Toma las facturas pendientes de cobro del cliente por orden de **fecha de vencimiento**, empezando por la más antigua. Las facturas que vencen el mismo día van por orden de referencia.
2. Salda la primera y traslada lo que sobra a la siguiente.
3. Lo que sobre cuando todas las facturas estén saldadas se queda en la cuenta del cliente como saldo a su favor, y lo consume su siguiente factura.

Indicar una factura en la línea anula este orden para ese importe.

Pruébalo. El cliente de abajo tiene tres facturas pendientes de cobro. Introduce un importe recibido y mira adónde va. Después usa el botón «+ Añadir» de la parte superior para indicar una factura en la línea del cobro.

<div data-widget="allocation"></div>

La misma asignación se aplica a las notas de crédito sin factura elegida y, en el lado de las compras, a los pagos que haces a los proveedores.

::: tip Cuándo indicar la factura
Déjalo en automático cuando el cliente simplemente paga lo que debe, empezando por lo más antiguo. Indica la factura cuando el cliente te diga cuál está pagando, sobre todo si está impugnando una anterior.
:::

## Anticipos y pagos por adelantado

Un cliente paga antes de que le hayas facturado.

1. Registra el cobro en `Accounts receivable` → el cliente. No hay ninguna factura que elegir.
2. El valor de `Status` del cliente pasa a ser `Overpaid` y su saldo es negativo: le debes mercancía o la devolución de su dinero.
3. Cuando emitas la factura, el anticipo se le aplica automáticamente.

Hasta entonces el dinero no es un ingreso. Está en tu cuenta bancaria, pero se lo debes al cliente.

Cosas con las que hay que tener cuidado:

- **No elijas nada en `Item`** en la línea del anticipo, aunque el anticipo sea por mercancía. Un artículo registraría una venta. La venta se registra más adelante, con la factura.
- **Impuestos.** Un anticipo no suele llevar `Tax Code`, porque todavía no se ha entregado nada. Algunas administraciones tributarias sí gravan los anticipos en el momento del cobro. Comprueba la norma que se aplica en tu país.
- **El anticipo lo paga otra persona.** Pon `Paid by` en `Other` y escribe el nombre del pagador. En la línea de `Accounts receivable` podrás elegir entonces cualquier cliente.
- **El anticipo solo lo consume una factura.** Si más adelante registras la venta como un simple cobro en una cuenta de ingresos, el anticipo se queda intacto en la cuenta del cliente. Emite una factura por la venta y registra contra ella un cobro por la parte que el anticipo no cubrió.
- **El cliente tiene facturas más antiguas pendientes de cobro.** Un anticipo registrado así se aplica primero a ellas, empezando por la de vencimiento más antiguo, y puede que no sea eso lo que acordasteis. Para evitarlo, mantén el anticipo fuera de `Accounts receivable` como se explica a continuación.

### Mantener un anticipo aparte

Si un anticipo no debe ser absorbido por otras facturas, o quieres que los anticipos aparezcan como una cifra propia en el balance de situación, guárdalo en una [cuenta especial](/assets/special-accounts/).

1. Crea una cuenta especial para el anticipo del cliente, en una cuenta de control del pasivo, como «Anticipos de clientes».
2. Registra el cobro en esa cuenta especial en lugar de en `Accounts receivable`. Las facturas del cliente siguen pendientes de cobro y la cuenta especial muestra lo que tienes en tu poder.
3. Cuando factures el trabajo, añade a la factura una línea para la misma cuenta especial con el anticipo como importe negativo. El total de la factura es lo que al cliente le queda por pagar, y la cuenta especial vuelve a cero.

::: example
Un cliente con dos facturas pendientes de cobro paga 5,000 como anticipo de un nuevo pedido. Registrados en `Accounts receivable`, los 5,000 saldarían las dos facturas antiguas. Registrados en la cuenta especial, las facturas antiguas siguen pendientes. Más adelante el pedido se factura por 12,000 con una segunda línea de −5,000 a la cuenta especial, de modo que la factura reclama 7,000.
:::

Esto es opcional. Para la mayoría de las empresas basta con la forma sencilla descrita antes.

## Pagos de más

Si un cliente paga más de lo que debe, registra lo que has recibido. El exceso se queda como saldo a su favor en su cuenta. Déjalo para la siguiente factura o [devuélveselo](/sales/credit-notes/).

## Cuando la asignación te sorprende

### Una factura nueva ya está cobrada en parte

Creas una factura y su `Balance due` es inferior a su total desde el primer momento. El cliente tenía un saldo a su favor en su cuenta, y Manager lo ha usado. Normalmente es lo correcto: no debes pedirle a un cliente dinero que ya tienes.

Si no esperabas ese saldo a favor, averigua de dónde viene:

1. Haz clic en el `Balance due` de la factura. La lista muestra qué cobro o qué nota de crédito se aplicó.
2. Para tener la visión completa, haz clic en la cifra de `Accounts receivable` del cliente en la pestaña `Customers`, o crea para él un informe `Customer Statements (Transactions)`.

Las causas habituales:

| Causa | Solución |
|---|---|
| El cliente realmente pagó de más o por adelantado | Nada. Es correcto |
| Un cobro se registró a nombre de otro cliente | Edita el cobro y elige el cliente correcto |
| Un cobro o una nota de crédito destinados a una factura concreta se dejaron en `Automatic`, y esa factura no era la más antigua | Edítalo y elige la factura |

### Una factura muestra `Overpaid`

Se le ha aplicado a la factura más que su total, así que su `Balance due` es negativo. Haz clic en el `Balance due` para ver todo lo que se le ha aplicado y, después, edita la transacción que está mal.

| Causa | Solución |
|---|---|
| El cliente pagó más que el importe de la factura | Edita el cobro y divídelo en dos líneas: el importe de la factura con la factura elegida, y el resto con `Invoice` en `Automatic`. El resto va a sus otras facturas pendientes de cobro o se queda como saldo a su favor |
| Un cobro indica la factura equivocada | Edita el cobro y elige la correcta |
| Una nota de crédito indica una factura que ya estaba cobrada | El saldo del cliente no tiene ningún error. Para que el abono pueda pasar a otras facturas, edita la nota de crédito y vacía `Sales Invoice` |
| Indicaste una factura en un cobro y el cliente se refería a otra | Mira el ejemplo |

::: example Indicar la factura equivocada
Un cliente tiene dos facturas pendientes de cobro: una más antigua de 5,000 y otra más reciente de 150.

1. Paga 150 sin decir a qué corresponden. Lo registras contra la factura más antigua, que ahora muestra 4,850 pendientes.
2. Paga 5,000 y dice que son para la factura más antigua. Lo registras así.

La factura más antigua figura ahora como `Overpaid` por 150 y la más reciente sigue mostrando 150 pendientes, aunque el cliente no debe nada. El error fue el primer cobro. Edítalo y vacía el campo `Invoice`. Manager traslada los 150 a la factura que todavía los necesita, y las dos muestran `Paid in full`.
:::

Una factura con el estado `Overpaid` no significa que el total del cliente esté mal. El importe de `Accounts receivable` del cliente es el mismo en ambos casos. Significa que el dinero está aplicado al documento equivocado. Aclara estos casos antes de enviar extractos.

## Pago con algo que no es dinero

| Situación | Cómo registrarlo |
|---|---|
| El cliente devolvió mercancía o acordasteis una rebaja | Una [nota de crédito](/sales/credit-notes/) |
| El cliente retuvo impuestos del pago | [Retenciones](/tax/withholding-tax/) |
| Le debes dinero a esa misma parte como proveedor y acordáis compensar | Un asiento del diario: al debe, `Accounts payable` → proveedor; al haber, `Accounts receivable` → cliente |
| La deuda no se cobrará nunca | Dala de baja: consulta [Asientos del diario](/accountants/journal-entries/) |
| El banco descontó una comisión del pago | Dos líneas en el cobro: `Accounts receivable` por el importe íntegro de la factura, y una línea negativa a una cuenta de gastos bancarios por la comisión |

## Pagos que llegan en una importación bancaria

Cuando importas un extracto bancario, el pago de un cliente llega como un cobro sin categorizar. Categorízalo en `Accounts receivable` → el cliente. Una [regla bancaria](/banking/bank-rules/) puede hacerlo por ti con los clientes que pagan con regularidad.

## Comprobar quién ha pagado

- Pestaña `Sales Invoices`: ordena por `Status` o por `Days overdue`.
- Pestaña `Customers`: la columna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
