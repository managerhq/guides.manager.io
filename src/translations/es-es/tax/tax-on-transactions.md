---
title: "Impuestos en las transacciones"
description: "Cómo poner un código de impuesto en una línea, importes con impuestos incluidos y sin impuestos, y en qué se diferencia la casilla de un documento a otro."
sourceHash: "faf4d62d41a2"
---
En cuanto tienes al menos un [código de impuesto](/tax/tax-codes/), aparece una columna `Tax Code` en las líneas de tus transacciones. Elige un código en una línea y Manager calcula el impuesto de esa línea.

## Con impuestos incluidos o sin impuestos

Un precio puede darse **antes** de impuestos («100 más impuestos») o **con** impuestos («110 impuestos incluidos»). Tú le indicas a Manager qué clase de número estás escribiendo.

<div data-widget="tax"></div>

El cálculo, para un importe de 110 al 10%:

| Escribes | Significado | Impuesto | Neto | Total |
|---|---|--:|--:|--:|
| 110, sin impuestos | 110 antes de impuestos | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, impuestos incluidos | 110 con impuestos | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

El impuesto se calcula y se redondea en cada línea.

## La casilla es distinta según el documento

Aquí se equivoca mucha gente.

| Documento | Los importes se tratan como | Para cambiarlo, marca |
|---|---|---|
| Presupuestos, pedidos y facturas de venta; notas de crédito | **Sin** impuestos | `Amounts are tax inclusive` |
| Presupuestos, pedidos y facturas de compra; notas de débito | **Sin** impuestos | `Amounts are tax inclusive` |
| Reclamaciones de gastos | **Sin** impuestos | `Amounts are tax inclusive` |
| Cobros y pagos | **Con** impuestos incluidos | `Amounts are tax exclusive` |
| Asientos del diario | **Con** impuestos incluidos, siempre | – |

El motivo: una factura suele construirse a partir de precios antes de impuestos. Un cobro o un pago parte del importe que realmente se movió en el banco, que incluye el impuesto.

Si siempre trabajas de la misma manera, define la casilla en `Form Defaults` para esa pestaña.

::: warning Los precios de los artículos no se convierten
Un precio de venta o de compra guardado en un artículo de existencias o fuera de existencias se rellena tal cual. Marcar o desmarcar la casilla no lo recalcula. Decide si los precios de tus artículos incluyen el impuesto y ajusta la casilla en consecuencia.
:::

## Qué se contabiliza

El importe neto va a la cuenta de la línea. El impuesto va a la cuenta del código de impuesto, normalmente `Tax payable`.

Una venta de 100 más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 110.00 | |
| Ventas | | 100.00 |
| Impuesto a pagar | | 10.00 |

Una compra de 100 más un 10% de impuesto:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Reparaciones | 100.00 | |
| Impuesto a pagar | 10.00 | |
| Cuentas a pagar | | 110.00 |

Después de ambas, `Tax payable` queda a cero: recaudaste 10 y pagaste 10.

## Líneas en las que no debes usar un código de impuesto

- **El pago de una factura.** Una línea de cobro o de pago a `Accounts receivable` o `Accounts payable` no lleva código de impuesto. El impuesto ya se trató en la factura.
- **Dinero que no es una venta ni una compra:** transferencias, préstamos, dinero del propietario, salarios.
- **El pago a la administración tributaria.** Es un pago a `Tax payable` sin código de impuesto.
- **Compras en las que no puedes deducir el impuesto.** Introduce el importe completo sin código de impuesto, de modo que el impuesto pase a formar parte del coste.

## Gastos en parte privados

Cuando parte de una compra es para uso privado del propietario, el impuesto de esa parte normalmente no se puede deducir. Divide la compra en dos líneas: la parte de la empresa con el código de impuesto, y la parte privada, con su impuesto incluido, sin código de impuesto y contabilizada a cargo del propietario.

::: example Combustible por 110 con un 10% de impuesto incluido, la mitad privado
Introducido en un pago, donde los importes incluyen el impuesto:

| Línea | Cuenta | Importe | Código de impuesto |
|---|---|--:|---|
| Parte de la empresa | Gastos de vehículos | 55.00 | GST 10% |
| Parte privada | La cuenta de capital del propietario, como retiros | 55.00 | Ninguno |

| Cuenta | Debe | Haber |
|---|--:|--:|
| Gastos de vehículos | 50.00 | |
| Impuesto a pagar | 5.00 | |
| Cuentas de capital (propietario) | 55.00 | |
| Efectivo y equivalentes de efectivo | | 110.00 |

Solo se deducen 5 de los 10 de impuesto, y los informes de impuestos muestran una compra de 50.
:::

La misma división sirve en una factura de compra o en una reclamación de gastos. Pregunta a tu asesor contable qué parte se admite.

## Impuestos en los asientos del diario

Si una línea de un asiento del diario debe aparecer en los informes de impuestos, ponle un código de impuesto. El importe se trata como si incluyera el impuesto, y Manager separa el impuesto. Usa `For tax purposes, this is` para indicar si cuenta como venta o como compra.

## Tipos distintos en un mismo documento

Cada línea tiene su propio código de impuesto, así que una misma factura puede combinar líneas al tipo general, al tipo reducido y al tipo cero.

## La columna del impuesto en los documentos impresos

Marca `Show tax amount column` en un documento para imprimir el impuesto de cada línea. Los totales de cada código de impuesto se imprimen al pie.

## Impuestos con criterio de caja

Si declaras el impuesto cuando te pagan, no cuando facturas, sigues introduciéndolo todo igual. Elige `Cash basis` como `Accounting method` en los informes de impuestos. Consulta [Informes de impuestos](/tax/tax-reports/).
