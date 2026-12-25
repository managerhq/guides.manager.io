---
title: "Estados financieros"
description: "Cree un estado de resultados, un estado de situación financiera, un estado de flujos de efectivo y un estado de cambios en el patrimonio, con columnas comparativas."
sourceHash: "3a6493047119"
---
Los estados financieros son los informes que usted entrega a los propietarios, a los bancos y a las autoridades fiscales. Están en la pestaña `Reports`, bajo `Financial Statements`.

## Cómo funcionan los informes en Manager

Los informes se guardan, igual que los documentos.

1. Haga clic en el nombre de un informe. Verá los informes de ese tipo que ha creado antes.
2. Haga clic en `New Report`.
3. Complete el formulario y haga clic en `Create`.

El informe se calcula de nuevo cada vez que usted lo abre, de modo que siempre refleja sus datos actuales. Para hacer la versión de este año, abra la del año pasado, haga clic en `Clone` y cambie las fechas.

Lo que Manager guarda es la definición del informe: sus fechas, su título, sus columnas y sus opciones. No guarda las cifras. De ahí se desprenden dos cosas:

- Al eliminar un informe guardado no se pierde nada. Puede crearlo de nuevo y obtener las mismas cifras, porque las transacciones no se tocan.
- Puede preparar un informe para todo el año el primer día del año. Cada vez que lo abra, mostrará lo que va del año.

Se puede hacer clic en cualquier cifra de un informe para ver las transacciones que la componen. Desde un informe puede usar `Print`, generar un `PDF`, enviarlo con `Email` o usar `Copy to clipboard` para pegarlo en una hoja de cálculo.

## Opciones que comparte la mayoría de los informes

| Opción | Qué hace |
|---|---|
| `Title`, `Description` | El encabezado del informe |
| Columnas | Uno o más períodos. Véase más abajo |
| `Accounting method` | `Accrual basis` o `Cash basis`. Consulte [La ganancia no es efectivo](/concepts/profit-vs-cash/) |
| `Rounding` | Redondea las cifras, por ejemplo a unidades enteras o a miles |
| `Groups to collapse` | Muestra un grupo de cuentas como una sola línea |
| `Show account codes` | Muestra los códigos junto a los nombres de las cuentas |
| `Exclude zero balances` | Omite las cuentas vacías |
| `Footer` | Texto en la parte inferior |

## Columnas comparativas

Un informe puede tener varias columnas. Cada columna tiene sus propias fechas y, en algunos informes, su propia división.

Haga clic en `Add comparative column` para añadir una. Usos:

| Usted quiere | Columnas |
|---|---|
| Este año frente al año pasado | Dos columnas con las fechas de cada año |
| Mes a mes | Doce columnas, una por mes |
| Sucursal por sucursal | Una columna por [división](/accountants/divisions-and-projects/), con las mismas fechas |
| El mes y el acumulado | Una columna para el mes y otra para lo que va del año |

## Estado de resultados

Los ingresos menos los gastos de un período. Cada columna tiene las fechas `From` y `To`, un nombre opcional y una división opcional.

Su diseño, incluidos los subtotales como la ganancia bruta, proviene del lado de resultados de su [catálogo de cuentas](/accountants/chart-of-accounts/).

Cómo leerlo:

| Línea | Pregunta que responde |
|---|---|
| Ventas menos costo de ventas = ganancia bruta | ¿Vende usted por más de lo que le cuestan los bienes? |
| Ganancia bruta menos gastos de operación | ¿Ese margen cubre el costo de mantener la empresa en marcha? |
| `Net profit (loss)` | Lo que queda |

`Profit and Loss Statement by Group` muestra el detalle de un grupo, lo cual es útil cuando el informe principal tiene ese grupo colapsado.

## Estado de situación financiera

Los activos, los pasivos y el patrimonio en una fecha. Cada columna tiene una sola fecha, en `Date`.

`Layout` controla la disposición:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` incluye toda la ganancia hasta la fecha del informe. No hay una línea separada de «resultado del ejercicio en curso»: para ese desglose use el estado de cambios en el patrimonio.

`Balance Sheet by Group` muestra el detalle de un grupo.

## Estado de flujos de efectivo

Explica por qué cambió el saldo bancario durante un período, en tres secciones:

| Sección | Contenido típico |
|---|---|
| Actividades de operación | Dinero de los clientes, dinero a los proveedores y al personal, impuestos |
| Actividades de inversión | Compra y venta de equipos e inversiones |
| Actividades de financiación | Préstamos recibidos y devueltos, aportes y retiros de los propietarios |

Se presenta de dos formas: `Direct method`, que enumera el efectivo recibido y pagado, e `Indirect method`, que parte de la ganancia y la ajusta por las partidas que no son efectivo.

La sección en la que caen los movimientos de una cuenta se establece en la propia cuenta, en el campo `Cash Flow Statement`. Los grupos para este estado se crean en `Settings` → `Cash Flow Statement Groups`.

## Estado de cambios en el patrimonio

Para cada cuenta de patrimonio durante un período: el saldo al inicio, los movimientos y el saldo al final. Para `Retained earnings` muestra la ganancia o pérdida del período en una línea propia. Aquí es donde usted ve la ganancia del año separada de la de años anteriores.

## La balanza de comprobación y el libro mayor

Bajo `General Ledger`:

| Informe | Muestra |
|---|---|
| `Trial Balance` | Todas las cuentas con su saldo deudor o acreedor. El total de los débitos es igual al total de los créditos |
| `General Ledger Summary` | Para cada cuenta: saldo inicial, débitos, créditos y saldo final |
| `General Ledger Transactions` | Todos los asientos, de todas las cuentas o de una sola |

Estos son los informes que le pedirá un contador o un auditor.

## Estados a partir de cifras que usted ya tiene

A veces usted necesita un estado de un período que nunca se registró en Manager: un banco le pide el estado de resultados del año pasado, o usted quiere los años anteriores como columnas comparativas. Si conoce los totales, por ejemplo por una hoja de cálculo, no tiene que registrar cada transacción.

1. Cree un solo asiento de diario con fecha del último día del período.
2. Acredite cada cuenta de ingresos por su total del período y debite cada cuenta de gastos por su total.
3. Cuadre el asiento contra `Retained earnings`: con un débito si el período dio ganancia.
4. Cree el informe `Profit and Loss Statement` de ese período. Repita el proceso para cada período anterior y añádalos como columnas comparativas.

El estado de situación financiera no se ve afectado, porque la ganancia forma parte de `Retained earnings` de todos modos. Consulte [Asientos de diario](/accountants/journal-entries/).

## Presupuestos y previsiones

Bajo `Forecasts`, en la pestaña `Reports`, hay dos informes. Funcionan de manera distinta.

### Presupuesto

Un presupuesto es un plan para un período que usted compara con lo que ocurrió en realidad. Se escribe en el propio informe.

1. Haga clic en `Profit and Loss Statement (Actual vs Budget)` y luego en `New Report`.
2. Complete `From` y `To`, elija una opción en `Accounting method` y, si el presupuesto es para una sola división, elíjala en `Division`.
3. Añada una línea por cada cuenta de ingresos y de gastos que vaya a presupuestar, con su importe del período en `Amount`. Introduzca los ingresos como números positivos y los gastos como números negativos.
4. Si lo desea, marque `Exclude zero balances` y `Round decimals`. Haga clic en `Create`.

El informe muestra las cifras reales y las presupuestadas una junto a otra para ese período. Un informe contiene un solo presupuesto. Para tener un presupuesto por mes, cree el primero, luego use `Clone` para cada mes siguiente y cambie las fechas y los importes.

Arme primero su [catálogo de cuentas](/accountants/chart-of-accounts/): solo puede presupuestar cuentas que existan.

### Previsión

Una previsión proyecta los ingresos y los gastos hacia el futuro a partir de un importe inicial y una tasa de crecimiento.

1. Vaya a `Settings` → `Forecasts` y haga clic en `New Forecast`.
2. En `Date`, introduzca la fecha del primer importe previsto y, en `Repeat`, elija con qué frecuencia se repite, desde `Every day` hasta `Every year`, o `Never` si es un importe único.
3. Si se repite, complete `Growth`: el porcentaje en que cada importe supera al anterior. Use una cifra negativa para una disminución.
4. Añada una línea por cada cuenta, con su importe inicial en `Amount`. Los ingresos son positivos y los gastos, negativos.
5. Vaya a `Reports` → `Forecast Profit & Loss Statement` → `New Report` y añada una columna por cada período que quiera ver. Este informe aparece cuando usted tiene una previsión.

::: example
Una previsión con fecha 1 de abril, `Every month`, `Growth` 5% y ventas de 10,000 da 10,000 en abril, 10,500 en mayo y 11,025 en junio.
:::

Cosas que conviene saber:

- **Todas las previsiones cuentan en todos los informes de previsión.** No puede elegir cuáles usa un informe. Marque `Inactive` en una previsión para dejarla fuera.
- Puede aprovecharlo. Haga una previsión para los ingresos con un crecimiento del 5% y otra para los gastos con un crecimiento del 2%, y el informe las combina.
- Haga coincidir `Repeat` con las columnas que piensa presentar. Para columnas mensuales, introduzca importes mensuales que se repitan con `Every month`.

Cuando esté conforme con una previsión, escriba sus cifras en un informe de presupuesto para comparar con ella los resultados reales.

## Compartir los estados

Dé a los informes títulos claros e incluya el período. Si envía el mismo conjunto de informes todos los meses, conserve un informe guardado de cada tipo y duplíquelo cada mes.
