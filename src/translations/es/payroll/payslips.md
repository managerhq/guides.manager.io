---
title: "Recibos de nómina"
description: "Configure los elementos de nómina, cree un recibo de nómina, pague al empleado e ingrese lo que dedujo. Con un ejemplo práctico."
sourceHash: "594e5123bd7a"
---
Un recibo de nómina indica lo que un empleado ganó en un período de pago, lo que se le descontó y lo que recibe. En sus libros, registra el costo salarial y lo que usted debe al empleado, a la autoridad fiscal y a otros.

Un recibo de nómina no mueve dinero. Pagar al empleado es un paso aparte.

::: note Manager no calcula los impuestos
Manager no conoce las tablas del impuesto sobre la renta ni las tasas de seguridad social de su país. Usted calcula las deducciones, o usa una calculadora de su autoridad fiscal, y escribe los importes. Revise `Extensions` en la barra superior: algunos países tienen un complemento de nómina.
:::

## 1. Configurar los elementos de nómina

Los elementos de nómina son las piezas básicas: los tipos de ganancias, deducciones y contribuciones que aparecen en sus recibos de nómina. Configúrelos una sola vez en `Settings` → `Payslip Items`.

| Tipo | Qué es | Ejemplos | Usted elige |
|---|---|---|---|
| Ganancias | Lo que gana el empleado | Sueldo, salario por hora, horas extras, bono, comisión | Una cuenta de gasto, como «Sueldos» |
| Deducciones | Lo que se descuenta de la remuneración del empleado | Impuesto sobre la renta retenido, aporte del empleado a la pensión, devolución de un préstamo | Normalmente una cuenta de pasivo, como «Impuestos de nómina por pagar» |
| Contribuciones | Lo que usted paga además de la remuneración del empleado | Aporte del empleador a la pensión, seguridad social a cargo del empleador | Una cuenta de gasto y una cuenta de pasivo |

Cree primero las cuentas en su [catálogo de cuentas](/accountants/chart-of-accounts/). Las más habituales:

- Gastos: «Sueldos y salarios», «Aportes del empleador a pensiones»
- Pasivos: «Impuestos de nómina por pagar», «Pensiones por pagar»

Un elemento sin cuenta envía sus importes a `Suspense`.

Algunas ideas que ayudan a decidir los elementos y las cuentas:

- **Los elementos son lo que ve el empleado. Las cuentas son lo que ve usted.** Varios elementos pueden compartir una cuenta. «Sueldo ordinario», «Pago de vacaciones» y «Horas extras» pueden ir todos a «Sueldos y salarios», o cada uno a su propia cuenta si quiere verlos por separado en el estado de resultados. Compruebe si su autoridad fiscal exige que algunos tipos de remuneración se declaren por separado.
- **Elija la cuenta de una deducción preguntándose quién recibe el dinero.** El impuesto va a la autoridad fiscal y las cuotas sindicales al sindicato, así que esas son cuentas de pasivo. Una deducción que se queda la propia empresa, como la devolución de un préstamo al personal, va a la cuenta de activo que contiene el préstamo. Consulte [Anticipos y préstamos al personal](/payroll/employees/#advances-and-loans-to-staff).
- **Una contribución es a la vez un costo y una deuda.** Usted la paga además de la remuneración del empleado, así que es un gasto. Todavía no la ha ingresado, así que también es un pasivo. Por eso un elemento de contribución tiene dos cuentas. Los aportes a la pensión del empleador y del empleado pueden compartir una cuenta de pasivo, ya que ambos van al mismo fondo.
- **Elementos antiguos.** Marque `Inactive` en un elemento que ya no usa. Se conserva en los recibos de nómina anteriores.

## 2. Crear un recibo de nómina

Active `Payslips` con `Customize`. Haga clic en `New Payslip`.

| Campo | Qué indicar |
|---|---|
| `Date` | La fecha de pago, o el último día del período de pago |
| `Reference` | Opcional |
| `Employee` | Para quién es |
| `Description` | Por ejemplo, «Sueldo de marzo» |
| Líneas de `Earnings` | `Item`, `Description` opcional, `Units` y tarifa (por ejemplo, horas × tarifa por hora; para un sueldo fijo, 1 × el importe) |
| Líneas de `Deductions` | `Item`, `Amount` |
| Líneas de `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprime en el recibo de nómina los totales acumulados del año. Indique la fecha desde la que se acumulan los totales |

Haga clic en `Create`. El recibo de nómina muestra `Gross pay`, `Deduction`, `Net pay` y `Contribution`.

- **Salario bruto** = total de ganancias
- **Salario neto** = salario bruto − deducciones. Es lo que recibe el empleado.
- Las **contribuciones** no cambian el salario neto.

## 3. Ejemplo práctico

Maria gana 3,000 al mes. Usted le retiene 450 de impuesto sobre la renta y 150 para su pensión. Además, usted aporta 240 a su pensión.

| | Importe |
|---|--:|
| Ganancias: Sueldo | 3,000.00 |
| Deducción: Impuesto sobre la renta | 450.00 |
| Deducción: Pensión (empleado) | 150.00 |
| **Salario neto** | **2,400.00** |
| Contribución: Pensión (empleador) | 240.00 |

Lo que el recibo de nómina hace en sus cuentas:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Sueldos y salarios | 3,000.00 | |
| Aportes del empleador a pensiones | 240.00 | |
| Impuestos de nómina por pagar | | 450.00 |
| Pensiones por pagar | | 390.00 |
| Cuenta de compensación de empleados (Maria) | | 2,400.00 |

Su costo salarial del mes es 3,240. Usted debe 2,400 a Maria, 450 a la autoridad fiscal y 390 al fondo de pensiones.

## 4. Pagar al empleado

Hay tres maneras de iniciar el pago. Todas terminan en el mismo asiento.

| Situación | Haga esto |
|---|---|
| Un recibo de nómina de un empleado | Abra el recibo de nómina y haga clic en `Copy to` → `New Payment`. La línea se completa con `Employee clearing account`, el empleado y el salario neto. Elija la cuenta bancaria en `Paid from` |
| Todos a la vez, el día de pago | En la pestaña `Employees`, abra `Amount to pay` y haga clic en `New Payment`. El pago tiene una línea por cada empleado al que usted debe, con el importe adeudado. En `Payee`, escriba algo como «Nómina» |
| A mano | `Payments` → `New Payment`. `Paid from`: su cuenta bancaria. Línea: en `Account`, `Employee clearing account` y, después, el empleado. Importe: lo que está pagando |

Si le debe a un empleado más de un recibo de nómina, o también reclamaciones de gastos, pague todo su saldo en una sola línea. Haga clic en el saldo en la pestaña `Employees` para ver de qué se compone.

Registrar un pago no envía dinero. Haga además las transferencias bancarias, emita los cheques o prepare los sobres de pago.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuenta de compensación de empleados (Maria) | 2,400.00 | |
| Efectivo y equivalentes de Efectivo | | 2,400.00 |

El saldo de Maria vuelve a cero.

::: warning No registre como gasto los sueldos pagados
El gasto ya lo registró el recibo de nómina. Si el pago también va a «Sueldos», su costo salarial se duplica y `Employee clearing account` no deja de crecer. Los pagos al personal van a `Employee clearing account`.
:::

## 5. Ingresar las deducciones

Cuando pague a la autoridad fiscal, registre un pago a «Impuestos de nómina por pagar». Cuando pague al fondo de pensiones, registre un pago a «Pensiones por pagar». Esas cuentas deben volver a cero después de cada pago.

## Recibos de nómina que se repiten

Para el personal con sueldo fijo cuyo recibo de nómina es igual todos los meses, configure un recibo de nómina recurrente en `Settings` → `Recurring Transactions`. Consulte [Transacciones recurrentes](/customize/recurring-transactions/).

## Enviar los recibos de nómina

Desde la pantalla de visualización de un recibo de nómina, use `Print`, `PDF` o `Email`. Para imprimir de una vez todos los recibos de un pago de nómina, use `Batch View` en la pestaña `Payslips`.

## Proyectos y divisiones

Las líneas de ganancias pueden llevar los campos `Project` y `Division`, de modo que el costo salarial pueda imputarse a un trabajo o a un departamento.

## Preguntas frecuentes

**A un empleado se le pagó un importe incorrecto.** Edite el recibo de nómina. Su saldo muestra la diferencia, que usted salda con el siguiente pago.

**Pago de vacaciones, pago por enfermedad, asignaciones.** Cree un elemento de ganancias para cada tipo que quiera ver por separado en los recibos de nómina y en `Payslip Summary`.

**Beneficios que tributan pero no se pagan en efectivo.** Añádalos como un elemento de ganancias y descuente el mismo importe con un elemento de deducción, para que el salario neto no cambie y los totales a efectos fiscales sean correctos.

**Contratistas.** Un contratista que le factura es un proveedor, no un empleado.
