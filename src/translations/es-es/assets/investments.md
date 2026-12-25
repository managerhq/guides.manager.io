---
title: "Inversiones"
description: "Registra las acciones y otros valores que tiene la empresa y preséntalos a su valor de mercado."
sourceHash: "7a347889c95d"
---
La pestaña `Investments` es para los valores que posee la empresa: acciones, participaciones en fondos, bonos. Manager lleva la cantidad de cada uno y los presenta en el balance de situación a su valor de mercado.

No es para los depósitos a plazo ni las cuentas de ahorro, que son [cuentas bancarias](/banking/bank-accounts/), ni para los equipos de la propia empresa, que son [inmovilizado material](/assets/fixed-assets/).

## Configuración

1. Activa `Investments` desde `Customize`.
2. Haz clic en `New Investment`. Introduce un nombre en `Name` y, si quieres, un código en `Code`, como el símbolo bursátil.

Aparecen dos cuentas: `Investments` (activo) e `Investment gains (losses)` (ingresos).

## Comprar

Registra un pago.

1. Activa la columna de cantidad: marca `Column` → `Qty`.
2. En la línea, elige la cuenta `Investments` y después la inversión.
3. Introduce en `Qty` la cantidad comprada, y el precio.

## Vender

Registra un cobro de la misma manera: la cuenta `Investments`, la inversión, la cantidad vendida en `Qty` y el precio. Introduce la cantidad como un número positivo. Un pago añade unidades a tu cartera y un cobro las saca.

## Comisiones de intermediación y otros gastos

Una comisión sobre una venta reduce el dinero que recibes. Añádela al cobro como una segunda línea, en una cuenta de gasto como «Comisiones de intermediación», con un importe **negativo**.

::: example
Vendes 10 acciones a 75.00 y el intermediario se queda con 15.00. El cobro tiene una línea de 10 acciones a 75.00 en `Investments` y una línea de −15.00 en «Comisiones de intermediación». El total, 735.00, es lo que llega a tu cuenta bancaria.
:::

Una comisión sobre una compra es una segunda línea, positiva, en el pago. Que vaya a una cuenta de gasto o que se sume al coste de la inversión, registrándola en `Investments` → la inversión, depende de tus normas fiscales y contables. Pregunta a tu asesor contable.

## Precios de mercado

Ve a `Settings` → `Investment Market Prices` y haz clic en `New Investment Market Price`. Introduce la fecha en `Date`, la inversión en `Investment` y el precio por unidad. Si el precio cotiza en una moneda extranjera, elige la moneda.

Añade un precio cada vez que quieras actualizar la valoración: al cierre de cada mes o del ejercicio, por ejemplo.

## Cómo se valoran las inversiones

El balance de situación presenta cada inversión por la **cantidad × el último precio de mercado** con fecha igual o anterior a la del informe.

La diferencia entre ese valor y lo que pagaste va a `Investment gains (losses)` en la cuenta de pérdidas y ganancias. Igual que con las monedas extranjeras, Manager la calcula cada vez que se genera un informe. Nunca tienes que contabilizar una revalorización.

La pestaña `Investments` muestra `Qty`, `Market price` y `Market value` de cada una.

::: example
Compras 100 acciones a 20.00: coste 2,000. Al cierre del ejercicio el precio de mercado es 23.00.

- Balance de situación: `Investments` 2,300.
- Pérdidas y ganancias: `Investment gains (losses)` 300.

Al año siguiente vendes las 100 a 22.00 y recibes 2,200. Ese año muestra una pérdida de 100. En los dos años la ganancia es de 200, que es lo que has ganado de verdad.
:::

`Reports` → `Realized investment gains (losses)` muestra la parte de las ganancias que procede de ventas reales.

Mientras no exista para una inversión un precio de mercado con fecha igual o anterior a la del informe, figura por lo que pagaste por ella.

## Dividendos e intereses

Registra un cobro en una cuenta de ingresos como «Ingresos por dividendos». No cambia la cantidad ni el valor de la inversión.
