---
title: "Asientos de diario"
description: "Cuándo usar un asiento de diario, cuándo no, cómo rellenar el formulario y ajustes habituales con ejemplos resueltos."
sourceHash: "f523927e0799"
---
Un asiento de diario es el único lugar de Manager donde usted escribe los débitos y los créditos. Sirve para los ajustes que ningún otro documento cubre.

## Cuándo usarlo y cuándo no

Use la pestaña específica siempre que haya una. Le da numeración, estados, estados de cuenta e informes que un asiento de diario no ofrece.

| No use un asiento de diario para | Use en su lugar |
|---|---|
| Dinero recibido o pagado | `Receipts`, `Payments` |
| Mover dinero entre sus cuentas | `Inter Account Transfers` |
| Ventas y compras a crédito | `Sales Invoices`, `Purchase Invoices` |
| Sueldos | `Payslips` |
| Depreciación | `Depreciation Entries` |
| Pérdidas de existencias | `Inventory Write-offs` |
| Saldos iniciales | `Settings` → `Starting Balances` |

Use un asiento de diario para:

- Gastos devengados y pagos anticipados al cierre del período
- Corregir un importe que se puso en la cuenta equivocada, cuando no puede editar el original
- Asignar la ganancia a las cuentas de capital de los socios
- Decretar un dividendo
- Registrar los intereses añadidos a un préstamo
- Dar de baja una deuda incobrable
- Reclasificar entre cuentas del estado de situación financiera

## Rellenar el formulario

Abra `Journal Entries` y haga clic en `New Journal Entry`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha a la que corresponde el ajuste |
| `Reference` | Un número. Marque `Automatic reference` para que Manager numere los asientos por usted |
| `Narration` | Por qué se hace el asiento. Escríbalo pensando en quien lo lea dentro de dos años |
| `Currency` | Solo si el asiento es en moneda extranjera |

Cada línea tiene:

| Columna | Qué introducir |
|---|---|
| `Account` | La cuenta. Las cuentas de control piden el cliente, el proveedor, el empleado, el activo, etc. |
| `Description` | Detalle opcional de la línea |
| `Debit` o `Credit` | El importe, en un solo lado |
| `Tax Code` | Solo si la línea debe aparecer en los informes de impuestos. Consulte [Líneas con código de impuesto](#lines-with-a-tax-code) |
| `Project`, `Division` | Si los usa y la cuenta los admite |

Haga clic en `Add line` para tener más líneas. Un asiento necesita al menos dos.

**Los débitos deben ser iguales a los créditos.** Manager muestra la diferencia como `Out of balance` mientras usted trabaja. En la lista, una columna `Status` muestra `Balanced` o `Unbalanced`. Cualquier diferencia de un asiento descuadrado se lleva a `Suspense`, para que los libros en su conjunto sigan cuadrando.

Opciones debajo de las líneas:

- `Column` → `Item`, `Description`, `Qty`: columnas adicionales, para los asientos que mueven artículos de inventario, como [dar de alta existencias que usted encuentra](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: si las líneas con código de impuesto cuentan como ventas o como compras en los informes de impuestos.
- `Cash transaction for cash flow statement purposes`: márquela si el asiento representa un movimiento de efectivo.

### Líneas con código de impuesto

En un asiento de diario, un importe con código de impuesto es siempre el importe **con** el impuesto incluido. Manager lo divide: la parte neta va a la cuenta de la línea y la parte del impuesto va a la cuenta de impuestos, en el mismo lado. Las líneas sin código de impuesto se registran por su importe completo.

Cuando alguna línea tiene código de impuesto, aparece `For tax purposes, this is`. Elija `sale or sale adjustment` o `purchase or purchase adjustment` para que el impuesto quede en el lado correcto de sus informes de impuestos.

::: example Pasar un gasto con impuesto a un activo fijo
Un portaequipajes para un camión nuevo costó 100.00 con un impuesto del 10% incluido y se registró como gasto de vehículos, con el impuesto deducido. Su contador decide que los 100.00 completos, impuesto incluido, forman parte del costo del camión y que el impuesto no se puede deducir.

| Cuenta | Código de impuesto | Débito | Crédito |
|---|---|--:|--:|
| Activos fijos, al costo → el camión | | 100.00 | |
| Gastos de vehículos | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. El costo del camión aumenta en 100.00. El gasto disminuye en 90.91, que es lo que se le había registrado al principio, y se revierten los 9.09 de impuesto deducido.
:::

## Ejemplos resueltos

Los importes son ejemplos. Los nombres de cuenta que no son los de las cuentas integradas de Manager son cuentas que usted crearía.

### Devengar un gasto

La electricidad consumida en diciembre, 400, se facturará en enero.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Energía eléctrica | 400.00 | |
| Gastos devengados | | 400.00 |

Con fecha 31 de diciembre. Cuando llegue la factura en enero, introduzca la factura de compra contra «Gastos devengados» en lugar de `Electricity`.

### Registrar un pago anticipado

El 1 de octubre usted pagó 1,200 por un año de seguro y registró el pago contra «Gastos pagados por anticipado». Al 31 de diciembre se han consumido tres meses.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Seguros | 300.00 | |
| Gastos pagados por anticipado | | 300.00 |

### Dar de baja una deuda incobrable

Un cliente nunca pagará la factura 1042 por 950.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Deudas incobrables | 950.00 | |
| Cuentas por cobrar → el cliente → factura 1042 | | 950.00 |

La factura aparece entonces como pagada. El ingreso se queda donde se registró al principio, de modo que sus cifras de ventas siguen mostrando la venta, y el gasto en «Deudas incobrables» lo anula.

Una baja es para dinero que usted no puede cobrar. Las devoluciones de mercancías, las rebajas de precio y los reembolsos por garantía son [notas de crédito](/sales/credit-notes/), no deudas incobrables.

**Si la factura incluía impuesto**, el asiento depende de sus normas tributarias. Pregunte a su contador cuál se aplica. Tome una factura de 350.00 más un impuesto del 10%, 385.00 en total.

*El impuesto se sigue debiendo aunque a usted nunca le pagaron.* Dé de baja los 385.00 completos sin código de impuesto. Los 35.00 de impuesto pasan a formar parte de su pérdida.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Deudas incobrables | 385.00 | |
| Cuentas por cobrar → el cliente → la factura | | 385.00 |

*El impuesto se puede recuperar.* Introduzca los mismos importes, ponga el código de impuesto de la factura en la línea de «Deudas incobrables» y fije `For tax purposes, this is` en `sale or sale adjustment`. Manager registra 350.00 en «Deudas incobrables» y resta 35.00 de `Tax payable`.

| Cuenta | Código de impuesto | Débito | Crédito |
|---|---|--:|--:|
| Deudas incobrables | 10% | 385.00 | |
| Cuentas por cobrar → el cliente → la factura | | | 385.00 |

**Si al final el cliente paga**, no elimine la baja. Haga el asiento contrario el día en que se entere: débito a `Accounts receivable` para el cliente y la factura, crédito a «Deudas incobrables», con el mismo código de impuesto si usó uno. La factura vuelve a estar pendiente de pago y usted registra el recibo contra ella de la manera habitual.

### Compensar lo que un cliente le debe con lo que usted le debe a él

Una empresa es a la vez su cliente y su proveedor. Le debe a usted 1,000 por una factura de venta y usted le debe 200 por una factura de compra. Acuerdan compensar una con la otra.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por pagar → el proveedor → la factura de compra | 200.00 | |
| Cuentas por cobrar → el cliente → la factura de venta | | 200.00 |

El importe es el menor de los dos saldos. La factura de compra aparece como pagada y a la factura de venta le quedan 800 por cobrar.

Si intervienen varias facturas, deje `Invoice` en `Automatic` en las dos líneas. Manager aplica el importe primero a las facturas con las fechas de vencimiento más antiguas.

Un asiento de diario es un registro interno, sin nada que enviar a la otra parte, así que acuerde la compensación con ella por escrito. Si prefiere intercambiar documentos, emítale una [nota de crédito](/sales/credit-notes/) como cliente e introduzca una [nota de débito](/purchases/debit-notes/) suya como proveedor, cada una por el importe que se compensa.

### Añadir intereses a un préstamo

El banco añadió 85 de intereses al saldo de su préstamo.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Gastos por intereses | 85.00 | |
| Préstamo bancario | | 85.00 |

### Repartir la ganancia entre los socios

La ganancia del año, 60,000, se divide a partes iguales entre dos socios.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Ganancias retenidas | 60,000.00 | |
| Cuentas de capital → Socio A → Participación en las ganancias | | 30,000.00 |
| Cuentas de capital → Socio B → Participación en las ganancias | | 30,000.00 |

Consulte [Cuentas de capital](/assets/capital-accounts/).

### Decretar un dividendo

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Ganancias retenidas | 10,000.00 | |
| Dividendos por pagar | | 10,000.00 |

Pagarlo más adelante es un pago contra «Dividendos por pagar».

## Asientos de diario recurrentes

Para un asiento que usted hace todos los meses, como la imputación de un pago anticipado, configure un asiento de diario recurrente en `Settings` → `Recurring Transactions`. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).

## Revertir un asiento

Manager no tiene ningún botón para «revertir». Para revertir un gasto devengado en el período siguiente, abra el asiento con `View`, haga clic en `Clone`, cambie la fecha e intercambie los importes del débito y del crédito.
