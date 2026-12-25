---
title: "Impuestos en las transacciones"
description: "Cómo poner un código de impuesto en una línea, importes con impuesto incluido y sin impuesto, y en qué se diferencia la casilla de un documento a otro."
sourceHash: "faf4d62d41a2"
---
Cuando tiene al menos un [código de impuesto](/tax/tax-codes/), aparece una columna `Tax Code` en las líneas de sus transacciones. Elija un código en una línea y Manager calcula el impuesto de esa línea.

## Con impuesto incluido o sin impuesto

Un precio puede indicarse **antes** de impuestos («100 más impuesto») o **con el impuesto incluido** («110 con impuesto incluido»). Usted le indica a Manager qué tipo de número está escribiendo.

<div data-widget="tax"></div>

El cálculo, para un importe de 110 al 10%:

| Usted escribe | Significado | Impuesto | Neto | Total |
|---|---|--:|--:|--:|
| 110, sin impuesto | 110 antes de impuestos | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, con impuesto incluido | 110 con el impuesto incluido | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

El impuesto se calcula y se redondea en cada línea.

## La casilla es distinta en cada tipo de documento

Aquí es donde muchos se equivocan.

| Documento | Los importes se tratan como | Para cambiarlo, marque |
|---|---|---|
| Cotizaciones, órdenes y facturas de venta; notas de crédito | **Sin** impuesto | `Amounts are tax inclusive` |
| Cotizaciones, órdenes y facturas de compra; notas de débito | **Sin** impuesto | `Amounts are tax inclusive` |
| Reclamaciones de gastos | **Sin** impuesto | `Amounts are tax inclusive` |
| Recibos y pagos | Con impuesto **incluido** | `Amounts are tax exclusive` |
| Asientos de diario | Con impuesto **incluido**, siempre | – |

El motivo: una factura suele construirse a partir de precios antes de impuestos. Un recibo o un pago parte del importe que realmente se movió en el banco, que incluye el impuesto.

Si siempre trabaja de la misma manera, defina la casilla en `Form Defaults` para esa pestaña.

::: warning Los precios de los artículos no se convierten
Un precio de venta o de compra guardado en un artículo de inventario o fuera de inventario se rellena tal cual. Marcar o desmarcar la casilla no lo recalcula. Decida si los precios de sus artículos incluyen el impuesto y ajuste la casilla en consecuencia.
:::

## Qué se registra

El importe neto va a la cuenta de la línea. El impuesto va a la cuenta del código de impuesto, normalmente `Tax payable`.

Una venta de 100 más un 10% de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 110.00 | |
| Ventas | | 100.00 |
| Impuestos a pagar | | 10.00 |

Una compra de 100 más un 10% de impuesto:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Reparaciones | 100.00 | |
| Impuestos a pagar | 10.00 | |
| Cuentas por pagar | | 110.00 |

Después de ambas, `Tax payable` queda en cero: usted recaudó 10 y pagó 10.

## Líneas en las que no debe usar un código de impuesto

- **El pago de una factura.** Una línea de recibo o de pago a `Accounts receivable` o `Accounts payable` no lleva código de impuesto. El impuesto ya se trató en la factura.
- **Dinero que no es una venta ni una compra:** transferencias, préstamos, dinero del propietario, salarios.
- **El pago a la autoridad fiscal.** Es un pago a `Tax payable` sin código de impuesto.
- **Compras en las que no puede recuperar el impuesto.** Introduzca el importe completo sin código de impuesto, de modo que el impuesto pase a formar parte del costo.

## Gastos parcialmente privados

Cuando una parte de una compra es para uso privado del propietario, el impuesto de esa parte normalmente no se puede recuperar. Divida la compra en dos líneas: la parte de la empresa, con el código de impuesto, y la parte privada, incluido su impuesto, sin código de impuesto y registrada a cargo del propietario.

::: example Combustible por 110 con un 10% de impuesto incluido, la mitad para uso privado
Introducido en un pago, donde los importes incluyen el impuesto:

| Línea | Cuenta | Importe | Código de impuesto |
|---|---|--:|---|
| Parte de la empresa | Gastos de vehículos | 55.00 | GST 10% |
| Parte privada | La cuenta de capital del propietario, como retiros | 55.00 | Ninguno |

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Gastos de vehículos | 50.00 | |
| Impuestos a pagar | 5.00 | |
| Cuentas de capital (propietario) | 55.00 | |
| Efectivo y equivalentes de Efectivo | | 110.00 |

Solo se recuperan 5 de los 10 de impuesto, y los informes de impuestos muestran una compra de 50.
:::

La misma división funciona en una factura de compra o en una reclamación de gastos. Pregunte a su contador qué proporción se admite.

## Impuestos en los asientos de diario

Si una línea de un asiento de diario debe aparecer en los informes de impuestos, asígnele un código de impuesto. El importe se trata como si incluyera el impuesto, y Manager separa el impuesto. Use el campo `For tax purposes, this is` para indicar si cuenta como una venta o como una compra.

## Tasas distintas en un mismo documento

Cada línea tiene su propio código de impuesto, así que una misma factura puede combinar líneas con tasa general, con tasa reducida y con tasa cero.

## La columna de impuesto en los documentos impresos

Marque la casilla `Show tax amount column` en un documento para imprimir el impuesto de cada línea. Los totales de cada código de impuesto se imprimen al pie.

## Impuesto con base de efectivo

Si usted declara el impuesto cuando le pagan, no cuando factura, introduce todo de la misma manera de todos modos. Elija `Cash basis` en el campo `Accounting method` de los informes de impuestos. Consulte [Informes de impuestos](/tax/tax-reports/).
