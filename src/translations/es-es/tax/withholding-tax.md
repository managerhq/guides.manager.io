---
title: "Retenciones"
description: "Cuando los clientes deben retener parte de lo que te deben e ingresarla en Hacienda, o tú debes hacer lo mismo con los proveedores."
sourceHash: "342a3184fd9f"
---
En algunos países, quien paga una factura debe retener un porcentaje e ingresarlo en la administración tributaria por cuenta del proveedor. El proveedor cobra menos dinero y recibe un certificado para deducirse ese impuesto como un pago a cuenta.

Esto es distinto del impuesto sobre las ventas, el IVA o el GST, que se gestionan con [códigos de impuestos](/tax/tax-codes/). Si donde estás no existen las retenciones, sáltate esta página.

También es distinto del impuesto que se descuenta del sueldo de los trabajadores, que es una deducción en el [recibo de nómina](/payroll/payslips/).

Manager gestiona los dos sentidos.

| Sentido | Quién retiene | Ajuste |
|---|---|---|
| A cobrar | Tus clientes retienen de lo que te pagan | `Withholding tax receivable` |
| A pagar | Tú retienes de lo que pagas a los proveedores | `Withholding tax payable` |

## Activarlas

Ve a `Settings` → `Withholding tax` y marca una de las dos opciones o ambas. Cada una añade su cuenta del balance y una casilla `Withholding tax` en las facturas.

Las retenciones solo se registran en las facturas. Un cobro o un pago no tiene esa casilla, así que una venta con retención debe introducirse como factura de venta, aunque se pague en el acto.

## Cuando los clientes te retienen a ti

### En la factura

En una factura de venta, marca `Withholding tax` e introduce un porcentaje en `Rate` o una cantidad en `Amount`.

El valor de `Rate` se aplica al total de la factura, incluido el impuesto sobre las ventas, el IVA o el GST que lleve. Si tu norma es distinta, por ejemplo un porcentaje del importe antes de impuestos, o tipos distintos para líneas distintas, calcula tú la cifra e introdúcela en `Amount`.

El total de la factura no cambia. La parte retenida se resta de lo que te debe el cliente y pasa a un saldo aparte, también por cliente: `Withholding tax receivable`.

::: example
Factura de 1,000. El cliente debe retener el 10%.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar (cliente) | 900.00 | |
| Impuesto retenido a cobrar (cliente) | 100.00 | |
| Ventas | | 1,000.00 |

El cliente te paga 900 y la factura queda pagada por completo.
:::

La pestaña `Customers` tiene una columna `Withholding tax receivable` que muestra lo que cada cliente ha retenido y aún no ha certificado.

Una [nota de crédito](/sales/credit-notes/) tiene la misma casilla `Withholding tax`. Úsala cuando abones una factura que llevaba retención, para que el importe retenido se reduzca también.

### Cuando llega el certificado

El cliente te entrega un certificado que acredita que ingresó los 100 en la administración tributaria.

Lo más rápido es hacerlo desde la pestaña `Customers`: haz clic en la cifra del cliente en la columna `Withholding tax receivable` y después en `New Receipt`. El cliente ya viene rellenado. Introduce la `Date`, el `Amount` y una `Description`, como el número del certificado.

O bien activa la pestaña `Withholding Tax Receipts` con `Customize` y haz clic en `New Withholding Tax Receipt`. La pestaña muestra todos los certificados que has registrado.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Impuesto retenido | 100.00 | |
| Impuesto retenido a cobrar (cliente) | | 100.00 |

`Withholding tax` es un activo: impuesto ya pagado por tu cuenta, que puedes compensar con tu propia cuota a pagar. La cuenta aparece una vez que has registrado tu primer recibo de retención de impuestos.

### Cuando aplicas la retención en tu declaración

La retención se deduce en la declaración de impuestos, no en Manager. Después, da de baja el importe que te has deducido con un [asiento del diario](/accountants/journal-entries/) que abone `Withholding tax`. Qué cuenta cargar depende de a quién correspondía el impuesto que se pagó:

| El impuesto es | Carga |
|---|---|
| Un impuesto de la empresa, como el impuesto sobre sociedades | La cuenta de gasto por impuestos o de pasivo por impuestos que reduce |
| El impuesto sobre la renta personal del propietario, como en el caso de un autónomo o de una sociedad de personas | La cuenta de capital del propietario, como retiros |

| Cuenta | Debe | Haber |
|---|--:|--:|
| Gasto por impuesto sobre beneficios | 100.00 | |
| Impuesto retenido | | 100.00 |

Tu asesor contable te dirá cuál corresponde.

## Cuando tú retienes a los proveedores

### En la factura de compra

Introduce la factura de compra por su coste completo, con sus cuentas y códigos de impuestos habituales. Después marca `Withholding tax` e introduce el porcentaje o el importe. La retención no es un gasto tuyo: el gasto se mantiene por el importe completo, y solo baja lo que debes al proveedor.

::: example
Factura de un proveedor de 2,000. Debes retener el 5%.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Honorarios de consultoría | 2,000.00 | |
| Cuentas a pagar (proveedor) | | 1,900.00 |
| Retención de impuestos a pagar (proveedor) | | 100.00 |

Pagas al proveedor 1,900.
:::

La pestaña `Suppliers` tiene una columna `Withholding tax payable`.

### Ingresarla en la administración tributaria

En la pestaña `Suppliers`, haz clic en la cifra del proveedor en la columna `Withholding tax payable` y después en `New Payment`. El pago se abre con una línea para `Withholding tax payable`, con el proveedor y el importe pendiente ya rellenados. Elige la cuenta bancaria y guarda.

También puedes empezar desde `Payments`: en la línea, elige la cuenta `Withholding tax payable` y después el proveedor.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Retención de impuestos a pagar (proveedor) | 100.00 | |
| Efectivo y equivalentes de efectivo | | 100.00 |

Esto no cambia lo que debes al proveedor. Págale los 1,900 restantes como de costumbre.

Si tienes que entregar un certificado a los proveedores, o incluirlos en una declaración, la pantalla que hay detrás de cada cifra de la columna `Withholding tax payable` muestra todos los importes retenidos e ingresados de ese proveedor.

## Qué comprobar en tu país

Los porcentajes, qué pagos están sujetos, si el porcentaje se aplica antes o después del impuesto sobre las ventas y qué aspecto tienen los certificados dependen de tu país. Pregunta a tu asesor contable o a la administración tributaria, y usa `Amount` en lugar de `Rate` cuando el cálculo no sea un simple porcentaje de la factura.
