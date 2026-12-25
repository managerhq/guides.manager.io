---
title: "Extensiones"
description: "Complementos que configuran los impuestos de su país, crean un catálogo de cuentas, aportan temas para documentos y más."
sourceHash: "388f8d754fd8"
---
Las extensiones añaden a Manager cosas que no vienen incorporadas para todos: configuraciones y declaraciones de impuestos de cada país, catálogos de cuentas ya preparados, diseños de documentos y herramientas para tareas concretas.

## Buscar y abrir una extensión

Haga clic en `Extensions` en la barra superior. El directorio muestra lo que hay disponible, agrupado por región y adaptado a su idioma.

Entre otras cosas, encontrará:

| Tipo | Ejemplos |
|---|---|
| Herramientas de configuración | Un generador de catálogos de cuentas; una herramienta que copia la configuración de una empresa a otra |
| Apariencia | Temas para documentos |
| Paquetes por país | Códigos de impuestos, declaraciones de impuestos y ayudas para la nómina de determinados países, entre ellos Australia, el Reino Unido, Irlanda, Nueva Zelanda, los Países Bajos, Sudáfrica, los Emiratos Árabes Unidos, Arabia Saudita, Baréin, Omán y Ghana |
| Comunidad | Extensiones escritas por otros usuarios |

Haga clic en una extensión para abrirla. Se abre en un panel junto a su trabajo.

::: tip Empiece por aquí al configurar
Si hay un paquete para su país, ejecútelo antes de crear códigos de impuestos a mano. Ahorra tiempo y deja bien asignadas las categorías de los informes.
:::

## Qué puede hacer una extensión

Una extensión es una pequeña página web que trabaja con los datos de su empresa a través de la interfaz de programación de Manager. Actúa en nombre de **usted**: solo puede ver y cambiar lo que su propio usuario tiene permitido. No puede darse a sí misma más acceso.

Eso también significa que una extensión puede cambiar sus datos. Antes de ejecutar una que haga cambios, haga una [copia de seguridad](/admin/backup/).

## Botones personalizados

Un botón personalizado coloca una extensión en una pantalla concreta, de modo que queda a un clic justo donde la necesita.

Vaya a `Settings` → `Custom Buttons` y haga clic en `New Custom Button`.

| Campo | Qué introducir |
|---|---|
| `Name` | La etiqueta del botón |
| Origen | Una dirección web externa que empiece por https, o bien el HTML de la propia página |
| `Placement` | La pantalla en la que aparece el botón, por ejemplo la visualización de la factura de venta |

## Escribir la suya

Si sabe escribir una página web, puede escribir una extensión. Se comunica con Manager a través de la misma interfaz que se describe en [La API](/admin/api/). La documentación para desarrolladores está en [www.manager.io](https://www.manager.io/extend/).

## Extensiones de script antiguas

Las empresas que usaban el tipo anterior de extensión las encuentran en `Settings` → `Obsolete Features`. Se conservan para que los archivos antiguos sigan funcionando y no deben usarse para nada nuevo.
