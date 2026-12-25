---
title: "Cuentas integradas"
description: "Referencia: todas las cuentas que Manager crea por sí mismo, dónde se ubican, qué las hace aparecer y para qué sirven."
sourceHash: "1efad2ad0ded"
---
Manager añade cuentas a su [catálogo de cuentas](/accountants/chart-of-accounts/) a medida que usted empieza a usar funciones. Puede cambiarles el nombre, asignarles un código y moverlas a otro grupo. No puede eliminarlas mientras esté en uso la función que las necesita. Desaparecen cuando esa función deja de usarse.

## Estado de situación financiera: activos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Cash & cash equivalents` | Añade una cuenta bancaria o de efectivo | El total de todas las cuentas bancarias y de efectivo |
| `Accounts receivable` | Añade un cliente | Lo que los clientes le deben |
| `Inventory on hand` | Añade un artículo de inventario | El costo de las existencias que le pertenecen |
| `Negative inventory clearing` | Añade un artículo de inventario | El costo asociado a artículos cuya cantidad adquirida es cero o negativa. Normalmente está vacía |
| `Fixed assets, at cost` | Añade un activo fijo | Lo que pagó por los activos fijos |
| `Fixed assets, accumulated depreciation` | Añade un activo fijo | La depreciación registrada hasta la fecha (un importe negativo) |
| `Intangible assets, at cost` | Añade un activo intangible | Lo que pagó por los activos intangibles |
| `Intangible assets, accumulated amortization` | Añade un activo intangible | La amortización registrada hasta la fecha |
| `Investments` | Añade una inversión | Las inversiones a valor de mercado |
| `Special Accounts` | Añade una cuenta especial | El total de las cuentas especiales asignadas a la cuenta de control predeterminada |
| `Billable time` | Registra tiempo facturable | El trabajo realizado y aún no facturado |
| `Billable expenses` | Activa los gastos facturables | Los costos que se cobrarán a los clientes |
| `Withholding tax receivable` | Lo activa en `Settings` → `Withholding tax` | El impuesto que los clientes retuvieron, a la espera de los certificados |
| `Withholding tax` | Registra un recibo de retención de impuesto | El impuesto retenido y certificado que usted puede deducir |

## Estado de situación financiera: pasivos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Accounts payable` | Añade un proveedor | Lo que usted debe a los proveedores |
| `Tax payable` | Añade un código de impuesto con una tasa, en la cuenta predeterminada | El impuesto cobrado menos el impuesto pagado: lo que usted debe a la autoridad fiscal |
| `Employee clearing account` | Añade un empleado | Lo que usted debe a los empleados, o lo que ellos le deben |
| `Expense claims` | Añade un pagador de reclamaciones de gastos | Lo que usted debe a las personas que pagaron costos de la empresa |
| `Withholding tax payable` | Lo activa en `Settings` → `Withholding tax` | El impuesto que usted retuvo a los proveedores y debe a la autoridad fiscal |
| `Interdivisional loan` | Añade una división | Lo que las divisiones se deben entre sí. Para la empresa en su conjunto, el saldo es cero |

## Estado de situación financiera: patrimonio

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Retained earnings` | Siempre | Todas las ganancias y pérdidas hasta la fecha, más las contrapartidas de los saldos iniciales y los registros hechos directamente en la cuenta |
| `Capital Accounts` | Añade una cuenta de capital | Las participaciones de los propietarios |
| `Inter Account Transfers` | Añade una cuenta bancaria o de efectivo | Una cuenta transitoria para las transferencias registradas como pagos y recibos separados. Debe estar en cero |
| `Suspense` | Siempre, pero solo se muestra cuando tiene saldo | Los importes que Manager no pudo ubicar. Debe estar en cero |

## Estado de resultados: ingresos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Inventory - sales` | Añade un artículo de inventario | Las ventas de artículos de inventario |
| `Billable time - invoiced` | Registra tiempo facturable | El tiempo facturado |
| `Billable time - movement` | Registra tiempo facturable | El tiempo registrado menos el tiempo facturado o dado de baja |
| `Billable expenses - invoiced` | Activa los gastos facturables | Los gastos refacturados |
| `Late payment fees` | Registra un cargo por pago atrasado | Los cargos cobrados a los clientes |
| `Investment gains (losses)` | Añade una inversión | La variación del valor de mercado de las inversiones |

## Estado de resultados: gastos

| Cuenta | Aparece cuando | Contiene |
|---|---|---|
| `Inventory - cost` | Añade un artículo de inventario | El costo de los artículos de inventario vendidos |
| Bajas de inventario | Registra una baja de inventario | El costo de las existencias dadas de baja |
| `Billable expenses - cost` | Activa los gastos facturables | El costo de los gastos refacturados |
| `Fixed assets - depreciation` | Añade un activo fijo | La depreciación del período |
| `Fixed assets - loss on disposal` | Da de baja un activo fijo | El valor en libros de los activos dados de baja, menos lo obtenido por ellos |
| `Intangible assets - amortization` | Añade un activo intangible | La amortización del período |
| `Intangible assets - loss on disposal` | Da de baja un activo intangible | El valor en libros de los intangibles dados de baja, menos lo obtenido por ellos |
| `Foreign exchange gains (losses)` | Añade una moneda extranjera | Las ganancias y pérdidas por tipo de cambio, realizadas y no realizadas |
| `Rounding expense` | Usa `Rounding` en una factura de venta | Las diferencias de redondeo |

## Las cuentas de control y sus versiones personalizadas

Muchas de las cuentas del estado de situación financiera que aparecen arriba son cuentas de control: una sola línea que totaliza un libro auxiliar. Puede crear más de cada tipo en `Settings` → `Control Accounts` y asignarles registros. Cuando ya nada usa la predeterminada, esta desaparece. Consulte [Cuentas de control](/accountants/control-accounts/).

## Las cuentas que usted crea

Todo lo demás: sus cuentas de ventas de servicios, todos los gastos corrientes, los préstamos, el capital social, los gastos devengados y los pagos anticipados. Consulte [Catálogo de cuentas](/accountants/chart-of-accounts/).
