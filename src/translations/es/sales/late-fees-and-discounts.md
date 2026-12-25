---
title: "Cargos por pago atrasado y descuentos por pago anticipado"
description: "Cobre un cargo a los clientes que pagan tarde y recompense a los que pagan antes."
sourceHash: "6f0ed76f5a3a"
---
## Cargos por pago atrasado

Un cargo por pago atrasado es un cobro adicional sobre una factura vencida. En Manager es un pequeño documento independiente que se suma a lo que el cliente debe por esa factura.

### Configurarlo

1. Active la pestaña `Late Payment Fees` con `Customize`.
2. En cada factura que deba generar cargos, marque `Late payment fees` e introduzca el porcentaje mensual. Para que esté en cada factura nueva, defínalo en `Form Defaults` de las facturas de venta.

### Cobrar los cargos

Manager no añade cargos sin avisar. Calcula cuáles corresponden y le pregunta.

1. Abra la pestaña `Late Payment Fees`. Si hay cargos que cobrar, Manager muestra un aviso con el número de pendientes.
2. Abra la lista de pendientes. Cada fila es una factura vencida con el cargo que Manager ha calculado.
3. Marque los que quiera cobrar y haga clic en `New Late Payment Fee`.

Cómo se calcula el cargo:

- El primer cargo corresponde al día siguiente a la fecha de vencimiento de la factura.
- Cada cargo posterior corresponde un mes después del anterior.
- El importe es el saldo adeudado de la factura en ese momento multiplicado por el porcentaje mensual.

::: example Los cargos se acumulan
Una factura de 100.00 cobra un 1.5% al mes. El día siguiente a su vencimiento, Manager propone un cargo de 1.50 y el saldo adeudado pasa a ser 101.50. Un mes después sigue sin pagarse, así que el siguiente cargo es el 1.5% de 101.50, es decir, 1.52. Cada cargo se calcula sobre lo que se debe, incluidos los cargos anteriores.
:::

Detalles que conviene conocer:

- **Un cargo por factura a la vez.** Si una factura lleva varios meses de retraso, la lista de pendientes muestra solo su siguiente cargo. Créelo y la lista mostrará el siguiente. Repita hasta que no quede nada pendiente. Esto es necesario porque cada cargo depende del anterior.
- **Meses cortos.** «Un mes después» sigue el calendario. A un cargo con fecha 31 de octubre le sigue el del 30 de noviembre y luego el del 30 de diciembre.
- **El plazo cuenta desde el último cargo de la factura**, incluido uno que usted haya introducido a mano. Un cargo manual con fecha de hoy aplaza el siguiente cargo automático hasta un mes después de hoy.
- **Una factura pagada no genera nada más.** Los cargos se detienen cuando el saldo adeudado llega a cero.
- Una factura marcada como `Closed invoice` deja de generar cargos.

::: tip Aceptar un importe menor
Si acuerda un cargo menor para conseguir que se pague una factura antigua, elimine los cargos ya cobrados en la pestaña `Late Payment Fees`, introduzca a mano el importe acordado como un solo cargo y desmarque `Late payment fees` en la factura para que no se propongan más.
:::

También puede introducir un cargo a mano: `New Late Payment Fee` y luego `Date`, `Customer`, `Sales Invoice` y `Amount`.

### Qué efecto tiene

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar (el cliente, en esa factura) | 15.00 | |
| Recargo por Mora (ingresos) | | 15.00 |

El saldo adeudado de la factura sube en el importe del cargo. Manager añade a su catálogo de cuentas la cuenta de ingresos `Late payment fees`. Puede cambiarle el nombre o moverla a otro grupo en `Settings` → `Chart of Accounts`.

## Descuentos por pago anticipado

Un descuento por pago anticipado es una oferta: pague dentro de un cierto número de días y pague menos.

### Ofrecerlo

En la factura, marque `Early payment discount`. Introduzca el descuento como un porcentaje o un importe, y el número de días en `If paid within`.

La oferta se imprime en la factura. Todavía no cambia nada en su contabilidad, porque usted no sabe si el cliente la aprovechará.

Los días se cuentan desde la fecha de emisión de la factura. El porcentaje se calcula sobre el total de la factura, impuesto incluido.

No es lo mismo que la columna `Discount` de las líneas. Un descuento de línea baja el precio para todos y de inmediato. Un descuento por pago anticipado es condicional y abarca toda la factura.

### Cuando el cliente lo aprovecha

El cliente paga a tiempo el importe reducido. Registre el recibo por lo que realmente recibió.

A la factura le queda ahora un pequeño saldo: el descuento. Manager detecta que la factura se pagó dentro del plazo del descuento y la incluye como descuento pendiente en la pestaña `Credit Notes`. Abra la lista de pendientes, marque la factura y haga clic en `New Credit Note`. La nota de crédito salda el saldo restante y reduce sus ingresos por el importe del descuento.

Para tener derecho al descuento, el cliente debe haber pagado todo, salvo el descuento, antes de la fecha límite. Un pago parcial menor no da derecho a él.

::: example
Una factura de 300.00 más un 10% de impuesto suma 330.00 y ofrece un 5% si se paga dentro de 10 días. El descuento es de 16.50.

El cliente paga 313.50 el día 8. Usted registra un recibo de 313.50 contra la factura, lo que deja 16.50 por pagar. Manager incluye la factura como descuento pendiente. `New Credit Note` crea lo siguiente:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Ventas | 15.00 | |
| Impuestos a pagar | 1.50 | |
| Cuentas por cobrar (el cliente, en esa factura) | | 16.50 |

La factura queda ahora con el estado `Paid in full`.
:::

La nota de crédito lleva la fecha del día en que usted la crea. Usa las mismas cuentas y códigos de impuestos que las líneas de la factura y reparte el descuento entre ellas de forma proporcional, de modo que bajan tanto los ingresos como el impuesto.

::: warning El impuesto sobre el descuento
En la mayoría de los lugares, un descuento por pago anticipado reduce el precio gravable, que es lo que hace la nota de crédito. En algunos, el impuesto se sigue debiendo sobre el precio completo. Si es su caso, edite la nota de crédito y quite el código de impuesto de sus líneas, para que todo el descuento se reste de los ingresos. Pregunte a su contador qué regla se aplica.
:::

### Cuando el cliente paga tarde

Debe el importe completo. Si de todos modos pagó el importe reducido, la factura queda parcialmente pendiente de pago. Reclame la diferencia o emita a mano una nota de crédito por ella.
