---
title: "Campos personalizados"
description: "Añade tus propios campos a los formularios: un número de pedido en las facturas, un NIF en los clientes, un número de serie en las líneas."
sourceHash: "5227818c96b7"
---
Los formularios de Manager contienen los campos que necesita cualquier empresa. Los campos personalizados te permiten añadir los que solo necesita la tuya.

Ejemplos:

- Un «N.º de pedido» en las facturas de venta
- Un «NIF» en clientes y proveedores
- Un desplegable «Comercial» en las facturas de venta, para obtener las ventas por persona
- Un «Número de serie» en cada línea de una factura
- Una fecha de «Fin de garantía» en el inmovilizado material
- Una foto del producto en los artículos de existencias

## Crear un campo personalizado

Ve a `Settings` → `Custom Fields`. Los campos se organizan por clase:

| Clase | Contiene | Ejemplo |
|---|---|---|
| `Text Custom Fields` | Una sola línea, un párrafo o una opción de una lista desplegable | N.º de pedido, notas, comercial |
| `Number Custom Fields` | Un número | Peso, horas |
| `Date Custom Fields` | Una fecha | Fin de garantía |
| `Checkbox Custom Fields` | Sí o no | «Contrato firmado recibido» |
| `Multiple Value Custom Fields` | Varias opciones de una lista | Etiquetas |
| `Image Custom Fields` | Una imagen | Foto del producto, firma |

Abre la clase que quieras y haz clic en `New Custom Field`.

| Ajuste | Qué hace |
|---|---|
| `Name` | El rótulo del campo en el formulario |
| `Placement` | En qué formularios aparece el campo. Un mismo campo puede colocarse en varios: un campo «NIF» tanto en clientes como en proveedores |
| `Position` | Un número. Los campos con números más bajos van primero |
| `Description` | Texto de ayuda que se muestra debajo del campo |
| `Show custom field on printed documents` | Imprime el campo en el documento |
| `Show at the top of printed documents` | Lo imprime cerca de la parte superior en lugar de la inferior |
| `Exclude from copying or cloning` | El valor no se traslada cuando el documento se duplica o se copia a otro tipo |
| `Inactive` | Oculta el campo sin perder los valores ya introducidos |

Los campos de texto también te dejan elegir el tipo (una sola línea, párrafo, lista desplegable) y, si es un desplegable, las opciones, una por línea.

## Dónde se pueden colocar los campos

En los detalles de la empresa; en cuentas bancarias, clientes, proveedores, trabajadores, artículos de existencias, artículos fuera de existencias, inmovilizado material e intangible, cuentas de capital y cuentas especiales, códigos de impuestos y carpetas; y en casi todas las clases de documentos.

En presupuestos, pedidos y facturas de venta, notas de crédito, albaranes de entrega, notas de débito, entradas de materiales y transferencias de existencias puedes colocar un campo en el documento en su conjunto o en **cada línea**.

## Qué puedes hacer con un campo personalizado

| Uso | Cómo |
|---|---|
| Mostrarlo como columna en una lista | `Edit columns` en la pestaña |
| Buscar por él | El cuadro `Search` también busca en él |
| Filtrar y totalizar por él | Una [consulta avanzada](/reports/custom-reports/) |
| Imprimirlo en los documentos | `Show custom field on printed documents`, o ponerlo en un [pie de página o un tema](/customize/themes-and-footers/) |
| Darle un valor predeterminado | `Form Defaults` en la pestaña |
| Obtener las ventas por él | `Reports` → `Sales Invoice Totals by Custom Field` |
| Rellenarlo en muchos registros a la vez | `Batch Update`: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/) |

## Los campos personalizados de los clientes pasan a sus documentos

Un campo del cliente, como su NIF, puede imprimirse en sus facturas mediante un pie de página o un tema, de modo que solo lo introduces una vez.

## Campos numéricos en las líneas

Un campo personalizado de número colocado en las líneas muestra un total al pie de la columna en el documento impreso. Marca `Hide total amount` en el campo si un total no tiene sentido, como en un campo «Anchura».

## ¿Campo personalizado, proyecto, división o cuenta?

| Quieres | Usa |
|---|---|
| Registrar información adicional y quizá filtrar por ella | Un campo personalizado |
| Ver el beneficio de un trabajo | Un [proyecto](/accountants/divisions-and-projects/) |
| Ver una cuenta de pérdidas y ganancias y un balance de situación de una sucursal | Una [división](/accountants/divisions-and-projects/) |
| Ver un total en los estados financieros | Una cuenta |

## Empresas antiguas

Las empresas creadas hace mucho tiempo pueden tener sus campos en `Settings` → `Obsolete Features` → `Classic Custom Fields`. Los campos nuevos deben crearse en `Custom Fields`.
