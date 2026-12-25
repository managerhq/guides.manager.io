---
title: "Reclamaciones de gastos"
description: "Registra los gastos de la empresa que alguien pagó con su propio dinero y devuélveselos."
sourceHash: "c3de8b983313"
---
Un trabajador compra papel para la impresora con su propia tarjeta. El propietario paga una comida de negocios en efectivo de su cartera. La empresa no ha pagado, así que no hay ningún pago que registrar, pero sí hay un gasto, y la empresa le debe ahora ese dinero a esa persona.

Una reclamación de gastos registra las dos cosas.

Úsala también para un gasto de la empresa cargado en una tarjeta de crédito personal. No des de alta la tarjeta personal como cuenta bancaria.

Las reclamaciones de gastos sirven también para las dietas y compensaciones: una tarifa por kilómetro por usar un coche particular, o una dieta diaria de manutención. No se ha pagado a ninguna tienda, pero la empresa tiene un gasto y le debe dinero a la persona. Describe la compensación en `Payee` o en `Description`, por ejemplo «Kilometraje», e introduce la cantidad y la tarifa en la línea.

Activa `Expense Claims` desde `Customize`.

## Quién puede ser el pagador

| Pagador | Se da de alta en | La empresa le debe entonces a través de |
|---|---|---|
| Un trabajador | Pestaña `Employees` | `Employee clearing account` |
| Un propietario | Pestaña `Capital Accounts` | Su cuenta de capital |
| Cualquier otra persona | `Settings` → `Expense Claim Payers` | `Expense claims` |

Una persona puede estar dada de alta en más de uno de estos sitios. A un socio se le puede añadir también como pagador de reclamaciones de gastos, para que las reclamaciones del día a día no pasen por su cuenta de capital. Entonces aparece dos veces en la lista `Paid by`, así que pon a los dos registros nombres que puedas distinguir.

## Introducir una reclamación

Abre `Expense Claims` y haz clic en `New Expense Claim`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha del tique o justificante |
| `Reference` | Opcional |
| `Paid by` | La persona que pagó |
| `Payee` | La tienda o el proveedor que recibió el dinero |
| `Description` | Opcional |
| Líneas | `Account` (el gasto), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Marca la casilla si los importes del tique incluyen el impuesto, como suele ocurrir |

Adjunta una foto del tique después de guardar.

Si el gasto se va a repercutir a un cliente, elige `Billable expenses` como cuenta y después el cliente. Consulta [Tiempo y gastos facturables](/sales/billable-time/).

## Qué hace

Una reclamación de un trabajador por 66.00 de papelería, con un 10% de impuesto incluido:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Papelería | 60.00 | |
| Impuesto a pagar | 6.00 | |
| Cuenta de compensación de empleados (el trabajador) | | 66.00 |

## Devolver el dinero a la persona

Registra un pago contra la misma cuenta en la que la reclamación hizo el abono:

| El pagador era | Línea del pago |
|---|---|
| Un trabajador | `Employee clearing account` → el trabajador. O añade el importe a su siguiente pago de nómina: la reclamación ya está en su saldo |
| Un propietario | A menudo, nada. La reclamación aumentó lo que la empresa debe al propietario, igual que una aportación. Si de todos modos se lo pagas: `Capital Accounts` → el propietario |
| Un pagador de reclamaciones de gastos | `Expense claims` → el pagador |

Puede que un administrador o un autónomo dado de alta como pagador de reclamaciones de gastos no quiera que le devuelvan el dinero. En ese caso, cancela la reclamación con un [asiento del diario](/accountants/journal-entries/): carga `Expense claims` → el pagador y abona la cuenta de préstamo del administrador o la cuenta de patrimonio neto del propietario.

## ¿Reclamación de gastos o pago?

| Quién pagó | Usa |
|---|---|
| La empresa, desde su cuenta bancaria, su tarjeta o su caja | Un pago |
| Una persona, con su propio dinero | Una reclamación de gastos |
| Un proveedor a crédito | Una factura de compra |

`Reports` → `Expense Claims Summary` muestra las reclamaciones, las devoluciones y el saldo que se debe a cada pagador de reclamaciones de gastos. No incluye las reclamaciones de los trabajadores, que están en el saldo de cada trabajador en la pestaña `Employees`, ni las de los propietarios, que están en sus cuentas de capital. Si quieres las reclamaciones de todo el mundo en un mismo informe, da de alta a todos como pagadores de reclamaciones de gastos.
