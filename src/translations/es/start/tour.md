---
title: "Oriéntese en el programa"
description: "Las partes de la pantalla y los botones que funcionan igual en todas las pestañas."
sourceHash: "026399421cb0"
---
Manager tiene el mismo aspecto en todas las pantallas. Cuando sabe cómo funciona una pestaña, sabe cómo funcionan todas.

## La pantalla Empresas

Es la primera pantalla. Muestra la lista de sus empresas. Haga clic en un nombre para abrir una.

En la parte superior:

| Elemento | Para qué sirve |
|---|---|
| `Businesses` | Volver a la lista de empresas |
| `Users` | Las personas que pueden iniciar sesión (ediciones de servidor y en la nube) |
| `Extensions` | Complementos, entre ellos las configuraciones de impuestos de cada país |
| `Support` | Dónde obtener ayuda |

La barra superior tiene además un selector de idioma y un interruptor de modo oscuro. En las ediciones de servidor y en la nube muestra su nombre y `Logout`.

## Dentro de una empresa

| Parte de la pantalla | Qué contiene |
|---|---|
| Arriba a la izquierda | El nombre de la empresa, con `Rename` |
| Arriba a la derecha | `Backup`, `History`, `Emails` y, cuando ya tenga alguno, `Attachments` |
| Lado izquierdo | Las pestañas. El número junto a una pestaña indica cuántos registros contiene |
| Debajo de las pestañas | `Customize`, que activa y desactiva pestañas |
| Lado derecho | La pestaña en la que está trabajando |
| Parte inferior de cada pantalla | La versión de Manager que está usando, en gris |

En la línea situada encima de la pestaña en la que está trabajando hay dos iconos pequeños:

| Icono | Qué hace |
|---|---|
| Tres barras | Reduce las pestañas de la izquierda a iconos, para dejar más espacio en una pantalla pequeña. Sitúe el puntero sobre un icono para ver el nombre de la pestaña. Haga clic otra vez en las barras para recuperar los nombres |
| Máscara | Difumina las cifras de `Summary` y de las listas, para cuando alguien puede ver su pantalla: un cliente en el mostrador, una visita en su escritorio. Un aviso dice `Obscure mode is on. Financial figures are concealed.` Sitúe el puntero sobre una cifra para leer solo esa. Los formularios, las vistas y los informes no se difuminan |

Las dos opciones las recuerda su navegador; no se guardan en la empresa.

## Una pestaña es una lista

Haga clic en una pestaña, por ejemplo `Customers`, y obtendrá una lista. Todas las listas funcionan igual.

| Control | Dónde | Qué hace |
|---|---|---|
| `New Customer`, `New Receipt`, … | Arriba a la derecha, en azul | Abre un formulario vacío para añadir un registro |
| `Search` | Arriba a la derecha | Oculta las filas que no contienen lo que usted escribe |
| `Edit` | Al principio de cada fila | Abre el formulario para modificar el registro |
| `View` | Al principio de cada fila | Muestra el documento terminado, listo para imprimir o enviar por correo electrónico |
| Encabezados de columna | Parte superior de la lista | Haga clic para ordenar |
| Cifras en azul | Dentro de la lista | Haga clic para ver de qué se componen |
| `Edit columns` | Abajo a la derecha | Elija qué columnas muestra la lista y en qué orden |
| `Form Defaults` | Abajo a la derecha | Defina los valores con los que deben empezar los registros nuevos |
| `Batch Operations` | Abajo a la derecha | Cree, modifique o elimine muchos registros a la vez |
| `Copy to clipboard` | Abajo a la derecha | Copie la lista para pegarla en una hoja de cálculo |

Los cuatro últimos se explican en [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

## Un formulario crea o modifica un registro

Los formularios tienen campos de arriba abajo y botones en la parte inferior.

| Botón | Qué hace |
|---|---|
| `Create` | Guarda un registro nuevo |
| `Create & add another` | Lo guarda y abre un formulario vacío para el siguiente |
| `Update` | Guarda los cambios de un registro existente |
| `Delete` | Elimina el registro. Antes, Manager pregunta `Are you sure?` |

Lo que conviene saber sobre los formularios:

- **Las casillas de verificación muestran más campos.** Muchas funciones opcionales son una casilla. Márquela y aparecerán los campos de esa función. Si no encuentra un campo descrito en una guía, busque una casilla con ese nombre.
- **Los campos aparecen solo cuando se pueden usar.** `Tax Code` se muestra solo después de crear un código de impuesto. `Currency` se muestra solo después de añadir una moneda extranjera. `Division` se muestra solo después de crear una división.
- **Líneas.** Los documentos como las facturas tienen líneas. Haga clic en `Add line` para añadir otra.
- **No se puede eliminar algo que está en uso.** Si intenta eliminar un cliente que tiene facturas, Manager se niega y muestra la lista de las facturas.

## Una vista muestra el documento terminado

Haga clic en `View` en una fila para ver el documento tal como lo vería su cliente. Los botones de la parte superior:

| Botón | Qué hace |
|---|---|
| `Edit` | Vuelve al formulario |
| `Clone` | Inicia un documento nuevo del mismo tipo con el mismo contenido |
| `Copy to` | Inicia un documento de otro tipo a partir de este. Por ejemplo, una cotización de ventas pasa a ser una orden de venta y luego una factura de venta |
| `Print` | Lo imprime |
| `PDF` | Lo descarga como archivo PDF |
| `Email` | Lo envía por correo electrónico como PDF. Aparece después de configurar el [correo electrónico](/customize/email/) |

Manager mantiene el documento tan sencillo como lo que usted introdujo. Una columna que ninguna línea usa se omite: una factura cuyas líneas no tienen `Qty` se imprime sin las columnas de cantidad y precio unitario.

Desde la pantalla de vista de cualquier registro puede adjuntarle archivos, por ejemplo la factura escaneada de un proveedor. El pequeño botón `History`, en la parte inferior de una vista, muestra todos los cambios hechos en ese registro. Consulte [Historial](/admin/history-and-updates/).

## Los números en azul son enlaces

En Manager se puede hacer clic en casi cualquier total. En la pestaña `Summary`, haga clic en un saldo para ver las transacciones que lo componen. En la pestaña `Customers`, haga clic en la cifra de `Accounts receivable` de un cliente para ver sus facturas y pagos. A esto se le llama profundizar en el detalle, y es la forma más rápida de responder a la pregunta «¿de dónde sale este número?».

## Configuración

La pestaña `Settings` es un conjunto de mosaicos en orden alfabético. Los que ya usa están arriba. Los que todavía no ha usado aparecen atenuados, debajo de una línea. Algunos mosaicos aparecen solo después de activar la pestaña a la que pertenecen: `Inventory Kits`, por ejemplo, necesita la pestaña `Inventory Items`. La lista completa está en [Todas las configuraciones](/reference/settings/).

## Obtener ayuda

- Busque en estas guías con el cuadro situado en la parte superior de esta página.
- Pregunte en el [foro](https://forum.manager.io).
