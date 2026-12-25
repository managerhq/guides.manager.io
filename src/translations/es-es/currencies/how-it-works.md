---
title: "Cómo funciona la multidivisa"
description: "Las ideas en las que se basan las monedas extranjeras en Manager, con una factura en euros con la que puedes experimentar."
sourceHash: "e65e509fb28f"
---
Si solo trabajas con una moneda, sáltate esta sección. Si tienes una cuenta bancaria en otra moneda, o clientes o proveedores que facturan y pagan en otra moneda, sigue leyendo.

## Tres ideas

### 1. Una sola moneda base

Tu contabilidad se lleva en una sola moneda, tu **moneda base**. Todos los informes están en ella. Cualquier importe en otra moneda se convierte a la moneda base para la contabilidad.

### 2. Saldos que viven en una moneda extranjera

Algunas cosas tienen un saldo que en realidad está en otra moneda: una cuenta bancaria en euros contiene euros, y un cliente al que facturas en euros te debe euros. Manager guarda el **importe en moneda extranjera** y su **valor en moneda base**, uno al lado del otro.

Pueden estar en una moneda extranjera:

- las cuentas bancarias y de efectivo
- los clientes
- los proveedores
- los trabajadores
- las cuentas especiales

Todo lo demás está siempre en moneda base: tus cuentas de ingresos y de gastos, las existencias, el inmovilizado material, las cuentas de capital y las demás cuentas del balance de situación.

### 3. Los tipos de cambio varían, así que los valores varían

Un euro que te deben vale cada día un número distinto de dólares. Por eso:

- Cuando se produce una transacción, se convierte al **tipo de cambio de ese día** y su valor en moneda base queda fijado.
- Cuando consultas un informe, cualquier saldo en moneda extranjera que siga abierto se muestra al **último tipo de cambio de la fecha del informe o anterior**.
- La diferencia es una **ganancia o pérdida por diferencias de cambio**.

Manager hace esa revalorización por sí solo, cada vez que se abre un informe. Tú nunca la contabilizas.

## Pruébalo

Tu contabilidad está en dólares estadounidenses. Facturas 1,000 euros a un cliente. El ejemplo empieza con dos tipos de cambio: el del día en que facturas y el del día en que cobras. Muévelos.

Después usa el botón «+ Añadir» de la parte superior del ejemplo para añadir en medio un informe de fin de mes y, a continuación, una factura que se queda sin cobrar.

<div data-widget="currency"></div>

Cosas que probar:

- Pon los dos tipos de cambio iguales. No hay ganancia ni pérdida.
- Sube el tipo de cambio del cobro. Los euros se convierten en más dólares de los que registraste como ventas: una ganancia.
- Con el informe de fin de mes añadido, sube el tipo de cambio de finales de enero. La deuda vale más dólares: aparece una ganancia en enero, aunque no se ha cobrado nada. Es una ganancia **no realizada**.
- Cambia otra vez el tipo de cambio del cobro. Cuando el cliente paga, la ganancia queda fijada por lo que llegó de verdad. Es una ganancia **realizada**.
- Con la factura sin cobrar añadida, desmarca `The customer pays in February`. La deuda sigue abierta y se sigue revalorizando.

## El mismo ejemplo en cifras

| Fecha | Hecho | Tipo de cambio (1 EUR =) | En la contabilidad |
|---|---|--:|---|
| 10 ene | Factura de 1,000 EUR | 1.10 USD | Cuenta a cobrar y ventas de 1,100 USD |
| 31 ene | Fin de mes | 1.12 USD | La cuenta a cobrar se muestra por 1,120 USD. Ganancia de enero: 20 |
| 15 feb | El cliente paga; tu banco lo convierte en 1,150 USD | 1.15 USD | El banco sube 1,150 USD. La cuenta a cobrar queda saldada. Ganancia de febrero: 30 |

Ganancia total: 50, que son los 1,150 recibidos menos los 1,100 registrados como ventas.

## Quién fija la moneda de un documento

En la mayoría de los documentos no eliges la moneda. Depende de para quién o para qué es el documento.

| Documento | Su moneda es la moneda de |
|---|---|
| Presupuesto de ventas, pedido de venta, factura de venta; nota de crédito | El cliente |
| Presupuesto de compra, pedido de compra, factura de compra; nota de débito | El proveedor |
| Cobro, pago | La cuenta bancaria o de efectivo |
| Recibo de nómina | El trabajador |
| Asiento del diario, reclamación de gastos | La eliges tú en el formulario |

Así que, para facturar a alguien en euros, créalo como cliente en euros.

## Adónde van las ganancias y las pérdidas

A una sola cuenta de la cuenta de pérdidas y ganancias: `Foreign exchange gains (losses)`. Manager la añade cuando creas tu primera moneda extranjera.

## Qué tienes que hacer

1. Establece tu moneda base y añade las monedas extranjeras. Consulta [Configurar las monedas](/currencies/setup/).
2. Introduce tipos de cambio con regularidad: como mínimo en cada fin de mes y al cierre del ejercicio.
3. Indica la moneda de las cuentas bancarias, los clientes y los proveedores.
4. Introduce las transacciones como siempre. Consulta [Transacciones en moneda extranjera](/currencies/transactions/).

Cómo interpretar las cifras de ganancias y pérdidas se explica en [Ganancias y pérdidas por tipo de cambio](/currencies/gains-and-losses/).
