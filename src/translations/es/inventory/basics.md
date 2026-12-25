---
title: "Conceptos básicos de inventario"
description: "Qué es un artículo de inventario, cómo se crea y qué ocurre cuando lo compra y lo vende."
sourceHash: "8b1343ea0c40"
---
Un artículo de inventario es algo físico que usted compra o fabrica, guarda y vende. Manager lleva el control de dos cosas: **cuántas unidades** tiene y **cuánto le costaron**.

Use artículos de inventario cuando necesite conocer las cantidades o la ganancia de cada producto. Si solo vende servicios, o si compra bienes y los consume de inmediato, no los necesita. Para los servicios y cargos que factura una y otra vez, use artículos fuera de inventario: consulte [Facturas de venta](/sales/sales-invoices/).

## La idea en un párrafo

Comprar existencias no es un gasto. Es cambiar dinero por bienes, y esos bienes figuran en su estado de situación financiera, en la cuenta `Inventory on hand`. Cuando vende un artículo ocurren dos cosas: el precio de venta es un ingreso (`Inventory - sales`), y el costo de ese artículo pasa de `Inventory on hand` a un gasto (`Inventory - cost`). La diferencia es su ganancia bruta en la venta.

## Crear un artículo

Active `Inventory Items` con `Customize`. Abra la pestaña y haga clic en `New Inventory Item`.

| Campo | Para qué sirve |
|---|---|
| `Item code` | Opcional. Un código de existencias o SKU. Se muestra como «código - nombre». No use números de serie: cada unidad se convertiría en un artículo distinto |
| `Item name` | El nombre del artículo en los documentos |
| `Unit Name` | Opcional: unidad, caja, kg, metro. Se imprime después de las cantidades. Un artículo tiene una sola unidad, así que cómprelo, véndalo y cuéntelo en esa unidad |
| `Valuation method` | Una etiqueta que deja constancia del método que usted usa. Consulte [Costeo del inventario](/inventory/costing/) para ver cómo calcula Manager el costo |
| `Division` | Si usa divisiones |
| `Control account` | Si creó cuentas de control personalizadas para el inventario |
| `Reorder point` | Marque la casilla para indicar `Qty desired`: el nivel que quiere mantener. Manager le dirá entonces cuántas unidades pedir |
| `Custom income account` | Marque la casilla para llevar las ventas de este artículo a una cuenta distinta de `Inventory - sales` |
| `Custom expense account` | Marque la casilla para llevar su costo de ventas a una cuenta distinta de `Inventory - cost` |
| `Autofill` → `Line description` | Texto que se pone en la línea al elegir el artículo |
| `Autofill` → `Purchases` → `Unit price` | Su precio de compra habitual |
| `Autofill` → `Sales` → `Unit price` | Su precio de venta habitual |
| `Autofill` → `Tax Code` | El código de impuesto que se pone en la línea |
| `Hide item name on printed documents` | Imprime solo el código |
| `Inactive` | Oculta un artículo que ya no vende |

Si más adelante cambia los precios o el texto de autorrelleno de un artículo, el cambio solo afecta a los documentos nuevos. Los documentos que ya registró conservan sus cifras.

Un artículo nuevo no tiene cantidad. Para las existencias que ya posee, registre un saldo inicial: consulte [Saldos iniciales](/accountants/starting-balances/).

Cuando añade su primer artículo, aparecen cuatro cuentas en su catálogo de cuentas:

| Cuenta | Tipo | Contiene |
|---|---|---|
| `Inventory on hand` | Activo | El costo de las existencias que le pertenecen |
| `Inventory - sales` | Ingreso | Las ventas de artículos de inventario |
| `Inventory - cost` | Gasto | El costo de los artículos que vendió |
| `Negative inventory clearing` | Activo | Normalmente vacía. Consulte [Problemas de inventario](/inventory/troubleshooting/) |

## Comprar existencias

Elija el artículo en la línea de una factura de compra (o de un pago, si paga en el momento). Indique la cantidad y el precio que pagó.

Una compra de 10 unidades a 5.00:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Inventario físico | 50.00 | |
| Cuentas por pagar | | 50.00 |

Todavía no hay ningún gasto.

## Vender existencias

Elija el artículo en la línea de una factura de venta (o de un recibo, si es una venta al contado). Indique la cantidad y el precio de venta.

Una venta de 4 unidades a 12.00, que costaron 5.00 cada una:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Cuentas por cobrar | 48.00 | |
| Ventas de Inventarios | | 48.00 |
| Costos de Inventarios | 20.00 | |
| Inventario físico | | 20.00 |

Ganancia bruta: 28.00. Usted nunca escribe el segundo par de líneas. Manager las añade, usando el costo unitario del artículo en la fecha de la venta.

::: warning Dos cosas que debe hacer para que esto funcione
**1. Indique a Manager cuándo llegan y cuándo salen físicamente los bienes.** Una factura cambia quién es el dueño de los bienes. No los pone ni los quita de su estante, a menos que marque `Also acts as goods receipt` (facturas de compra) o `Also acts as delivery note` (facturas de venta), o que registre por separado recibos de bienes y notas de entrega. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

**2. Mantenga los costos unitarios al día.** El costo de una venta se toma del costo unitario del artículo, y los costos unitarios se actualizan cuando usted ejecuta `Inventory Cost Correction`. Si un artículo no tiene costo unitario, sus ventas se registran con un costo de cero. Consulte [Costeo del inventario](/inventory/costing/).
:::

## Devoluciones y cambios

Los bienes que devuelve un cliente al que usted facturó se registran con una [nota de crédito](/sales/credit-notes/). Los bienes que usted devuelve a un proveedor que le facturó se registran con una [nota de débito](/purchases/debit-notes/).

Cuando no hay ninguna factura de por medio, porque los bienes se pagaron en el momento, puede registrar el cambio en un solo documento. Ponga cada artículo en su propia línea y escriba una cantidad **negativa** para el artículo que se devuelve.

| Quién | Documento | Cantidad positiva | Cantidad negativa |
|---|---|---|---|
| Un cliente cambia un artículo | Recibo | El artículo que se lleva el cliente | El artículo que devuelve el cliente |
| Usted cambia un artículo con un proveedor | Pago | El artículo que recibe | El artículo que devuelve |

Use en el artículo devuelto el mismo precio y el mismo código de impuesto que en la venta o la compra original. El total es la diferencia de precio. Un total negativo significa que el dinero va en sentido contrario: en un recibo, usted le está reembolsando al cliente.

::: example
Un cliente que pagó 195 en efectivo por una lámpara la devuelve y se lleva, en su lugar, un kit de lámpara que cuesta 87. Registre un recibo con dos líneas: kit de lámpara, cantidad 1, precio 87, y lámpara, cantidad −1, precio 195. El total es −108, el importe que usted devuelve. Las lámparas aumentan en una y los kits de lámpara disminuyen en uno.
:::

Use un recibo para un cliente y un pago para un proveedor, no al revés. Un recibo trata sus líneas como ventas, de modo que el artículo devuelto revierte el ingreso y el costo de ventas. Un pago trata sus líneas como compras, de modo que el artículo devuelto sale de `Inventory on hand` al precio que usted indique.

## Cómo leer la pestaña Artículos de inventario

La lista empieza con estas columnas:

| Columna | Significado |
|---|---|
| `Item name` | |
| `Qty owned` | Cuántas unidades le pertenecen |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Lo que le costaron las existencias que le pertenecen. El total de esta columna es el saldo de su cuenta `Inventory on hand` |

Hay muchas más columnas de cantidades. Agréguelas con `Edit columns`. Todas se explican en [Las cantidades que Manager controla](/inventory/quantities/).

Haga clic en cualquier cifra para ver las transacciones que la componen.

## Una configuración sencilla que funciona

Para una tienda pequeña o un comerciante que no necesita notas de entrega ni recibos de bienes:

1. Active `Inventory Items`, `Suppliers` y `Purchase Invoices`, y también `Customers` y `Sales Invoices` si vende a crédito.
2. En `Form Defaults` de las facturas de compra, marque `Also acts as goods receipt`. En `Form Defaults` de las facturas de venta, marque `Also acts as delivery note`.
3. Cree sus artículos con sus precios de venta.
4. Registre las compras y las ventas a medida que ocurren.
5. Una vez al mes, o antes de revisar la ganancia, ejecute `Inventory Cost Correction`.
6. Cuente sus existencias de vez en cuando y dé de baja la diferencia. Consulte [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/).

## Informes

| Informe | Muestra |
|---|---|
| `Inventory Value Summary` | Para cada artículo durante un período: valor inicial, compras, producción, ajustes, costo de ventas, valor final |
| `Inventory Quantity Summary` | Lo mismo, en unidades |
| `Inventory Profit Margin` | Ventas, costo de ventas, ganancia y margen de cada artículo |
| `Inventory Price List` | Sus precios de venta |
| `Inventory Quantity by Location` | La cantidad disponible en cada ubicación |
