---
title: "Códigos de impuestos"
description: "Configura el impuesto sobre las ventas, el IVA o el GST. Tipos, impuestos compuestos, inversión del sujeto pasivo y la cuenta en la que se acumula el impuesto."
sourceHash: "c373a0837853"
---
Si repercutes impuesto sobre las ventas, IVA o GST, o puedes recuperar el impuesto de lo que compras, se lo indicas a Manager con códigos de impuestos. Un código de impuesto es un tipo con nombre que pones en una línea de una transacción. Manager calcula entonces el impuesto y lleva la cuenta de lo que debes a la administración tributaria.

Si no estás dado de alta en ningún impuesto de este tipo, sáltate esta sección. Sin códigos de impuestos, los campos de impuestos no aparecen.

::: tip Comprueba antes si hay una configuración ya hecha
Abre `Extensions` en la barra superior. Muchos países tienen un paquete que te crea los códigos de impuestos correctos y, a veces, los informes para la declaración. Consulta [Extensiones](/customize/extensions/).
:::

## Cómo funciona el impuesto en tu contabilidad

El impuesto que repercutes a los clientes no es un ingreso tuyo. Lo recaudas para el Estado. El impuesto que pagas a los proveedores, si puedes deducirlo, no es un gasto tuyo. Ambos van a una sola cuenta del balance, `Tax payable`:

- El impuesto de las ventas aumenta lo que debes.
- El impuesto de las compras lo reduce.
- El saldo es lo que debes pagar a la administración tributaria, o lo que esta debe devolverte.

## Crear un código de impuesto

Ve a `Settings` → `Tax Codes` y haz clic en `New Tax Code`.

| Campo | Qué introducir |
|---|---|
| `Name` | Lo que verás al elegirlo, por ejemplo «GST 10%» o «IVA 20% general» |
| `Label` | Opcional. Lo que se imprime en los documentos en lugar del nombre |
| Tipo impositivo | `Zero (0%)`, `Pass-through (100%)` o `Custom %` |
| `Rate` | Para `Custom %`: el porcentaje |
| `Account` | Adónde va el impuesto. Déjala en `Tax payable` salvo que necesites cuentas separadas |
| `Reverse charged` | Se explica más abajo |
| `Custom sales invoice title`, `Custom credit note title` | Si las facturas que usan este código deben titularse «Factura fiscal», por ejemplo |
| `Inactive` | Oculta un código que ya no usas |

### ¿Qué códigos necesito?

Crea uno por cada tratamiento que tu declaración te pida informar por separado. Un conjunto típico:

| Código | Tipo | Para |
|---|---|---|
| Tipo general | El tipo de tu país | La mayoría de las ventas y compras |
| Tipo reducido | Un tipo más bajo | Bienes y servicios gravados a un tipo reducido |
| Tipo cero | `Zero (0%)` | Operaciones gravadas al 0%, como las exportaciones. Se declaran igualmente |
| Exento | `Zero (0%)` | Operaciones exentas, si tu declaración pide su total |

Un código de tipo cero no calcula ningún impuesto, pero la transacción aparece en los informes de impuestos. Una línea sin ningún código de impuesto queda fuera de los informes de impuestos. Esa es la diferencia entre «gravado al 0%» y «nada que ver con el impuesto».

## Varios tipos en un mismo código

En algunos lugares se aplican dos impuestos a la misma venta, por ejemplo uno federal y otro estatal. Elige `Custom %`, después `Multiple rates`, y añade una línea por cada componente con su `Name`, su `Rate` y su `Account`. Los tipos se suman, y los informes muestran cada componente.

Cada componente se calcula por sí solo sobre el importe de la línea. Si un impuesto se aplica sobre otro, introduce el tipo efectivo de ese componente.

Si los componentes se pagan a administraciones distintas, o en fechas distintas, da a cada componente su propia cuenta de pasivo. `Summary` (el resumen) muestra entonces lo que debes a cada administración, y pagas a cada una con un pago a su propia cuenta.

::: example Impuesto estatal, del condado y de transporte
Una venta tributa al 4% para el estado, al 1.5% para el condado y al 0.75% para un distrito de transporte. Un solo código, «Impuesto sobre ventas 6.25%», tiene tres componentes, que se contabilizan en «Impuesto estatal sobre ventas a pagar», «Impuesto del condado sobre ventas a pagar» e «Impuesto de transporte a pagar».

Las ventas entregadas fuera del condado no llevan el impuesto del condado. Para ellas, crea un segundo código, «Impuesto sobre ventas 4.75%», solo con los componentes del estado y de transporte, que se contabilizan en las mismas dos cuentas.
:::

Crea un código por cada combinación de componentes que pueda darse. Cuando cambie el tipo de un componente, crea códigos nuevos con el tipo nuevo y mantén las mismas cuentas.

## Transferido (100%)

Con `Pass-through (100%)` todo el importe de la línea es impuesto. Úsalo cuando pagas solo el impuesto, sin importe neto, como el IVA a la importación pagado en la aduana o a un transitario.

## Inversión del sujeto pasivo

Con la inversión del sujeto pasivo compras algo sin que te repercutan el impuesto y tienes que declararlo tú mismo, como si fueras a la vez vendedor y comprador. Es habitual en los servicios comprados en el extranjero.

Marca `Reverse charged` en un código `Custom %`. Manager calcula entonces el impuesto y lo contabiliza dos veces, una como impuesto devengado y otra como impuesto deducible. Los dos se compensan en `Tax payable`, el importe que pagas al proveedor no cambia, y ambas cifras aparecen en tus informes de impuestos.

::: example Software comprado en el extranjero por 1,000, con inversión del sujeto pasivo al 5%
| Cuenta | Debe | Haber |
|---|--:|--:|
| Gastos informáticos | 1,000.00 | |
| Impuesto a pagar | 50.00 | |
| Impuesto a pagar | | 50.00 |
| Cuentas a pagar | | 1,000.00 |

Pagas al proveedor 1,000. Los 50 se declaran a la vez como impuesto de las ventas y como impuesto de las compras de este código.
:::

Un código de tipo cero dejaría el mismo saldo, pero las declaraciones suelen pedir las dos cifras. Para eso sirve un código con inversión del sujeto pasivo.

## Regímenes de tipo fijo

En un régimen de tipo fijo repercutes a los clientes el tipo general, pero pagas a la administración tributaria un porcentaje menor, y no deduces el impuesto de las compras. La diferencia te la quedas como ingreso.

Configúralo como un código `Multiple rates` con dos componentes:

| Componente | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| El impuesto que ve el cliente | Por ejemplo «GST» | 10 | Tu cuenta de impuestos |
| La parte que te quedas | Déjalo vacío | -3 | La misma cuenta de impuestos |

Al cliente se le repercute el 10%. Solo el 7% se queda en la cuenta de impuestos. El otro 3% se suma a la cuenta de ingresos de la línea.

::: example Una venta de 100 con este código
| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 110.00 | |
| Ventas | | 103.00 |
| Impuesto a pagar | | 7.00 |
:::

Los dos componentes se calculan sobre el importe antes de impuestos. Si tu régimen expresa su porcentaje como una parte del total con impuestos incluidos, conviértelo antes. En un régimen así, no uses códigos de impuestos en las compras: introdúcelas con el impuesto incluido en el coste.

## Cuentas de impuestos separadas

Por defecto, todos los códigos se contabilizan en `Tax payable`. Si necesitas saldos separados, por ejemplo para dos impuestos distintos que se pagan a dos administraciones, crea cuentas de pasivo en tu [cuadro de cuentas](/accountants/chart-of-accounts/) y elígelas en `Account` en el código de impuesto.

## Haz que los códigos de impuestos se rellenen solos

Rara vez querrás elegir a mano un código de impuesto en cada línea.

| Define el valor predeterminado en | Dónde | Efecto |
|---|---|---|
| Una cuenta | `Settings` → `Chart of Accounts` → la cuenta → `Autofill` → `Tax Code` | Al elegir la cuenta en una línea se rellena el código |
| Un artículo de existencias o fuera de existencias | El artículo → `Autofill` → `Tax Code` | Al elegir el artículo se rellena el código |

## Cambiar un tipo

Cuando el Gobierno cambie un tipo, **crea un código de impuesto nuevo** para el tipo nuevo y marca el antiguo como `Inactive`. No edites el tipo en el código existente: eso recalcularía el impuesto de todas las transacciones pasadas que lo usaron.

Un código inactivo deja de ofrecerse cuando eliges un código de impuesto en una línea. Las transacciones pasadas lo conservan, y puedes desmarcar `Inactive` si el código vuelve a usarse. Un código que se ha usado no se puede eliminar. Cambiar el nombre del código antiguo, por ejemplo a «GST 10% (hasta 2025)», hace que los informes antiguos se lean mejor.

## Siguiente

- [Impuestos en las transacciones](/tax/tax-on-transactions/): importes con impuestos incluidos y sin impuestos.
- [Informes de impuestos](/tax/tax-reports/): las cifras para tu declaración y el pago del impuesto.
