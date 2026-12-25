---
title: "Cierre del ejercicio y ganancias retenidas"
description: "Manager no tiene asiento de cierre. Cómo funcionan las ganancias retenidas, qué hacer al final de un ejercicio y una lista de verificación."
navTitle: "Cierre del ejercicio"
sourceHash: "44fa56712d7b"
---
En muchos sistemas contables se «cierra el ejercicio»: un proceso traslada la ganancia del año a las ganancias retenidas y pone en cero las cuentas de ingresos y gastos. Manager no tiene un proceso así, porque no lo necesita.

## Cómo funciona

Cada importe registrado en una cuenta de ingresos o de gastos se cuenta también, en el mismo momento, en `Retained earnings` en el estado de situación financiera.

Por lo tanto:

- **El estado de situación financiera siempre incluye la ganancia hasta la fecha.** En cualquier fecha, `Retained earnings` es todo el resultado, ganancias y pérdidas, registrado hasta esa fecha, más todo lo que se haya registrado directamente en `Retained earnings`.
- **El estado de resultados solo suma un intervalo de fechas.** Del 1 de enero al 31 de diciembre muestra ese año. Un año nuevo empieza en cero porque usted pide otras fechas.

::: owner
Piense en un automóvil. El odómetro muestra todos los kilómetros recorridos desde siempre: eso son las ganancias retenidas. El cuentakilómetros parcial muestra los kilómetros desde la última vez que usted decidió empezar a contar: eso es el estado de resultados. Empezar un año nuevo es pulsar el botón del cuentakilómetros parcial. Al odómetro no le pasa nada.
:::

En la pestaña `Summary`, `Net profit (loss)`, a la derecha, ya está dentro de `Retained earnings`, a la izquierda.

## Qué significa «pasar al año siguiente» en Manager

Una sola cosa: cambiar las fechas que usted mira.

1. En la pestaña `Summary` haga clic en `Edit`.
2. Marque `Show balances for specified period`.
3. Ponga en `From` el primer día del nuevo ejercicio.
4. Haga clic en `Update`.

Para los informes, cree un informe nuevo, o duplique el del año pasado y cambie sus fechas.

## Ver la ganancia del año separada de la de años anteriores

El estado de situación financiera muestra una sola cifra de `Retained earnings`. Para ver cómo se compone, use `Reports` → `Statement of Changes in Equity`. Para las ganancias retenidas muestra el saldo al comienzo del período, la ganancia o pérdida del período, otros movimientos y el saldo al final.

## Trasladar la ganancia a los propietarios

Lo que ocurre con la ganancia depende de la clase de empresa. Nada de esto es automático.

| Empresa | Qué suele ocurrir | Cómo |
|---|---|---|
| Empresario individual | La ganancia pertenece al propietario. Muchos la dejan en `Retained earnings`; algunos la pasan a la cuenta de capital del propietario | Asiento de diario: débito a `Retained earnings`, crédito a `Capital Accounts` → propietario |
| Sociedad de personas | La ganancia se reparte entre los socios según el acuerdo | Asiento de diario: débito a `Retained earnings`, crédito a la cuenta de capital de cada socio |
| Sociedad de capital | La ganancia permanece en `Retained earnings` hasta que se decreta un dividendo | Asiento de diario: débito a `Retained earnings`, crédito a una cuenta «Dividendos por pagar» |

Hay ejemplos resueltos en [Asientos de diario](/accountants/journal-entries/).

## Una configuración más sencilla para empresarios individuales

Si usted es el único propietario, toda la ganancia es suya y también lo es todo lo que hay en `Retained earnings`. En ese caso puede prescindir por completo de las cuentas de capital y de los traslados de cierre de ejercicio.

1. Vaya a `Settings` → `Chart of Accounts`, haga clic en `Edit` junto a `Retained earnings` y cámbiele el nombre, por ejemplo a «Patrimonio del propietario».
2. Cuando aporte dinero a la empresa, registre el recibo contra esa cuenta. Cuando retire dinero, registre el pago contra ella.
3. Dé a esas líneas una descripción uniforme, como «Retiros» y «Aportes».

El estado de situación financiera tiene entonces una sola línea de patrimonio. Para ver cuánto ha retirado este año, cree un `Statement of Changes in Equity` para el año: los movimientos de la cuenta se totalizan por descripción, de modo que todas las líneas con la descripción «Retiros» aparecen como una sola cifra junto a la ganancia del año.

Esto sirve únicamente para una empresa con un solo propietario. Con socios o accionistas hace falta conocer la parte de cada persona, y para eso están las [cuentas de capital](/assets/capital-accounts/).

## Lista de verificación del cierre del ejercicio

| Paso | Guía |
|---|---|
| Concilie cada cuenta bancaria con su extracto a la fecha de cierre del ejercicio | [Conciliación bancaria](/banking/reconciliation/) |
| Deje en cero `Suspense` y las transacciones bancarias sin categorizar | [La cuenta Sin clasificar](/accountants/suspense/) |
| Revise `Aged Receivables`. Dé de baja las deudas que no se van a cobrar | [Clientes](/sales/customers/) |
| Revise `Aged Payables`. Compruebe si hay facturas de proveedores aún sin introducir | [Proveedores](/purchases/suppliers/) |
| Cuente las existencias. Dé de baja los faltantes. Ejecute `Inventory Cost Correction` | [Costeo del inventario](/inventory/costing/) |
| Introduzca la depreciación del año | [Activos fijos y depreciación](/assets/fixed-assets/) |
| Introduzca los gastos devengados y los pagos anticipados | [Asientos de diario](/accountants/journal-entries/) |
| Introduzca los tipos de cambio a la fecha de cierre del ejercicio, si tiene monedas extranjeras | [Configurar las monedas](/currencies/setup/) |
| Coteje `Tax payable` con sus declaraciones de impuestos | [Informes de impuestos](/tax/tax-reports/) |
| Genere el estado de resultados, el estado de situación financiera y la balanza de comprobación | [Estados financieros](/reports/financial-statements/) |
| Haga una copia de seguridad y consérvela | [Copias de seguridad y restauración](/admin/backup/) |
| Fije la fecha de bloqueo en la fecha de cierre del ejercicio | [Fecha de bloqueo](/accountants/lock-date/) |
| Pase el período de `Summary` al nuevo año | Más arriba |
