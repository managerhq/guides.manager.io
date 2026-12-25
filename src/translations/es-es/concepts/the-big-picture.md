---
title: "La contabilidad en diez minutos"
navTitle: "La contabilidad en diez minutos"
description: "Toda la idea de la contabilidad en una página, para quien nunca la ha estudiado. Con una pequeña panadería que puedes llevar tú mismo."
sourceHash: "d15c51860822"
---
No hace falta ser contable para usar Manager. Sí necesitas una idea aproximada de lo que significan los números de la pantalla, porque Manager te los muestra desde el primer día. Esta página te da esa idea.

## A qué responde la contabilidad

Llevar una contabilidad responde a dos preguntas:

1. **¿En qué situación está la empresa ahora mismo?** ¿Qué tiene y quién tiene derechos sobre ello?
2. **¿Cómo le ha ido durante un periodo?** ¿Ha ganado más de lo que ha consumido?

Cada pregunta tiene su propio informe. El primero es el **balance de situación**. El segundo es la **cuenta de pérdidas y ganancias**. En Manager los dos están en la primera pantalla que ves, la pestaña `Summary` (el resumen), uno al lado del otro.

## Cinco tipos de cuentas

Todo lo que registras se clasifica en **cuentas**. Una cuenta no es más que un montón con nombre, como «dinero en el banco» o «alquiler». Cada cuenta pertenece a uno de estos cinco tipos:

| Tipo | Qué contiene | Ejemplos | Informe |
|---|---|---|---|
| **Activo** | Lo que la empresa tiene | El dinero en el banco, el dinero que te deben los clientes, las existencias, los equipos | Balance de situación |
| **Pasivo** | Lo que la empresa debe a otros | Las facturas de proveedores sin pagar, los préstamos, los impuestos cobrados por cuenta de Hacienda | Balance de situación |
| **Patrimonio neto** | Lo que queda para los propietarios | El dinero que aportaron los propietarios, más el beneficio que se ha dejado en la empresa | Balance de situación |
| **Ingresos** | Lo que la empresa ha ganado | Las ventas, los intereses recibidos | Cuenta de pérdidas y ganancias |
| **Gastos** | Lo que la empresa ha consumido para ganarlo | El alquiler, los sueldos, el coste de las mercancías que ha vendido | Cuenta de pérdidas y ganancias |

## La única regla

Todo lo que la empresa tiene ha salido de algún sitio. O alguien lo prestó, o lo aportaron los propietarios, o lo ganó la empresa. Por eso esto se cumple siempre:

**Activo = Pasivo + Patrimonio neto**

Esa frase se llama ecuación contable. Es la razón por la que un balance «cuadra». No es algo que tengas que hacer que se cumpla: si cada hecho se registra correctamente, no puede ser falsa.

El beneficio pertenece a los propietarios, así que **el beneficio forma parte del patrimonio neto**. Cuando la empresa gana 100, su activo crece en 100 y su patrimonio neto también. Ese es el vínculo entre los dos informes.

## Cada hecho afecta a dos cuentas

Como la ecuación tiene que seguir cumpliéndose, nada puede cambiar en un solo sitio. Si entra dinero en el banco, siempre hay un motivo: ha pagado un cliente, ha llegado un préstamo, el propietario ha aportado fondos. Registrar los dos lados de cada hecho se llama **contabilidad por partida doble**.

Los dos lados tienen nombres curiosos, **debe** y **haber**. Por ahora tómalos como «lado izquierdo» y «lado derecho». La guía siguiente, [El debe y el haber](/concepts/debits-and-credits/), los explica como es debido.

## Pruébalo: lleva una panadería

Haz clic en los hechos de abajo en el orden que quieras. Fíjate en dos cosas: el asiento que se registra y las dos barras, que siempre miden lo mismo.

El ejemplo empieza con poco, con cinco hechos. Cuando lo tengas claro, usa el botón «+ Añadir», en la parte superior del ejemplo, para incorporar los dos informes, después la venta a crédito y los préstamos, y después las existencias.

<div data-widget="ledger"></div>

Cosas que merece la pena probar:

En la versión sencilla:

- Haz clic en `Owner puts in 10,000`. El efectivo es 10,000 y no se ha ganado nada. **Que entre dinero no es lo mismo que tener un ingreso.**
- Haz clic en `Buy an oven for 3,000`. Las barras no cambian de longitud. **Comprar algo que dura no es un gasto.** Cambia un activo por otro.
- Haz clic en `Sell 400 of bread for cash` y después en `Pay 600 rent`. Un ingreso hace crecer el lado de los propietarios; un gasto lo hace disminuir.

Después de añadir los dos informes, repite esos clics y observa en qué informe cae cada hecho.

Después de añadir el crédito y los préstamos:

- Haz clic en `Borrow 5,000 from the bank`. El efectivo sube y el beneficio no. Pedir prestado tampoco es un ingreso.
- Haz clic en `Invoice a café 1,200 for cakes`. El beneficio aumenta aunque no ha entrado dinero. **El ingreso lo obtienes cuando haces la venta, no cuando te pagan.**
- Haz clic en `The café pays 1,200`. El efectivo sube. El beneficio no cambia.
- Haz clic en `Owner takes out 500`. El efectivo baja. El beneficio no cambia. **El dinero que retira el propietario no es un gasto.**

Después de añadir las existencias:

- Haz clic en `Buy 800 of flour on credit`. Todavía no hay gasto: la harina es un activo que tienes en la estantería.
- Haz clic en `Invoice a café 1,200 for cakes`. Esta vez la venta también pasa 500 de ingredientes de la estantería a un gasto, así que el beneficio aumenta en 700, no en 1,200.

::: manager Cómo se ve esto en Manager
Nunca escribes asientos como los de arriba. Rellenas un cobro, un pago, una factura de venta o una factura de compra, y Manager hace el asiento. Las cuentas `Cash & cash equivalents`, `Accounts receivable` y `Accounts payable` de la panadería las crea Manager por ti. Consulta [Cómo lleva Manager la contabilidad por ti](/concepts/documents-not-journals/).
:::

## El mismo ejemplo en una tabla

Si prefieres leer a hacer clic, este es un recorrido posible por el mes de la panadería.

| Hecho | Activo | Pasivo | Patrimonio neto | Beneficio hasta ahora |
|---|--:|--:|--:|--:|
| El propietario aporta 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pide prestados 5,000 al banco | 15,000 | 5,000 | 10,000 | 0 |
| Compra un horno por 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Compra 800 de harina a crédito | 15,800 | 5,800 | 10,000 | 0 |
| Factura 1,200 a una cafetería (las tartas costaron 500) | 16,500 | 5,800 | 10,700 | 700 |
| La cafetería paga 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Paga 600 de alquiler | 15,900 | 5,800 | 10,100 | 100 |

En todas las filas, el activo es igual al pasivo más el patrimonio neto.

## Qué recordar

- El **balance de situación** es una fotografía en una fecha. La **cuenta de pérdidas y ganancias** es una película de un periodo.
- Activo = Pasivo + Patrimonio neto, siempre.
- El beneficio es el aumento del patrimonio neto que la empresa ha ganado por sí misma.
- El efectivo y el beneficio son cosas distintas. [El beneficio no es efectivo](/concepts/profit-vs-cash/) explica por qué.
