---
title: "Instalar Manager y crear una empresa"
navTitle: "Instalar y crear una empresa"
description: "Descargue la edición de escritorio, instálela, cree su primera empresa e introduzca sus datos."
sourceHash: "33e4dbfb909d"
---
Esta guía usa la edición de escritorio, que es gratuita. Si usa la edición en la nube o la de servidor, pase directamente a [Crear una empresa](#create-a-business): a partir de ahí todo es igual.

## Descargar e instalar

1. Vaya a [www.manager.io/download](https://www.manager.io/download/).
2. Descargue el archivo que corresponde a su computadora y ábralo.

| Sistema | Requisitos | Archivo |
|---|---|---|
| Windows | Windows 10 (64 bits) o posterior | `Manager-x64.appx` |
| macOS | macOS 12 o posterior | `Manager-arm64.dmg` para Apple Silicon, `Manager-x64.dmg` para Intel |
| Linux | Ubuntu 20.04, Fedora 38 o posterior (64 bits) | `Manager-x86_64.AppImage` |

Para usarla no hace falta una cuenta, una clave de licencia ni conexión a internet.

## Crear una empresa

Cuando Manager se abre, aparece la pantalla `Businesses`. En ella figuran todas las empresas que lleva en Manager. La primera vez está vacía.

1. Haga clic en `Add Business` y luego en `Create New Business`.
2. Escriba el nombre en `Business Name`.
3. Haga clic en `Create New Business`.

Manager abre la nueva empresa. Tiene cuatro pestañas en el lado izquierdo: `Summary`, `Journal Entries`, `Reports` y `Settings`.

::: tip ¿Una empresa o varias?
En Manager, una «empresa» es una contabilidad completa. Si dirige dos entidades jurídicas distintas, cree dos empresas. Si dirige una sola entidad con varias sucursales o actividades, cree una empresa y use [divisiones](/accountants/divisions-and-projects/).
:::

## Introducir los datos de su empresa

1. Vaya a la pestaña `Settings`.
2. Haga clic en `Business Details`.
3. Introduzca el nombre y la dirección. Se imprimen en la parte superior de sus facturas y demás documentos.
4. Para añadir un logotipo, use el campo `Image`.
5. Haga clic en `Update`.

`Address` es un solo cuadro de texto, que se imprime tal como usted lo escribe. Ponga en él todo lo que sus clientes necesitan saber de usted: dirección postal, número de teléfono, dirección de correo electrónico. También puede poner ahí un número de identificación fiscal o de registro mercantil, o bien en un [campo personalizado](/customize/custom-fields/) colocado en `Business Details`.

::: note Dos nombres
Una empresa tiene dos nombres. El que escribió al crearla es el nombre de su archivo y el que muestra la pantalla `Businesses`. `Business Name`, dentro de `Business Details`, es el que se imprime en las facturas y los informes. Pueden ser distintos: un nombre corto en la lista y el nombre comercial completo en los documentos. Si deja `Business Name` vacío, los documentos muestran el primer nombre.
:::

## Definir la moneda y los formatos

Todavía en `Settings`:

- `Currencies` → `Base Currency`: introduzca el código (por ejemplo, USD), el nombre y el símbolo. La moneda local es la moneda en la que se expresan sus informes. Defínala antes de introducir transacciones.
- `Date & Number Format`: elija cómo se muestran las fechas, las horas y los números, y en qué día empieza la semana en el calendario con el que selecciona las fechas. Estos formatos pertenecen a esta empresa. Otra empresa puede usar otros.

Si trabaja con más de una moneda, lea más adelante [Cómo funciona la multimoneda](/currencies/how-it-works/). Todavía no lo necesita.

## Sus datos se guardan mientras trabaja

No hay un botón Guardar para la empresa en su conjunto. Cada vez que hace clic en `Create` o en `Update` en un formulario, el cambio se escribe en el disco.

Cada empresa es un archivo, que lleva el nombre de la empresa y la extensión `.manager`. En la edición de escritorio, estos archivos están en una carpeta llamada `Manager.io` dentro de su carpeta Documentos. Para protegerlos, haga copias de seguridad: consulte [Copias de seguridad y restauración](/admin/backup/).

## Siguientes pasos

- [Oriéntese en el programa](/start/tour/)
- [Elija sus pestañas](/start/tabs/)
- [Sus primeras transacciones](/start/first-transactions/)
- [Practique en una empresa de prueba](/start/practice-business/)
