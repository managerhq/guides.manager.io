---
title: "Recibos de nómina"
description: "Configura los conceptos de nómina, crea un recibo de nómina, paga al trabajador e ingresa lo que has retenido. Con un ejemplo práctico."
sourceHash: "594e5123bd7a"
---
Un recibo de nómina indica lo que un trabajador ha ganado en un periodo de pago, lo que se le ha descontado y lo que recibe. En tu contabilidad registra el coste salarial y lo que debes al trabajador, a la administración tributaria y a otros.

Un recibo de nómina no mueve dinero. Pagar al trabajador es un paso aparte.

::: note Manager no calcula los impuestos
Manager no conoce las tablas del impuesto sobre la renta ni los tipos de cotización a la Seguridad Social de tu país. Las deducciones las calculas tú, o usas una calculadora de tu Administración tributaria, e introduces los importes. Mira en `Extensions`, en la barra superior: para algunos países hay un complemento de nóminas.
:::

## 1. Configura los conceptos de nómina

Los conceptos de nómina son las piezas básicas: los tipos de devengos, deducciones y aportaciones que aparecen en tus recibos de nómina (en pantalla, «Ganancias», «Deducciones» y «Cotizaciones»). Configúralos una sola vez en `Settings` → `Payslip Items`.

| Tipo | Qué es | Ejemplos | Qué eliges |
|---|---|---|---|
| Devengos | Lo que gana el trabajador | Sueldo, salario por horas, horas extraordinarias, gratificación, comisión | Una cuenta de gasto, por ejemplo «Sueldos» |
| Deducciones | Lo que se descuenta de la retribución del trabajador | Retención del impuesto sobre la renta, aportación del trabajador al plan de pensiones, devolución de un préstamo | Normalmente una cuenta de pasivo, por ejemplo «Retenciones a pagar» |
| Aportaciones | Lo que pagas tú además de la retribución del trabajador | Aportación de la empresa al plan de pensiones, Seguridad Social a cargo de la empresa | Una cuenta de gasto y una cuenta de pasivo |

Crea primero las cuentas en tu [cuadro de cuentas](/accountants/chart-of-accounts/). Las más habituales:

- Gastos: «Sueldos y salarios», «Aportaciones de la empresa a planes de pensiones»
- Pasivo: «Retenciones a pagar», «Pensiones a pagar»

Un concepto sin cuenta envía sus importes a `Suspense`.

Algunas ideas que ayudan a decidir los conceptos y las cuentas:

- **Los conceptos son lo que ve el trabajador. Las cuentas son lo que ves tú.** Varios conceptos pueden compartir una cuenta. «Salario ordinario», «Paga de vacaciones» y «Horas extraordinarias» pueden ir todos a «Sueldos y salarios», o cada uno a su propia cuenta si quieres verlos por separado en la cuenta de pérdidas y ganancias. Comprueba si tu Administración tributaria exige declarar por separado algunos tipos de retribución.
- **Elige la cuenta de una deducción preguntándote quién recibe el dinero.** Los impuestos van a la administración tributaria y las cuotas sindicales al sindicato, así que esas son cuentas de pasivo. Una deducción que se queda la propia empresa, como la devolución de un préstamo al personal, va a la cuenta de activo que recoge el préstamo. Consulta [Anticipos y préstamos al personal](/payroll/employees/#advances-and-loans-to-staff).
- **Una aportación es a la vez un coste y una deuda.** La pagas además de la retribución del trabajador, así que es un gasto. Todavía no la has ingresado, así que también es un pasivo. Por eso un concepto de aportación tiene dos cuentas. Las aportaciones de la empresa y del trabajador al plan de pensiones pueden compartir una cuenta de pasivo, ya que ambas van al mismo fondo.
- **Conceptos antiguos.** Marca `Inactive` en un concepto que ya no uses. Se mantiene en los recibos de nómina anteriores.

## 2. Crea un recibo de nómina

Activa `Payslips` con `Customize`. Haz clic en `New Payslip`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha de pago, o el último día del periodo de pago |
| `Reference` | Opcional |
| `Employee` | Para quién es |
| `Description` | Por ejemplo, «Nómina de marzo» |
| Líneas de `Earnings` | `Item`, `Description` opcional, `Units` y tarifa (por ejemplo, horas × precio por hora; para un sueldo, 1 × el importe) |
| Líneas de `Deductions` | `Item`, `Amount` |
| Líneas de `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Imprime en el recibo de nómina los totales acumulados del año. Introduce la fecha desde la que empiezan los totales |

Haz clic en `Create`. El recibo de nómina muestra `Gross pay`, `Deduction`, `Net pay` y `Contribution`.

- **Total devengos** = suma de los devengos
- **Líquido total a percibir** = total devengos − deducciones. Es lo que recibe el trabajador.
- Las **aportaciones** no cambian el líquido a percibir.

## 3. Ejemplo práctico

Maria gana 3,000 al mes. Le retienes 450 de impuesto sobre la renta y 150 para su plan de pensiones. Además, tú aportas 240 a su plan de pensiones.

| | Importe |
|---|--:|
| Devengos: Sueldo | 3,000.00 |
| Deducción: Impuesto sobre la renta | 450.00 |
| Deducción: Pensión (trabajador) | 150.00 |
| **Líquido total a percibir** | **2,400.00** |
| Aportación: Pensión (empresa) | 240.00 |

Lo que el recibo de nómina hace en tus cuentas:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Sueldos y salarios | 3,000.00 | |
| Aportaciones de la empresa a planes de pensiones | 240.00 | |
| Retenciones a pagar | | 450.00 |
| Pensiones a pagar | | 390.00 |
| Cuenta de compensación de empleados (Maria) | | 2,400.00 |

Tu coste salarial del mes es 3,240. Debes 2,400 a Maria, 450 a la administración tributaria y 390 al fondo de pensiones.

## 4. Paga al trabajador

Hay tres formas de iniciar el pago. Todas terminan en el mismo asiento.

| Situación | Qué hacer |
|---|---|
| Un recibo de nómina de un trabajador | Abre el recibo de nómina y haz clic en `Copy to` → `New Payment`. La línea se rellena con `Employee clearing account`, el trabajador y el líquido a percibir. Elige la cuenta bancaria en `Paid from` |
| Todos a la vez, el día de pago | En la pestaña `Employees`, abre `Amount to pay` y haz clic en `New Payment`. El pago tiene una línea por cada trabajador al que debes dinero, con el importe adeudado. En `Payee`, introduce algo como «Nóminas» |
| A mano | `Payments` → `New Payment`. `Paid from`: tu cuenta bancaria. Línea: `Account` `Employee clearing account` y después el trabajador. Importe: lo que pagas |

Si debes a un trabajador más de un recibo de nómina, o también reclamaciones de gastos, paga todo su saldo en una sola línea. Haz clic en el saldo en la pestaña `Employees` para ver de qué se compone.

Registrar un pago no envía dinero. Haz además las transferencias bancarias, extiende los cheques o prepara los sobres con el dinero.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuenta de compensación de empleados (Maria) | 2,400.00 | |
| Efectivo y equivalentes de efectivo | | 2,400.00 |

El saldo de Maria vuelve a ser cero.

::: warning No registres como gasto los salarios pagados
El gasto ya lo registró el recibo de nómina. Si el pago también va a «Sueldos», tu coste salarial se duplica y `Employee clearing account` no deja de crecer. Los pagos al personal van a `Employee clearing account`.
:::

## 5. Ingresa las deducciones

Cuando pagues a la administración tributaria, registra un pago a «Retenciones a pagar». Cuando pagues al fondo de pensiones, registra un pago a «Pensiones a pagar». Esas cuentas deben volver a cero después de cada pago.

## Recibos de nómina que se repiten

Para el personal con sueldo fijo cuyo recibo de nómina es igual todos los meses, configura un recibo de nómina recurrente en `Settings` → `Recurring Transactions`. Consulta [Transacciones recurrentes](/customize/recurring-transactions/).

## Enviar los recibos de nómina

Desde la pantalla de vista de un recibo de nómina, usa `Print`, `PDF` o `Email`. Para imprimir de una vez todos los recibos de un pago de nóminas, usa `Batch View` en la pestaña `Payslips`.

## Proyectos y divisiones

Las líneas de devengos pueden llevar un `Project` y una `Division`, de modo que el coste salarial pueda imputarse a un trabajo o a un departamento.

## Preguntas frecuentes

**A un trabajador se le ha pagado un importe equivocado.** Edita el recibo de nómina. Su saldo muestra la diferencia, que liquidas con el siguiente pago.

**Paga de vacaciones, paga por enfermedad, complementos.** Crea un concepto de devengo para cada tipo que quieras ver por separado en los recibos de nómina y en `Payslip Summary`.

**Retribuciones en especie que tributan pero no se pagan en efectivo.** Añádelas como un concepto de devengo y descuenta el mismo importe con un concepto de deducción, de modo que el líquido a percibir no cambie y los totales a efectos fiscales sean correctos.

**Contratistas.** Un contratista que te factura es un proveedor, no un trabajador.
