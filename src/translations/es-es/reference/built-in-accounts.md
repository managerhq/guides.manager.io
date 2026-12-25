---
title: "Cuentas integradas"
description: "Referencia: todas las cuentas que Manager crea por sí mismo, dónde está cada una, qué la hace aparecer y para qué sirve."
sourceHash: "1efad2ad0ded"
---
Manager añade cuentas a tu [cuadro de cuentas](/accountants/chart-of-accounts/) a medida que empiezas a usar sus funciones. Puedes cambiarles el nombre, asignarles un código y moverlas a otro grupo. No puedes eliminarlas mientras se use la función que las necesita. Desaparecen cuando deja de usarse.

## Balance de situación: activo

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Cash & cash equivalents` | Añades una cuenta bancaria o de efectivo | El total de todas las cuentas bancarias y de efectivo |
| `Accounts receivable` | Añades un cliente | Lo que te deben los clientes |
| `Inventory on hand` | Añades un artículo de existencias | El coste de las existencias que son tuyas |
| `Negative inventory clearing` | Añades un artículo de existencias | El coste asociado a artículos cuya cantidad poseída es cero o negativa. Normalmente está vacía |
| `Fixed assets, at cost` | Añades un inmovilizado material | Lo que pagaste por el inmovilizado material |
| `Fixed assets, accumulated depreciation` | Añades un inmovilizado material | La amortización dotada hasta la fecha (un importe negativo) |
| `Intangible assets, at cost` | Añades un inmovilizado intangible | Lo que pagaste por el inmovilizado intangible |
| `Intangible assets, accumulated amortization` | Añades un inmovilizado intangible | La amortización dotada hasta la fecha |
| `Investments` | Añades una inversión | Las inversiones a valor de mercado |
| `Special Accounts` | Añades una cuenta especial | El total de las cuentas especiales asignadas a la cuenta de control predeterminada |
| `Billable time` | Registras tiempo facturable | El trabajo hecho y aún no facturado |
| `Billable expenses` | Activas los gastos facturables | Los costes que vas a repercutir a los clientes |
| `Withholding tax receivable` | Lo activas en `Settings` → `Withholding tax` | El impuesto que te han retenido los clientes, a la espera de los certificados |
| `Withholding tax` | Registras un recibo de retención de impuesto | El impuesto retenido ya certificado que puedes deducirte |

## Balance de situación: pasivo

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Accounts payable` | Añades un proveedor | Lo que debes a los proveedores |
| `Tax payable` | Añades un código de impuesto con un tipo, en la cuenta predeterminada | El impuesto repercutido menos el impuesto soportado: lo que debes a Hacienda |
| `Employee clearing account` | Añades un trabajador | Lo que debes a los trabajadores, o lo que ellos te deben a ti |
| `Expense claims` | Añades un pagador de reclamaciones de gastos | Lo que debes a las personas que pagaron gastos de la empresa |
| `Withholding tax payable` | Lo activas en `Settings` → `Withholding tax` | El impuesto que has retenido a los proveedores y debes a Hacienda |
| `Interdivisional loan` | Añades una división | Lo que las divisiones se deben entre sí. Para la empresa en su conjunto suma cero |

## Balance de situación: patrimonio neto

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Retained earnings` | Siempre | Todo el resultado obtenido hasta la fecha, más las contrapartidas de los saldos de apertura y los apuntes hechos directamente en ella |
| `Capital Accounts` | Añades una cuenta de capital | La participación de los propietarios |
| `Inter Account Transfers` | Añades una cuenta bancaria o de efectivo | Una cuenta puente para las transferencias registradas como un pago y un cobro por separado. Debería estar a cero |
| `Suspense` | Siempre, aunque solo se muestra cuando tiene saldo | Los importes que Manager no ha podido asignar. Debería estar a cero |

## Pérdidas y ganancias: ingresos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Inventory - sales` | Añades un artículo de existencias | Las ventas de artículos de existencias |
| `Billable time - invoiced` | Registras tiempo facturable | El tiempo facturado |
| `Billable time - movement` | Registras tiempo facturable | El tiempo registrado menos el tiempo facturado o dado de baja |
| `Billable expenses - invoiced` | Activas los gastos facturables | Los gastos repercutidos |
| `Late payment fees` | Registras un cargo por pago atrasado | Los cargos cobrados a los clientes |
| `Investment gains (losses)` | Añades una inversión | La variación del valor de mercado de las inversiones |

## Pérdidas y ganancias: gastos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Inventory - cost` | Añades un artículo de existencias | El coste de los artículos de existencias vendidos |
| Bajas de existencias | Registras una baja de existencias | El coste de las existencias dadas de baja |
| `Billable expenses - cost` | Activas los gastos facturables | El coste de los gastos repercutidos |
| `Fixed assets - depreciation` | Añades un inmovilizado material | La amortización del periodo |
| `Fixed assets - loss on disposal` | Das de baja un inmovilizado material | El valor contable de los elementos dados de baja, menos lo obtenido por ellos |
| `Intangible assets - amortization` | Añades un inmovilizado intangible | La amortización del periodo |
| `Intangible assets - loss on disposal` | Das de baja un inmovilizado intangible | El valor contable de los intangibles dados de baja, menos lo obtenido por ellos |
| `Foreign exchange gains (losses)` | Añades una moneda extranjera | Las diferencias de cambio, positivas y negativas, realizadas y no realizadas |
| `Rounding expense` | Usas `Rounding` en una factura de venta | Las diferencias de redondeo |

## Las cuentas de control y sus versiones personalizadas

Muchas de las cuentas del balance de situación anteriores son cuentas de control: una sola línea que suma un libro auxiliar. Puedes crear más de cada tipo en `Settings` → `Control Accounts` y asignarles registros. Cuando ya nada usa la predeterminada, esta desaparece. Consulta [Cuentas de control](/accountants/control-accounts/).

## Las cuentas que creas tú

Todo lo demás: tus cuentas de ventas de servicios, todos los gastos corrientes, los préstamos, el capital social, los gastos e ingresos devengados y los pagos anticipados. Consulta [Cuadro de cuentas](/accountants/chart-of-accounts/).
