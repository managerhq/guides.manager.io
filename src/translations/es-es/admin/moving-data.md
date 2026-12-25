---
title: "Trasladar una empresa y dónde se guardan tus datos"
navTitle: "Trasladar una empresa"
description: "Dónde guarda Manager tus datos, cómo trasladar una empresa a otro ordenador o a otra edición y cómo compartirla con tu contable."
sourceHash: "5a6219c20207"
---
## Dónde están tus datos

Cada empresa es un archivo con la extensión `.manager`, que lleva el nombre de la empresa. Todas las ediciones usan el mismo formato.

En las ediciones de escritorio y de servidor, los archivos están en una **carpeta de datos**. De forma predeterminada es una carpeta llamada `Manager.io` dentro de tu carpeta Documentos.

| Dentro de la carpeta de datos | Contiene |
|---|---|
| ``Businesses`` | Un archivo `.manager` por empresa |
| ``Blobs``, ``Packs`` | El contenido de los adjuntos |
| ``Trash`` | Las empresas que has eliminado |
| ``Users`` | Las cuentas de usuario (edición de servidor) |

La pantalla `Businesses` muestra los archivos `.manager` que encuentra en la carpeta ``Businesses`` cada vez que se abre. En el propio programa no se guarda nada de tu contabilidad.

Las instalaciones procedentes de versiones anteriores pueden tener sus datos en la carpeta de datos de aplicaciones de tu sistema. Manager sigue usando esa carpeta si encuentra allí tus empresas.

### Cambiar la carpeta de datos (escritorio)

Usa el menú: `File` → `Change Data Folder...`. Elige la carpeta y reinicia Manager. `File` → `Reset Data Folder` vuelve a la carpeta predeterminada.

Cambiar la carpeta no traslada tus archivos. Copia tú mismo el contenido de la carpeta antigua a la nueva, con Manager cerrado.

Motivos para cambiarla: poner tus datos en otra unidad o dentro de una carpeta sincronizada por un servicio de almacenamiento en la nube.

::: warning Un solo ordenador a la vez
Sincronizar la carpeta de datos te da una copia en otro lugar. No convierte Manager en multiusuario. Nunca abras la misma empresa en dos ordenadores a la vez: acabarás con copias en conflicto. Para que varias personas trabajen al mismo tiempo, usa la edición de servidor o la edición en la nube.
:::

## Trasladar una empresa a otro ordenador

1. En el ordenador antiguo: abre la empresa, haz clic en `Backup`, marca `Attachments` si los usas y guarda el archivo.
2. Lleva el archivo al ordenador nuevo.
3. En el ordenador nuevo: instala Manager, después ve a `Add Business` → `Import Business` y elige el archivo.

Funciona entre Windows, macOS y Linux.

El Manager del ordenador nuevo debe ser de la misma versión o de una más reciente. En caso de duda, instala antes allí la última versión.

## Trasladar entre ediciones

Los mismos dos pasos trasladan una empresa entre las ediciones de escritorio, de servidor y en la nube, en cualquier dirección:

1. `Backup` donde está ahora la empresa.
2. `Add Business` → `Import Business` donde debe ir.

| De → a | Notas |
|---|---|
| Escritorio → Nube o Servidor | Después añade usuarios para tu equipo. Deja de usar la copia de escritorio, o elimínala, para que nadie introduzca datos en el lugar equivocado |
| Nube o Servidor → Escritorio | Las cuentas de usuario no forman parte del archivo de una empresa, y la edición de escritorio no tiene inicio de sesión |
| Servidor → Nube, o de un servidor → a otro | Las cuentas de usuario no viajan: vuelve a crearlas. Los permisos establecidos para cada nombre de usuario se guardan en la empresa, así que vuelven a aplicarse en cuanto se asigna la empresa a un usuario con el mismo nombre de usuario |

## Trabajar con tu contable

| Situación | Cómo |
|---|---|
| Los dos usáis la edición de escritorio | Envía una copia de seguridad. Tu contable la importa, trabaja y te devuelve una copia de seguridad, que tú importas. **Solo uno de los dos puede introducir datos durante ese tiempo**, porque las dos copias no se pueden combinar |
| Usas la nube o el servidor | Añade a tu contable como usuario. Los dos trabajáis en la misma empresa, al mismo tiempo si queréis |
| Tu contable solo necesita mirar | Envía una copia de seguridad. La importa para revisarla y te envía una lista de los cambios que hay que hacer |

Para encontrar un contable que conozca Manager, consulta el directorio en [www.manager.io](https://www.manager.io/accountants/).

## Copiar una empresa

Para probar algo arriesgado, o para empezar una empresa nueva con la misma configuración que otra existente:

1. Haz una copia de seguridad.
2. Impórtala. Llega como una segunda empresa con un número detrás del nombre.
3. Cámbiale el nombre: ábrela y haz clic en `Rename`, junto al nombre, en la parte superior.

En `Extensions` hay también una herramienta para copiar la configuración, sin las transacciones, de una empresa a otra.

## Cambiar el nombre de una empresa

Ábrela y haz clic en `Rename`, al lado de su nombre. El archivo del disco también cambia de nombre.

Esto cambia el nombre solo en la lista `Businesses`. El nombre impreso en las facturas y los informes es `Business Name`, en `Settings` → `Business Details`, y se cambia allí. Ninguno de los dos cambios afecta a tus datos contables ni a las copias de seguridad que hayas hecho antes.

## Un archivo que no se abre

| Mensaje | Significado | Qué hacer |
|---|---|---|
| Se requiere una versión más reciente | El archivo se guardó por última vez con un Manager más reciente que el que estás usando | Actualiza Manager |
| La base de datos está dañada | El archivo está dañado, normalmente por un problema del disco o por una sincronización interrumpida | Restaura tu última copia de seguridad. El mensaje explica además un procedimiento de recuperación para usuarios técnicos |
