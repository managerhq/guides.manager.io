---
title: "Informes personalizados y consultas avanzadas"
navTitle: "Informes personalizados"
description: "Crea tu propio informe a partir del libro mayor, o tu propia vista de cualquier lista, eligiendo columnas, filtros, orden y agrupación."
sourceHash: "1ab2f21e90d6"
---
Cuando ningún informe integrado responde a tu pregunta, Manager tiene dos herramientas con las que puedes diseñar el tuyo. Las dos comparten los mismos cuatro bloques:

| Bloque | Decide |
|---|---|
| `Select` | Qué columnas se muestran |
| `Where` | Qué filas se incluyen |
| `Order by` | Cómo se ordena |
| `Group by` | Por qué se totaliza |

`Select` está siempre presente. Los otros tres son casillas: marca una para añadir sus líneas.

| | Informes personalizados | Consultas avanzadas |
|---|---|---|
| Trabajan sobre | Las transacciones del libro mayor: todos los apuntes de la empresa | Las filas de una pestaña, como las facturas de venta o los clientes |
| Están en | `Reports` → `Custom Reports` | El desplegable que hay junto a `Search` en cualquier lista |
| Sirven para | «Gastos por proveedor», «ventas por proyecto y mes» | «Facturas pendientes de más de 1,000», «clientes de una ciudad» |

## Consultas avanzadas

Una consulta avanzada es una vista guardada de una lista.

### Crear una

1. Abre la pestaña, por ejemplo `Sales Invoices`.
2. Abre el desplegable que hay junto al cuadro `Search` y haz clic en `New Advanced Query`.
3. Ponle un nombre en `Name`.
4. En `Select`, elige las columnas.
5. Si quieres, añade condiciones, orden y agrupación.
6. Haz clic en `Create`.

La consulta queda guardada para esa pestaña. Elígela en el mismo desplegable siempre que la necesites.

### Condiciones

Cada condición compara una columna con un valor: igual a, contiene, mayor que, está vacío, etc. Para que se muestre una fila tienen que cumplirse todas las condiciones.

### Agrupación

Agrupa por una columna para obtener una fila por cada valor. Las columnas numéricas se totalizan.

### Ejemplos

| Pestaña | Consulta | Configuración |
|---|---|---|
| `Sales Invoices` | Vencido por cliente | Donde `Status` es `Overdue`. Agrupar por `Customer`. Seleccionar `Customer`, `Balance due` |
| `Sales Invoices` | Facturas de este mes | Donde `Issue date` está dentro del mes. Ordenar por `Issue date` |
| `Payments` | Pagos a un beneficiario | Donde `Payee` contiene el nombre |
| `Inventory Items` | Artículos que hay que reponer | Donde `Qty to order` es mayor que 0. Seleccionar `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clientes por encima de su límite | Donde `Available credit` es menor que 0 |

Los campos personalizados se pueden usar como columnas, condiciones y grupos. Esa es la razón principal para añadirlos: consulta [Campos personalizados](/customize/custom-fields/).

Usa `Copy to clipboard` para llevar el resultado a una hoja de cálculo.

## Informes personalizados

Un informe personalizado consulta el libro mayor: todos los cargos y abonos que Manager deriva de tus documentos.

### Crear uno

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduce un nombre en `Name` y el periodo en `From` y `To`.
3. Elige una opción en `Accounting method`.
4. Construye la consulta con `Select` y, si quieres, con condiciones, orden y agrupación.
5. Haz clic en `Create`.

Cada línea de `Select` se convierte en una columna. Si el nombre del campo es largo, escribe un encabezado más corto en `Alias`. Con la casilla `Group by` marcada puedes marcar también `Groups to collapse`, que muestra cada grupo como una sola línea de total.

### Qué puedes preguntar

Cada apunte del libro mayor conoce su fecha, su cuenta, su importe, el documento del que procede y, cuando corresponde, el cliente, el proveedor, el artículo de existencias, el proyecto, la división y el código de impuesto. Así que puedes preguntar cosas como:

| Pregunta | Agrupar por | Donde |
|---|---|---|
| Gastos por proveedor | Proveedor | La cuenta está en tus grupos de gastos |
| Ventas por proyecto | Proyecto | La cuenta es tu cuenta de ventas |
| Gasto por división y cuenta | División, cuenta | – |

Empieza con una selección pequeña y un periodo corto, mira el resultado y después afínalo.

Hay dos cosas que suelen confundir:

- **Las filas son apuntes, no documentos.** Una sola factura de venta de un artículo de existencias genera apuntes en clientes, ventas, impuestos, existencias y coste de ventas, así que sin una condición aparece varias veces. Añade una condición `Where` sobre la cuenta para quedarte con los apuntes que quieres.
- **Las condiciones se unen con «y».** Un apunte tiene que cumplirlas todas. No existe «o»: para obtener «esto o aquello», excluye todo lo demás.

Para hacer una variante de un informe, ábrelo con `View`, haz clic en `Clone` y cambia la copia.

## Cuándo usar cada cosa

| Quieres | Usa |
|---|---|
| Un conjunto distinto de columnas en una lista | `Edit columns`: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/) |
| Una lista de documentos filtrada o con totales | Una consulta avanzada |
| Totales de los movimientos de las cuentas según alguna dimensión | Un informe personalizado |
| Los estados habituales | Los [informes integrados](/reports/all-reports/) |
