---
title: "Cierre del ejercicio y reservas"
description: "Manager no tiene asiento de cierre. Cómo funcionan las reservas, qué hacer al final de un ejercicio y una lista de comprobación."
navTitle: "Cierre del ejercicio"
sourceHash: "44fa56712d7b"
---
En muchos sistemas contables se «cierra el ejercicio»: un proceso traslada el beneficio del año a los resultados acumulados, que Manager llama «Reservas», y pone a cero las cuentas de ingresos y de gastos. Manager no tiene un proceso así, porque no lo necesita.

## Cómo funciona

Cada importe contabilizado en una cuenta de ingresos o de gastos se cuenta también, en ese mismo momento, en `Retained earnings` en el balance de situación.

Por tanto:

- **El balance siempre incluye el beneficio hasta la fecha.** En cualquier fecha, `Retained earnings` es todo el resultado, beneficios y pérdidas, registrado hasta esa fecha, más todo lo que se haya contabilizado directamente en `Retained earnings`.
- **La cuenta de pérdidas y ganancias solo suma un intervalo de fechas.** Del 1 de enero al 31 de diciembre muestra ese año. Un año nuevo empieza de cero porque pides otras fechas.

::: owner
Piensa en un coche. El cuentakilómetros total muestra todos los kilómetros recorridos desde siempre: eso son las reservas. El cuentakilómetros parcial muestra los kilómetros desde la última vez que decidiste empezar a contar: eso es la cuenta de pérdidas y ganancias. Empezar un año nuevo es pulsar el botón del parcial. Al cuentakilómetros total no le pasa nada.
:::

En la pestaña `Summary` (el resumen), `Net profit (loss)`, a la derecha, ya está dentro de `Retained earnings`, a la izquierda.

## Qué significa «pasar al ejercicio siguiente» en Manager

Una sola cosa: cambiar las fechas que miras.

1. En la pestaña `Summary`, haz clic en `Edit`.
2. Marca `Show balances for specified period`.
3. Pon en `From` el primer día del nuevo ejercicio.
4. Haz clic en `Update`.

Para los informes, crea un informe nuevo, o duplica el del año pasado y cámbiale las fechas.

## Ver el beneficio del año separado del de años anteriores

El balance muestra una sola cifra de `Retained earnings`. Para ver cómo se compone, usa `Reports` → `Statement of Changes in Equity`. Para las reservas muestra el saldo al inicio del periodo, el beneficio o la pérdida del periodo, los demás movimientos y el saldo al final.

## Pasar el beneficio a los propietarios

Lo que ocurre con el beneficio depende de la clase de empresa. Nada de esto es automático.

| Empresa | Qué suele ocurrir | Cómo |
|---|---|---|
| Empresario individual | El beneficio es del propietario. Muchos lo dejan en `Retained earnings`; algunos lo pasan a la cuenta de capital del propietario | Asiento del diario: debe `Retained earnings`, haber `Capital Accounts` → propietario |
| Sociedad personalista | El beneficio se reparte entre los socios según el contrato | Asiento del diario: debe `Retained earnings`, haber la cuenta de capital de cada socio |
| Sociedad de capital | El beneficio se queda en `Retained earnings` hasta que se acuerda un dividendo | Asiento del diario: debe `Retained earnings`, haber una cuenta «Dividendos a pagar» |

Hay ejemplos resueltos en [Asientos del diario](/accountants/journal-entries/).

## Una configuración más sencilla para empresarios individuales

Si eres el único propietario, todo el beneficio es tuyo y también lo es todo lo que hay en `Retained earnings`. Entonces puedes prescindir por completo de las cuentas de capital y de los traspasos de cierre de ejercicio.

1. Ve a `Settings` → `Chart of Accounts`, haz clic en `Edit` junto a `Retained earnings` y cámbiale el nombre, por ejemplo a «Capital del propietario».
2. Cuando metas dinero en la empresa, registra el cobro contra esa cuenta. Cuando saques dinero, registra el pago contra ella.
3. Da a esas líneas una descripción uniforme, como «Retiros» y «Aportaciones».

El balance tiene entonces una sola línea de patrimonio neto. Para ver cuánto has retirado este año, crea un `Statement of Changes in Equity` del año: los movimientos de la cuenta se totalizan por descripción, de modo que todas las líneas con la descripción «Retiros» aparecen como una sola cifra junto al beneficio del año.

Esto solo le conviene a una empresa con un único propietario. Con socios o accionistas necesitas saber la parte de cada persona, que es para lo que sirven las [cuentas de capital](/assets/capital-accounts/).

## Lista de comprobación del cierre del ejercicio

| Paso | Guía |
|---|---|
| Concilia cada cuenta bancaria con su extracto a la fecha de cierre del ejercicio | [Conciliación bancaria](/banking/reconciliation/) |
| Deja a cero `Suspense` y las transacciones bancarias sin categorizar | [La cuenta «Sin clasificar»](/accountants/suspense/) |
| Revisa `Aged Receivables`. Da de baja las deudas que no se van a cobrar | [Clientes](/sales/customers/) |
| Revisa `Aged Payables`. Comprueba si hay facturas de proveedores aún sin introducir | [Proveedores](/purchases/suppliers/) |
| Haz el recuento de existencias. Da de baja las faltas. Ejecuta `Inventory Cost Correction` | [Cálculo del coste de las existencias](/inventory/costing/) |
| Introduce la amortización del año | [Inmovilizado material y amortización](/assets/fixed-assets/) |
| Introduce los gastos devengados y los pagos anticipados | [Asientos del diario](/accountants/journal-entries/) |
| Introduce los tipos de cambio de la fecha de cierre del ejercicio, si tienes monedas extranjeras | [Configurar las monedas](/currencies/setup/) |
| Coteja `Tax payable` con tus declaraciones de impuestos | [Informes de impuestos](/tax/tax-reports/) |
| Genera la cuenta de pérdidas y ganancias, el balance de situación y el balance de sumas y saldos | [Estados financieros](/reports/financial-statements/) |
| Haz una copia de seguridad y guárdala | [Copias de seguridad y restauración](/admin/backup/) |
| Fija la fecha de bloqueo en la fecha de cierre del ejercicio | [Fecha de bloqueo](/accountants/lock-date/) |
| Pasa el periodo de `Summary` al nuevo año | Más arriba |
