---
title: "Trasladar una empresa, y dónde están sus datos"
navTitle: "Trasladar una empresa"
description: "Dónde guarda Manager sus datos, cómo trasladar una empresa a otra computadora o a otra edición y cómo compartirla con su contador."
sourceHash: "5a6219c20207"
---
## Dónde están sus datos

Cada empresa es un archivo con la extensión `.manager`, que lleva el nombre de la empresa. Todas las ediciones usan el mismo formato.

En las ediciones de escritorio y de servidor, los archivos están en una **carpeta de datos**. De forma predeterminada es una carpeta llamada `Manager.io` dentro de su carpeta Documentos.

| Dentro de la carpeta de datos | Contiene |
|---|---|
| ``Businesses`` | Un archivo `.manager` por empresa |
| ``Blobs``, ``Packs`` | El contenido de los archivos adjuntos |
| ``Trash`` | Las empresas que eliminó |
| ``Users`` | Las cuentas de usuario (edición de servidor) |

La pantalla `Businesses` enumera los archivos `.manager` que encuentra en la carpeta ``Businesses`` cada vez que se abre. En el programa mismo no se guarda nada de su contabilidad.

Las instalaciones procedentes de versiones anteriores pueden tener sus datos en la carpeta de datos de aplicaciones de su sistema. Manager sigue usando esa carpeta si encuentra allí sus empresas.

### Cambiar la carpeta de datos (escritorio)

Use el menú: `File` → `Change Data Folder...`. Elija la carpeta y reinicie Manager. `File` → `Reset Data Folder` vuelve a la carpeta predeterminada.

Cambiar la carpeta no traslada sus archivos. Copie usted mismo el contenido de la carpeta antigua a la nueva, con Manager cerrado.

Motivos para cambiarla: poner sus datos en otra unidad o dentro de una carpeta sincronizada por un servicio de almacenamiento en la nube.

::: warning Una sola computadora a la vez
Sincronizar la carpeta de datos le da una copia en otro lugar. No convierte Manager en multiusuario. Nunca abra la misma empresa en dos computadoras a la vez: obtendrá copias en conflicto. Para que varias personas trabajen al mismo tiempo, use la edición de servidor o la edición en la nube.
:::

## Trasladar una empresa a otra computadora

1. En la computadora antigua: abra la empresa, haga clic en `Backup`, marque `Attachments` si los usa y guarde el archivo.
2. Lleve el archivo a la computadora nueva.
3. En la computadora nueva: instale Manager, después use `Add Business` → `Import Business` y elija el archivo.

Funciona entre Windows, macOS y Linux.

El Manager de la computadora nueva debe ser de la misma versión o de una más reciente. En caso de duda, instale allí primero la última versión.

## Trasladar entre ediciones

Los mismos dos pasos trasladan una empresa entre las ediciones de escritorio, de servidor y en la nube, en cualquier dirección:

1. `Backup` donde la empresa está ahora.
2. `Add Business` → `Import Business` donde debe quedar.

| De → a | Notas |
|---|---|
| Escritorio → Nube o Servidor | Después añada usuarios para su equipo. Deje de usar la copia de escritorio, o elimínela, para que nadie introduzca datos en el lugar equivocado |
| Nube o Servidor → Escritorio | Las cuentas de usuario no forman parte del archivo de una empresa, y la edición de escritorio no tiene inicios de sesión |
| Servidor → Nube, o de un servidor → a otro | Las cuentas de usuario no viajan: créelas de nuevo. Los permisos establecidos para cada nombre de usuario se guardan en la empresa, así que vuelven a aplicarse en cuanto se da la empresa a un usuario con el mismo nombre de usuario |

## Trabajar con su contador

| Situación | Cómo |
|---|---|
| Ambos usan la edición de escritorio | Envíe una copia de seguridad. Su contador la importa, trabaja y le devuelve una copia de seguridad, que usted importa. **Solo uno de los dos puede introducir datos durante ese tiempo**, porque las dos copias no se pueden fusionar |
| Usted usa la nube o el servidor | Añada a su contador como usuario. Ambos trabajan en la misma empresa, al mismo tiempo si lo desean |
| Su contador solo necesita mirar | Envíe una copia de seguridad. Él la importa para revisarla y le envía una lista de los cambios que debe hacer |

Para encontrar un contador que conozca Manager, consulte el directorio en [www.manager.io](https://www.manager.io/accountants/).

## Copiar una empresa

Para probar algo arriesgado, o para empezar una empresa nueva con la misma configuración que una existente:

1. Haga una copia de seguridad.
2. Impórtela. Llega como una segunda empresa con un número después del nombre.
3. Cámbiele el nombre: ábrala y haga clic en `Rename`, junto al nombre, en la parte superior.

En `Extensions` hay además una herramienta para copiar la configuración, sin las transacciones, de una empresa a otra.

## Cambiar el nombre de una empresa

Ábrala y haga clic en `Rename`, junto a su nombre. También se cambia el nombre del archivo en el disco.

Esto solo cambia el nombre en la lista `Businesses`. El nombre impreso en las facturas y los informes es `Business Name`, en `Settings` → `Business Details`, y se cambia allí. Ninguno de los dos cambios afecta a sus datos contables ni a las copias de seguridad que hizo antes.

## Un archivo que no se abre

| Mensaje | Significado | Qué hacer |
|---|---|---|
| Se requiere una versión más reciente | El archivo se guardó por última vez con un Manager más reciente que el que usted está usando | Actualice Manager |
| La base de datos está corrupta | El archivo está dañado, normalmente por un problema del disco o por una sincronización interrumpida | Restaure su copia de seguridad más reciente. El mensaje explica además un procedimiento de recuperación para usuarios técnicos |
