---
title: "Oriéntate en el programa"
description: "Las partes de la pantalla y los botones que funcionan igual en todas las pestañas."
sourceHash: "026399421cb0"
---
Manager tiene el mismo aspecto en todas las pantallas. En cuanto sabes cómo funciona una pestaña, sabes cómo funcionan todas.

## La pantalla Empresas

Es la primera pantalla. En ella aparecen tus empresas. Haz clic en un nombre para abrir una.

En la parte superior:

| Elemento | Para qué sirve |
|---|---|
| `Businesses` | Volver a la lista de empresas |
| `Users` | Las personas que pueden iniciar sesión (ediciones de servidor y en la nube) |
| `Extensions` | Complementos, entre ellos las configuraciones de impuestos de cada país |
| `Support` | Dónde conseguir ayuda |

La barra superior tiene además un selector de idioma y un interruptor del tema oscuro. En las ediciones de servidor y en la nube muestra tu nombre y `Logout`.

## Dentro de una empresa

| Parte de la pantalla | Qué contiene |
|---|---|
| Arriba a la izquierda | El nombre de la empresa, con `Rename` |
| Arriba a la derecha | `Backup`, `History`, `Emails` y, cuando ya tienes alguno, `Attachments` |
| Lado izquierdo | Las pestañas. El número que hay junto a una pestaña indica cuántos registros contiene |
| Debajo de las pestañas | `Customize`, que activa y desactiva pestañas |
| Lado derecho | La pestaña en la que estás trabajando |
| Parte inferior de cada pantalla | La versión de Manager que estás usando, en gris |

En la línea que hay encima de la pestaña en la que trabajas hay dos iconos pequeños:

| Icono | Qué hace |
|---|---|
| Tres barras | Reduce las pestañas de la izquierda a iconos, para dejar más sitio en una pantalla pequeña. Pasa el puntero por un icono para ver el nombre de la pestaña. Vuelve a hacer clic en las barras para recuperar los nombres |
| Máscara | Difumina las cifras de `Summary` (el resumen) y de las listas, para cuando alguien puede ver tu pantalla: un cliente en el mostrador, una visita en tu mesa. Un aviso dice `Obscure mode is on. Financial figures are concealed.` Pasa el puntero por una cifra para leer solo esa. Los formularios, las vistas y los informes no se difuminan |

Las dos opciones las recuerda tu navegador; no se guardan en la empresa.

## Una pestaña es una lista

Haz clic en una pestaña como `Customers` y aparece una lista. Todas las listas funcionan igual.

| Control | Dónde | Qué hace |
|---|---|---|
| `New Customer`, `New Receipt`, … | Arriba a la derecha, en azul | Abre un formulario vacío para añadir un registro |
| `Search` | Arriba a la derecha | Oculta las filas que no contienen lo que escribes |
| `Edit` | Al principio de cada fila | Abre el formulario para modificar el registro |
| `View` | Al principio de cada fila | Muestra el documento terminado, listo para imprimirlo o enviarlo por correo electrónico |
| Encabezados de columna | Parte superior de la lista | Haz clic para ordenar |
| Cifras en azul | Dentro de la lista | Haz clic para ver de qué se componen |
| `Edit columns` | Abajo a la derecha | Elige qué columnas muestra la lista y en qué orden |
| `Form Defaults` | Abajo a la derecha | Define los valores con los que deben empezar los registros nuevos |
| `Batch Operations` | Abajo a la derecha | Crea, modifica o elimina muchos registros a la vez |
| `Copy to clipboard` | Abajo a la derecha | Copia la lista para pegarla en una hoja de cálculo |

Los cuatro últimos se explican en [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

## Un formulario crea o modifica un registro

Los formularios tienen campos de arriba abajo y botones en la parte inferior.

| Botón | Qué hace |
|---|---|
| `Create` | Guarda un registro nuevo |
| `Create & add another` | Lo guarda y abre un formulario vacío para el siguiente |
| `Update` | Guarda los cambios en un registro existente |
| `Delete` | Elimina el registro. Antes, Manager pregunta `Are you sure?` |

Lo que conviene saber de los formularios:

- **Las casillas muestran más campos.** Muchas funciones opcionales son una casilla. Márcala y aparecen los campos de esa función. Si no encuentras un campo que se describe en una guía, busca una casilla con ese nombre.
- **Los campos aparecen solo cuando se pueden usar.** `Tax Code` se muestra solo después de crear un código de impuesto. `Currency` se muestra solo después de añadir una moneda extranjera. `Division` se muestra solo después de crear una división.
- **Líneas.** Los documentos como las facturas tienen líneas. Haz clic en `Add line` para añadir otra.
- **No puedes eliminar algo que está en uso.** Si intentas eliminar un cliente que tiene facturas, Manager se niega y te muestra la lista de las facturas.

## Una vista muestra el documento terminado

Haz clic en `View` en una fila para ver el documento tal como lo vería tu cliente. Los botones de la parte superior:

| Botón | Qué hace |
|---|---|
| `Edit` | Vuelve al formulario |
| `Clone` | Empieza un documento nuevo del mismo tipo con el mismo contenido |
| `Copy to` | Empieza un documento de otro tipo a partir de este. Por ejemplo, un presupuesto se convierte en un pedido de venta y después en una factura de venta |
| `Print` | Lo imprime |
| `PDF` | Lo descarga como archivo PDF |
| `Email` | Lo envía por correo electrónico como PDF. Se muestra después de configurar el [correo electrónico](/customize/email/) |

Manager mantiene el documento tan sencillo como lo que has introducido. Una columna que ninguna línea usa se omite: una factura cuyas líneas no tienen `Qty` se imprime sin las columnas de cantidad y de precio unitario.

Puedes adjuntar archivos, como la factura escaneada de un proveedor, a cualquier registro desde su pantalla de vista. El pequeño botón `History`, en la parte inferior de una vista, muestra todos los cambios hechos en ese registro. Consulta [Historial](/admin/history-and-updates/).

## Los números en azul son enlaces

En Manager se puede hacer clic en casi todos los totales. En la pestaña `Summary`, haz clic en un saldo para ver las transacciones que lo forman. En la pestaña `Customers`, haz clic en la cifra de `Accounts receivable` de un cliente para ver sus facturas y sus pagos. A esto se le llama ir al detalle, y es la forma más rápida de responder a la pregunta «¿de dónde sale este número?».

## Configuración

La pestaña `Settings` es un conjunto de recuadros en orden alfabético. Los que ya usas están arriba. Los que todavía no has usado aparecen atenuados, debajo de una línea. Algunos recuadros aparecen solo después de activar la pestaña a la que pertenecen: `Inventory Kits`, por ejemplo, necesita la pestaña `Inventory Items`. La lista completa está en [Todos los ajustes](/reference/settings/).

## Conseguir ayuda

- Busca en estas guías con el cuadro que hay en la parte superior de esta página.
- Pregunta en el [foro](https://forum.manager.io).
