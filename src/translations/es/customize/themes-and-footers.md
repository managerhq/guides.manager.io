---
title: "Temas y pies de página"
description: "Cambie el aspecto de las facturas y otros documentos, y añada al final textos como los datos bancarios y las condiciones."
sourceHash: "6bffc3093548"
---
Tres cosas determinan el aspecto de un documento impreso:

| Qué | Determina | Esfuerzo |
|---|---|---|
| Detalles de la empresa | Su nombre, dirección y logotipo en la parte superior | Un minuto |
| Pies de página | Texto en la parte inferior: datos de pago, condiciones, notas | Unos minutos |
| Temas | Todo el diseño | Más. Requiere HTML, o ayuda |

La mayoría de las empresas solo necesita los dos primeros.

## Detalles de la empresa

`Settings` → `Business Details`. Introduzca su nombre y dirección, y añada su logotipo en `Image`. Aparecen en todos los documentos.

## Pies de página

Un pie de página es un bloque de texto que se imprime al final de un documento. Pies de página habituales:

- Datos de la cuenta bancaria para el pago
- Condiciones de pago y política de recargos por mora
- Una nota de agradecimiento
- Texto legal que su país exige en las facturas

### Crear un pie de página

1. Vaya a `Settings` → `Footers`.
2. Elija el tipo de documento: facturas de venta, cotizaciones de ventas, órdenes de compra, recibos de nómina, etc. Cada tipo tiene su propia lista.
3. Haga clic en `New Footer`.
4. Introduzca un valor en `Name`, para su propia referencia, y en `Content`.

El campo `Content` puede contener texto sin formato o HTML. El formulario muestra las etiquetas de combinación que puede insertar: marcadores que se sustituyen por valores del documento cuando este se imprime.

El texto sin formato conserva sus saltos de línea. El HTML le da control sobre el aspecto:

| Usted quiere | Contenido |
|---|---|
| Condiciones en letra pequeña y gris | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un recuadro vacío para una firma | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Use un pie de página para el texto que es igual en todos los documentos, como los datos bancarios y las condiciones. Use un [campo personalizado](/customize/custom-fields/) para algo que cambia de un documento a otro. Ponga el texto con formato en un pie de página, no en una descripción ni en un campo personalizado de texto: estos se imprimen tal como se escribieron, de modo que el HTML aparece allí como código.

### Usar un pie de página

En un documento, elíjalo en el campo `Footers`. Puede elegir más de uno: se imprimen uno tras otro.


Para tener un pie de página en cada documento nuevo de ese tipo, defínalo en `Form Defaults` en la pestaña: abra `Sales Invoices`, haga clic en `Form Defaults`, elija el pie de página y haga clic en `Update`.

### Imágenes en los pies de página

Para incluir una imagen, como una firma o un código QR de pago, esta debe estar incrustada en el HTML del pie de página como una etiqueta `<img>` en Base64.

## Títulos

Cada tipo de documento tiene una casilla `Custom title`. Márquela para sustituir el encabezado predeterminado: «Factura fiscal» en lugar de «Factura», «Pro forma» para una cotización.

## Temas

Un tema sustituye el diseño estándar de los documentos por su propio diseño.

### Obtener un tema ya preparado

Abra `Extensions` en la barra superior y busque la extensión de temas. Ofrece diseños que puede instalar sin escribir nada. Consulte [Extensiones](/customize/extensions/).

### Crear el suyo

1. Vaya a `Settings` → `Themes` y haga clic en `New Theme`.
2. Asígnele un nombre en `Name`.
3. El campo `Template` contiene el diseño. Un tema nuevo empieza con un esqueleto que ya funciona.

Un tema es una página HTML completa, con sus propios estilos y su propio script. Cuando se muestra un documento, la página carga los datos del documento y los distribuye. Los comentarios del esqueleto describen los datos y sugieren entregar el esqueleto a un asistente de IA junto con una descripción del diseño que usted quiere, lo cual es una forma práctica de obtener un tema sin aprender HTML.

Los temas de versiones anteriores, escritos en el lenguaje de plantillas Liquid (reconocibles por etiquetas como `{{ business.name }}`), siguen funcionando, pero los temas nuevos deben usar el formato actual.

### Aplicar un tema

- En un solo documento: marque la casilla `Custom theme` y elíjalo.
- En cada documento nuevo de un tipo: defínalo en `Form Defaults` en esa pestaña.

Un tema no tiene vista previa propia. Mantenga abierto en una segunda pestaña del navegador un documento que use el tema y actualícelo después de cada cambio.

## Qué aparece en el documento

Muchas cosas de un documento impreso se controlan con casillas del propio documento, no con el tema:

| Casilla | Efecto |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Muestra esas columnas |
| `Show tax amount column` | Muestra el impuesto por línea |
| `Show item images` | Muestra la imagen del artículo en cada línea |
| `Hide` → `Due date`, `Balance due` | Omite esos datos |
| `Total amount in base currency` | Añade un total en su propia moneda en las facturas en moneda extranjera |
| `Hide item name on printed documents` (en el artículo) | Imprime solo el código del artículo |

Defina en `Form Defaults` las que quiera siempre.

Los formatos de fecha y número provienen de `Settings` → `Date & Number Format`.
