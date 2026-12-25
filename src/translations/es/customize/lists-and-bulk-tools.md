---
title: "Listas y herramientas masivas"
description: "Elija columnas, defina valores predeterminados para los registros nuevos, exporte a una hoja de cálculo y cree, cambie o elimine muchos registros a la vez."
sourceHash: "38eaa623057d"
---
Cuatro pequeños botones en la parte inferior derecha de cada lista hacen mucho trabajo: `Edit columns`, `Form Defaults`, `Batch Operations` y `Copy to clipboard`.

## Editar columnas

Cada lista puede mostrar muchas más columnas de las que muestra al principio.

1. Haga clic en `Edit columns`.
2. Marque las columnas que quiera mostrar. Arrástrelas para cambiar su orden.
3. Haga clic en `Update`.

Los campos personalizados se ofrecen como columnas. También una columna `Timestamp`, que muestra cuándo se modificó cada registro por última vez.

La selección se guarda para esa pestaña.

## Buscar

El cuadro `Search` oculta las filas que no contienen lo que usted escribe. Busca en el texto de todas las columnas que se muestran: nombres, referencias, descripciones, importes. Una línea debajo de la lista le indica cuántas filas están ocultas, con un enlace para borrar la búsqueda.

Cómo encuentra las coincidencias:

- Escriba varias palabras para acotar el resultado. Una fila debe contenerlas todas, en cualquier orden: tanto «bob ware» como «ware bob» encuentran «Bob's Hardware».
- Las partes de palabras también coinciden, y no se distingue entre mayúsculas y minúsculas.
- Los números y las fechas se comparan como texto. «55» encuentra la factura 55 y también un saldo de 1,550.00.
- Las comillas no tienen ningún significado especial. No las escriba.
- Se busca en toda la lista, no solo en la página en la que usted está.
- Solo se busca en las columnas que se muestran. Para buscar por otro dato, añada primero su columna con `Edit columns`.
- Los totales de las columnas, al pie, pasan a ser el total de las filas encontradas.

::: example
Un cliente pregunta por algo que compró a principios de 2015. En `Sales Invoices`, busque su nombre y «2015» a la vez para ver solo esas facturas.
:::

## Ordenar

Haga clic en el encabezado de una columna para ordenar la lista por esa columna. Haga clic de nuevo para invertir el orden.

El orden y la búsqueda funcionan juntos: ordene primero y luego busque, o al revés, y ambos siguen vigentes. `Copy to clipboard` y las operaciones por lotes usan la lista tal como usted la ha acotado.

## Recorrer los registros

Cuando abre un registro con `View` desde una lista, unas flechas en la parte superior derecha de la pantalla de visualización lo llevan al primer registro de esa lista, al anterior, al siguiente y al último, sin volver a ella. Entre las flechas ve dónde se encuentra, por ejemplo 5 / 51.

Las flechas siguen la lista tal como estaba cuando usted la dejó, incluidos su búsqueda y su orden. Busque un cliente en `Sales Invoices`, abra la primera factura y recorra solo las facturas de ese cliente.

Para filtros más precisos, use una [consulta avanzada](/reports/custom-reports/).

## Formulario por Defecto

`Form Defaults` define con qué empieza un registro nuevo de esa pestaña. Haga clic en ese botón, rellene el formulario tal como debe verse un registro nuevo y haga clic en `Update`. `Reset` borra los valores predeterminados.

Los valores predeterminados más útiles:

| Pestaña | Valor predeterminado |
|---|---|
| `Sales Invoices` | La casilla `Automatic reference` marcada; su plazo habitual en `Due date`; un pie de página con los datos de pago; `Also acts as delivery note` si no usa notas de entrega |
| `Purchase Invoices` | `Also acts as goods receipt` si no usa recibos de bienes |
| `Sales Quotes` | `Automatic reference`; los días de `Valid for` |
| `Receipts`, `Payments` | Su cuenta bancaria principal |
| Cualquier documento | Un valor en `Custom theme`; valores para los campos personalizados |

Los valores predeterminados solo afectan a los registros nuevos. Para cambiar los existentes, use `Batch Update`.

Cosas que conviene saber:

- `Form Defaults` está en las listas de registros además de en los documentos: `Customers`, `Suppliers`, `Inventory Items`, etc.
- Una fecha no puede ser un valor predeterminado. Los registros nuevos empiezan con la fecha de hoy.
- `Clone` y `Copy to` trasladan el contenido del documento original, que entonces ocupa el lugar de los valores predeterminados.

### Números de referencia

El campo `Reference` de un documento admite cualquier texto: su propio número, un número de cheque, el número de factura del proveedor. Si en su lugar marca la casilla `Automatic reference`, Manager rellena el número cuando usted hace clic en `Create`.

El número automático es una unidad mayor que el número más alto ya usado en ese tipo de documento. Para encontrar el más alto, Manager solo mira los dígitos de cada referencia existente e ignora las letras y los signos de puntuación.

::: warning Los prefijos y los números automáticos no se llevan bien
Si su última factura se escribió como «INV2018-45», Manager la lee como 201845, y el siguiente número automático es 201846. Use números simples en cualquier tipo de documento que numere automáticamente.
:::

Cada tipo de documento tiene su propia secuencia. Puede numerar las facturas de venta automáticamente y seguir escribiendo los números propios de los proveedores en las facturas de compra.

Para iniciar una secuencia en un número determinado, escriba ese número en el primer documento y marque la casilla `Automatic reference` a partir del segundo.

## Copiar a portapapeles

`Copy to clipboard` copia la lista tal como se muestra, con sus columnas, su búsqueda y su orden, para que pueda pegarla en una hoja de cálculo. Así es como se exporta desde Manager. Funciona en todas las listas y en todos los informes.

## Operaciones por lotes

La lista desplegable `Batch Operations` ofrece:

| Operación | Qué hace |
|---|---|
| `Batch Create` | Crea muchos registros a partir de filas de una hoja de cálculo |
| `Batch Update` | Cambia muchos registros existentes a partir de filas de una hoja de cálculo |
| `Batch Recode` | Cambia un campo al mismo valor en muchos registros. Para mover líneas de recibos y pagos a otra cuenta, consulte `Find & recode` en [Recibos y pagos](/banking/receipts-and-payments/) |
| `Batch Delete` | Elimina los registros que usted marque |
| `Batch View` | Muestra muchos documentos en una sola página, para imprimirlos |

::: warning Haga primero una copia de seguridad
Las operaciones por lotes cambian muchas cosas a la vez y no hay una única acción para deshacerlas. Haga una [copia de seguridad](/admin/backup/) antes de un lote grande.
:::

### Crear en lote

Úselo para importar clientes, proveedores, artículos de inventario, facturas iniciales o cualquier otra cosa que tenga en una hoja de cálculo.

1. En la pestaña, elija `Batch Operations` → `Batch Create`.
2. Haga clic en `Copy to clipboard`. Esto copia los **encabezados de columna** que Manager espera.
3. Péguelos en una hoja de cálculo. Obtiene un encabezado por campo.
4. Rellene una fila por registro. Deje vacías las columnas que no necesite.
5. Seleccione los encabezados y sus filas, cópielos y péguelos en el cuadro de Manager.
6. Haga clic en `Next`. Manager muestra lo que ha entendido.
7. Revíselo y luego haga clic en `Batch Create`.

Consejos:

- Cuando una columna hace referencia a otro registro, como el cliente de una factura, puede escribir el **nombre o el código** del registro.
- ¿No sabe con certeza qué espera una columna? Cree un registro a mano con todo rellenado, luego abra `Batch Update` y cópielo. Esa fila es su modelo.
- Mantenga la fila de encabezados exactamente como Manager se la dio.
- Pruebe primero con tres filas.
- Las fechas y los números deben estar en el formato definido en `Settings` → `Date & Number Format`.

### Actualizar en lote

El mismo recorrido de ida y vuelta, pero partiendo de datos existentes.

1. Elija `Batch Update`. Si solo quiere algunos registros, acote primero la lista con `Search` o con una consulta avanzada.
2. `Copy to clipboard` copia los registros con todos sus campos, incluida una columna clave que identifica cada registro.
3. Péguelos en una hoja de cálculo y cambie lo que necesite. **No cambie ni elimine la columna clave**, y conserve todas las demás columnas, incluso las que no vaya a cambiar. Puede eliminar las filas que no quiera cambiar.
4. Copie todo de vuelta, `Next`, revise, `Batch Update`.

Usos habituales: nuevos precios de venta para todos los artículos; una cuenta de control para muchos clientes; marcar `Also acts as delivery note` en todas las facturas anteriores.

`Batch Update` no puede añadir registros, porque una fila nueva no tiene clave. Para eso, use `Batch Create`.

### Recodificación por lote

Asigna un mismo valor a un campo en todos los registros que usted seleccione. Uso habitual: mover transacciones de una cuenta a otra cuando fusiona dos cuentas.

### Eliminar en lote

Marque los registros y confirme. No se pueden eliminar los registros protegidos por la [fecha de bloqueo](/accountants/lock-date/) ni los registros de los que dependen otros registros.

Usos habituales: quitar un extracto bancario que se importó dos veces o en la cuenta equivocada, y limpiar registros de muestra. Use primero `Search` para que solo aparezcan las filas que quiere eliminar.

### Ver en lote

Muestra los documentos seleccionados uno tras otro en una sola página. Imprima la página para imprimirlos todos: las facturas de un mes, los recibos de nómina de un período de pago, las notas de entrega del día. Para obtener un único PDF con todos, imprima y elija la impresora «Guardar como PDF» de su computadora.

::: example
Un cliente ha dejado de pagar. En `Sales Invoices`, busque su nombre, elija `Batch View`, marque las facturas vencidas e imprima un juego de copias para enviarlo con su recordatorio.
:::

## Duplicar y Copiar a

En la pantalla de visualización de un documento:

- `Clone` inicia un documento nuevo del mismo tipo con el mismo contenido.
- `Copy to` inicia a partir de él un documento de otro tipo: de cotización a orden, de orden a factura, de factura a nota de crédito, de factura a recibo, de cualquier documento a una transacción recurrente.

Ninguno de los dos guarda nada hasta que usted hace clic en `Create`, así que antes puede cambiar el documento nuevo.

Un duplicado copia todo excepto la referencia. La referencia empieza vacía, o con `Automatic reference` si ese es el valor predeterminado de su formulario, de modo que un duplicado nunca repite el número del original. Revise la fecha antes de guardar.

`Copy to` solo muestra los tipos de documento cuya pestaña está activada. Cuando se copian artículos de un documento de venta a uno de compra, o al revés, revise los precios y las cuentas en el documento nuevo.

Los informes también tienen `Clone`. Copia la configuración del informe, no sus cifras: duplique el informe del período anterior y cambie las fechas.

## Operaciones aritméticas en los campos numéricos

Los campos numéricos de los formularios, como `Qty`, `Unit price` y `Amount`, aceptan un cálculo en lugar de un número. Escriba `3*12.5`, `1200/12` o `(40+25)*2` y Manager usa el resultado. Use `+`, `-`, `*`, `/` y paréntesis, sin signo igual.

Los totales del formulario se actualizan a medida que usted escribe. Si el cálculo no está completo o no es válido, el campo se marca como error hasta que lo corrija. Solo se guarda el resultado: cuando edite el registro más adelante verá el número, no el cálculo.

## Adjuntos

En la pantalla de visualización de un documento, y de registros como clientes, proveedores y artículos de inventario, puede adjuntar archivos: una factura de proveedor escaneada, un contrato firmado, la foto de un comprobante.

- Para añadir uno, haga clic en `New Attachment` en la parte inferior de la pantalla de visualización y elija el archivo, o arrastre el archivo a esa zona.
- Haga clic en el nombre de un adjunto para abrirlo. Quitarlo del registro no afecta al archivo original de su computadora.
- `Attachments`, en la parte superior derecha de la empresa, muestra todos los archivos adjuntos con el registro al que pertenece cada uno. Use `Edit` allí para cambiar el nombre de uno.
- Cuando envía un documento por [correo electrónico](/customize/email/), puede enviar con él sus adjuntos.

Los archivos adjuntos se almacenan aparte del resto de los datos de su empresa. Marque `Attachments` cuando haga una [copia de seguridad](/admin/backup/); de lo contrario, quedan fuera.

## Carpetas

Algunos archivos no pertenecen a ninguna transacción en particular: la declaración de impuestos del año, un contrato de arrendamiento, una póliza de seguro. Una carpeta es un lugar donde adjuntarlos.

Active la pestaña `Folders` con `Customize`, haga clic en `New Folder` y escriba un texto en `Description`, por ejemplo «Documentos fiscales de 2025». Luego abra la carpeta con `View` y adjunte archivos como en cualquier otro registro.

Una carpeta no tiene ningún efecto en sus cuentas. Para registrar más datos sobre cada carpeta, añada un [campo personalizado](/customize/custom-fields/) colocado en las carpetas y muéstrelo como columna.
