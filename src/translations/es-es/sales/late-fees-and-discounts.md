---
title: "Cargos por pago atrasado y descuentos por pronto pago"
description: "Cobra un recargo a los clientes que pagan tarde y premia a los que pagan pronto."
sourceHash: "6f0ed76f5a3a"
---
## Cargos por pago atrasado

Un cargo por pago atrasado es un importe adicional que se cobra por una factura vencida. En Manager es un pequeño documento independiente que se suma a lo que el cliente debe por esa factura.

### Configurarlo

1. Activa la pestaña `Late Payment Fees` con `Customize`.
2. En cada factura que deba generar cargos, marca `Late payment fees` e introduce el porcentaje mensual. Para tenerlo en todas las facturas nuevas, configúralo en `Form Defaults` de las facturas de venta.

### Cobrar los cargos

Manager no añade cargos sin avisar. Calcula cuáles corresponden y te pregunta.

1. Abre la pestaña `Late Payment Fees`. Si hay cargos que cobrar, Manager muestra un aviso con el número de cargos pendientes.
2. Abre la lista de pendientes. Cada fila es una factura vencida con el cargo que Manager ha calculado.
3. Marca los que quieras cobrar y haz clic en `New Late Payment Fee`.

Cómo se calcula el cargo:

- El primer cargo se devenga el día siguiente a la fecha de vencimiento de la factura.
- Cada cargo posterior se devenga un mes después del anterior.
- El importe es el saldo adeudado de la factura en ese momento multiplicado por el porcentaje mensual.

::: example Los cargos se acumulan
Una factura de 100.00 cobra un 1.5% al mes. El día siguiente a su vencimiento, Manager propone un cargo de 1.50 y el saldo adeudado pasa a ser 101.50. Un mes después sigue sin cobrarse, así que el siguiente cargo es el 1.5% de 101.50, es decir, 1.52. Cada cargo se calcula sobre lo que se debe, incluidos los cargos anteriores.
:::

Detalles que conviene conocer:

- **Un solo cargo por factura cada vez.** Si una factura lleva varios meses de retraso, la lista de pendientes solo muestra su siguiente cargo. Créalo y la lista mostrará el que le sigue. Repite hasta que no quede nada pendiente. Es necesario porque cada cargo depende del anterior.
- **Meses cortos.** «Un mes después» se atiene al calendario. A un cargo con fecha 31 de octubre le sigue el del 30 de noviembre y luego el del 30 de diciembre.
- **El plazo cuenta desde el último cargo de la factura**, incluido uno que hayas introducido a mano. Un cargo manual con fecha de hoy retrasa el siguiente cargo automático hasta dentro de un mes.
- **Una factura cobrada no genera nada más.** Los cargos se detienen cuando el saldo adeudado llega a cero.
- Una factura marcada como `Closed invoice` deja de generar cargos.

::: tip Llegar a un acuerdo por menos
Si acuerdas un cargo menor para conseguir cobrar una factura antigua, elimina los cargos ya cobrados en la pestaña `Late Payment Fees`, introduce a mano el importe acordado como un único cargo y desmarca `Late payment fees` en la factura para que no se propongan más.
:::

También puedes introducir un cargo a mano: `New Late Payment Fee` y, después, `Date`, `Customer`, `Sales Invoice` y `Amount`.

### Qué efecto tiene

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar (el cliente, en esa factura) | 15.00 | |
| Cargos por pago atrasado (ingresos) | | 15.00 |

El saldo adeudado de la factura sube en el importe del cargo. Manager añade a tu cuadro de cuentas la cuenta de ingresos `Late payment fees`. Puedes cambiarle el nombre o moverla a otro grupo en `Settings` → `Chart of Accounts`.

## Descuentos por pronto pago

Un descuento por pronto pago es una oferta: paga dentro de un número determinado de días y pagarás menos.

### Ofrecerlo

En la factura, marca `Early payment discount`. Introduce el descuento como porcentaje o como importe, y el número de días en `If paid within`.

La oferta se imprime en la factura. En tu contabilidad no cambia nada todavía, porque no sabes si el cliente la aprovechará.

Los días se cuentan desde la fecha de emisión de la factura. El porcentaje se aplica al total de la factura, impuestos incluidos.

No es lo mismo que la columna `Discount` de las líneas. Un descuento de línea baja el precio para todos, de inmediato. Un descuento por pronto pago es condicional y abarca toda la factura.

### Cuando el cliente lo aprovecha

El cliente paga a tiempo el importe reducido. Registra el cobro por lo que has recibido realmente.

A la factura le queda ahora un pequeño saldo: el descuento. Manager detecta que la factura se pagó dentro del plazo del descuento y la incluye como descuento pendiente en la pestaña `Credit Notes`. Abre la lista de pendientes, marca la factura y haz clic en `New Credit Note`. La nota de crédito cancela el saldo restante y reduce tus ingresos en el importe del descuento.

Para tener derecho al descuento, el cliente debe haber pagado todo menos el descuento antes de la fecha límite. Un pago parcial menor no da derecho a él.

::: example
Una factura de 300.00 más un 10% de impuesto suma 330.00 y ofrece un 5% si se paga en un plazo de 10 días. El descuento es de 16.50.

El cliente paga 313.50 el día 8. Registras un cobro de 313.50 contra la factura, con lo que quedan 16.50 por cobrar. Manager incluye la factura como descuento pendiente. `New Credit Note` crea lo siguiente:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Ventas | 15.00 | |
| Impuesto a pagar | 1.50 | |
| Cuentas a cobrar (el cliente, en esa factura) | | 16.50 |

La factura figura ahora como `Paid in full`.
:::

La nota de crédito lleva la fecha del día en que la creas. Usa las mismas cuentas y los mismos códigos de impuesto que las líneas de la factura y reparte el descuento entre ellas de forma proporcional, de modo que bajan tanto los ingresos como el impuesto.

::: warning El impuesto sobre el descuento
En la mayoría de los países, un descuento por pronto pago reduce la base imponible, que es lo que hace la nota de crédito. En algunos, el impuesto se sigue debiendo sobre el precio íntegro. Si es tu caso, edita la nota de crédito y quita el código de impuesto de sus líneas, para que todo el descuento se reste de los ingresos. Pregunta a tu asesor contable qué norma se aplica.
:::

### Cuando el cliente paga tarde

Debe el importe íntegro. Si aun así ha pagado el importe reducido, la factura queda parcialmente pendiente de cobro. Reclama la diferencia o emite a mano una nota de crédito por ella.
