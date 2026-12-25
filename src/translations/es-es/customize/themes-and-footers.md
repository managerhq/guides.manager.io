---
title: "Temas y pies de página"
description: "Cambia el aspecto de las facturas y otros documentos, y añade al pie textos como los datos bancarios y las condiciones."
sourceHash: "6bffc3093548"
---
Tres cosas determinan el aspecto de un documento impreso:

| Qué | Controla | Esfuerzo |
|---|---|---|
| Detalles de la empresa | Tu nombre, dirección y logotipo en la parte superior | Un minuto |
| Pies de página | El texto de la parte inferior: datos de pago, condiciones, notas | Unos minutos |
| Temas | Todo el diseño | Más. Hace falta HTML, o ayuda |

La mayoría de las empresas solo necesitan los dos primeros.

## Detalles de la empresa

`Settings` → `Business Details`. Introduce tu nombre y dirección, y añade tu logotipo en `Image`. Aparecen en todos los documentos.

## Pies de página

Un pie de página es un bloque de texto que se imprime en la parte inferior de un documento. Pies de página habituales:

- Los datos de la cuenta bancaria para el pago
- Las condiciones de pago y la política de recargos por demora
- Una nota de agradecimiento
- El texto legal que tu país exige en las facturas

### Crear un pie de página

1. Ve a `Settings` → `Footers`.
2. Elige la clase de documento: facturas de venta, presupuestos, pedidos de compra, recibos de nómina, etc. Cada clase tiene su propia lista.
3. Haz clic en `New Footer`.
4. Introduce un `Name`, para tu propia referencia, y el `Content`.

`Content` puede ser texto sin formato o HTML. El formulario muestra las etiquetas de combinación que puedes insertar: marcadores que se sustituyen por valores del documento cuando se imprime.

El texto sin formato conserva sus saltos de línea. El HTML te da control sobre el aspecto:

| Quieres | Contenido |
|---|---|
| Las condiciones en letra pequeña y gris | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un recuadro vacío para una firma | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Usa un pie de página para el texto que es igual en todos los documentos, como los datos bancarios y las condiciones. Usa un [campo personalizado](/customize/custom-fields/) para lo que cambia de un documento a otro. Pon el texto con formato en un pie de página, no en una descripción ni en un campo personalizado de texto: estos se imprimen tal como se escriben, así que el HTML aparecería ahí como código.

### Usar un pie de página

En un documento, elígelo en el campo `Footers`. Puedes elegir más de uno: se imprimen uno tras otro.


Para tener un pie de página en todos los documentos nuevos de esa clase, defínelo en `Form Defaults` en la pestaña: abre `Sales Invoices`, haz clic en `Form Defaults`, elige el pie de página y haz clic en `Update`.

### Imágenes en los pies de página

Para incluir una imagen, como una firma o un código QR de pago, hay que incrustarla en el HTML del pie de página como una etiqueta `<img>` en Base64.

## Títulos

Cada tipo de documento tiene una casilla `Custom title`. Márcala para sustituir el título predeterminado: «Factura fiscal» en lugar de «Factura», «Proforma» para un presupuesto.

## Temas

Un tema sustituye el diseño estándar de los documentos por el tuyo.

### Conseguir un tema ya hecho

Abre `Extensions` en la barra superior y busca la extensión de temas. Ofrece diseños que puedes instalar sin escribir nada. Consulta [Extensiones](/customize/extensions/).

### Crear el tuyo

1. Ve a `Settings` → `Themes` y haz clic en `New Theme`.
2. Dale un `Name`.
3. `Template` contiene el diseño. Un tema nuevo empieza con un esqueleto que ya funciona.

Un tema es una página HTML completa, con sus propios estilos y su propio script. Cuando se muestra un documento, la página carga los datos del documento y los maqueta. Los comentarios del esqueleto describen los datos y sugieren entregar el esqueleto a un asistente de IA junto con una descripción del diseño que quieres, lo cual es una forma práctica de conseguir un tema sin aprender HTML.

Los temas de versiones anteriores, escritos en el lenguaje de plantillas Liquid (reconocibles por etiquetas como `{{ business.name }}`), siguen funcionando, pero los temas nuevos deben usar el formato actual.

### Aplicar un tema

- En un documento: marca `Custom theme` y elígelo.
- En todos los documentos nuevos de una clase: defínelo en `Form Defaults` en esa pestaña.

Un tema no tiene vista previa propia. Mantén abierto en una segunda pestaña del navegador un documento que use el tema y actualízala después de cada cambio.

## Qué aparece en el documento

Muchas cosas de un documento impreso se controlan con casillas del propio documento, no con el tema:

| Casilla | Efecto |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Muestra esas columnas |
| `Show tax amount column` | Muestra el impuesto de cada línea |
| `Show item images` | Muestra la imagen del artículo en cada línea |
| `Hide` → `Due date`, `Balance due` | Omite esos datos |
| `Total amount in base currency` | Añade un total en tu propia moneda en las facturas en moneda extranjera |
| `Hide item name on printed documents` (en el artículo) | Imprime solo el código del artículo |

Define en `Form Defaults` las que quieras siempre.

Los formatos de fecha y número vienen de `Settings` → `Date & Number Format`.
