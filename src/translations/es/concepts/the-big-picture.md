---
title: "La contabilidad en diez minutos"
navTitle: "La contabilidad en diez minutos"
description: "Toda la idea de la contabilidad en una página, para quienes nunca la han estudiado. Con una pequeña panadería que usted mismo puede dirigir."
sourceHash: "d15c51860822"
---
No hace falta ser contador para usar Manager. Sí hace falta tener una idea general de lo que significan los números de la pantalla, porque Manager se los muestra desde el primer día. Esta página le da esa idea.

## A qué responde la contabilidad

Llevar la contabilidad responde a dos preguntas:

1. **¿Cuál es la situación de la empresa en este momento?** ¿Qué tiene y quién tiene derechos sobre ello?
2. **¿Cómo le fue durante un período?** ¿Ganó más de lo que consumió?

Cada pregunta tiene su propio informe. El primero es el **estado de situación financiera**. El segundo es el **estado de resultados**. En Manager, los dos están en la primera pantalla que usted ve, la pestaña `Summary`, uno al lado del otro.

## Cinco tipos de cuentas

Todo lo que usted registra se clasifica en **cuentas**. Una cuenta no es más que un montón con nombre, como «dinero en el banco» o «alquiler». Cada cuenta pertenece a uno de cinco tipos:

| Tipo | Qué contiene | Ejemplos | Informe |
|---|---|---|---|
| **Activos** | Lo que la empresa tiene | Dinero en el banco, dinero que le deben los clientes, inventario, equipos | Estado de situación financiera |
| **Pasivos** | Lo que la empresa debe a otros | Facturas de proveedores sin pagar, préstamos, impuestos cobrados por cuenta del gobierno | Estado de situación financiera |
| **Patrimonio** | Lo que queda para los propietarios | El dinero que aportaron los propietarios, más la ganancia conservada en la empresa | Estado de situación financiera |
| **Ingresos** | Lo que la empresa ganó | Ventas, intereses recibidos | Estado de resultados |
| **Gastos** | Lo que la empresa consumió para ganarlo | Alquiler, salarios, el costo de las mercancías que vendió | Estado de resultados |

## La única regla

Todo lo que la empresa tiene salió de algún lado. O alguien lo prestó, o lo aportaron los propietarios, o lo ganó la empresa. Por eso esto se cumple siempre:

**Activos = Pasivos + Patrimonio**

Esa frase se llama ecuación contable. Es la razón por la que un estado de situación financiera «cuadra». No es algo que usted tenga que hacer cumplir: si cada hecho se registra correctamente, no puede ser falsa.

La ganancia pertenece a los propietarios, así que **la ganancia forma parte del patrimonio**. Cuando la empresa gana 100, sus activos crecen en 100 y el patrimonio también. Ese es el vínculo entre los dos informes.

## Cada hecho afecta a dos cuentas

Como la ecuación debe seguir cumpliéndose, nada puede cambiar en un solo lugar. Si entra dinero en el banco, siempre hay un motivo: pagó un cliente, llegó un préstamo, el propietario aportó fondos. Registrar los dos lados de cada hecho se llama **contabilidad por partida doble**.

Los dos lados tienen nombres curiosos, **débito** y **crédito**. Por ahora, tómelos como «lado izquierdo» y «lado derecho». La guía siguiente, [Débitos y créditos](/concepts/debits-and-credits/), los explica como es debido.

## Pruébelo: dirija una panadería

Haga clic en los hechos de abajo en cualquier orden. Fíjese en dos cosas: el asiento que se registra y las dos barras, que siempre conservan la misma longitud.

El ejemplo empieza con poco, con cinco hechos. Cuando eso le resulte claro, use el botón «+ Añadir», en la parte superior del ejemplo, para incorporar los dos informes, luego la venta a crédito y los préstamos, y después el inventario.

<div data-widget="ledger"></div>

Cosas que vale la pena probar:

En la versión sencilla:

- Haga clic en `Owner puts in 10,000`. El efectivo es 10,000 y no se ganó nada. **Que entre dinero no es lo mismo que tener ingresos.**
- Haga clic en `Buy an oven for 3,000`. La longitud de las barras no cambia. **Comprar algo que dura no es un gasto.** Se cambia un activo por otro.
- Haga clic en `Sell 400 of bread for cash` y luego en `Pay 600 rent`. Un ingreso hace crecer el lado de los propietarios; un gasto lo reduce.

Después de añadir los dos informes, repita esos clics y observe en qué informe cae cada hecho.

Después de añadir el crédito y los préstamos:

- Haga clic en `Borrow 5,000 from the bank`. El efectivo aumenta y la ganancia no. Pedir prestado tampoco es un ingreso.
- Haga clic en `Invoice a café 1,200 for cakes`. La ganancia aumenta aunque no ha entrado dinero. **El ingreso se gana cuando se hace la venta, no cuando se cobra.**
- Haga clic en `The café pays 1,200`. El efectivo aumenta. La ganancia no cambia.
- Haga clic en `Owner takes out 500`. El efectivo disminuye. La ganancia no cambia. **El dinero que retira el propietario no es un gasto.**

Después de añadir el inventario:

- Haga clic en `Buy 800 of flour on credit`. Todavía no hay gasto: la harina es un activo que está en su estante.
- Haga clic en `Invoice a café 1,200 for cakes`. Esta vez la venta también pasa 500 de ingredientes del estante a un gasto, así que la ganancia aumenta en 700, no en 1,200.

::: manager Cómo se ve esto en Manager
Usted nunca escribe asientos como los de arriba. Rellena un recibo, un pago, una factura de venta o una factura de compra, y Manager hace el asiento. En la panadería, `Cash & cash equivalents`, `Accounts receivable` y `Accounts payable` son cuentas que Manager crea por usted. Consulte [Cómo lleva Manager la contabilidad por usted](/concepts/documents-not-journals/).
:::

## El mismo ejemplo en una tabla

Si prefiere leer en lugar de hacer clic, este es un recorrido posible por el mes de la panadería.

| Hecho | Activos | Pasivos | Patrimonio | Ganancia hasta ahora |
|---|--:|--:|--:|--:|
| El propietario aporta 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pedir prestados 5,000 al banco | 15,000 | 5,000 | 10,000 | 0 |
| Comprar un horno por 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Comprar 800 de harina a crédito | 15,800 | 5,800 | 10,000 | 0 |
| Facturar 1,200 a un café (los pasteles costaron 500) | 16,500 | 5,800 | 10,700 | 700 |
| El café paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Pagar 600 de alquiler | 15,900 | 5,800 | 10,100 | 100 |

En cada fila, los activos son iguales a los pasivos más el patrimonio.

## Qué recordar

- El **estado de situación financiera** es una fotografía en una fecha. El **estado de resultados** es una película de un período.
- Activos = Pasivos + Patrimonio, siempre.
- La ganancia es el aumento del patrimonio que la empresa obtuvo por sí misma.
- El efectivo y la ganancia son cosas distintas. [La ganancia no es efectivo](/concepts/profit-vs-cash/) explica por qué.
