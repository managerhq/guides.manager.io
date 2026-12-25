---
title: "Reclamaciones de gastos"
description: "Registre los costos de la empresa que alguien pagó con su propio dinero y devuélvaselos."
sourceHash: "c3de8b983313"
---
Un empleado compra papel para la impresora con su propia tarjeta. El propietario paga un almuerzo de negocios en efectivo, de su cartera. La empresa no pagó, así que no hay ningún pago que registrar, pero sí hay un gasto, y la empresa ahora le debe a esa persona.

Una reclamación de gastos registra ambas cosas.

Úsela también para un costo de la empresa cargado a una tarjeta de crédito personal. No configure la tarjeta personal como cuenta bancaria.

Las reclamaciones de gastos sirven también para las asignaciones: una tarifa por kilómetro por usar un automóvil particular, o una asignación diaria para comidas. No se pagó a ninguna tienda, pero la empresa tiene un costo y le debe a la persona. Describa la asignación en `Payee` o en `Description`, por ejemplo «Asignación por kilometraje», e introduzca la cantidad y la tarifa en la línea.

Active `Expense Claims` con `Customize`.

## Quién puede ser el pagador

| Pagador | Dónde se configura | La empresa le debe entonces a través de |
|---|---|---|
| Un empleado | Pestaña `Employees` | `Employee clearing account` |
| Un propietario | Pestaña `Capital Accounts` | Su cuenta de capital |
| Cualquier otra persona | `Settings` → `Expense Claim Payers` | `Expense claims` |

Una persona puede estar configurada en más de uno de estos lugares. Un socio puede añadirse también como pagador de reclamaciones de gastos, para mantener las reclamaciones cotidianas fuera de su cuenta de capital. En ese caso aparece dos veces en la lista `Paid by`, así que dé a los dos registros nombres que pueda distinguir.

## Introducir una reclamación

Abra `Expense Claims` y haga clic en `New Expense Claim`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha del comprobante |
| `Reference` | Opcional |
| `Paid by` | La persona que pagó |
| `Payee` | La tienda o el proveedor que recibió el dinero |
| `Description` | Opcional |
| Líneas | `Account` (el gasto), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Márquelo si los importes del comprobante incluyen el impuesto, como suele ocurrir |

Adjunte una foto del comprobante después de guardar.

Si el costo se va a cobrar después a un cliente, elija `Billable expenses` como cuenta y, a continuación, el cliente. Consulte [Tiempo y gastos facturables](/sales/billable-time/).

## Qué efecto tiene

Una reclamación de un empleado por 66.00 de papelería, con un 10 % de impuesto incluido:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Papelería | 60.00 | |
| Impuestos a pagar | 6.00 | |
| Cuenta de compensación de empleados (el empleado) | | 66.00 |

## Devolver el dinero a la persona

Registre un pago contra la misma cuenta en la que la reclamación anotó el crédito:

| El pagador fue | Línea del pago |
|---|---|
| Un empleado | `Employee clearing account` → el empleado. O sume el importe a su siguiente pago de salario: la reclamación ya está en su saldo |
| Un propietario | A menudo, nada. La reclamación aumentó lo que la empresa debe al propietario, igual que una aportación. Si de todos modos se la paga: `Capital Accounts` → el propietario |
| Un pagador de reclamaciones de gastos | `Expense claims` → el pagador |

Un director o una empresario individual configurado como pagador de reclamaciones de gastos quizá no quiera que le devuelvan el dinero. En ese caso, cancele la reclamación con un [asiento de diario](/accountants/journal-entries/): debite `Expense claims` → el pagador y acredite la cuenta de préstamo del director o la cuenta de patrimonio del propietario.

## ¿Reclamación de gastos o pago?

| Quién pagó | Use |
|---|---|
| La empresa, desde su cuenta bancaria, su tarjeta o su caja | Un pago |
| Una persona, con su propio dinero | Una reclamación de gastos |
| Un proveedor, a crédito | Una factura de compra |

`Reports` → `Expense Claims Summary` muestra las reclamaciones, los reembolsos y el saldo adeudado a cada pagador de reclamaciones de gastos. No incluye las reclamaciones de los empleados, que están en el saldo de cada empleado en la pestaña `Employees`, ni las de los propietarios, que están en sus cuentas de capital. Si quiere las reclamaciones de todos en un mismo informe, configure a todos como pagadores de reclamaciones de gastos.
