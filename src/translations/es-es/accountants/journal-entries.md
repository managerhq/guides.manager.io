---
title: "Asientos del diario"
description: "Cuándo usar un asiento del diario, cuándo no, cómo rellenar el formulario y ajustes habituales con ejemplos resueltos."
sourceHash: "f523927e0799"
---
Un asiento del diario es el único sitio de Manager donde escribes tú mismo el debe y el haber. Sirve para los ajustes que ningún otro documento cubre.

## Cuándo usar uno y cuándo no

Usa la pestaña específica siempre que la haya. Te da numeración, estados, extractos e informes que un asiento del diario no da.

| No uses un asiento del diario para | Usa en su lugar |
|---|---|
| Dinero cobrado o pagado | `Receipts`, `Payments` |
| Mover dinero entre tus cuentas | `Inter Account Transfers` |
| Ventas y compras a crédito | `Sales Invoices`, `Purchase Invoices` |
| Sueldos | `Payslips` |
| Amortización | `Depreciation Entries` |
| Pérdidas de existencias | `Inventory Write-offs` |
| Saldos de apertura | `Settings` → `Starting Balances` |

Usa un asiento del diario para:

- Gastos devengados y pagos anticipados al cierre del periodo
- Corregir un importe que se puso en una cuenta equivocada, cuando no puedes editar el original
- Asignar el beneficio a las cuentas de capital de los socios
- Acordar un dividendo
- Registrar los intereses que se suman a un préstamo
- Dar de baja un crédito incobrable
- Reclasificar entre cuentas de balance

## Rellenar el formulario

Abre `Journal Entries` y haz clic en `New Journal Entry`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha a la que corresponde el ajuste |
| `Reference` | Un número. Marca `Automatic reference` para que Manager numere los asientos por ti |
| `Narration` | Por qué se hace el asiento. Escríbelo para la persona que lo lea dentro de dos años |
| `Currency` | Solo si el asiento es en moneda extranjera |

Cada línea tiene:

| Columna | Qué introducir |
|---|---|
| `Account` | La cuenta. Las cuentas de control piden el cliente, el proveedor, el trabajador, el activo, etcétera |
| `Description` | Detalle opcional de la línea |
| `Debit` o `Credit` | El importe, en un solo lado |
| `Tax Code` | Solo si la línea debe aparecer en los informes de impuestos. Consulta [Líneas con código de impuesto](#lines-with-a-tax-code) |
| `Project`, `Division` | Si los usas y la cuenta los admite |

Haz clic en `Add line` para tener más líneas. Un asiento necesita al menos dos.

**El debe tiene que ser igual al haber.** Manager muestra la diferencia como `Out of balance` mientras trabajas. En la lista, una columna `Status` muestra `Balanced` o `Unbalanced`. Cualquier diferencia de un asiento descuadrado se lleva a `Suspense`, de modo que la contabilidad en su conjunto siga cuadrando.

Opciones debajo de las líneas:

- `Column` → `Item`, `Description`, `Qty`: columnas adicionales, para los asientos que mueven artículos de existencias, como [dar de alta existencias que encuentras](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: si las líneas con código de impuesto cuentan como ventas o como compras en los informes de impuestos.
- `Cash transaction for cash flow statement purposes`: márcalo si el asiento representa un movimiento de efectivo.

### Líneas con código de impuesto

En un asiento del diario, un importe con código de impuesto es siempre el importe **con** el impuesto incluido. Manager lo desglosa: la parte neta va a la cuenta de la línea y la parte del impuesto va a la cuenta del impuesto, en el mismo lado. Las líneas sin código de impuesto se contabilizan íntegras.

Cuando alguna línea tiene un código de impuesto, aparece `For tax purposes, this is`. Elige `sale or sale adjustment` o `purchase or purchase adjustment` para que el impuesto caiga en el lado correcto de tus informes de impuestos.

::: example Pasar un gasto con impuesto a un inmovilizado material
Una baca para un camión nuevo costó 100.00, con un 10% de impuesto incluido, y se registró como gasto de vehículos deduciendo el impuesto. Tu contable decide que los 100.00 completos, impuesto incluido, forman parte del coste del camión y que el impuesto no se puede deducir.

| Cuenta | Código de impuesto | Debe | Haber |
|---|---|--:|--:|
| Inmovilizado material, a coste → el camión | | 100.00 | |
| Gastos de vehículos | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. El coste del camión sube 100.00. El gasto baja 90.91, que es lo que se contabilizó en él al principio, y los 9.09 de impuesto deducido se anulan.
:::

## Ejemplos resueltos

Los importes son ejemplos. Los nombres de cuenta que no son los integrados de Manager son cuentas que crearías tú.

### Registrar un gasto devengado

La electricidad consumida en diciembre, 400, se facturará en enero.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Electricidad | 400.00 | |
| Gastos devengados | | 400.00 |

Con fecha 31 de diciembre. Cuando llegue la factura en enero, introduce la factura de compra contra «Gastos devengados» en lugar de `Electricity`.

### Registrar un pago anticipado

El 1 de octubre pagaste 1,200 por un año de seguro y registraste el pago contra «Gastos anticipados». A 31 de diciembre se han consumido tres meses.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Seguros | 300.00 | |
| Gastos anticipados | | 300.00 |

### Dar de baja un crédito incobrable

Un cliente no va a pagar nunca la factura 1042, de 950.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Créditos incobrables | 950.00 | |
| Cuentas a cobrar → el cliente → factura 1042 | | 950.00 |

La factura aparece entonces como pagada. El ingreso se queda donde se registró al principio, así que tus cifras de ventas siguen mostrando la venta, y el gasto en «Créditos incobrables» la compensa.

Una baja es para el dinero que no puedes cobrar. Las devoluciones de mercancías, las rebajas de precio y los reembolsos por garantía son [notas de crédito](/sales/credit-notes/), no créditos incobrables.

**Si la factura llevaba impuesto**, el asiento depende de tus normas fiscales. Pregunta a tu contable cuál se aplica. Toma una factura de 350.00 más un 10% de impuesto, 385.00 en total.

*El impuesto se sigue debiendo aunque nunca hayas cobrado.* Da de baja los 385.00 completos sin código de impuesto. Los 35.00 de impuesto pasan a formar parte de tu pérdida.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Créditos incobrables | 385.00 | |
| Cuentas a cobrar → el cliente → la factura | | 385.00 |

*El impuesto se puede recuperar.* Introduce los mismos importes, pon el código de impuesto de la factura en la línea de «Créditos incobrables» y pon `For tax purposes, this is` en `sale or sale adjustment`. Manager contabiliza 350.00 en «Créditos incobrables» y resta 35.00 de `Tax payable`.

| Cuenta | Código de impuesto | Debe | Haber |
|---|---|--:|--:|
| Créditos incobrables | 10% | 385.00 | |
| Cuentas a cobrar → el cliente → la factura | | | 385.00 |

**Si al final el cliente paga**, no borres la baja. Haz el asiento contrario el día en que te enteres: debe `Accounts receivable` para el cliente y la factura, haber «Créditos incobrables», con el mismo código de impuesto si usaste alguno. La factura vuelve a estar pendiente y registras el cobro contra ella de la forma habitual.

### Compensar lo que te debe un cliente con lo que tú le debes

Una empresa es a la vez tu cliente y tu proveedor. Te debe 1,000 por una factura de venta y tú le debes 200 por una factura de compra. Acordáis compensar una con otra.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a pagar → el proveedor → la factura de compra | 200.00 | |
| Cuentas a cobrar → el cliente → la factura de venta | | 200.00 |

El importe es el menor de los dos saldos. La factura de compra aparece como pagada y a la factura de venta le quedan 800 por cobrar.

Si hay varias facturas implicadas, deja `Invoice` en `Automatic` en las dos líneas. Manager aplica el importe primero a las facturas con vencimiento más antiguo.

Un asiento del diario es un registro interno, sin nada que enviar a la otra parte, así que acuerda la compensación con ella por escrito. Si prefieres intercambiar documentos, emítele una [nota de crédito](/sales/credit-notes/) como cliente e introduce una [nota de débito](/purchases/debit-notes/) para ella como proveedor, cada una por el importe que se compensa.

### Sumar intereses a un préstamo

El banco ha sumado 85 de intereses al saldo de tu préstamo.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Gastos por intereses | 85.00 | |
| Préstamo bancario | | 85.00 |

### Repartir el beneficio entre socios

El beneficio del año, 60,000, se reparte a partes iguales entre dos socios.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Reservas | 60,000.00 | |
| Cuentas de capital → Socio A → Distribución de beneficios | | 30,000.00 |
| Cuentas de capital → Socio B → Distribución de beneficios | | 30,000.00 |

Consulta [Cuentas de capital](/assets/capital-accounts/).

### Acordar un dividendo

| Cuenta | Debe | Haber |
|---|--:|--:|
| Reservas | 10,000.00 | |
| Dividendos a pagar | | 10,000.00 |

Pagarlo más adelante es un pago contra «Dividendos a pagar».

## Asientos del diario recurrentes

Para un asiento que haces todos los meses, como la imputación a gasto de un pago anticipado, configura un asiento del diario recurrente en `Settings` → `Recurring Transactions`. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).

## Invertir un asiento

Manager no tiene botón de «invertir». Para revertir en el periodo siguiente un gasto devengado, abre el asiento con `View`, haz clic en `Clone`, cambia la fecha e intercambia los importes del debe y del haber.
