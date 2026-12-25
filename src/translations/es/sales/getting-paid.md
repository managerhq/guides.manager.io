---
title: "Cobrar"
description: "Registre el pago de un cliente contra una factura. Pagos parciales, un pago para varias facturas, anticipos y cómo Manager asigna los pagos por sí solo."
sourceHash: "1d26f8855b38"
---
Cuando un cliente paga una factura, usted registra un recibo. El recibo va a `Accounts receivable`, no a una cuenta de ventas: la venta ya se contó cuando usted emitió la factura. Registrarlo otra vez como venta lo contaría dos veces.

## El camino rápido

1. Abra la factura con `View`.
2. Haga clic en `Copy to` → `New Receipt`.
3. Manager rellena el cliente, la cuenta, la factura y el saldo adeudado. Defina la fecha en `Date`, elija la cuenta en `Received in` y cambie el importe si es un pago parcial.
4. Haga clic en `Create`.

## El camino largo

En un recibo nuevo:

1. `Paid by`: `Customer`, y elija el cliente.
2. En la línea, `Account`: `Accounts receivable`.
3. Aparecen dos campos más. `Customer`: elija el cliente. `Invoice`: elija la factura, o déjelo en `Automatic`.
4. Introduzca el importe.

## Qué efecto tiene en su contabilidad

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Efectivo y equivalentes de Efectivo (la cuenta bancaria) | 1,100.00 | |
| Cuentas por cobrar (el cliente) | | 1,100.00 |

La ganancia no se ve afectada.

## Pagos parciales

Introduzca el importe realmente recibido. La factura sigue con el estado `Coming due` u `Overdue`, con un valor menor en `Balance due`. Registre el siguiente pago de la misma manera.

## Un pago para varias facturas

Puede hacer una de estas dos cosas:

- añadir una línea por cada factura, cada una con `Accounts receivable`, el cliente, la factura y el importe de esa factura; o
- usar una sola línea, dejar `Invoice` en `Automatic` y dejar que Manager reparta el dinero.

Desde un informe `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crea un recibo con una línea por cada factura pendiente de pago.

## Asignación automática

Cuando se abona dinero a un cliente sin indicar una factura, Manager lo aplica por usted:

1. Toma las facturas pendientes de pago del cliente por orden de **fecha de vencimiento**, empezando por la más antigua. Las facturas que vencen el mismo día van por orden de referencia.
2. Salda la primera y luego pasa lo que queda a la siguiente.
3. Lo que sobre cuando todas las facturas están pagadas queda en la cuenta del cliente como saldo a favor, y lo usa su siguiente factura.

Indicar una factura en la línea anula este comportamiento para ese importe.

Pruébelo. El cliente de abajo tiene tres facturas pendientes de pago. Introduzca un importe recibido y vea adónde va. Después use el botón «+ Añadir» de la parte superior para indicar una factura en la línea del recibo.

<div data-widget="allocation"></div>

La misma asignación se aplica a las notas de crédito sin factura elegida y, en el lado de las compras, a los pagos que usted hace a proveedores.

::: tip Cuándo indicar la factura
Déjelo en automático cuando el cliente simplemente paga lo que debe, empezando por lo más antiguo. Indique la factura cuando el cliente le diga cuál está pagando, sobre todo si está disputando una más antigua.
:::

## Anticipos y pagos por adelantado

Un cliente paga antes de que usted haya facturado.

1. Registre el recibo a `Accounts receivable` → el cliente. No hay factura que elegir.
2. El valor de `Status` del cliente pasa a ser `Overpaid` y su saldo es negativo: usted le debe mercancía o la devolución de su dinero.
3. Cuando emita la factura, el anticipo se le aplica automáticamente.

Hasta entonces el dinero no es un ingreso. Está en su cuenta bancaria, pero usted se lo debe al cliente.

Cosas a tener en cuenta:

- **No elija nada en `Item`** en la línea del anticipo, aunque el anticipo sea por mercancía. Un artículo registraría una venta. La venta se registra más adelante, con la factura.
- **Impuesto.** Un anticipo normalmente no lleva `Tax Code`, porque todavía no se ha suministrado nada. Algunas autoridades fiscales sí gravan los anticipos al recibirlos. Compruebe la norma de su país.
- **Otra persona paga el anticipo.** Ponga `Paid by` en `Other` y escriba el nombre de quien paga. En la línea de `Accounts receivable` podrá elegir entonces cualquier cliente.
- **El anticipo solo lo usa una factura.** Si más adelante registra la venta como un simple recibo a una cuenta de ingresos, el anticipo se queda intacto en la cuenta del cliente. Emita una factura por la venta y registre contra ella un recibo por la parte que el anticipo no cubrió.
- **El cliente tiene facturas más antiguas pendientes de pago.** Un anticipo registrado de esta manera se aplica primero a ellas, empezando por la de vencimiento más antiguo, lo cual puede no ser lo que acordaron. Para evitarlo, mantenga el anticipo fuera de `Accounts receivable` como se describe a continuación.

### Mantener un anticipo aparte

Si un anticipo no debe ser absorbido por otras facturas, o si quiere que los anticipos aparezcan como una cifra propia en el estado de situación financiera, guárdelo en una [cuenta especial](/assets/special-accounts/).

1. Cree una cuenta especial para el anticipo del cliente, en una cuenta de control dentro de los pasivos, como «Anticipos de clientes».
2. Registre el recibo a esa cuenta especial en lugar de a `Accounts receivable`. Las facturas del cliente siguen pendientes de pago y la cuenta especial muestra lo que usted tiene en su poder.
3. Cuando facture el trabajo, añada a la factura una línea para la misma cuenta especial con el anticipo como importe negativo. El total de la factura es lo que al cliente le queda por pagar, y la cuenta especial vuelve a cero.

::: example
Un cliente con dos facturas pendientes de pago paga 5,000 como anticipo de un nuevo pedido. Registrados a `Accounts receivable`, los 5,000 saldarían las dos facturas antiguas. Registrados a la cuenta especial, las facturas antiguas siguen pendientes. Más adelante el pedido se factura por 12,000 con una segunda línea de −5,000 a la cuenta especial, así que la factura pide 7,000.
:::

Esto es opcional. Para la mayoría de las empresas basta con la forma sencilla descrita arriba.

## Pagos en exceso

Si un cliente paga más de lo que debe, registre lo que recibió. El excedente queda como saldo a favor en su cuenta. Déjelo para la próxima factura o [reembólselo](/sales/credit-notes/).

## Cuando la asignación le sorprende

### Una factura nueva ya está parcialmente pagada

Usted crea una factura y su `Balance due` es inferior a su total desde el primer momento. El cliente tenía un saldo a favor en su cuenta y Manager lo usó. Normalmente eso es correcto: no debería pedirle a un cliente dinero que usted ya tiene.

Si no esperaba un saldo a favor, averigüe de dónde salió:

1. Haga clic en el `Balance due` de la factura. La lista muestra qué recibo o nota de crédito se aplicó.
2. Para ver el panorama completo, haga clic en la cifra de `Accounts receivable` del cliente en la pestaña `Customers`, o cree para él un informe `Customer Statements (Transactions)`.

Las causas habituales:

| Causa | Solución |
|---|---|
| El cliente realmente pagó de más o pagó por adelantado | Nada. Es correcto |
| Se registró un recibo contra el cliente equivocado | Edite el recibo y elija el cliente correcto |
| Un recibo o una nota de crédito destinados a una factura se dejaron en `Automatic`, y esa factura no era la más antigua | Edítelo y elija la factura |

### Una factura muestra `Overpaid`

Se ha aplicado a la factura más que su total, así que su `Balance due` es negativo. Haga clic en el `Balance due` para ver todo lo que se le aplicó y luego edite la transacción incorrecta.

| Causa | Solución |
|---|---|
| El cliente pagó más que el importe de la factura | Edite el recibo y divídalo en dos líneas: el importe de la factura con la factura elegida, y el resto con `Invoice` en `Automatic`. El resto va a sus otras facturas pendientes de pago o queda como saldo a favor |
| Un recibo indica la factura equivocada | Edite el recibo y elija la correcta |
| Una nota de crédito indica una factura que ya estaba pagada | No hay ningún error en el saldo del cliente. Para que el crédito pase a otras facturas, edite la nota de crédito y vacíe `Sales Invoice` |
| Usted indicó una factura en un recibo y el cliente se refería a otra | Vea el ejemplo |

::: example Indicar la factura equivocada
Un cliente tiene dos facturas pendientes de pago: una más antigua de 5,000 y una más reciente de 150.

1. Paga 150 sin decir a qué corresponde. Usted lo registra contra la factura más antigua, que ahora muestra 4,850 por pagar.
2. Paga 5,000 y dice que es para la factura más antigua. Usted lo registra así.

La factura más antigua queda ahora con el estado `Overpaid` por 150 y la más reciente sigue mostrando 150 por pagar, aunque el cliente no debe nada. El error fue el primer recibo. Edítelo y vacíe el campo `Invoice`. Manager pasa los 150 a la factura que todavía los necesita, y ambas muestran `Paid in full`.
:::

Una factura con el estado `Overpaid` no significa que el total del cliente esté mal. El valor de `Accounts receivable` del cliente es el mismo en ambos casos. Significa que el dinero está aplicado al documento equivocado. Corrija estos casos antes de enviar estados de cuenta.

## Pago con algo que no es dinero

| Situación | Cómo registrarlo |
|---|---|
| El cliente devolvió mercancía o usted acordó una rebaja | Una [nota de crédito](/sales/credit-notes/) |
| El cliente retuvo impuesto del pago | [Retención de impuestos](/tax/withholding-tax/) |
| Usted le debe dinero a la misma parte como proveedor y acuerdan compensar | Un asiento de diario: débito a `Accounts payable` → proveedor, crédito a `Accounts receivable` → cliente |
| La deuda no se pagará nunca | Dela de baja: consulte [Asientos de diario](/accountants/journal-entries/) |
| El banco descontó una comisión del pago | Dos líneas en el recibo: `Accounts receivable` por el importe completo de la factura, y una línea negativa a una cuenta de gastos bancarios por la comisión |

## Pagos que llegan en una importación bancaria

Cuando importa un extracto bancario, el pago de un cliente llega como un recibo sin categorizar. Categorícelo a `Accounts receivable` → el cliente. Una [regla bancaria](/banking/bank-rules/) puede hacerlo por usted con los clientes que pagan con regularidad.

## Comprobar quién ha pagado

- Pestaña `Sales Invoices`: ordene por `Status` o `Days overdue`.
- Pestaña `Customers`: la columna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
