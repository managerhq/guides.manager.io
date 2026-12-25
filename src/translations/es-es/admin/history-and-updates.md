---
title: "Historial, actualizaciones y mantenimiento"
navTitle: "Historial y actualizaciones"
description: "Consulta quién cambió qué y cuándo, mantén Manager al día y entiende los números de versión."
sourceHash: "0a3f02673854"
---
## Historial

Manager registra todos los cambios que se hacen en una empresa: cada registro creado, modificado o eliminado.

Abre la empresa y haz clic en `History`, arriba a la derecha. Necesitas acceso total a la empresa.

| Columna | Muestra |
|---|---|
| `Timestamp` | Cuándo |
| `User` | Quién. En la edición de escritorio hay un solo usuario |
| `Description` | Qué registro |
| `Action` | Creado, actualizado o eliminado |

Filtra por usuario, por tipo de registro o por acción. Haz clic en `View` en una fila para ver los valores del registro antes y después, con los valores antiguos tachados.

Para ver el historial de un solo registro, abre el registro con `View` y haz clic en el pequeño botón `History` de la parte inferior de la pantalla. Responde a la pregunta «¿cuándo se creó esta factura y quién la ha cambiado desde entonces?» sin tener que buscar.

Enviar un correo electrónico no es un cambio en tu contabilidad, así que no aparece en `History`. Los correos enviados tienen su propia lista: mira más abajo.

Usos:

- **Algo ha cambiado y no sabes por qué.** Busca el registro en `History` y verás quién lo cambió y cómo era antes.
- **Se ha eliminado algo.** `History` muestra lo que contenía, para que puedas volver a introducirlo.
- **Hay que revertir un cambio.** El botón `Undo`, en la parte inferior de una página del historial, devuelve los cambios que allí se muestran a sus valores anteriores. Si una acción cambió varios registros, se revierten juntos. La propia acción de deshacer no se puede deshacer, así que lee antes lo que enumera la página.
- **Revisión.** Un propietario o un contable puede repasar lo que se ha introducido desde la última vez que miró.

::: warning Antes de deshacer
- `Undo` no se limita al último cambio. Puedes deshacer cualquier entrada de la lista, en cualquier orden.
- Solo funciona si el registro sigue tal como lo dejó ese cambio. Si el registro se ha vuelto a cambiar después, no ocurre nada: deshaz primero el cambio posterior o edita el registro a mano.
- Una entrada que deshaces desaparece de `History`.
- Los registros se refieren unos a otros. Deshacer la creación de un inmovilizado material, por ejemplo, afecta a la factura de compra con la que se adquirió. Cuando otros registros dependan del que vas a revertir, haz antes una [copia de seguridad](/admin/backup/).
:::

El historial forma parte del archivo de la empresa, así que viaja con las copias de seguridad.

## Correos electrónicos y adjuntos

Junto a `History`:

- `Emails` enumera todos los correos enviados desde la empresa, con su estado.
- `Attachments` enumera todos los archivos adjuntos a cualquier registro, en cuanto haya al menos uno.

## Actualizar Manager

Manager se mejora continuamente y salen versiones nuevas a menudo. No las necesitas todas. Actualiza cuando una versión contenga algo que te interese, o cada mes o dos para mantenerte al día.

### Números de versión

Un número de versión es una fecha y un número de compilación: `26.5.15.3605` es la versión publicada el 15 de mayo de 2026. La lista de versiones, con lo que ha cambiado en cada una, está en [www.manager.io/releases](https://www.manager.io/releases/).

La versión que estás usando se muestra en gris en la parte inferior de todas las pantallas. En la edición de escritorio está también en `Help` → `About`. Indícala cuando pidas ayuda.

### Edición de escritorio

1. Haz una [copia de seguridad](/admin/backup/) de cada empresa.
2. Descarga la versión actual desde [www.manager.io/download](https://www.manager.io/download/).
3. Instálala encima de la antigua. No desinstales nada antes. En macOS, arrastra el nuevo Manager a Aplicaciones y deja que sustituya a la copia antigua.

La instalación no toca tus datos. Cada empresa se pone al día automáticamente la primera vez que la abres.

### Edición de servidor

Consulta [Edición de servidor](/admin/server-edition/).

### Edición en la nube

Siempre ejecuta la última versión. No hay nada que hacer.

::: warning No se puede volver atrás
Una vez que una versión más reciente ha abierto una empresa, una versión anterior ya no la abrirá. Esto importa cuando intervienen dos ordenadores: si tu contable actualiza y te devuelve tu empresa, tú también tienes que actualizar antes de poder importarla. La edición en la nube está siempre en la última versión, así que actualiza tu edición de escritorio antes de importar una copia de seguridad procedente de la nube.

Si alguna vez tienes que volver a una versión anterior, la única forma es restaurar una copia de seguridad hecha antes de la actualización.
:::

## Idioma y apariencia

- El selector de idioma de la barra superior cambia el idioma de las pantallas de Manager para ti. No cambia tus datos ni lo que se imprime con tus propias palabras. Manager está disponible en unos setenta idiomas.
- El interruptor del modo oscuro está al lado.

### Qué traduce un cambio de idioma y qué no

Manager traduce sus propias palabras: los nombres de las pestañas, las etiquetas de los campos, los botones, los títulos de los informes y los nombres de las cuentas integradas. No traduce nada de lo que has escrito tú: las cuentas y los grupos que has creado, los nombres de los artículos, las descripciones, los nombres de los campos personalizados, los pies de página.

Las etiquetas integradas de los documentos impresos siguen el idioma en el que estés trabajando en ese momento. Para emitir una factura en francés para un cliente, cambia a francés, abre la factura e imprímela o envíala por correo electrónico, y después vuelve a cambiar.

Si trabajas en dos idiomas:

- Pon nombre a tus propias cuentas en los dos, por ejemplo «Donaciones | Donations». Las cuentas integradas se traducen solas.
- Escribe las descripciones, las condiciones de pago y los pies de página en el idioma de la persona que va a leer el documento.
- Cambia de un idioma a otro y mira tus documentos en cada uno antes de enviar ninguno.

Con el árabe, el divehi, el hebreo, el kurdo, el pastún, el persa o el urdu, toda la pantalla, y también tus documentos, van de derecha a izquierda.

## Recuperar espacio en disco

En la pantalla `Businesses`, cada empresa muestra el tamaño de su archivo. Haz clic en el tamaño para llegar a la función `Vacuum`, que reconstruye el archivo y libera el espacio que han dejado los registros eliminados. Rara vez hace falta.

## Fecha de bloqueo

Para impedir que se modifiquen los periodos ya cerrados, consulta [Fecha de bloqueo](/accountants/lock-date/).
