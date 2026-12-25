---
title: "Retención de impuestos"
description: "Cuando los clientes deben retener una parte de lo que le deben y pagarla al gobierno, o usted debe hacer lo mismo con los proveedores."
sourceHash: "342a3184fd9f"
---
En algunos países, quien paga una factura debe retener un porcentaje y pagarlo a la autoridad fiscal por cuenta del proveedor. El proveedor recibe menos dinero y obtiene un certificado para reclamar el impuesto como un crédito a su favor.

Esto es distinto del impuesto sobre las ventas, el IVA o el GST, que se gestionan con [códigos de impuestos](/tax/tax-codes/). Si en su país no existe la retención de impuestos, omita esta página.

También es distinto del impuesto que se descuenta del sueldo de los empleados, que es una deducción en el [recibo de nómina](/payroll/payslips/).

Manager gestiona ambos sentidos.

| Sentido | Quién retiene | Ajuste |
|---|---|---|
| A cobrar | Sus clientes retienen de lo que le pagan | `Withholding tax receivable` |
| A pagar | Usted retiene de lo que paga a los proveedores | `Withholding tax payable` |

## Activarla

Vaya a `Settings` → `Withholding tax` y marque una de las dos opciones, o ambas. Cada una añade su cuenta del estado de situación financiera y una casilla `Withholding tax` en las facturas.

La retención de impuestos solo se registra en las facturas. Un recibo o un pago no tiene esa casilla, así que una venta con retención debe introducirse como factura de venta, aunque se pague en el acto.

## Cuando los clientes le retienen a usted

### En la factura

En una factura de venta, marque la casilla `Withholding tax` e introduzca un valor en `Rate`, en porcentaje, o en `Amount`.

El valor de `Rate` se aplica al total de la factura, incluido el impuesto sobre las ventas, IVA o GST que lleve. Si su regla es distinta, por ejemplo un porcentaje del importe antes de impuestos, o tasas distintas para líneas distintas, calcule usted mismo la cifra e introdúzcala en `Amount`.

El total de la factura no cambia. La parte retenida se resta de lo que el cliente le debe y pasa a un saldo aparte, también por cliente: `Withholding tax receivable`.

::: example
Factura por 1,000. El cliente debe retener el 10%.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar (cliente) | 900.00 | |
| Impuesto retenido a cobrar (cliente) | 100.00 | |
| Ventas | | 1,000.00 |

El cliente le paga 900 y la factura queda pagada en su totalidad.
:::

La pestaña `Customers` tiene una columna `Withholding tax receivable` que muestra lo que cada cliente ha retenido y aún no ha certificado.

Una [nota de crédito](/sales/credit-notes/) tiene la misma casilla `Withholding tax`. Úsela cuando emita una nota de crédito por una factura que tuvo retención, para que el importe retenido también se reduzca.

### Cuando llega el certificado

El cliente le entrega un certificado que demuestra que pagó los 100 a la autoridad fiscal.

La forma más rápida es desde la pestaña `Customers`: haga clic en la cifra del cliente en la columna `Withholding tax receivable` y luego en `New Receipt`. El cliente ya viene rellenado. Introduzca los campos `Date`, `Amount` y `Description`; en este último, por ejemplo, el número del certificado.

O bien active la pestaña `Withholding Tax Receipts` con `Customize` y haga clic en `New Withholding Tax Receipt`. La pestaña muestra todos los certificados que usted ha registrado.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Impuesto retenido | 100.00 | |
| Impuesto retenido a cobrar (cliente) | | 100.00 |

`Withholding tax` es un activo: impuesto ya pagado por cuenta de usted, que puede compensar con su propia deuda tributaria. La cuenta aparece cuando usted registra su primer recibo de retención de impuestos.

### Cuando usa el crédito en su declaración de impuestos

El crédito se reclama en la declaración de impuestos, no en Manager. Después, elimine el importe que reclamó con un [asiento de diario](/accountants/journal-entries/) que acredite `Withholding tax`. Qué cuenta debitar depende de a quién corresponde el impuesto que se pagó:

| El impuesto es | Debite |
|---|---|
| Un impuesto de la empresa, como el impuesto sobre la renta de sociedades | La cuenta de gasto por impuestos o de pasivo por impuestos que reduce |
| El impuesto sobre la renta personal del propietario, como en el caso de una empresario individual o una sociedad de personas | La cuenta de capital del propietario, como retiros |

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Gasto por impuesto sobre la renta | 100.00 | |
| Impuesto retenido | | 100.00 |

Su contador le dirá cuál corresponde.

## Cuando usted retiene a los proveedores

### En la factura de compra

Introduzca la factura de compra por su costo total, con sus cuentas y códigos de impuestos habituales. Luego marque la casilla `Withholding tax` e introduzca la tasa o el importe. La retención no es un gasto suyo: el gasto se mantiene por el importe total, y solo disminuye lo que usted debe al proveedor.

::: example
Factura de un proveedor por 2,000. Usted debe retener el 5%.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Honorarios de consultoría | 2,000.00 | |
| Cuentas por pagar (proveedor) | | 1,900.00 |
| Retención de impuestos a pagar (proveedor) | | 100.00 |

Usted paga al proveedor 1,900.
:::

La pestaña `Suppliers` tiene una columna `Withholding tax payable`.

### Pagarla a la autoridad fiscal

En la pestaña `Suppliers`, haga clic en la cifra del proveedor en la columna `Withholding tax payable` y luego en `New Payment`. El pago se abre con una línea en la que ya vienen rellenados `Withholding tax payable`, el proveedor y el importe adeudado. Elija la cuenta bancaria y guarde.

También puede empezar desde `Payments`: en la línea, elija la cuenta `Withholding tax payable` y luego el proveedor.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Retención de impuestos a pagar (proveedor) | 100.00 | |
| Efectivo y equivalentes de Efectivo | | 100.00 |

Esto no cambia lo que usted debe al proveedor. Páguele los 1,900 restantes como de costumbre.

Si debe entregar un certificado a los proveedores, o enumerarlos en una declaración, la pantalla que hay detrás de cada cifra de la columna `Withholding tax payable` muestra todos los importes retenidos y pagados de ese proveedor.

## Cosas que debe comprobar en su país

Las tasas, qué pagos están sujetos, si el porcentaje se aplica antes o después del impuesto sobre las ventas y cómo son los certificados dependen de su país. Consulte a su contador o a la autoridad fiscal, e introduzca un valor en `Amount` en lugar de en `Rate` cuando el cálculo no sea un simple porcentaje de la factura.
