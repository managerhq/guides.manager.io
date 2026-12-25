---
title: "Informes personalizados y consultas avanzadas"
navTitle: "Informes personalizados"
description: "Cree su propio informe a partir del libro mayor, o su propia vista de cualquier lista, eligiendo columnas, filtros, orden y agrupación."
sourceHash: "1ab2f21e90d6"
---
Cuando ningún informe integrado responde a su pregunta, Manager tiene dos herramientas que le permiten diseñar el suyo. Ambas comparten los mismos cuatro bloques:

| Bloque | Decide |
|---|---|
| `Select` | Qué columnas mostrar |
| `Where` | Qué filas incluir |
| `Order by` | Cómo ordenar |
| `Group by` | Por qué criterio totalizar |

`Select` está siempre presente. Los otros tres son casillas: marque una para añadir sus líneas.

| | Informes personalizados | Consultas avanzadas |
|---|---|---|
| Trabajan sobre | Las transacciones del libro mayor: todos los asientos de la empresa | Las filas de una pestaña, como las facturas de venta o los clientes |
| Se encuentran en | `Reports` → `Custom Reports` | El menú desplegable junto a `Search` en cualquier lista |
| Sirven para | «Gastos por proveedor», «ventas por proyecto y mes» | «Facturas impagas de más de 1,000», «clientes de una ciudad» |

## Consultas avanzadas

Una consulta avanzada es una vista guardada de una lista.

### Crear una

1. Abra la pestaña, por ejemplo `Sales Invoices`.
2. Abra el menú desplegable junto al cuadro `Search` y haga clic en `New Advanced Query`.
3. Asígnele un nombre en `Name`.
4. En `Select`, elija las columnas.
5. Si lo desea, añada condiciones, orden y agrupación.
6. Haga clic en `Create`.

La consulta queda guardada para esa pestaña. Elíjala en el mismo menú desplegable cada vez que la necesite.

### Condiciones

Cada condición compara una columna con un valor: igual a, contiene, mayor que, está vacío, etc. Todas las condiciones deben cumplirse para que una fila se muestre.

### Agrupación

Agrupe por una columna para obtener una fila por cada valor. Las columnas numéricas se totalizan.

### Ejemplos

| Pestaña | Consulta | Configuración |
|---|---|---|
| `Sales Invoices` | Vencido por cliente | Donde `Status` es `Overdue`. Agrupar por `Customer`. Seleccionar `Customer`, `Balance due` |
| `Sales Invoices` | Facturas de este mes | Donde `Issue date` está dentro del mes. Ordenar por `Issue date` |
| `Payments` | Pagos a un beneficiario | Donde `Payee` contiene el nombre |
| `Inventory Items` | Artículos que hay que volver a pedir | Donde `Qty to order` es mayor que 0. Seleccionar `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clientes que superan su límite | Donde `Available credit` es menor que 0 |

Los campos personalizados se pueden usar como columnas, condiciones y grupos. Esa es la razón principal para añadirlos: consulte [Campos personalizados](/customize/custom-fields/).

Use `Copy to clipboard` para llevar el resultado a una hoja de cálculo.

## Informes personalizados

Un informe personalizado consulta el libro mayor: todos los débitos y créditos que Manager deriva de sus documentos.

### Crear uno

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduzca un nombre en `Name` y el período en `From` y `To`.
3. Elija una opción en `Accounting method`.
4. Construya la consulta con `Select` y, si lo desea, con condiciones, orden y agrupación.
5. Haga clic en `Create`.

Cada línea de `Select` se convierte en una columna. Si el nombre del campo es largo, escriba un encabezado más corto en `Alias`. Con `Group by` marcado también puede marcar `Groups to collapse`, que muestra cada grupo como una sola línea de total.

### Qué puede preguntar

Cada asiento del libro mayor conoce su fecha, su cuenta, su importe, el documento del que proviene y, cuando corresponde, el cliente, el proveedor, el artículo de inventario, el proyecto, la división y el código de impuesto. Así que puede preguntar cosas como:

| Pregunta | Agrupar por | Donde |
|---|---|---|
| Gastos por proveedor | Proveedor | La cuenta está en sus grupos de gastos |
| Ventas por proyecto | Proyecto | La cuenta es su cuenta de ventas |
| Gasto por división y cuenta | División, cuenta | – |

Empiece con una selección pequeña y un período corto, mire el resultado y luego afine.

Hay dos cosas que suelen confundir:

- **Las filas son asientos, no documentos.** Una sola factura de venta de un artículo de inventario se contabiliza en cuentas por cobrar, ventas, impuestos, inventario y costo de ventas, de modo que sin una condición aparece varias veces. Añada en `Where` una condición sobre la cuenta para conservar los asientos que le interesan.
- **Las condiciones se unen con «y».** Un asiento debe cumplirlas todas. No existe el «o»: para obtener «esto o aquello», excluya todo lo demás.

Para hacer una variante de un informe, ábralo con `View`, haga clic en `Clone` y modifique la copia.

## Cuándo usar cada uno

| Usted quiere | Use |
|---|---|
| Un conjunto distinto de columnas en una lista | `Edit columns`: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/) |
| Una lista de documentos filtrada o totalizada | Una consulta avanzada |
| Totales de los movimientos de las cuentas según alguna dimensión | Un informe personalizado |
| Estados estándar | Los [informes integrados](/reports/all-reports/) |
