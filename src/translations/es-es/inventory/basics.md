---
title: "Conceptos básicos de las existencias"
description: "Qué es un artículo de existencias, cómo se crea y qué ocurre cuando lo compras y lo vendes."
sourceHash: "8b1343ea0c40"
---
Un artículo de existencias es algo físico que compras o fabricas, guardas y vendes. Manager lleva el control de dos cosas: **cuántas unidades** tienes y **cuánto te han costado**.

Usa artículos de existencias cuando necesites conocer las cantidades o el beneficio de cada producto. Si solo vendes servicios, o si compras mercancías y las consumes enseguida, no los necesitas. Para los servicios y honorarios que facturas una y otra vez, usa artículos fuera de existencias: consulta [Facturas de venta](/sales/sales-invoices/).

## La idea en un párrafo

Comprar existencias no es un gasto. Cambias dinero por mercancías, y las mercancías figuran en tu balance de situación, en `Inventory on hand`. Cuando vendes un artículo ocurren dos cosas: el precio de venta es un ingreso (`Inventory - sales`), y el coste de ese artículo pasa de `Inventory on hand` a un gasto (`Inventory - cost`). La diferencia es tu margen bruto en la venta.

## Crear un artículo

Activa `Inventory Items` con `Customize`. Abre la pestaña y haz clic en `New Inventory Item`.

| Campo | Para qué sirve |
|---|---|
| `Item code` | Opcional. Un código de almacén o SKU. Se muestra como «código - nombre». No uses números de serie: cada unidad se convertiría en un artículo distinto |
| `Item name` | Cómo se llama el artículo en los documentos |
| `Unit Name` | Opcional: unidad, caja, kg, metro. Se imprime después de las cantidades. Un artículo tiene una sola unidad, así que cómpralo, véndelo y cuéntalo en esa unidad |
| `Valuation method` | Una etiqueta que deja constancia del método que usas. Consulta [Cálculo del coste de las existencias](/inventory/costing/) para ver cómo calcula Manager el coste |
| `Division` | Si usas divisiones |
| `Control account` | Si has creado cuentas de control personalizadas para las existencias |
| `Reorder point` | Márcalo para indicar la `Qty desired`: el nivel que quieres mantener. Manager te dirá entonces cuántas unidades pedir |
| `Custom income account` | Márcalo para llevar las ventas de este artículo a una cuenta distinta de `Inventory - sales` |
| `Custom expense account` | Márcalo para llevar su coste de las ventas a una cuenta distinta de `Inventory - cost` |
| `Autofill` → `Line description` | Texto que se pone en la línea al elegir el artículo |
| `Autofill` → `Purchases` → `Unit price` | Tu precio de compra habitual |
| `Autofill` → `Sales` → `Unit price` | Tu precio de venta habitual |
| `Autofill` → `Tax Code` | El código de impuesto que se pone en la línea |
| `Hide item name on printed documents` | Imprime solo el código |
| `Inactive` | Oculta un artículo que ya no vendes |

Si más adelante cambias los precios o el texto de autorrelleno de un artículo, el cambio solo afecta a los documentos nuevos. Los documentos que ya has introducido conservan sus cifras.

Un artículo nuevo no tiene cantidad. Para las existencias que ya tienes, introduce un saldo de apertura: consulta [Saldos de apertura](/accountants/starting-balances/).

Cuando añades tu primer artículo, aparecen cuatro cuentas en tu cuadro de cuentas:

| Cuenta | Tipo | Qué recoge |
|---|---|---|
| `Inventory on hand` | Activo | El coste de las existencias que son tuyas |
| `Inventory - sales` | Ingresos | Las ventas de artículos de existencias |
| `Inventory - cost` | Gastos | El coste de los artículos que has vendido |
| `Negative inventory clearing` | Activo | Normalmente vacía. Consulta [Problemas con las existencias](/inventory/troubleshooting/) |

## Comprar existencias

Elige el artículo en la línea de una factura de compra (o de un pago, si pagas en el acto). Introduce la cantidad y el precio que has pagado.

Una compra de 10 unidades a 5.00:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Existencias físicas | 50.00 | |
| Cuentas a pagar | | 50.00 |

Todavía no hay ningún gasto.

## Vender existencias

Elige el artículo en la línea de una factura de venta (o de un cobro, si es una venta al contado). Introduce la cantidad y el precio de venta.

Una venta de 4 unidades a 12.00, que costaron 5.00 cada una:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Cuentas a cobrar | 48.00 | |
| Existencias - ventas | | 48.00 |
| Existencias - coste | 20.00 | |
| Existencias físicas | | 20.00 |

Margen bruto: 28.00. El segundo par de líneas no lo escribes nunca. Lo añade Manager, con el coste por unidad del artículo en la fecha de la venta.

::: warning Dos cosas que debes hacer para que esto funcione
**1. Indica a Manager cuándo llegan y cuándo salen físicamente las mercancías.** Una factura cambia quién es el dueño de las mercancías. No las pone en tu estantería ni las saca de ella, a menos que marques `Also acts as goods receipt` (facturas de compra) o `Also acts as delivery note` (facturas de venta), o que introduzcas por separado entradas de materiales y albaranes de entrega. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

**2. Mantén al día los costes por unidad.** El coste de una venta sale del coste por unidad del artículo, y los costes por unidad se actualizan cuando ejecutas `Inventory Cost Correction`. Si un artículo no tiene coste por unidad, sus ventas se registran con un coste de cero. Consulta [Cálculo del coste de las existencias](/inventory/costing/).
:::

## Devoluciones y cambios

Las mercancías que te devuelve un cliente al que facturaste se registran con una [nota de crédito](/sales/credit-notes/). Las mercancías que devuelves a un proveedor que te facturó se registran con una [nota de débito](/purchases/debit-notes/).

Cuando no hay ninguna factura de por medio, porque las mercancías se pagaron en el acto, puedes registrar un cambio en un solo documento. Pon cada artículo en su propia línea e introduce una cantidad **negativa** para el artículo que se devuelve.

| Quién | Documento | Cantidad positiva | Cantidad negativa |
|---|---|---|---|
| Un cliente cambia un artículo | Cobro | El artículo que se lleva el cliente | El artículo que trae de vuelta el cliente |
| Cambias un artículo con un proveedor | Pago | El artículo que recibes | El artículo que devuelves |

Usa en el artículo devuelto el mismo precio y el mismo código de impuesto que en la venta o la compra original. El total es la diferencia de precio. Un total negativo significa que el dinero va en sentido contrario: en un cobro, le estás devolviendo dinero al cliente.

::: example
Un cliente que pagó 195 en efectivo por una lámpara la trae de vuelta y se lleva en su lugar un kit de lámpara que cuesta 87. Introduce un cobro con dos líneas: kit de lámpara, cantidad 1, precio 87, y lámpara, cantidad −1, precio 195. El total es −108, el importe que le devuelves. Las lámparas aumentan en una unidad y los kits de lámpara disminuyen en una.
:::

Usa un cobro para un cliente y un pago para un proveedor, no al revés. Un cobro trata sus líneas como ventas, así que el artículo devuelto anula el ingreso y el coste de las ventas. Un pago trata sus líneas como compras, así que el artículo devuelto sale de `Inventory on hand` al precio que introduzcas.

## Leer la pestaña Artículos de existencias

La lista empieza con estas columnas:

| Columna | Significado |
|---|---|
| `Item name` | |
| `Qty owned` | Cuántas unidades son tuyas |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Lo que te han costado las existencias que son tuyas. El total de esta columna es el saldo de `Inventory on hand` |

Hay muchas más columnas de cantidades. Añádelas con `Edit columns`. Todas se explican en [Las cantidades que controla Manager](/inventory/quantities/).

Haz clic en cualquier cifra para ver las transacciones de las que procede.

## Una configuración sencilla que funciona

Para una tienda pequeña o un comerciante que no necesita albaranes de entrega ni entradas de materiales:

1. Activa `Inventory Items`, `Suppliers`, `Purchase Invoices` y, si vendes a crédito, `Customers` y `Sales Invoices`.
2. En `Form Defaults` de las facturas de compra, marca `Also acts as goods receipt`. En `Form Defaults` de las facturas de venta, marca `Also acts as delivery note`.
3. Crea tus artículos con sus precios de venta.
4. Introduce las compras y las ventas a medida que se producen.
5. Una vez al mes, o antes de consultar el beneficio, ejecuta `Inventory Cost Correction`.
6. Haz recuento de tus existencias de vez en cuando y da de baja la diferencia. Consulta [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/).

## Informes

| Informe | Qué muestra |
|---|---|
| `Inventory Value Summary` | Para cada artículo en un periodo: valor inicial, compras, producción, ajustes, coste de las ventas, valor final |
| `Inventory Quantity Summary` | Lo mismo en unidades |
| `Inventory Profit Margin` | Ventas, coste de las ventas, beneficio y margen de cada artículo |
| `Inventory Price List` | Tus precios de venta |
| `Inventory Quantity by Location` | La cantidad que hay físicamente en cada ubicación |
