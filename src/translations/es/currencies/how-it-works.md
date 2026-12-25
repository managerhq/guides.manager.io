---
title: "Cómo funciona la multimoneda"
description: "Las ideas en las que se basan las monedas extranjeras en Manager, con una factura en euros con la que puede experimentar."
sourceHash: "e65e509fb28f"
---
Si usted solo opera en una moneda, sáltese esta sección. Si tiene una cuenta bancaria en otra moneda, o clientes o proveedores que facturan y pagan en otra moneda, siga leyendo.

## Tres ideas

### 1. Una sola moneda local

Sus libros se llevan en una sola moneda, su **moneda local**. Todos los informes están en ella. Cualquier importe en otra moneda se convierte a la moneda local para los libros.

### 2. Saldos que viven en una moneda extranjera

Algunas cosas tienen un saldo que en realidad está en otra moneda: una cuenta bancaria en euros contiene euros, y un cliente al que usted factura en euros le debe euros. Manager conserva el **importe en moneda extranjera** y su **valor en moneda local** uno al lado del otro.

Pueden estar en una moneda extranjera:

- las cuentas bancarias y de efectivo
- los clientes
- los proveedores
- los empleados
- las cuentas especiales

Todo lo demás está siempre en moneda local: sus cuentas de ingresos y de gastos, el inventario, los activos fijos, las cuentas de capital y las demás cuentas del estado de situación financiera.

### 3. Los tipos de cambio varían, así que los valores varían

Un euro que le deben vale cada día una cantidad distinta de dólares. Por eso:

- Cuando ocurre una transacción, se convierte al **tipo de cambio de ese día** y su valor en moneda local queda fijado.
- Cuando usted consulta un informe, todo saldo en moneda extranjera que siga abierto se muestra al **último tipo de cambio en la fecha del informe o antes**.
- La diferencia es una **ganancia o pérdida por diferencias de cambio**.

Manager hace esa revaluación por sí solo, cada vez que se abre un informe. Usted nunca la contabiliza.

## Pruébelo

Sus libros están en dólares estadounidenses. Usted factura 1,000 euros a un cliente. El ejemplo empieza con dos tipos de cambio: el del día en que factura y el del día en que le pagan. Muévalos.

Después, use el botón «+ Añadir» de la parte superior del ejemplo para añadir un informe de fin de mes entre ambas fechas y, a continuación, una factura que queda sin pagar.

<div data-widget="currency"></div>

Cosas que puede probar:

- Ponga los dos tipos de cambio iguales. No hay ganancia ni pérdida.
- Suba el tipo de cambio del pago. Los euros se convierten en más dólares de los que registró como ventas: una ganancia.
- Con el informe de fin de mes añadido, suba el tipo de cambio de finales de enero. La deuda vale más dólares: aparece una ganancia en enero, aunque no se ha pagado nada. Es una ganancia **no realizada**.
- Cambie otra vez el tipo de cambio del pago. Una vez que el cliente paga, la ganancia queda fijada por lo que realmente llegó. Es una ganancia **realizada**.
- Con la factura sin pagar añadida, desmarque `The customer pays in February`. La deuda sigue abierta y se sigue revaluando.

## El mismo ejemplo en cifras

| Fecha | Hecho | Tipo de cambio (1 EUR =) | En los libros |
|---|---|--:|---|
| 10 de enero | Factura de 1,000 EUR | 1.10 USD | Cuenta por cobrar y ventas de 1,100 USD |
| 31 de enero | Fin de mes | 1.12 USD | La cuenta por cobrar se muestra a 1,120 USD. Ganancia de enero: 20 |
| 15 de febrero | El cliente paga; su banco lo convierte en 1,150 USD | 1.15 USD | El banco sube 1,150 USD. La cuenta por cobrar queda saldada. Ganancia de febrero: 30 |

Ganancia total: 50, es decir, los 1,150 recibidos menos los 1,100 registrados como ventas.

## Quién determina la moneda de un documento

En la mayoría de los documentos usted no elige la moneda. Depende de para quién o para qué es el documento.

| Documento | Su moneda es la moneda de |
|---|---|
| Cotización, orden y factura de venta; nota de crédito | El cliente |
| Cotización, orden y factura de compra; nota de débito | El proveedor |
| Recibo, pago | La cuenta bancaria o de efectivo |
| Recibo de nómina | El empleado |
| Asiento de diario, reclamación de gastos | Usted la elige en el formulario |

Así que, para facturar a alguien en euros, conviértalo en un cliente en euros.

## Adónde van las ganancias y las pérdidas

A una sola cuenta del estado de resultados: `Foreign exchange gains (losses)`. Manager la añade cuando usted crea su primera moneda extranjera.

## Qué tiene que hacer usted

1. Establezca su moneda local y añada las monedas extranjeras. Consulte [Configurar las monedas](/currencies/setup/).
2. Introduzca tipos de cambio con regularidad: como mínimo al cierre de cada mes y del ejercicio.
3. Indique la moneda de las cuentas bancarias, los clientes y los proveedores.
4. Introduzca las transacciones como de costumbre. Consulte [Transacciones en moneda extranjera](/currencies/transactions/).

Cómo interpretar las cifras de ganancias y pérdidas se explica en [Ganancias y pérdidas por diferencias de cambio](/currencies/gains-and-losses/).
