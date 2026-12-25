---
title: "Listas y herramientas en lote"
description: "Elige columnas, define valores predeterminados para los registros nuevos, exporta a una hoja de cálculo y crea, cambia o elimina muchos registros a la vez."
sourceHash: "38eaa623057d"
---
Cuatro pequeños botones situados abajo a la derecha de cada lista dan mucho de sí: `Edit columns`, `Form Defaults`, `Batch Operations` y `Copy to clipboard`.

## Editar columnas

Cada lista puede mostrar muchas más columnas de las que muestra al principio.

1. Haz clic en `Edit columns`.
2. Marca las columnas que quieras mostrar. Arrástralas para cambiar su orden.
3. Haz clic en `Update`.

Los campos personalizados se ofrecen como columnas. También una columna `Timestamp`, que muestra cuándo se modificó cada registro por última vez.

La selección se guarda para esa pestaña.

## Buscar

El cuadro `Search` oculta las filas que no contienen lo que escribes. Busca en el texto de todas las columnas mostradas: nombres, referencias, descripciones, importes. Una línea debajo de la lista te indica cuántas filas están ocultas, con un enlace para borrar la búsqueda.

Cómo busca:

- Escribe varias palabras para acotar el resultado. Una fila debe contenerlas todas, en cualquier orden: tanto «bob ware» como «ware bob» encuentran «Bob's Hardware».
- Las partes de palabras también coinciden, y no se distingue entre mayúsculas y minúsculas.
- Los números y las fechas se comparan como texto. «55» encuentra la factura 55, y también un saldo de 1,550.00.
- Las comillas no tienen ningún significado especial. No las pongas.
- Se busca en toda la lista, no solo en la página en la que estás.
- Solo se busca en las columnas mostradas. Para buscar por otro dato, añade antes su columna con `Edit columns`.
- Los totales de las columnas, al pie, pasan a ser el total de las filas encontradas.

::: example
Un cliente pregunta por algo que compró a principios de 2015. En `Sales Invoices`, busca su nombre y «2015» a la vez para ver solo esas facturas.
:::

## Ordenar

Haz clic en el encabezado de una columna para ordenar la lista por esa columna. Haz clic otra vez para invertir el orden.

La ordenación y la búsqueda funcionan juntas: ordena primero y busca después, o al revés, y ambas siguen aplicadas. `Copy to clipboard` y las operaciones por lotes usan la lista tal como la has acotado.

## Pasar de un registro a otro

Cuando abres un registro con `View` desde una lista, unas flechas situadas arriba a la derecha de la pantalla de vista te llevan al primer registro de esa lista, al anterior, al siguiente y al último, sin volver a ella. Entre las flechas ves dónde estás, por ejemplo 5 / 51.

Las flechas siguen la lista tal como estaba cuando saliste de ella, incluidos la búsqueda y el orden. Busca un cliente en `Sales Invoices`, abre la primera factura y recorre solo las facturas de ese cliente.

Para filtros más precisos, usa una [consulta avanzada](/reports/custom-reports/).

## Valores de formulario predeterminados

`Form Defaults` define con qué empieza un registro nuevo en esa pestaña. Haz clic en el botón, rellena el formulario tal como debe verse un registro nuevo y haz clic en `Update`. `Reset` borra los valores predeterminados.

Los valores predeterminados más útiles:

| Pestaña | Valor predeterminado |
|---|---|
| `Sales Invoices` | `Automatic reference` marcada; tu plazo habitual en `Due date`; un pie de página con los datos de pago; `Also acts as delivery note` si no usas albaranes de entrega |
| `Purchase Invoices` | `Also acts as goods receipt` si no usas entradas de materiales |
| `Sales Quotes` | `Automatic reference`; los días de `Valid for` |
| `Receipts`, `Payments` | Tu cuenta bancaria principal |
| Cualquier documento | Un `Custom theme`; valores para los campos personalizados |

Los valores predeterminados solo afectan a los registros nuevos. Para cambiar los existentes, usa `Batch Update`.

Cosas que conviene saber:

- `Form Defaults` está tanto en las listas de registros como en las de documentos: `Customers`, `Suppliers`, `Inventory Items`, etc.
- Una fecha no puede ser un valor predeterminado. Los registros nuevos empiezan con la fecha de hoy.
- `Clone` y `Copy to` trasladan el contenido del documento original, que ocupa entonces el lugar de los valores predeterminados.

### Números de referencia

El campo `Reference` de un documento admite cualquier texto: tu propio número, un número de cheque, el número de factura del proveedor. Si en su lugar marcas `Automatic reference`, Manager pone el número cuando haces clic en `Create`.

El número automático es una unidad mayor que el número más alto ya usado en esa clase de documento. Para encontrar el más alto, Manager solo mira los dígitos de cada referencia existente e ignora las letras y los signos de puntuación.

::: warning Los prefijos y los números automáticos no combinan bien
Si tu última factura se introdujo como «INV2018-45», Manager la lee como 201845, y el siguiente número automático es 201846. Usa números sin más en cualquier clase de documento que numeres automáticamente.
:::

Cada clase de documento tiene su propia secuencia. Puedes numerar automáticamente las facturas de venta y seguir escribiendo en las facturas de compra los números de los propios proveedores.

Para empezar una secuencia en un número concreto, escribe ese número en el primer documento y marca `Automatic reference` a partir del segundo.

## Copiar al portapapeles

`Copy to clipboard` copia la lista tal como se muestra, con tus columnas, tu búsqueda y tu ordenación, para que puedas pegarla en una hoja de cálculo. Así es como se exporta desde Manager. Funciona en todas las listas y en todos los informes.

## Operaciones por lotes

El desplegable `Batch Operations` ofrece:

| Operación | Qué hace |
|---|---|
| `Batch Create` | Crea muchos registros a partir de filas de una hoja de cálculo |
| `Batch Update` | Cambia muchos registros existentes a partir de filas de una hoja de cálculo |
| `Batch Recode` | Cambia un campo al mismo valor en muchos registros. Para pasar líneas de cobros y pagos a otra cuenta, consulta `Find & recode` en [Cobros y pagos](/banking/receipts-and-payments/) |
| `Batch Delete` | Elimina los registros que marques |
| `Batch View` | Muestra muchos documentos en una sola página, para imprimirlos |

::: warning Haz antes una copia de seguridad
Las operaciones por lotes cambian muchas cosas de una vez y no hay una forma única de deshacerlas. Haz una [copia de seguridad](/admin/backup/) antes de un lote grande.
:::

### Crear en lote

Úsalo para importar clientes, proveedores, artículos de existencias, facturas iniciales o cualquier otra cosa que tengas en una hoja de cálculo.

1. En la pestaña, elige `Batch Operations` → `Batch Create`.
2. Haz clic en `Copy to clipboard`. Esto copia los **encabezados de columna** que Manager espera.
3. Pega en una hoja de cálculo. Obtienes un encabezado por cada campo.
4. Rellena una fila por registro. Deja vacías las columnas que no necesites.
5. Selecciona los encabezados y tus filas, cópialos y pégalos en el cuadro de Manager.
6. Haz clic en `Next`. Manager muestra lo que ha entendido.
7. Revísalo y haz clic en `Batch Create`.

Consejos:

- Cuando una columna se refiere a otro registro, como el cliente de una factura, puedes escribir el **nombre o el código** del registro.
- ¿No tienes claro qué espera una columna? Crea un registro a mano con todo rellenado, abre después `Batch Update` y cópialo. Esa fila es tu modelo.
- Deja la fila de encabezados exactamente como te la dio Manager.
- Prueba primero con tres filas.
- Las fechas y los números deben ir en el formato definido en `Settings` → `Date & Number Format`.

### Actualizar en lote

El mismo viaje de ida y vuelta, pero partiendo de datos existentes.

1. Elige `Batch Update`. Si solo quieres algunos registros, acota antes la lista con `Search` o con una consulta avanzada.
2. `Copy to clipboard` copia los registros con todos sus campos, incluida una columna clave que identifica cada registro.
3. Pega en una hoja de cálculo y cambia lo que necesites. **No cambies ni borres la columna clave**, y conserva todas las demás columnas, incluso las que no vayas a cambiar. Puedes borrar las filas que no quieras cambiar.
4. Copia todo de vuelta, `Next`, revisa, `Batch Update`.

Usos típicos: nuevos precios de venta para todos los artículos; una cuenta de control para muchos clientes; marcar `Also acts as delivery note` en todas las facturas pasadas.

`Batch Update` no puede añadir registros, porque una fila nueva no tiene clave. Para eso, usa `Batch Create`.

### Recode por lotes

Pone un campo a un mismo valor en todos los registros que selecciones. Uso típico: pasar transacciones de una cuenta a otra cuando fusionas dos cuentas.

### Eliminar en lote

Marca los registros y confirma. Los registros protegidos por la [fecha de bloqueo](/accountants/lock-date/) y aquellos de los que dependen otros registros no se pueden eliminar.

Usos típicos: quitar un extracto bancario que se importó dos veces o en la cuenta equivocada, y limpiar los registros de ejemplo. Usa antes `Search` para que solo aparezcan las filas que quieres eliminar.

### Vista de lotes

Muestra los documentos seleccionados uno tras otro en una sola página. Imprime la página para imprimirlos todos: las facturas de un mes, los recibos de nómina de un pago de nóminas, los albaranes de entrega del día. Para obtener un único PDF con todo, imprime y elige la impresora «Guardar como PDF» de tu ordenador.

::: example
Un cliente ha dejado de pagar. En `Sales Invoices`, busca su nombre, elige `Batch View`, marca las facturas vencidas e imprime un juego de copias para enviarlo con tu recordatorio.
:::

## Duplicar y Copiar a

En la pantalla de vista de un documento:

- `Clone` inicia un documento nuevo de la misma clase con el mismo contenido.
- `Copy to` inicia a partir de él un documento de otra clase: de presupuesto a pedido, de pedido a factura, de factura a nota de crédito, de factura a cobro, de cualquier documento a una transacción recurrente.

Ninguno de los dos guarda nada hasta que haces clic en `Create`, así que puedes cambiar antes el documento nuevo.

Un duplicado copia todo salvo la referencia. La referencia empieza vacía, o como `Automatic reference` si ese es tu valor predeterminado del formulario, de modo que un duplicado nunca repite el número del original. Revisa la fecha antes de guardar.

`Copy to` solo muestra las clases de documento cuya pestaña está activada. Cuando se copian artículos de un documento de venta a uno de compra, o al revés, revisa los precios y las cuentas en el documento nuevo.

Los informes también tienen `Clone`. Copia la configuración del informe, no sus cifras: duplica el informe del periodo anterior y cambia las fechas.

## Operaciones aritméticas en los campos numéricos

Los campos numéricos de los formularios, como `Qty`, `Unit price` y `Amount`, aceptan un cálculo en lugar de un número. Escribe `3*12.5`, `1200/12` o `(40+25)*2` y Manager usa el resultado. Usa `+`, `-`, `*`, `/` y paréntesis, sin signo igual.

Los totales del formulario se actualizan mientras escribes. Si el cálculo está incompleto o no es válido, el campo queda marcado como erróneo hasta que lo corrijas. Solo se guarda el resultado: cuando editas el registro más adelante ves el número, no el cálculo.

## Adjuntos

En la pantalla de vista de un documento, y de registros como clientes, proveedores y artículos de existencias, puedes adjuntar archivos: una factura escaneada, un contrato firmado, la foto de un tique.

- Para añadir uno, haz clic en `New Attachment` al pie de la pantalla de vista y elige el archivo, o arrastra el archivo a esa zona.
- Haz clic en el nombre de un adjunto para abrirlo. Quitarlo del registro no afecta al archivo original de tu ordenador.
- `Attachments`, arriba a la derecha de la empresa, muestra todos los archivos adjuntos con el registro al que pertenece cada uno. Usa ahí `Edit` para cambiar el nombre de uno.
- Cuando envías un documento por [correo electrónico](/customize/email/), puedes enviar con él sus adjuntos.

Los archivos adjuntos se guardan aparte del resto de los datos de tu empresa. Marca `Attachments` cuando hagas una [copia de seguridad](/admin/backup/); si no, quedan fuera.

## Carpetas

Algunos archivos no pertenecen a ninguna transacción concreta: la declaración de impuestos del año, un contrato de arrendamiento, una póliza de seguro. Una carpeta es un lugar donde adjuntarlos.

Activa la pestaña `Folders` con `Customize`, haz clic en `New Folder` y dale una `Description`, como «Documentos fiscales de 2025». Después abre la carpeta con `View` y adjunta archivos como en cualquier otro registro.

Una carpeta no tiene ningún efecto en tus cuentas. Para registrar más datos de cada carpeta, añade un [campo personalizado](/customize/custom-fields/) colocado en las carpetas y muéstralo como columna.
