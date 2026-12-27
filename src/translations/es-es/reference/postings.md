---
title: "Qué contabiliza cada transacción"
description: "Referencia: los cargos y abonos que Manager deriva de cada tipo de documento, incluidos los efectos de los impuestos, las existencias y la moneda extranjera."
sourceHash: "68c539744401"
---
Manager guarda documentos y deriva de ellos el libro mayor. Esta página indica qué contabiliza cada documento. Úsala para prever el efecto de un documento, para explicar una cifra o cuando escribas programas que creen documentos a través de la [API](/admin/api/).

Convenciones:

- **Debe** es un cargo, **Haber** un abono.
- Los apuntes llevan la fecha del documento, salvo que se indique otra cosa.
- «La cuenta de la línea» es la cuenta elegida en la línea, o la cuenta que se deduce del artículo de la línea.
- Las cuentas de control se contabilizan siempre junto con su subcuenta: el cliente, el proveedor, el trabajador, el elemento del inmovilizado, etc.
- Los importes se convierten a la moneda base al tipo de cambio del documento.

## Documentos que no contabilizan nada

Registran intenciones o movimientos físicos. Nunca afectan al saldo de una cuenta.

| Documento | Efecto |
|---|---|
| Presupuesto de ventas, presupuesto de compra | Ninguno |
| Pedido de venta | `Qty reserved` |
| Pedido de compra | `Qty on order` |
| Albarán de entrega | Disminuye `Qty on hand`. Disminuye `Qty to deliver`, o aumenta `Qty to invoice` si las mercancías aún no están facturadas |
| Entrada de materiales | Aumenta `Qty on hand`. Disminuye `Qty to receive`, o aumenta `Qty awaiting invoice` si las mercancías aún no están facturadas |
| Transferencia de existencias | `Qty on hand` pasa de una ubicación a otra |

Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## Banco y efectivo

### Cobro

| | Cuenta |
|---|---|
| Debe | La cuenta bancaria o de efectivo (dentro de `Cash & cash equivalents`), por el total |
| Haber | La cuenta de la línea, por el importe neto de cada línea |
| Haber | La cuenta del código de impuesto (normalmente `Tax payable`), por el impuesto de cada línea |

Efectos adicionales:

- Una línea con un artículo de existencias es una venta al contado: contabiliza además el par de apuntes del coste de ventas que se muestra en Factura de venta, y reduce `Qty on hand` y `Qty owned`.
- Una línea sin cuenta se contabiliza en `Suspense`.
- Con `Fixed total`, cualquier diferencia entre el total y las líneas se contabiliza en `Suspense`.

### Pago

| | Cuenta |
|---|---|
| Debe | La cuenta de la línea, por el importe neto de cada línea |
| Debe | La cuenta del código de impuesto, por el impuesto de cada línea |
| Haber | La cuenta bancaria o de efectivo, por el total |

Una línea con un artículo de existencias se carga en `Inventory on hand` y aumenta `Qty on hand` y `Qty owned`.

### Transferencia

| | Cuenta |
|---|---|
| Debe | La cuenta bancaria que recibe el dinero |
| Haber | La cuenta bancaria de la que sale el dinero |

Las dos cuentas bancarias se contabilizan directamente. La cuenta `Inter Account Transfers` se usa solo cuando una transferencia se registra como un pago y un cobro por separado, cada uno asignado a ella: consulta [Transferencias entre cuentas](/banking/transfers/).

### Conciliación bancaria

No contabiliza nada. Compara el saldo de un extracto con las transacciones compensadas, es decir, las que el banco ya ha procesado.

## Ventas

### Factura de venta

| | Cuenta |
|---|---|
| Debe | `Accounts receivable` (cliente, esta factura), por el total |
| Haber | La cuenta de la línea, por el importe neto de cada línea. Si es un artículo de existencias: `Inventory - sales`, o la cuenta de ingresos personalizada del artículo |
| Haber | La cuenta del código de impuesto, por el impuesto |

Por cada línea con un artículo de existencias, además:

| | Cuenta | Importe |
|---|---|---|
| Debe | `Inventory - cost`, o la cuenta de gastos personalizada del artículo | Cantidad × el coste por unidad del artículo en la fecha de la factura |
| Haber | `Inventory on hand` | El mismo |

Opciones:

| Opción | Apunte |
|---|---|
| `Rounding` | La diferencia de redondeo, a `Rounding expense` |
| `Withholding tax` | Debe `Withholding tax receivable` (cliente), Haber `Accounts receivable`, por el importe retenido |

Cantidades: disminuye `Qty owned`. Aumenta `Qty to deliver`, o disminuye `Qty on hand` si está marcada la casilla `Also acts as delivery note`. Si las mercancías se entregaron antes de la factura, disminuye `Qty to invoice` y `Qty to deliver` no cambia.

### Nota de crédito

Lo contrario de una factura de venta.

| | Cuenta |
|---|---|
| Debe | La cuenta de la línea, por el neto |
| Debe | La cuenta del código de impuesto, por el impuesto |
| Haber | `Accounts receivable` (cliente; la factura elegida, o la que se le asigne automáticamente) |

Si hay artículos de existencias: Debe `Inventory on hand`, Haber `Inventory - cost`, al coste por unidad en la fecha de la nota de crédito.

### Cargo por pago atrasado

| | Cuenta |
|---|---|
| Debe | `Accounts receivable` (cliente, la factura) |
| Haber | `Late payment fees` |

### Tiempo facturable

| Cuándo | Debe | Haber |
|---|---|---|
| Al introducirlo | `Billable time` (cliente) | `Billable time - movement` |
| Al facturarlo, en la fecha de la factura | `Billable time - movement` | `Billable time` (cliente) |
| | (y la línea de la factura se abona en `Billable time - invoiced`) | |
| Al darlo de baja, en la fecha de la baja | `Billable time - movement` | `Billable time` (cliente) |

### Recibo de retención de impuesto

| | Cuenta |
|---|---|
| Debe | `Withholding tax` |
| Haber | `Withholding tax receivable` (cliente) |

## Compras

### Factura de compra

| | Cuenta |
|---|---|
| Debe | La cuenta de la línea, por el neto. Si es un artículo de existencias: `Inventory on hand` |
| Debe | La cuenta del código de impuesto, por el impuesto |
| Haber | `Accounts payable` (proveedor, esta factura), por el total |

Opciones:

| Opción | Apunte |
|---|---|
| `Freight-in` | El importe de los portes se añade a las líneas de existencias en proporción a su valor |
| `Withholding tax` | Debe `Accounts payable`, Haber `Withholding tax payable` (proveedor) |

Cantidades: aumenta `Qty owned`. Aumenta `Qty to receive`, o aumenta `Qty on hand` si está marcada la casilla `Also acts as goods receipt`. Si las mercancías se recibieron antes de la factura, disminuye `Qty awaiting invoice` y `Qty to receive` no cambia.

### Nota de débito

Lo contrario de una factura de compra: Debe `Accounts payable`; Haber la cuenta de la línea o `Inventory on hand`; Haber el impuesto.

### Reclamación de gastos

| | Cuenta |
|---|---|
| Debe | La cuenta de la línea, por el neto |
| Debe | La cuenta del código de impuesto, por el impuesto |
| Haber | Depende de `Paid by`: un trabajador → `Employee clearing account`; una cuenta de capital → `Capital Accounts`; un pagador de reclamaciones de gastos → `Expense claims` |

## Nóminas

### Recibo de nómina

| | Cuenta | Importe |
|---|---|---|
| Debe | La cuenta de gastos de cada devengo | Los devengos |
| Haber | La cuenta de cada deducción | Las deducciones |
| Haber | `Employee clearing account` (trabajador) | Líquido a percibir = devengos − deducciones |
| Debe | La cuenta de gastos de cada cotización | Las cotizaciones |
| Haber | La cuenta de pasivo de cada cotización | Las cotizaciones |

## Inmovilizado

### Asiento de amortización del inmovilizado material

| | Cuenta |
|---|---|
| Debe | `Fixed assets - depreciation`, o la cuenta de gastos personalizada del elemento |
| Haber | `Fixed assets, accumulated depreciation` (elemento) |

### Asiento de amortización del inmovilizado intangible

| | Cuenta |
|---|---|
| Debe | `Intangible assets - amortization` |
| Haber | `Intangible assets, accumulated amortization` (elemento) |

### Baja de un inmovilizado material o intangible

No es un documento: resulta de marcar la casilla de baja en el elemento. En la fecha de baja:

| | Cuenta | Importe |
|---|---|---|
| Debe | Amortización acumulada (elemento) | La amortización acumulada |
| Debe | `Fixed assets - loss on disposal`, o la cuenta elegida | El valor contable |
| Haber | `Fixed assets, at cost` (elemento) | El coste |

Lo obtenido por la venta, si se registra contra el elemento a coste con fecha igual o anterior a la de baja, reduce el importe que va a la pérdida en baja. Consulta [Inmovilizado material](/assets/fixed-assets/).

## Existencias

### Baja de existencias

| | Cuenta | Importe |
|---|---|---|
| Debe | La cuenta de baja elegida (por defecto: la cuenta de gastos Bajas de existencias) | Cantidad × coste por unidad en esa fecha |
| Haber | `Inventory on hand` | El mismo |

### Orden de producción

| | Cuenta | Importe |
|---|---|---|
| Haber | `Inventory on hand`, por cada material | Cantidad × coste por unidad |
| Haber | Cada cuenta de costes ajenos a las existencias que se añada | El importe introducido |
| Debe | `Inventory on hand`, por el artículo terminado | El total de lo anterior |

### Coste por unidad

Cada «coste por unidad» mencionado arriba es el registro del artículo en `Settings` → `Inventory Unit Costs` con la fecha más reciente que sea igual o anterior a la de la transacción. Si no hay ningún registro, el coste es cero. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

## Asiento del diario

Exactamente los cargos y abonos introducidos, más las líneas de impuesto cuando se usa un código de impuesto. Si el asiento no cuadra, la diferencia se contabiliza en `Suspense`.

## Saldos de apertura

Cada saldo de apertura se contabiliza en su propia cuenta y toma su contrapartida de `Retained earnings`. Los saldos de apertura van antes que todas las transacciones con fecha. Consulta [Saldos de apertura](/accountants/starting-balances/).

## Impuestos

| En la línea | Apunte |
|---|---|
| Importe sin impuestos | El neto, a la cuenta de la línea; el impuesto se añade y se contabiliza en la cuenta del código de impuesto |
| Importe con impuestos incluidos | Impuesto = importe ÷ (100 + tipo) × tipo, que se separa del importe; el resto, a la cuenta de la línea |
| Código con `Reverse charged` | El impuesto se contabiliza dos veces, una en el debe y otra en el haber, con resultado neto cero |
| Código con `Pass-through (100%)` | Todo el importe de la línea, a la cuenta del código de impuesto |
| Un código con varios tipos | Cada componente, a su propia cuenta |

## Apuntes que Manager añade al elaborar los informes

No se guardan ni están ligados a un documento. Se calculan cada vez que se genera un informe.

| Apunte | Qué hace | Consulta |
|---|---|---|
| Resultado a patrimonio neto | Cada apunte en una cuenta de ingresos o de gastos se cuenta también en `Retained earnings` en el balance de situación | [Cierre del ejercicio](/accountants/year-end/) |
| Revalorización de moneda extranjera | Actualiza cada saldo en moneda extranjera al tipo más reciente que sea igual o anterior a la fecha del informe; la diferencia, a `Foreign exchange gains (losses)` | [Ganancias y pérdidas por tipo de cambio](/currencies/gains-and-losses/) |
| Revalorización de inversiones | Actualiza cada inversión a cantidad × precio de mercado más reciente; la diferencia, a `Investment gains (losses)` | [Inversiones](/assets/investments/) |
| Existencias negativas | Traslada el valor de los artículos con cantidad poseída cero o negativa de `Inventory on hand` a `Negative inventory clearing` | [Problemas con las existencias](/inventory/troubleshooting/) |
| Asignación automática de facturas | Aplica los cobros, pagos y abonos que no indican ninguna factura a las facturas por orden de fecha de vencimiento | [Cobrar](/sales/getting-paid/) |
| Criterio de caja | Cuando un informe usa `Cash basis`: elimina la proporción no pagada de los ingresos, los gastos y el impuesto de cada factura | [El beneficio no es efectivo](/concepts/profit-vs-cash/) |
| Préstamo entre divisiones | Cuadra cada división cuando una transacción afecta a más de una | [Divisiones y proyectos](/accountants/divisions-and-projects/) |
