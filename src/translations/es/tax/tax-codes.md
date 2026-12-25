---
title: "Códigos de impuestos"
description: "Configure el impuesto sobre las ventas, el IVA o el GST. Tasas, impuestos compuestos, inversión del sujeto pasivo y la cuenta en la que se acumula el impuesto."
sourceHash: "c373a0837853"
---
Si usted cobra impuesto sobre las ventas, IVA o GST, o puede recuperar el impuesto de lo que compra, se lo indica a Manager mediante códigos de impuestos. Un código de impuesto es una tasa con nombre que usted pone en una línea de una transacción. Manager calcula entonces el impuesto y lleva un total acumulado de lo que usted debe a la autoridad fiscal.

Si no está registrado para ningún impuesto de este tipo, omita esta sección. Sin códigos de impuestos, los campos de impuestos no aparecen.

::: tip Compruebe primero si hay una configuración ya preparada
Abra `Extensions` en la barra superior. Muchos países tienen un paquete que crea por usted los códigos de impuestos correctos y, a veces, los informes para la declaración de impuestos. Consulte [Extensiones](/customize/extensions/).
:::

## Cómo funciona el impuesto en sus libros

El impuesto que usted cobra a los clientes no es un ingreso suyo. Lo recauda para el gobierno. El impuesto que paga a los proveedores, si puede recuperarlo, no es un gasto suyo. Ambos van a una sola cuenta del estado de situación financiera, `Tax payable`:

- El impuesto sobre las ventas aumenta lo que usted debe.
- El impuesto sobre las compras lo disminuye.
- El saldo es lo que usted debe pagar a la autoridad fiscal, o lo que esta debe devolverle.

## Crear un código de impuesto

Vaya a `Settings` → `Tax Codes` y haga clic en `New Tax Code`.

| Campo | Qué introducir |
|---|---|
| `Name` | Lo que verá al elegirlo, por ejemplo «GST 10%» o «IVA 20% estándar» |
| `Label` | Opcional. Lo que se imprime en los documentos en lugar del nombre |
| Tasa impositiva | `Zero (0%)`, `Pass-through (100%)` o `Custom %` |
| `Rate` | Para `Custom %`: el porcentaje |
| `Account` | Adónde va el impuesto. Déjela en `Tax payable` salvo que necesite cuentas separadas |
| `Reverse charged` | Véase más abajo |
| `Custom sales invoice title`, `Custom credit note title` | Si las facturas que usan este código deben titularse «Factura fiscal», por ejemplo |
| `Inactive` | Oculta un código que ya no usa |

### ¿Qué códigos necesito?

Cree uno por cada tratamiento que su declaración de impuestos le pida informar por separado. Un conjunto habitual:

| Código | Tasa | Para |
|---|---|---|
| Tasa general | La tasa de su país | La mayoría de las ventas y compras |
| Tasa reducida | Una tasa más baja | Bienes y servicios gravados con una tasa reducida |
| Tasa cero | `Zero (0%)` | Operaciones gravadas al 0%, como las exportaciones. Se informan igualmente |
| Exento | `Zero (0%)` | Operaciones exentas, si su declaración pide su total |

Un código de tasa cero no calcula ningún impuesto, pero la transacción aparece en los informes de impuestos. Una línea sin ningún código de impuesto queda fuera de los informes de impuestos. Esa es la diferencia entre «gravado al 0%» y «sin relación con el impuesto».

## Varias tasas en un solo código

En algunos lugares se cobran dos impuestos sobre la misma venta, por ejemplo uno federal y uno estatal. Elija `Custom %`, luego `Multiple rates`, y añada una línea por cada componente con sus campos `Name`, `Rate` y `Account`. Las tasas se suman, y los informes muestran cada componente.

Cada componente se calcula por separado sobre el importe de la línea. Si un impuesto se cobra sobre otro, introduzca la tasa efectiva de ese componente.

Si los componentes se pagan a autoridades distintas, o en fechas distintas, asigne a cada componente su propia cuenta de pasivo. `Summary` muestra entonces lo que usted debe a cada autoridad, y usted paga a cada una con un pago a su propia cuenta.

::: example Impuesto estatal, del condado y de transporte
Una venta está gravada con un 4% por el estado, un 1.5% por el condado y un 0.75% por un distrito de transporte. Un solo código, «Impuesto sobre las ventas 6.25%», tiene tres componentes, que se registran en «Impuesto estatal sobre las ventas a pagar», «Impuesto del condado sobre las ventas a pagar» e «Impuesto de transporte a pagar».

Las ventas entregadas fuera del condado no llevan el impuesto del condado. Para ellas, cree un segundo código, «Impuesto sobre las ventas 4.75%», solo con los componentes estatal y de transporte, que se registran en las mismas dos cuentas.
:::

Cree un código por cada combinación de componentes que pueda aplicarse. Cuando cambie la tasa de un componente, cree códigos nuevos con la tasa nueva y conserve las mismas cuentas.

## Transferido (100%)

Con `Pass-through (100%)`, todo el importe de la línea es impuesto. Úselo cuando pague el impuesto solo, sin importe neto, como el IVA de importación pagado a la aduana o a un agente de carga.

## Inversión del sujeto pasivo

Con la inversión del sujeto pasivo, usted compra algo sin que le cobren el impuesto y debe declararlo usted mismo, como si fuera a la vez vendedor y comprador. Es habitual en los servicios comprados en el extranjero.

Marque la casilla `Reverse charged` en un código con tasa `Custom %`. Manager calcula entonces el impuesto y lo registra dos veces: una como impuesto adeudado y otra como impuesto recuperable. Los dos se compensan en `Tax payable`, el importe que usted paga al proveedor no cambia y ambas cifras aparecen en sus informes de impuestos.

::: example Software comprado en el extranjero por 1,000, con una inversión del sujeto pasivo del 5%
| Cuenta | Débito | Crédito |
|---|--:|--:|
| Gastos informáticos | 1,000.00 | |
| Impuestos a pagar | 50.00 | |
| Impuestos a pagar | | 50.00 |
| Cuentas por pagar | | 1,000.00 |

Usted paga al proveedor 1,000. Los 50 se informan a la vez como impuesto sobre las ventas y como impuesto sobre las compras de este código.
:::

Un código de tasa cero dejaría el mismo saldo, pero las declaraciones de impuestos suelen pedir ambas cifras. Para eso sirve un código de inversión del sujeto pasivo.

## Regímenes de tasa fija

En un régimen de tasa fija, usted cobra a los clientes la tasa general pero paga a la autoridad fiscal un porcentaje menor, y no recupera el impuesto de las compras. La diferencia queda para usted como ingreso.

Configúrelo como un código de `Multiple rates` con dos componentes:

| Componente | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| El impuesto que ve el cliente | Por ejemplo «GST» | 10 | Su cuenta de impuestos |
| La parte que usted conserva | Déjelo vacío | -3 | La misma cuenta de impuestos |

Al cliente se le cobra el 10%. Solo el 7% queda en la cuenta de impuestos. El otro 3% se suma a la cuenta de ingresos de la línea.

::: example Una venta de 100 con este código
| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 110.00 | |
| Ventas | | 103.00 |
| Impuestos a pagar | | 7.00 |
:::

Ambos componentes se calculan sobre el importe antes de impuestos. Si su régimen expresa su porcentaje como una parte del total con impuesto incluido, conviértalo primero. En un régimen así, no use un código de impuesto en las compras: introdúzcalas con el impuesto incluido en el costo.

## Cuentas de impuestos separadas

De forma predeterminada, todos los códigos se registran en `Tax payable`. Si necesita saldos separados, por ejemplo para dos impuestos distintos que se pagan a dos autoridades, cree cuentas de pasivo en su [catálogo de cuentas](/accountants/chart-of-accounts/) y elíjalas en `Account` en el código de impuesto.

## Haga que los códigos de impuestos se rellenen solos

Rara vez querrá elegir un código de impuesto a mano en cada línea.

| Defina el valor predeterminado en | Dónde | Efecto |
|---|---|---|
| Una cuenta | `Settings` → `Chart of Accounts` → la cuenta → `Autofill` → `Tax Code` | Al elegir la cuenta en una línea se rellena el código |
| Un artículo de inventario o fuera de inventario | El artículo → `Autofill` → `Tax Code` | Al elegir el artículo se rellena el código |

## Cambiar una tasa

Cuando el gobierno cambie una tasa, **cree un código de impuesto nuevo** para la tasa nueva y marque el antiguo como `Inactive`. No edite la tasa del código existente: eso recalcularía el impuesto de todas las transacciones anteriores que lo usaron.

Un código inactivo deja de ofrecerse cuando usted elige un código de impuesto en una línea. Las transacciones anteriores lo conservan, y usted puede desmarcar la casilla `Inactive` si el código vuelve a usarse. Un código que se ha usado no se puede eliminar. Cambiar el nombre del código antiguo, por ejemplo a «GST 10% (hasta 2025)», hace que los informes antiguos sean más fáciles de leer.

## Siguiente

- [Impuestos en las transacciones](/tax/tax-on-transactions/): importes con impuesto incluido y sin impuesto.
- [Informes de impuestos](/tax/tax-reports/): las cifras para su declaración y el pago del impuesto.
