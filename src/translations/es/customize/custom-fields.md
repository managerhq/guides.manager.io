---
title: "Campos personalizados"
description: "Añada sus propios campos a los formularios: un número de orden de compra en las facturas, una identificación fiscal en los clientes, un número de serie en las líneas."
sourceHash: "5227818c96b7"
---
Los formularios de Manager contienen los campos que toda empresa necesita. Los campos personalizados le permiten añadir los que solo necesita la suya.

Ejemplos:

- Un «N.º de orden de compra» en las facturas de venta
- Una «Identificación fiscal» en clientes y proveedores
- Una lista desplegable «Vendedor» en las facturas de venta, para obtener las ventas por persona
- Un «Número de serie» en cada línea de una factura
- Una fecha de «Vencimiento de la garantía» en los activos fijos
- Una foto del producto en los artículos de inventario

## Crear un campo personalizado

Vaya a `Settings` → `Custom Fields`. Los campos están organizados por tipo:

| Tipo | Contiene | Ejemplo |
|---|---|---|
| `Text Custom Fields` | Una sola línea, un párrafo o una opción elegida de una lista desplegable | N.º de orden de compra, notas, vendedor |
| `Number Custom Fields` | Un número | Peso, horas |
| `Date Custom Fields` | Una fecha | Vencimiento de la garantía |
| `Checkbox Custom Fields` | Sí o no | «Contrato firmado recibido» |
| `Multiple Value Custom Fields` | Varias opciones de una lista | Etiquetas |
| `Image Custom Fields` | Una imagen | Foto del producto, firma |

Abra el tipo que desee y haga clic en `New Custom Field`.

| Ajuste | Qué hace |
|---|---|
| `Name` | La etiqueta que se ve en el formulario |
| `Placement` | En qué formularios aparece el campo. Un mismo campo puede colocarse en varios: un campo «Identificación fiscal» tanto en clientes como en proveedores |
| `Position` | Un número. Los campos con números más bajos aparecen primero |
| `Description` | Texto de ayuda que se muestra debajo del campo |
| `Show custom field on printed documents` | Imprime el campo en el documento |
| `Show at the top of printed documents` | Lo imprime cerca de la parte superior en lugar de la inferior |
| `Exclude from copying or cloning` | El valor no se traslada cuando un documento se duplica o se copia a otro tipo |
| `Inactive` | Oculta el campo sin perder los valores ya introducidos |

Los campos de texto también le permiten elegir el tipo (una sola línea, párrafo, lista desplegable) y, en el caso de una lista desplegable, las opciones, una por línea.

## Dónde se pueden colocar los campos

En los detalles de la empresa; en cuentas bancarias, clientes, proveedores, empleados, artículos de inventario, artículos fuera de inventario, activos fijos e intangibles, cuentas de capital y cuentas especiales, códigos de impuestos y carpetas; y en casi todos los tipos de documento.

En cotizaciones de ventas, órdenes de venta, facturas de venta, notas de crédito, notas de entrega, notas de débito, recibos de bienes y transferencias de inventario puede colocar un campo en el documento en su conjunto o en **cada línea**.

## Qué puede hacer con un campo personalizado

| Uso | Cómo |
|---|---|
| Mostrarlo como columna en una lista | `Edit columns` en la pestaña |
| Buscar por él | El cuadro `Search` busca en él |
| Filtrar y totalizar por él | Una [consulta avanzada](/reports/custom-reports/) |
| Imprimirlo en los documentos | `Show custom field on printed documents`, o inclúyalo en un [pie de página o tema](/customize/themes-and-footers/) |
| Darle un valor predeterminado | `Form Defaults` en la pestaña |
| Obtener las ventas por él | `Reports` → `Sales Invoice Totals by Custom Field` |
| Rellenarlo en muchos registros a la vez | `Batch Update`: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/) |

## Los campos personalizados de los clientes pasan a sus documentos

Un campo del cliente, como su identificación fiscal, puede imprimirse en sus facturas mediante un pie de página o un tema, de modo que usted lo introduce una sola vez.

## Campos de número en las líneas

Un campo personalizado de número colocado en las líneas muestra un total al pie de la columna en el documento impreso. Marque la casilla `Hide total amount` en el campo si un total no tiene sentido, como en un campo «Ancho».

## ¿Campo personalizado, proyecto, división o cuenta?

| Usted quiere | Use |
|---|---|
| Registrar información adicional y, quizá, filtrar por ella | Un campo personalizado |
| Ver la ganancia de un trabajo | Un [proyecto](/accountants/divisions-and-projects/) |
| Ver un estado de resultados y un estado de situación financiera de una sucursal | Una [división](/accountants/divisions-and-projects/) |
| Ver un total en los estados financieros | Una cuenta |

## Empresas más antiguas

Las empresas creadas hace mucho tiempo pueden tener sus campos en `Settings` → `Obsolete Features` → `Classic Custom Fields`. Los campos nuevos deben crearse en `Custom Fields`.
