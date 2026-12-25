---
title: "Cuentas de capital"
description: "Lleve el control de lo que cada propietario ha aportado a la empresa, ha retirado y ha ganado."
sourceHash: "7187821dab87"
---
Una cuenta de capital registra la participación de un propietario en la empresa. Úsela para empresarios individuales, socios y miembros de empresas similares dirigidas por sus propietarios.

::: owner
En los libros, la empresa y su propietario están separados, aunque la ley los trate como uno solo. Cuando usted pasa su propio dinero a la cuenta bancaria de la empresa, la empresa no lo ha ganado: se lo debe a usted. Cuando usted retira dinero para sí mismo, la empresa no lo ha gastado: le ha devuelto parte de su participación. Una cuenta de capital es donde se registran ambas cosas.
:::

## Configuración

1. Active `Capital Accounts` con `Customize`.
2. Haga clic en `New Capital Account` e introduzca el nombre del propietario. Añada una por cada propietario.

Todas las cuentas de capital se suman en la línea `Capital Accounts`, dentro del patrimonio, en el estado de situación financiera. El saldo de cada una está en la pestaña `Capital Accounts`.

Cuántas necesita depende de la empresa: una para una empresario individual, una por cada socio de una sociedad de personas, una por cada beneficiario de un fideicomiso, una por cada miembro de un fondo.

Puede cambiar el nombre de la línea del estado de situación financiera, por ejemplo a «Patrimonio del propietario» en el caso de una empresario individual. Edite la cuenta en `Settings` → `Chart of Accounts`.

Cuando un propietario se va, su cuenta de capital no se puede eliminar, porque hay transacciones que hacen referencia a ella. Edítela y marque `Inactive`.

## Registrar las transacciones del propietario

| Qué ocurrió | Registre | Línea |
|---|---|---|
| El propietario aporta dinero a la empresa | Recibo | `Capital Accounts` → el propietario |
| El propietario retira dinero | Pago | `Capital Accounts` → el propietario |
| La empresa paga una factura particular del propietario | Pago | `Capital Accounts` → el propietario |
| El propietario paga un costo de la empresa de su propio bolsillo | [Reclamación de gastos](/purchases/expense-claims/) con el propietario en `Paid by` | La cuenta de gastos |
| El propietario se lleva existencias para sí mismo | [Baja de inventario](/inventory/locations-and-write-offs/) | Cuenta: `Capital Accounts` → el propietario |
| Un pago es en parte particular, como una factura de teléfono | Pago con dos líneas | La cuenta de gastos por la parte de la empresa, `Capital Accounts` → el propietario por el resto |

Ninguna de estas operaciones es un ingreso ni un gasto, así que ninguna cambia la ganancia.

## Subcuentas: ver de qué se compone el saldo

El saldo de una cuenta de capital es una sola cifra. Para ver cómo se compone, use subcuentas. Vaya a `Settings` → `Capital subaccounts` y cree, por ejemplo:

- Aportaciones
- Retiros
- Participación en las ganancias

Las mismas subcuentas se aplican a todas las cuentas de capital. Cuando contabiliza en `Capital Accounts`, elige entonces el propietario y la subcuenta.

`Reports` → `Capital Accounts Summary` muestra el saldo inicial de cada propietario, los movimientos por subcuenta y el saldo final.

## Ganancias

Las ganancias no se suman automáticamente a las cuentas de capital. Se acumulan en `Retained earnings`.

- **Empresario individual:** puede dejarlas ahí. El patrimonio es `Capital Accounts` más `Retained earnings`, y ambas le pertenecen.
- **Sociedad de personas:** al cierre del ejercicio, reparta las ganancias entre los socios con un asiento de diario. Así evita que las ganancias se amontonen en `Retained earnings` año tras año, y se ve cuánto pertenece ahora a cada socio.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Ganancias retenidas | 60,000.00 | |
| Cuentas de capital → Socio A → Participación en las ganancias | | 36,000.00 |
| Cuentas de capital → Socio B → Participación en las ganancias | | 24,000.00 |

Consulte [Cierre del ejercicio](/accountants/year-end/).

## Salario del propietario

En muchos países, una empresario individual o un socio no puede ser empleado de su propia empresa, y el dinero que retira son retiros, no salario. Regístrelo en su cuenta de capital. El director de una sociedad que está en la nómina es un [empleado](/payroll/employees/). Pregunte a su contador cuál es su caso.

## Sociedades de capital

El patrimonio de una sociedad de capital suele componerse de capital social y ganancias retenidas, no de cuentas de capital. Cree una cuenta «Capital social» dentro de `Equity` en el catálogo de cuentas. Para la cuenta de préstamo de un director o de un accionista, use una [cuenta especial](/assets/special-accounts/) o una cuenta de pasivo.
