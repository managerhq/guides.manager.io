---
title: "Inversiones"
description: "Registre las acciones y otros valores que posee la empresa y muéstrelos a su valor de mercado."
sourceHash: "7a347889c95d"
---
La pestaña `Investments` es para los valores que posee la empresa: acciones, participaciones en fondos, bonos. Manager lleva el control de la cantidad de cada uno y los muestra en el estado de situación financiera a su valor de mercado.

No es para los depósitos a plazo ni las cuentas de ahorro, que son [cuentas bancarias](/banking/bank-accounts/), ni para los equipos propios de la empresa, que son un [activo fijo](/assets/fixed-assets/).

## Configuración

1. Active `Investments` con `Customize`.
2. Haga clic en `New Investment`. Introduzca un `Name` y, si quiere, un `Code`, como el símbolo bursátil.

Aparecen dos cuentas: `Investments` (activo) e `Investment gains (losses)` (ingreso).

## Comprar

Registre un pago.

1. Active la columna de cantidad: marque `Column` → `Qty`.
2. En la línea elija la cuenta `Investments` y después la inversión.
3. Introduzca la `Qty` comprada y el precio.

## Vender

Registre un recibo de la misma manera: la cuenta `Investments`, la inversión, la `Qty` vendida y el precio. Introduzca la cantidad como número positivo. Un pago añade unidades a su cartera y un recibo las retira.

## Comisiones de corretaje y otros cargos

Una comisión sobre una venta reduce el dinero que usted recibe. Añádala al recibo como una segunda línea, a una cuenta de gastos como «Comisiones de corretaje», con un importe **negativo**.

::: example
Usted vende 10 acciones a 75.00 y el corredor se queda con 15.00. El recibo tiene una línea de 10 acciones a 75.00 a `Investments` y una línea de −15.00 a «Comisiones de corretaje». El total, 735.00, es lo que llega a su cuenta bancaria.
:::

Una comisión sobre una compra es una segunda línea, positiva, en el pago. Que vaya a una cuenta de gastos o que se sume al costo de la inversión, contabilizándola en `Investments` → la inversión, depende de sus normas fiscales y contables. Pregunte a su contador.

## Precios de mercado

Vaya a `Settings` → `Investment Market Prices` y haga clic en `New Investment Market Price`. Introduzca la `Date`, la `Investment` y el precio por unidad. Si el precio se cotiza en una moneda extranjera, elija la moneda.

Añada un precio cada vez que quiera actualizar la valoración: al cierre de cada mes o de cada ejercicio, por ejemplo.

## Cómo se valoran las inversiones

El estado de situación financiera muestra cada inversión a **cantidad × el último precio de mercado** con fecha igual o anterior a la del informe.

La diferencia entre ese valor y lo que usted pagó va a `Investment gains (losses)` en el estado de resultados. Igual que con las monedas extranjeras, Manager lo calcula cada vez que se genera un informe. Usted nunca contabiliza una revalorización.

La pestaña `Investments` muestra `Qty`, `Market price` y `Market value` de cada una.

::: example
Usted compra 100 acciones a 20.00: costo 2,000. Al cierre del ejercicio, el precio de mercado es 23.00.

- Estado de situación financiera: `Investments` 2,300.
- Estado de resultados: `Investment gains (losses)` 300.

Al año siguiente vende las 100 a 22.00 y recibe 2,200. Ese año muestra una pérdida de 100. En los dos años la ganancia es de 200, que es lo que usted ganó realmente.
:::

`Reports` → `Realized investment gains (losses)` muestra la parte de las ganancias que provino de ventas efectivas.

Mientras no exista para una inversión un precio de mercado con fecha igual o anterior a la del informe, la inversión figura por lo que usted pagó por ella.

## Dividendos e intereses

Registre un recibo a una cuenta de ingresos como «Ingresos por dividendos». No cambia la cantidad ni el valor de la inversión.
