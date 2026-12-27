---
title: "Qué contabiliza cada transacción"
description: "Referencia: los débitos y créditos que Manager deriva de cada tipo de documento, incluidos los efectos de impuestos, inventario y moneda extranjera."
sourceHash: "68c539744401"
---
Manager guarda documentos y deriva de ellos el libro mayor. Esta página indica qué contabiliza cada documento. Úsela para prever el efecto de un documento, para explicar una cifra o al escribir programas que crean documentos mediante la [API](/admin/api/).

Convenciones:

- **Dr** es un débito, **Cr** un crédito.
- Los asientos llevan la fecha del documento, salvo que se indique otra cosa.
- «La cuenta de la línea» es la cuenta elegida en la línea, o la cuenta que se desprende del artículo de la línea.
- Las cuentas de control siempre se contabilizan junto con su subcuenta: el cliente, el proveedor, el empleado, el activo, etc.
- Los importes se convierten a la moneda local al tipo de cambio del documento.

## Documentos que no contabilizan nada

Estos documentos registran intenciones o movimientos físicos. Nunca afectan al saldo de una cuenta.

| Documento | Efecto |
|---|---|
| Cotización de ventas, cotización de compra | Ninguno |
| Orden de venta | `Qty reserved` |
| Orden de compra | `Qty on order` |
| Nota de entrega | `Qty on hand` baja. `Qty to deliver` baja, o `Qty to invoice` sube si los bienes aún no están facturados |
| Recibo de bienes | `Qty on hand` sube. `Qty to receive` baja, o `Qty awaiting invoice` sube si los bienes aún no están facturados |
| Transferencia de inventario | `Qty on hand` se mueve entre ubicaciones |

Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## Bancos y efectivo

### Recibo

| | Cuenta |
|---|---|
| Dr | La cuenta bancaria o de efectivo (dentro de `Cash & cash equivalents`), por el total |
| Cr | La cuenta de la línea, por el importe neto de cada línea |
| Cr | La cuenta del código de impuesto (normalmente `Tax payable`), por el impuesto de cada línea |

Efectos adicionales:

- Una línea con un artículo de inventario es una venta al contado: también contabiliza el par de asientos del costo de ventas que se muestra en Factura de venta, y reduce `Qty on hand` y `Qty owned`.
- Una línea sin cuenta se contabiliza en `Suspense`.
- Con `Fixed total`, cualquier diferencia entre el total y las líneas se contabiliza en `Suspense`.

### Pago

| | Cuenta |
|---|---|
| Dr | La cuenta de la línea, por el importe neto de cada línea |
| Dr | La cuenta del código de impuesto, por el impuesto de cada línea |
| Cr | La cuenta bancaria o de efectivo, por el total |

Una línea con un artículo de inventario debita `Inventory on hand` y aumenta `Qty on hand` y `Qty owned`.

### Transferencia entre cuentas

| | Cuenta |
|---|---|
| Dr | La cuenta bancaria que recibe |
| Cr | La cuenta bancaria desde la que se paga |

Las dos cuentas bancarias se contabilizan directamente. La cuenta `Inter Account Transfers` solo se usa cuando una transferencia se registra como un pago y un recibo separados, cada uno asignado a ella: consulte [Transferencias entre cuentas](/banking/transfers/).

### Conciliación bancaria

No contabiliza nada. Compara el saldo de un extracto con las transacciones liquidadas.

## Ventas

### Factura de venta

| | Cuenta |
|---|---|
| Dr | `Accounts receivable` (cliente, esta factura), por el total |
| Cr | La cuenta de la línea, por el importe neto de cada línea. Para un artículo de inventario: `Inventory - sales`, o la cuenta de ingresos personalizada del artículo |
| Cr | La cuenta del código de impuesto, por el impuesto |

Por cada línea con un artículo de inventario, además:

| | Cuenta | Importe |
|---|---|---|
| Dr | `Inventory - cost`, o la cuenta de gastos personalizada del artículo | Cantidad × el costo unitario del artículo en la fecha de la factura |
| Cr | `Inventory on hand` | El mismo |

Opciones:

| Opción | Asiento |
|---|---|
| `Rounding` | La diferencia de redondeo a `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (cliente), Cr `Accounts receivable`, por el importe retenido |

Cantidades: `Qty owned` baja. `Qty to deliver` sube, o `Qty on hand` baja si está marcada la casilla `Also acts as delivery note`. Si los bienes se entregaron antes de la factura, `Qty to invoice` baja y `Qty to deliver` no cambia.

### Nota de crédito

Lo inverso de una factura de venta.

| | Cuenta |
|---|---|
| Dr | La cuenta de la línea, neto |
| Dr | La cuenta del código de impuesto, impuesto |
| Cr | `Accounts receivable` (cliente; la factura elegida, o la que se asigne automáticamente) |

Para los artículos de inventario: Dr `Inventory on hand`, Cr `Inventory - cost`, al costo unitario en la fecha de la nota de crédito.

### Cargo por pago atrasado

| | Cuenta |
|---|---|
| Dr | `Accounts receivable` (cliente, la factura) |
| Cr | `Late payment fees` |

### Tiempo facturable

| Cuándo | Dr | Cr |
|---|---|---|
| Al registrarlo | `Billable time` (cliente) | `Billable time - movement` |
| Al facturarlo, en la fecha de la factura | `Billable time - movement` | `Billable time` (cliente) |
| | (y la línea de la factura acredita `Billable time - invoiced`) | |
| Al darlo de baja, en la fecha de la baja | `Billable time - movement` | `Billable time` (cliente) |

### Recibo de retención de impuesto

| | Cuenta |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (cliente) |

## Compras

### Factura de compra

| | Cuenta |
|---|---|
| Dr | La cuenta de la línea, neto. Para un artículo de inventario: `Inventory on hand` |
| Dr | La cuenta del código de impuesto, impuesto |
| Cr | `Accounts payable` (proveedor, esta factura), por el total |

Opciones:

| Opción | Asiento |
|---|---|
| `Freight-in` | El importe del flete se suma a las líneas de inventario en proporción a su valor |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (proveedor) |

Cantidades: `Qty owned` sube. `Qty to receive` sube, o `Qty on hand` sube si está marcada la casilla `Also acts as goods receipt`. Si los bienes se recibieron antes de la factura, `Qty awaiting invoice` baja y `Qty to receive` no cambia.

### Nota de débito

Lo inverso de una factura de compra: Dr `Accounts payable`; Cr la cuenta de la línea o `Inventory on hand`; Cr impuesto.

### Reclamación de gastos

| | Cuenta |
|---|---|
| Dr | La cuenta de la línea, neto |
| Dr | La cuenta del código de impuesto, impuesto |
| Cr | Depende de `Paid by`: un empleado → `Employee clearing account`; una cuenta de capital → `Capital Accounts`; un pagador de reclamaciones de gastos → `Expense claims` |

## Nómina

### Recibo de nómina

| | Cuenta | Importe |
|---|---|---|
| Dr | La cuenta de gastos de cada elemento de ingresos | Ingresos |
| Cr | La cuenta de cada elemento de deducción | Deducciones |
| Cr | `Employee clearing account` (empleado) | Salario neto = ingresos − deducciones |
| Dr | La cuenta de gastos de cada elemento de contribución | Contribuciones |
| Cr | La cuenta de pasivo de cada elemento de contribución | Contribuciones |

## Activos

### Registro de depreciación

| | Cuenta |
|---|---|
| Dr | `Fixed assets - depreciation`, o la cuenta de gastos personalizada del activo |
| Cr | `Fixed assets, accumulated depreciation` (activo) |

### Registro de amortización

| | Cuenta |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (activo) |

### Baja de un activo fijo o intangible

No es un documento: resulta de marcar la casilla de baja en el activo. En la fecha de la baja:

| | Cuenta | Importe |
|---|---|---|
| Dr | Depreciación acumulada (activo) | La depreciación acumulada |
| Dr | `Fixed assets - loss on disposal`, o la cuenta elegida | El valor en libros |
| Cr | `Fixed assets, at cost` (activo) | El costo |

El producto de la venta registrado contra el activo al costo, con fecha igual o anterior a la fecha de la baja, reduce el importe que va a la pérdida por baja. Consulte [Activos fijos y depreciación](/assets/fixed-assets/).

## Inventario

### Baja de inventario

| | Cuenta | Importe |
|---|---|---|
| Dr | La cuenta de bajas elegida (por defecto: la cuenta de gastos de bajas de inventario) | Cantidad × costo unitario en esa fecha |
| Cr | `Inventory on hand` | El mismo |

### Orden de producción

| | Cuenta | Importe |
|---|---|---|
| Cr | `Inventory on hand`, por cada material | Cantidad × costo unitario |
| Cr | Cada cuenta de costos ajenos al inventario que se haya añadido | El importe introducido |
| Dr | `Inventory on hand`, por el artículo terminado | El total de lo anterior |

### Costo unitario

Todo «costo unitario» mencionado arriba es la entrada del artículo en `Settings` → `Inventory Unit Costs` con la fecha más reciente que sea igual o anterior a la fecha de la transacción. Si no hay ninguna entrada, el costo es cero. Consulte [Costeo del inventario](/inventory/costing/).

## Asiento de diario

Exactamente los débitos y créditos introducidos, más las líneas de impuesto cuando se usa un código de impuesto. Una diferencia que deje el asiento descuadrado se contabiliza en `Suspense`.

## Saldos iniciales

Cada saldo inicial se contabiliza en su propia cuenta y toma su contrapartida de `Retained earnings`. Los saldos iniciales van antes de todas las transacciones con fecha. Consulte [Saldos iniciales](/accountants/starting-balances/).

## Impuestos

| En la línea | Asiento |
|---|---|
| Importe sin impuesto incluido | El neto a la cuenta de la línea; el impuesto se suma y se contabiliza en la cuenta del código de impuesto |
| Importe con impuesto incluido | Impuesto = importe ÷ (100 + tasa) × tasa, que se extrae del importe; el resto a la cuenta de la línea |
| Código con `Reverse charged` | El impuesto se contabiliza dos veces, como débito y como crédito, con un efecto neto de cero |
| Código con `Pass-through (100%)` | Todo el importe de la línea a la cuenta del código de impuesto |
| Un código con varias tasas | Cada componente a su propia cuenta |

## Asientos que Manager añade al generar informes

No se guardan ni están vinculados a un documento. Se calculan cada vez que se genera un informe.

| Asiento | Qué hace | Consulte |
|---|---|---|
| Ganancia al patrimonio | Todo registro en una cuenta de ingresos o de gastos se cuenta también en `Retained earnings` en el estado de situación financiera | [Cierre del ejercicio](/accountants/year-end/) |
| Revaluación de moneda extranjera | Reexpresa cada saldo en moneda extranjera al tipo de cambio más reciente que sea igual o anterior a la fecha del informe; la diferencia va a `Foreign exchange gains (losses)` | [Ganancias y pérdidas por diferencias de cambio](/currencies/gains-and-losses/) |
| Revaluación de inversiones | Reexpresa cada inversión a cantidad × precio de mercado más reciente; la diferencia va a `Investment gains (losses)` | [Inversiones](/assets/investments/) |
| Inventario negativo | Traslada el valor de los artículos con cantidad adquirida cero o negativa de `Inventory on hand` a `Negative inventory clearing` | [Problemas de inventario](/inventory/troubleshooting/) |
| Asignación automática de facturas | Aplica a las facturas, por orden de fecha de vencimiento, los recibos, pagos y créditos que no indican ninguna factura | [Cobrar](/sales/getting-paid/) |
| Base efectivo | Cuando un informe usa `Cash basis`: elimina la proporción impaga de los ingresos, gastos e impuestos de cada factura | [La ganancia no es efectivo](/concepts/profit-vs-cash/) |
| Préstamo entre divisiones | Equilibra cada división cuando una transacción abarca varias divisiones | [Divisiones y proyectos](/accountants/divisions-and-projects/) |
