---
title: "Historial, actualizaciones y mantenimiento"
navTitle: "Historial y actualizaciones"
description: "Vea quién cambió qué y cuándo, mantenga Manager actualizado y entienda los números de versión."
sourceHash: "0a3f02673854"
---
## Historial

Manager registra todos los cambios hechos en una empresa: cada registro creado, modificado o eliminado.

Abra la empresa y haga clic en `History`, arriba a la derecha. Necesita acceso total a la empresa.

| Columna | Muestra |
|---|---|
| `Timestamp` | Cuándo |
| `User` | Quién. En la edición de escritorio hay un solo usuario |
| `Description` | Qué registro |
| `Action` | Creado, actualizado o eliminado |

Filtre por usuario, por tipo de registro o por acción. Haga clic en `View` en una fila para ver los valores del registro antes y después, con los valores antiguos tachados.

Para ver el historial de un solo registro, abra el registro con `View` y haga clic en el pequeño botón `History` que está en la parte inferior de la pantalla. Responde a la pregunta «¿cuándo se creó esta factura y quién la ha modificado desde entonces?» sin necesidad de buscar.

Enviar un correo electrónico no es un cambio en su contabilidad, así que no aparece en `History`. Los correos enviados tienen su propia lista: véase más abajo.

Usos:

- **Algo cambió y usted no sabe por qué.** Busque el registro en `History` y vea quién lo cambió y cómo era antes.
- **Algo se eliminó.** `History` muestra lo que contenía, para que pueda introducirlo de nuevo.
- **Hay que revertir un cambio.** El botón `Undo`, en la parte inferior de una página del historial, devuelve los cambios que allí se muestran a sus valores anteriores. Si una misma acción cambió varios registros, se revierten juntos. Una operación de deshacer no se puede deshacer a su vez, así que lea antes lo que enumera la página.
- **Revisión.** Un propietario o un contador puede repasar lo que se ha introducido desde la última vez que miró.

::: warning Antes de deshacer
- `Undo` no se limita al último cambio. Puede deshacer cualquier entrada de la lista, en cualquier orden.
- Solo funciona si el registro sigue tal como lo dejó ese cambio. Si el registro se ha vuelto a modificar después, no ocurre nada: deshaga primero el cambio posterior o edite el registro a mano.
- Una entrada que usted deshace desaparece de `History`.
- Los registros se refieren unos a otros. Deshacer la creación de un activo fijo, por ejemplo, afecta a la factura de compra con la que se adquirió. Cuando otros registros dependan del que va a revertir, haga primero una [copia de seguridad](/admin/backup/).
:::

El historial forma parte del archivo de la empresa, así que viaja con las copias de seguridad.

## Correos electrónicos y archivos adjuntos

Junto a `History`:

- `Emails` enumera todos los correos electrónicos enviados desde la empresa, con su estado.
- `Attachments` enumera todos los archivos adjuntos a cualquier registro, en cuanto hay al menos uno.

## Actualizar Manager

Manager se mejora continuamente y salen versiones nuevas con frecuencia. No las necesita todas. Actualice cuando una versión contenga algo que le interese, o cada uno o dos meses para mantenerse al día.

### Números de versión

Un número de versión es una fecha y un número de compilación: `26.5.15.3605` es la versión publicada el 15 de mayo de 2026. La lista de versiones, con lo que cambió en cada una, está en [www.manager.io/releases](https://www.manager.io/releases/).

La versión que está usando se muestra en gris en la parte inferior de todas las pantallas. En la edición de escritorio también está en `Help` → `About`. Indíquela cuando pida ayuda.

### Edición de escritorio

1. Haga una [copia de seguridad](/admin/backup/) de cada empresa.
2. Descargue la versión actual desde [www.manager.io/download](https://www.manager.io/download/).
3. Instálela encima de la anterior. No desinstale nada antes. En macOS, arrastre el nuevo Manager a Aplicaciones y deje que reemplace la copia anterior.

La instalación no toca sus datos. Cada empresa se pone al día automáticamente la primera vez que la abre.

### Edición de servidor

Consulte [Edición de servidor](/admin/server-edition/).

### Edición en la nube

Siempre ejecuta la última versión. No hay nada que hacer.

::: warning No se puede volver atrás
Una vez que una versión más reciente ha abierto una empresa, una versión anterior ya no la abre. Esto importa cuando intervienen dos computadoras: si su contador actualiza y le devuelve su empresa, usted también debe actualizar antes de poder importarla. La edición en la nube está siempre en la última versión, así que actualice su edición de escritorio antes de importar una copia de seguridad obtenida de la nube.

Si alguna vez tiene que volver a una versión anterior, la única manera es restaurar una copia de seguridad hecha antes de la actualización.
:::

## Idioma y apariencia

- El selector de idioma de la barra superior cambia para usted el idioma de las pantallas de Manager. No cambia sus datos ni lo que se imprime con sus propias palabras. Manager está disponible en unos setenta idiomas.
- El interruptor del modo oscuro está al lado.

### Qué traduce y qué no traduce un cambio de idioma

Manager traduce sus propias palabras: los nombres de las pestañas, las etiquetas de los campos, los botones, los títulos de los informes y los nombres de las cuentas incorporadas. No traduce nada de lo que usted escribió: las cuentas y los grupos que creó, los nombres de los artículos, las descripciones, los nombres de los campos personalizados, los pies de página.

Las etiquetas incorporadas de los documentos impresos siguen el idioma en el que usted esté trabajando en ese momento. Para emitir una factura en francés para un cliente, cambie a francés, abra la factura e imprímala o envíela por correo electrónico, y después vuelva a su idioma.

Si trabaja en dos idiomas:

- Ponga nombre a sus propias cuentas en ambos, por ejemplo «Donaciones | Donations». Las cuentas incorporadas se traducen por usted.
- Escriba las descripciones, las condiciones de pago y los pies de página en el idioma de la persona que va a leer el documento.
- Cambie de un idioma a otro y revise sus documentos en cada uno antes de enviar ninguno.

Con el árabe, el divehi, el hebreo, el kurdo, el pastún, el persa o el urdu, toda la pantalla, y también sus documentos, se disponen de derecha a izquierda.

## Recuperar espacio en disco

En la pantalla `Businesses`, cada empresa muestra el tamaño de su archivo. Haga clic en el tamaño para llegar a `Vacuum`, que reconstruye el archivo y libera el espacio que dejaron los registros eliminados. Rara vez hace falta.

## Fecha de bloqueo

Para impedir que se modifiquen los períodos ya terminados, consulte [Fecha de bloqueo](/accountants/lock-date/).
