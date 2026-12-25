---
title: "Empleados"
description: "Añada a las personas a las que paga y entienda el saldo que Manager lleva de cada una."
sourceHash: "8b2e4ff1237c"
---
La pestaña `Employees` contiene a las personas de su nómina. Manager lleva un saldo acumulado de cada una: lo que la empresa le debe, o lo que ella le debe a la empresa.

Active `Employees` con `Customize`.

## ¿Necesita esta pestaña?

::: note Quién se considera empleado
Lo decide la legislación local. Una persona a la que se paga con regularidad puede ser, aun así, un socio o un propietario único, cuya remuneración son [retiros](/assets/capital-accounts/), o un subcontratista, que es un [proveedor](/purchases/suppliers/). Registre a una persona como empleado cuando lo que le paga es un sueldo.
:::

Si un servicio de nómina o su contador calcula las remuneraciones y lleva los registros de cada persona, quizá no necesite `Employees` ni `Payslips`. En su lugar, registre cada pago de nómina como unos pocos importes globales, a partir de las cifras que le entregue el servicio: los sueldos pagados, y el impuesto y los demás importes ingresados a terceros. Es la opción más sencilla cuando las normas de nómina son complicadas o cambian con frecuencia.

Use las pestañas cuando quiera que Manager genere recibos de nómina y lleve un saldo de cada persona.

## Añadir un empleado

Abra `Employees`, haga clic en `New Employee`, complete el formulario y haga clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | Se imprime en los recibos de nómina |
| `Code` | Opcional: un número de empleado |
| `Address` | Se imprime en los recibos de nómina |
| `Email` | Se usa cuando envía los recibos de nómina por correo electrónico |
| `Currency` | Si al empleado se le paga en moneda extranjera |
| `Division` | Si usa divisiones |
| `Control account` | Si creó cuentas de control personalizadas para empleados |
| `Inactive` | Oculta a alguien que se ha ido. Su historial se conserva. Desmarque la casilla si vuelve |

Si el día en que empezó a usar Manager usted le debía sueldos a un empleado, o él le debía dinero a usted, regístrelo en `Settings` → `Starting Balances` → `Employees`. Consulte [Saldos iniciales](/accountants/starting-balances/).

## El saldo del empleado

El saldo de cada empleado está en una cuenta llamada `Employee clearing account`, que aparece en su estado de situación financiera entre los pasivos.

| Qué ocurre | Efecto en el saldo |
|---|---|
| Usted emite un recibo de nómina | Sube en el salario neto: usted le debe |
| Usted le paga el sueldo | Baja |
| El empleado reclama gastos que pagó de su bolsillo | Sube |
| Usted le da un anticipo | Baja, posiblemente por debajo de cero: el empleado le debe a usted |

La lista muestra el saldo y un estado:

| `Status` | Significado |
|---|---|
| `Paid` | El saldo es cero |
| `Unpaid` | Usted le debe al empleado |
| `Paid in advance` | El empleado le debe a usted, o se le pagó antes de emitir el recibo de nómina |

Haga clic en un saldo para ver los recibos de nómina y los pagos que lo componen.

El botón `Amount to pay` enumera a todos los empleados a los que usted debe dinero, lo cual resulta práctico el día de pago.

## La rutina habitual

1. **Cree un recibo de nómina** para cada empleado por el período de pago. Así se registra el costo salarial y lo que usted debe. Consulte [Recibos de nómina](/payroll/payslips/).
2. **Pague** a cada empleado. Registre un pago con `Employee clearing account` y el empleado en la línea.
3. **Pague a la autoridad fiscal** y a los fondos de pensiones los importes que usted dedujo.

## Anticipos y préstamos al personal

Para dar un anticipo, registre un pago a `Employee clearing account` → el empleado. Su estado pasa a ser `Paid in advance`. El siguiente recibo de nómina lo reduce.

Para un préstamo más largo que se devuelve a lo largo de muchos meses, quizá prefiera una cuenta de control personalizada aparte para empleados, llamada por ejemplo «Préstamos al personal», para que los préstamos no se mezclen con los sueldos adeudados. Consulte [Cuentas de control](/accountants/control-accounts/).

Otra manera es dejar el préstamo fuera del saldo del empleado y descontar las cuotas de su remuneración:

1. Cree una cuenta de activo en el catálogo de cuentas, por ejemplo «Préstamos al personal».
2. Cuando entregue el préstamo, registre un pago a esa cuenta.
3. Cree un [elemento de nómina](/payroll/payslips/) de deducción, por ejemplo «Devolución de préstamo», con «Préstamos al personal» como cuenta.
4. Añada la deducción a cada recibo de nómina hasta que el préstamo esté devuelto.

Cada recibo de nómina reduce entonces el préstamo y el salario neto del empleado en el mismo importe. Una cuenta simple guarda un solo total para todo el personal, así que este método conviene a una empresa que tiene pocos préstamos que seguir.

## Informes

| Informe | Muestra |
|---|---|
| `Employee Summary` | Los totales de los recibos de nómina de cada empleado durante un período |
| `Employee Statements (Transactions)` | Todos los recibos de nómina y pagos de un empleado |
| `Payslip Summary` | Los totales de cada elemento de nómina durante un período |
| `Payslip Totals per Item and Employee` | Lo mismo, desglosado por empleado |
