---
title: "Paquetes y órdenes de producción"
description: "Vende varios artículos como un solo lote y convierte materiales en productos acabados."
sourceHash: "874ed90b192b"
---
Hay dos funciones para los artículos compuestos de otros artículos. Se diferencian en una cosa: un **paquete** nunca está en existencias como tal, mientras que una **orden de producción** fabrica un artículo nuevo que sí lo está.

| | Paquete de existencias | Orden de producción |
|---|---|---|
| Qué es | Un lote que se vende en una sola línea | Un registro de que se ha fabricado algo |
| Tiene su propia cantidad en existencias | No | Sí: el artículo acabado |
| Cuándo salen de existencias los componentes | En el momento de la venta | En el momento de la producción |
| Adecuado para | Estuches de regalo, packs de iniciación, lotes que se montan al venderlos | Fabricación, montaje para almacén, reenvasado |

## Paquetes de existencias

### Crear un paquete

Ve a `Settings` → `Inventory Kits` y haz clic en `New Inventory Kit`.

| Campo | Qué introducir |
|---|---|
| `Item code`, `Item name` | Cómo aparece el paquete en los documentos |
| `Unit Name` | Opcional |
| `Bill of materials` | Los artículos de existencias que lleva un paquete y la cantidad de cada uno |
| Campos de `Autofill` | Descripción, precio de venta y código de impuesto predeterminados |
| `Custom income account` | Si las ventas del paquete deben ir a una cuenta distinta de `Inventory - sales` |

### Vender un paquete

Elige el paquete en `Item` en una factura de venta, un pedido o un presupuesto. El cliente ve una sola línea con un solo precio.

Por detrás, la cantidad de cada componente disminuye en su cantidad por paquete multiplicada por el número de paquetes vendidos, y el coste de cada componente pasa al coste de las ventas.

::: example
Un «Kit de iniciación al café» contiene 1 molinillo y 2 bolsas de café en grano, y se vende por 90. Vendes 3 paquetes.

- Ingresos: 270.
- Existencias: 3 molinillos menos y 6 bolsas de café en grano menos.
- Coste de las ventas: 3 × el coste por unidad del molinillo + 6 × el coste por unidad del café en grano.
:::

No hay ningún paso de montaje ni nada que contar del paquete en sí.

## Órdenes de producción

Una orden de producción dice: «en esta fecha hemos usado estos materiales y hemos fabricado tantas unidades de aquel artículo».

### Preparación

1. Crea artículos de existencias para los materiales y para el producto acabado.
2. Activa `Production Orders` con `Customize`.

### Registrar la producción

Haz clic en `New Production Order`.

| Campo | Qué introducir |
|---|---|
| `Date` | Cuándo se terminó la producción |
| `Reference` | Opcional |
| `Inventory Location` | Dónde se hizo. Los materiales salen de esta ubicación y los productos acabados entran en ella |
| `Description` | Opcional |
| `Finished item`, `Qty` | Qué has fabricado y cuántas unidades |
| `Bill of materials` | Cada material y la cantidad **total** utilizada en todo el lote, no por unidad |
| `Add non-inventory cost into production` | Márcalo para añadir costes que no son materiales. Cada línea tiene una `Account` y un `Amount` |

### Qué hace

- La cantidad de cada material disminuye.
- La cantidad del artículo acabado aumenta.
- El coste de los materiales, a sus costes por unidad en esa fecha, más los costes que hayas añadido, pasa a ser el coste de los productos acabados.

::: example
Fabricas 100 tarros de mermelada con 40 kg de fruta (coste por unidad 2.00), 30 kg de azúcar (coste por unidad 1.00) y 100 tarros (coste por unidad 0.50). Añades 60 de mano de obra.

| | Cantidad | Coste por unidad | Coste |
|---|--:|--:|--:|
| Fruta | 40 | 2.00 | 80.00 |
| Azúcar | 30 | 1.00 | 30.00 |
| Tarros | 100 | 0.50 | 50.00 |
| Mano de obra (coste añadido) | | | 60.00 |
| **100 tarros de mermelada** | | | **220.00** |

Cada tarro de mermelada cuesta 2.20.
:::

### Añadir mano de obra y gastos generales

`Add non-inventory cost into production` saca un importe de otra cuenta y lo incorpora al coste de los productos acabados. En el ejemplo, se abonan 60 en la cuenta que elijas, normalmente tu cuenta de gasto de sueldos, y pasan a formar parte de `Inventory on hand`. Ese coste salarial llega después a la cuenta de pérdidas y ganancias como coste de las ventas cuando se vende la mermelada, y no como sueldos cuando se pagó.

### Ejecuta después la corrección del coste de las existencias

El coste de un artículo acabado depende de los costes por unidad de sus materiales, y el coste por unidad del propio artículo acabado lo fija `Inventory Cost Correction`. Ejecútala después de introducir órdenes de producción. Resuelve las cadenas, en las que el producto de una orden de producción es el material de otra. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

### Reparaciones y mejoras de un artículo en existencias

Una orden de producción también puede añadir coste a un artículo que ya tienes, sin fabricar más unidades. Introduce el artículo como `Finished item` con una `Qty` de 0. Enumera las piezas utilizadas en la `Bill of materials` y añade la mano de obra con `Add non-inventory cost into production`.

Las piezas salen de existencias. Su coste, y el de la mano de obra, se suman al valor del artículo acabado. Su cantidad no cambia, así que su coste medio sube.

::: example
Un concesionario lleva cada coche en venta como un artículo de existencias, y los recambios también como artículos de existencias. Antes de vender un coche de segunda mano, el taller le monta dos neumáticos nuevos del almacén y dedica 80 de mano de obra. La orden de producción tiene el coche como artículo acabado con una cantidad de 0, dos neumáticos en la lista de materiales y 80 de coste añadido. Los neumáticos salen de existencias y el coste del coche aumenta en el coste de los neumáticos más 80. Cuando se vende el coche, todo ese coste pasa al coste de las ventas.
:::

### Cosas que conviene saber

- La producción se registra en un solo paso. No hay una fase aparte de «productos en curso»: introduce la orden de producción cuando los productos estén terminados.
- Si los materiales realmente utilizados difieren de la receta, introduce lo que se ha utilizado de verdad.
- Para reenvasar, por ejemplo para repartir un saco de 25 kg en bolsas de 1 kg, usa una orden de producción: el material es 1 saco y el artículo acabado son 25 bolsas.

## ¿Cuál debo usar?

- Tienes productos acabados en la estantería y quieres saber cuántos hay: orden de producción.
- Montas el lote solo cuando te lo piden: paquete.
