---
title: "Paquetes y órdenes de producción"
description: "Venda varios artículos como un solo conjunto y convierta materiales en productos terminados."
sourceHash: "874ed90b192b"
---
Hay dos funciones para los artículos que se componen de otros artículos. Se diferencian en una cosa: un **paquete** nunca está en existencia como tal, mientras que una **orden de producción** crea un artículo nuevo que sí lo está.

| | Paquete de existencias | Orden de producción |
|---|---|---|
| Qué es | Un conjunto que se vende en una sola línea | Un registro de que se fabricó algo |
| Tiene su propia cantidad en existencia | No | Sí: el artículo terminado |
| Cuándo salen de existencias los componentes | En el momento de la venta | En el momento de la producción |
| Sirve para | Sets de regalo, paquetes de inicio, conjuntos que se arman al venderlos | Fabricación, ensamblaje para almacenar, reenvasado |

## Paquetes de existencias

### Crear un paquete

Vaya a `Settings` → `Inventory Kits` y haga clic en `New Inventory Kit`.

| Campo | Qué indicar |
|---|---|
| `Item code`, `Item name` | Cómo aparece el paquete en los documentos |
| `Unit Name` | Opcional |
| `Bill of materials` | Los artículos de inventario que componen un paquete y la cantidad de cada uno |
| Campos de `Autofill` | Descripción, precio de venta y código de impuesto predeterminados |
| `Custom income account` | Si las ventas de paquetes deben ir a una cuenta distinta de `Inventory - sales` |

### Vender un paquete

Elija el paquete en el campo `Item` de una factura de venta, una orden de venta o una cotización. El cliente ve una sola línea con un solo precio.

Internamente, la cantidad de cada componente baja en su cantidad por paquete multiplicada por el número de paquetes vendidos, y el costo de cada componente pasa al costo de ventas.

::: example
Un «Paquete de inicio para café» contiene 1 molinillo y 2 bolsas de granos, y se vende a 90. Usted vende 3 paquetes.

- Ingreso: 270.
- Existencias: los molinillos bajan en 3 y las bolsas de granos, en 6.
- Costo de ventas: 3 × el costo unitario del molinillo + 6 × el costo unitario de los granos.
:::

No hay ningún paso de ensamblaje ni nada que contar para el paquete en sí.

## Órdenes de producción

Una orden de producción dice: «en esta fecha usamos estos materiales y fabricamos tantas unidades de aquel artículo».

### Preparación

1. Cree artículos de inventario para los materiales y para el producto terminado.
2. Active `Production Orders` con `Customize`.

### Registrar la producción

Haga clic en `New Production Order`.

| Campo | Qué indicar |
|---|---|
| `Date` | Cuándo se completó la producción |
| `Reference` | Opcional |
| `Inventory Location` | Dónde se hizo. Los materiales se toman de esta ubicación y los productos terminados se colocan en ella |
| `Description` | Opcional |
| `Finished item`, `Qty` | Qué fabricó y cuántas unidades |
| `Bill of materials` | Cada material y la cantidad **total** usada en todo el lote, no por unidad |
| `Add non-inventory cost into production` | Marque la casilla para añadir costos que no son materiales. Cada línea tiene los campos `Account` y `Amount` |

### Qué hace

- La cantidad de cada material baja.
- La cantidad del artículo terminado sube.
- El costo de los materiales, a sus costos unitarios en esa fecha, más los costos que usted haya añadido, pasa a ser el costo de los productos terminados.

::: example
Usted elabora 100 frascos de mermelada con 40 kg de fruta (costo unitario 2.00), 30 kg de azúcar (costo unitario 1.00) y 100 frascos (costo unitario 0.50). Añade 60 de mano de obra.

| | Cantidad | Costo unitario | Costo |
|---|--:|--:|--:|
| Fruta | 40 | 2.00 | 80.00 |
| Azúcar | 30 | 1.00 | 30.00 |
| Frascos | 100 | 0.50 | 50.00 |
| Mano de obra (costo añadido) | | | 60.00 |
| **100 frascos de mermelada** | | | **220.00** |

Cada frasco de mermelada cuesta 2.20.
:::

### Añadir mano de obra y costos indirectos

`Add non-inventory cost into production` saca un importe de otra cuenta y lo incorpora al costo de los productos terminados. En el ejemplo, se acreditan 60 en la cuenta que usted elija, normalmente su cuenta de gasto de sueldos, y ese importe pasa a formar parte de `Inventory on hand`. Ese costo salarial llega entonces al estado de resultados como costo de ventas cuando se vende la mermelada, y no como sueldos cuando se pagó.

### Ejecute después la Corrección del Costo del Inventario

El costo de un artículo terminado depende de los costos unitarios de sus materiales, y el costo unitario del propio artículo terminado lo fija `Inventory Cost Correction`. Ejecútela después de registrar órdenes de producción. También resuelve las cadenas, en las que el producto de una orden de producción es el material de otra. Consulte [Costeo del inventario](/inventory/costing/).

### Reparaciones y mejoras de un artículo en existencia

Una orden de producción también puede añadir costo a un artículo que usted ya tiene, sin fabricar más unidades. Indique el artículo en `Finished item` con 0 en `Qty`. Enumere las piezas usadas en `Bill of materials` y añada la mano de obra con `Add non-inventory cost into production`.

Las piezas salen de existencias. Su costo, junto con la mano de obra, se suma al valor del artículo terminado. La cantidad de este no cambia, así que su costo promedio sube.

::: example
Un concesionario de automóviles lleva cada auto en venta como un artículo de inventario, y también los repuestos como artículos de inventario. Antes de vender un auto usado, el taller le coloca dos neumáticos nuevos de sus existencias y dedica 80 de mano de obra. La orden de producción tiene el auto como artículo terminado con cantidad 0, dos neumáticos en la lista de materiales y 80 de costo añadido. Los neumáticos salen de existencias y el costo del auto sube en el costo de los neumáticos más 80. Cuando se vende el auto, todo ese costo pasa a ser costo de ventas.
:::

### Qué conviene saber

- La producción se registra en un solo paso. No hay una etapa separada de «producción en proceso»: registre la orden de producción cuando los productos estén terminados.
- Si los materiales realmente usados difieren de la receta, registre lo que se usó realmente.
- Para reenvasar, por ejemplo para dividir un saco de 25 kg en bolsas de 1 kg, use una orden de producción: el material es 1 saco y el artículo terminado son 25 bolsas.

## ¿Cuál debo usar?

- Guarda productos terminados en el estante y quiere saber cuántos hay: orden de producción.
- Arma el conjunto solo cuando se lo piden: paquete.
