---
title: "Instala Manager y crea una empresa"
navTitle: "Instalar y crear una empresa"
description: "Descarga la edición de escritorio, instálala, crea tu primera empresa e introduce sus datos."
sourceHash: "33e4dbfb909d"
---
Esta guía usa la edición de escritorio, que es gratuita. Si usas la edición en la nube o la de servidor, pasa directamente a [Crea una empresa](#create-a-business): a partir de ahí todo es igual.

## Descarga e instalación

1. Ve a [www.manager.io/download](https://www.manager.io/download/).
2. Descarga el archivo para tu ordenador y ábrelo.

| Sistema | Requisitos | Archivo |
|---|---|---|
| Windows | Windows 10 (64 bits) o posterior | `Manager-x64.appx` |
| macOS | macOS 12 o posterior | `Manager-arm64.dmg` para Apple Silicon, `Manager-x64.dmg` para Intel |
| Linux | Ubuntu 20.04, Fedora 38 o posterior (64 bits) | `Manager-x86_64.AppImage` |

Para usarlo no hace falta ninguna cuenta, clave de licencia ni conexión a internet.

## Crea una empresa

Cuando Manager se abre, ves la pantalla `Businesses`. En ella aparecen todas las empresas que llevas en Manager. La primera vez está vacía.

1. Haz clic en `Add Business` y luego en `Create New Business`.
2. Escribe el nombre en `Business Name`.
3. Haz clic en `Create New Business`.

Manager abre la nueva empresa. Tiene cuatro pestañas en el lado izquierdo: `Summary` (el resumen), `Journal Entries`, `Reports` y `Settings`.

::: tip ¿Una empresa o varias?
Una «empresa» en Manager es una contabilidad. Si llevas dos entidades jurídicas distintas, crea dos empresas. Si llevas una sola entidad con varias sucursales o actividades, crea una empresa y usa [divisiones](/accountants/divisions-and-projects/).
:::

## Introduce los datos de tu empresa

1. Ve a la pestaña `Settings`.
2. Haz clic en `Business Details`.
3. Introduce el nombre y la dirección. Se imprimen en la parte superior de tus facturas y demás documentos.
4. Para añadir un logotipo, usa el campo `Image`.
5. Haz clic en `Update`.

`Address` es un único recuadro, que se imprime tal como lo escribes. Pon en él todo lo que los clientes necesitan saber de ti: dirección postal, número de teléfono, dirección de correo electrónico. También puedes poner ahí un número de identificación fiscal o de registro mercantil, o ponerlo en un [campo personalizado](/customize/custom-fields/) situado en `Business Details`.

::: note Dos nombres
Una empresa tiene dos nombres. El nombre que escribiste al crearla es el nombre de su archivo y el que muestra la pantalla `Businesses`. `Business Name`, dentro de `Business Details`, es el que se imprime en las facturas y los informes. Pueden ser distintos: un nombre corto en la lista y el nombre comercial completo en los documentos. Si dejas `Business Name` vacío, los documentos muestran el primer nombre.
:::

## Define tu moneda y los formatos

Sin salir de `Settings`:

- `Currencies` → `Base Currency`: introduce el código (por ejemplo, USD), el nombre y el símbolo. La moneda base es la moneda en la que se expresan tus informes. Defínela antes de introducir transacciones.
- `Date & Number Format`: elige cómo se muestran las fechas, las horas y los números, y en qué día empieza la semana en el calendario donde eliges las fechas. Estos formatos son de esta empresa. Otra empresa puede usar otros.

Si trabajas con más de una moneda, lee más adelante [Cómo funciona la multidivisa](/currencies/how-it-works/). Todavía no lo necesitas.

## Tus datos se guardan mientras trabajas

No hay un botón Guardar para la empresa en su conjunto. Cada vez que haces clic en `Create` o en `Update` en un formulario, el cambio se escribe en el disco.

Cada empresa es un archivo, que lleva el nombre de la empresa y la extensión `.manager`. En la edición de escritorio, estos archivos están en una carpeta llamada `Manager.io`, dentro de tu carpeta Documentos. Para tenerlos a salvo, haz copias de seguridad: consulta [Copias de seguridad y restauración](/admin/backup/).

## Siguientes pasos

- [Oriéntate en el programa](/start/tour/)
- [Elige tus pestañas](/start/tabs/)
- [Tus primeras transacciones](/start/first-transactions/)
- [Practica en una empresa de prueba](/start/practice-business/)
