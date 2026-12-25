---
title: "Trabajadores"
description: "Añade a las personas a las que pagas y entiende el saldo que Manager lleva de cada una."
sourceHash: "8b2e4ff1237c"
---
La pestaña `Employees` recoge a las personas de tu plantilla. De cada una, Manager lleva un saldo acumulado: lo que la empresa le debe, o lo que ella debe a la empresa.

Activa `Employees` con `Customize`.

## ¿Necesitas esta pestaña?

::: note A quién se considera trabajador
Lo decide la legislación local. Alguien que cobra con regularidad puede ser, aun así, un socio o un empresario individual, cuya retribución son [retiros](/assets/capital-accounts/), o un subcontratista, que es un [proveedor](/purchases/suppliers/). Introduce a una persona como trabajador cuando lo que le pagas es un salario.
:::

Si una gestoría de nóminas o tu contable calcula las retribuciones y lleva los registros de cada persona, puede que no necesites `Employees` ni `Payslips` en absoluto. En ese caso, registra cada pago de nóminas como unos pocos importes globales, a partir de las cifras que te dé la gestoría: los salarios abonados, y los impuestos y demás importes ingresados a terceros. Es la opción más sencilla allí donde las normas laborales son complicadas o cambian con frecuencia.

Usa las pestañas cuando quieras que Manager genere los recibos de nómina y lleve un saldo de cada persona.

## Añadir un trabajador

Abre `Employees`, haz clic en `New Employee`, rellena el formulario y haz clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | Se imprime en los recibos de nómina |
| `Code` | Opcional: un número de empleado |
| `Address` | Se imprime en los recibos de nómina |
| `Email` | Se usa cuando envías los recibos de nómina por correo electrónico |
| `Currency` | Si al trabajador se le paga en moneda extranjera |
| `Division` | Si usas divisiones |
| `Control account` | Si has creado cuentas de control personalizadas para los trabajadores |
| `Inactive` | Oculta a alguien que se ha marchado. Su historial se conserva. Desmárcalo si vuelve |

Si el día en que empezaste a usar Manager debías salarios a un trabajador, o él te debía dinero a ti, introdúcelo en `Settings` → `Starting Balances` → `Employees`. Consulta [Saldos de apertura](/accountants/starting-balances/).

## El saldo del trabajador

El saldo de cada trabajador está en una cuenta llamada `Employee clearing account`, que aparece en tu balance de situación dentro del pasivo.

| Qué ocurre | Efecto en el saldo |
|---|---|
| Emites un recibo de nómina | Sube en el importe del líquido a percibir: se lo debes |
| Le pagas el salario | Baja |
| Reclama gastos que ha pagado de su bolsillo | Sube |
| Le das un anticipo | Baja, quizá por debajo de cero: te lo debe a ti |

La lista muestra el saldo y un estado:

| `Status` | Significado |
|---|---|
| `Paid` | El saldo es cero |
| `Unpaid` | Le debes dinero al trabajador |
| `Paid in advance` | El trabajador te debe dinero, o ha cobrado antes de que se emita el recibo de nómina |

Haz clic en un saldo para ver los recibos de nómina y los pagos de los que procede.

El botón `Amount to pay` enumera a todos los trabajadores a los que debes dinero, lo que resulta práctico el día de pago.

## La rutina habitual

1. **Crea un recibo de nómina** para cada trabajador por el periodo de pago. Así se registran el coste salarial y lo que debes. Consulta [Recibos de nómina](/payroll/payslips/).
2. **Paga** a cada trabajador. Registra un pago con `Employee clearing account` y el trabajador en la línea.
3. **Paga a la administración tributaria** y a los fondos de pensiones los importes que has retenido.

## Anticipos y préstamos al personal

Para dar un anticipo, registra un pago a `Employee clearing account` → el trabajador. Su estado pasa a ser `Paid in advance`. El siguiente recibo de nómina lo reduce.

Para un préstamo más largo que se devuelve a lo largo de muchos meses, quizá prefieras una cuenta de control personalizada para trabajadores, aparte, llamada por ejemplo «Préstamos al personal», de modo que los préstamos no se mezclen con los salarios pendientes de pago. Consulta [Cuentas de control](/accountants/control-accounts/).

Otra forma es dejar el préstamo fuera del saldo del trabajador y descontar las devoluciones de su nómina:

1. Crea una cuenta de activo en el cuadro de cuentas, por ejemplo «Préstamos al personal».
2. Cuando entregues el préstamo, registra un pago a esa cuenta.
3. Crea un [concepto de nómina](/payroll/payslips/) de deducción, por ejemplo «Devolución de préstamo», con «Préstamos al personal» como cuenta.
4. Añade la deducción a cada recibo de nómina hasta que el préstamo esté devuelto.

Cada recibo de nómina reduce entonces el préstamo y el líquido a percibir del trabajador en el mismo importe. Una cuenta normal del cuadro de cuentas guarda un único total para todo el personal, así que esta forma conviene a una empresa con pocos préstamos que seguir.

## Informes

| Informe | Qué muestra |
|---|---|
| `Employee Summary` | Los totales de los recibos de nómina de cada trabajador en un periodo |
| `Employee Statements (Transactions)` | Todos los recibos de nómina y pagos de un trabajador |
| `Payslip Summary` | Los totales de cada concepto de nómina en un periodo |
| `Payslip Totals per Item and Employee` | Lo mismo, desglosado por trabajador |
