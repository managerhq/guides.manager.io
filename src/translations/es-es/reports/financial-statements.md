---
title: "Estados financieros"
description: "Crea una cuenta de pérdidas y ganancias, un balance de situación, un estado de flujos de efectivo y un estado de cambios en el patrimonio neto, con columnas comparativas."
sourceHash: "3a6493047119"
---
Los estados financieros son los informes que entregas a los propietarios, a los bancos y a Hacienda. Están en la pestaña `Reports`, bajo `Financial Statements`.

## Cómo funcionan los informes en Manager

Los informes se guardan, igual que los documentos.

1. Haz clic en el nombre de un informe. Verás los informes de ese tipo que has creado antes.
2. Haz clic en `New Report`.
3. Rellena el formulario y haz clic en `Create`.

El informe se calcula de nuevo cada vez que lo abres, así que siempre refleja tus datos actuales. Para hacer la versión de este año, abre la del año pasado, haz clic en `Clone` y cambia las fechas.

Lo que Manager guarda es la definición del informe: sus fechas, su título, sus columnas y sus opciones. No guarda las cifras. De ahí se deducen dos cosas:

- Al eliminar un informe guardado no se pierde nada. Puedes volver a crearlo y obtener las mismas cifras, porque las transacciones siguen intactas.
- Puedes preparar un informe para todo el año el primer día del año. Cada vez que lo abras, mostrará lo que va de año.

Puedes hacer clic en cualquier cifra de un informe para ver las transacciones que hay detrás. Desde un informe puedes imprimirlo con `Print`, generar un `PDF`, enviarlo por correo con `Email` o usar `Copy to clipboard` para pegarlo en una hoja de cálculo.

## Opciones comunes a la mayoría de los informes

| Opción | Qué hace |
|---|---|
| `Title`, `Description` | El encabezado del informe |
| Columnas | Uno o varios periodos. Consulta más abajo |
| `Accounting method` | `Accrual basis` o `Cash basis`. Consulta [El beneficio no es efectivo](/concepts/profit-vs-cash/) |
| `Rounding` | Redondea las cifras, por ejemplo a unidades enteras o a miles |
| `Groups to collapse` | Muestra un grupo de cuentas como una sola línea |
| `Show account codes` | Muestra los códigos junto a los nombres de las cuentas |
| `Exclude zero balances` | Omite las cuentas vacías |
| `Footer` | Texto en la parte inferior |

## Columnas comparativas

Un informe puede tener varias columnas. Cada columna tiene sus propias fechas y, en algunos informes, su propia división.

Haz clic en `Add comparative column` para añadir una. Usos:

| Quieres | Columnas |
|---|---|
| Este año frente al año pasado | Dos columnas con las fechas de cada año |
| Mes a mes | Doce columnas, una por mes |
| Sucursal por sucursal | Una columna por [división](/accountants/divisions-and-projects/), con las mismas fechas |
| Real y acumulado | Una columna para el mes y otra para lo que va de año |

## Cuenta de pérdidas y ganancias

Los ingresos menos los gastos de un periodo. Cada columna tiene las fechas `From` y `To`, un nombre opcional y una división opcional.

Su estructura, incluidos subtotales como el beneficio bruto, procede de la parte de pérdidas y ganancias de tu [cuadro de cuentas](/accountants/chart-of-accounts/).

Cómo leerla:

| Línea | Pregunta a la que responde |
|---|---|
| Ventas menos coste de ventas = beneficio bruto | ¿Vendes por más de lo que te cuestan las mercancías? |
| Beneficio bruto menos gastos de explotación | ¿Cubre ese margen el coste de llevar la empresa? |
| `Net profit (loss)` | Lo que queda |

`Profit and Loss Statement by Group` muestra el detalle de un grupo, útil cuando el informe principal tiene ese grupo contraído.

## Balance de situación

El activo, el pasivo y el patrimonio neto en una fecha. Cada columna tiene una única fecha en `Date`.

`Layout` controla la disposición:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` incluye todo el beneficio hasta la fecha del informe. No hay una línea aparte de «resultado del ejercicio»: para ese desglose usa el estado de cambios en el patrimonio neto.

`Balance Sheet by Group` muestra el detalle de un grupo.

## Estado de flujos de efectivo

Explica por qué ha cambiado el saldo del banco a lo largo de un periodo, en tres secciones:

| Sección | Contenido habitual |
|---|---|
| Actividades de operación | Dinero de clientes, dinero a proveedores y al personal, impuestos |
| Actividades de inversión | Compra y venta de equipos e inversiones |
| Actividades de financiación | Préstamos recibidos y devueltos, aportaciones y retiros de los propietarios |

Tiene dos formas: `Direct method`, que enumera el efectivo cobrado y pagado, e `Indirect method`, que parte del beneficio y lo ajusta por las partidas que no son efectivo.

En qué sección caen los movimientos de una cuenta se fija en la propia cuenta, en el campo `Cash Flow Statement`. Los grupos del estado se crean en `Settings` → `Cash Flow Statement Groups`.

## Estado de cambios en el patrimonio neto

Para cada cuenta de patrimonio neto a lo largo de un periodo: saldo al principio, movimientos y saldo al final. En `Retained earnings` muestra el resultado del periodo en una línea propia. Aquí es donde ves el beneficio del año separado del de años anteriores.

## El balance de sumas y saldos y el libro mayor

Bajo `General Ledger`:

| Informe | Muestra |
|---|---|
| `Trial Balance` | Todas las cuentas con su saldo deudor o acreedor. El total del debe es igual al total del haber |
| `General Ledger Summary` | De cada cuenta: saldo inicial, debe, haber y saldo final |
| `General Ledger Transactions` | Todos los apuntes, de todas las cuentas o de una |

Son los que te pedirá un asesor contable o un auditor.

## Estados a partir de cifras que ya tienes

A veces necesitas un estado de un periodo que nunca se introdujo en Manager: un banco te pide la cuenta de pérdidas y ganancias del año pasado, o quieres años anteriores como columnas comparativas. Si conoces los totales, por ejemplo por una hoja de cálculo, no tienes que introducir cada transacción.

1. Crea un asiento del diario con fecha del último día del periodo.
2. Abona en cada cuenta de ingresos su total del periodo y carga en cada cuenta de gastos el suyo.
3. Cuadra el asiento contra `Retained earnings`: con un cargo si el periodo dio beneficio.
4. Crea el informe `Profit and Loss Statement` de ese periodo. Repite el proceso con cada periodo anterior y añádelos como columnas comparativas.

El balance de situación no se ve afectado, porque el beneficio forma parte de `Retained earnings` de todos modos. Consulta [Asientos del diario](/accountants/journal-entries/).

## Presupuestos y previsiones

Bajo `Forecasts`, en la pestaña `Reports`, hay dos informes. Funcionan de forma distinta.

### Presupuesto

Un presupuesto es un plan para un periodo que comparas con lo que ocurrió de verdad. Se escribe en el propio informe.

1. Haz clic en `Profit and Loss Statement (Actual vs Budget)` y después en `New Report`.
2. Rellena `From` y `To`, elige una opción en `Accounting method` y, si el presupuesto es de una sola división, elígela en `Division`.
3. Añade una línea por cada cuenta de ingresos y de gastos que quieras presupuestar, con su importe para el periodo en `Amount`. Introduce los ingresos como números positivos y los gastos como números negativos.
4. Si quieres, marca `Exclude zero balances` y `Round decimals`. Haz clic en `Create`.

El informe muestra las cifras reales y las presupuestadas una junto a otra para ese periodo. Un informe contiene un solo presupuesto. Para tener un presupuesto por mes, crea el primero, después usa `Clone` para cada mes siguiente y cambia las fechas y los importes.

Prepara primero tu [cuadro de cuentas](/accountants/chart-of-accounts/): solo puedes presupuestar cuentas que existan.

### Previsión

Una previsión proyecta los ingresos y los gastos hacia el futuro a partir de un importe inicial y una tasa de crecimiento.

1. Ve a `Settings` → `Forecasts` y haz clic en `New Forecast`.
2. Introduce en `Date` la fecha del primer importe previsto y elige en `Repeat` cada cuánto se repite, desde `Every day` hasta `Every year`, o `Never` si es un importe único.
3. Si se repite, rellena `Growth`: el porcentaje en que cada importe es mayor que el anterior. Usa una cifra negativa para un descenso.
4. Añade una línea por cada cuenta con su importe inicial en `Amount`. Los ingresos son positivos y los gastos, negativos.
5. Ve a `Reports` → `Forecast Profit & Loss Statement` → `New Report` y añade una columna por cada periodo que quieras ver. Este informe aparece cuando ya tienes una previsión.

::: example
Una previsión con fecha 1 de abril, `Every month`, `Growth` 5%, con unas ventas de 10,000, da 10,000 en abril, 10,500 en mayo y 11,025 en junio.
:::

Cosas que conviene saber:

- **Todas las previsiones cuentan en todos los informes de previsión.** No puedes elegir cuáles usa un informe. Marca `Inactive` en una previsión para dejarla fuera.
- Puedes aprovecharlo. Haz una previsión para los ingresos, que crezcan un 5%, y otra para los gastos, que crezcan un 2%, y el informe las combina.
- Haz que `Repeat` coincida con las columnas del informe que piensas sacar. Para columnas mensuales, introduce importes mensuales que se repitan con `Every month`.

Cuando estés conforme con una previsión, escribe sus cifras en un informe de presupuesto para comparar con ella los resultados reales.

## Compartir los estados

Pon títulos claros a los informes e incluye el periodo. Si envías el mismo conjunto de informes todos los meses, conserva un informe guardado de cada tipo y duplícalo cada mes.
