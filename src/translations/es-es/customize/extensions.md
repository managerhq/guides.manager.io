---
title: "Extensiones"
description: "Complementos que configuran los impuestos de tu país, crean un cuadro de cuentas, aportan temas para los documentos y mucho más."
sourceHash: "388f8d754fd8"
---
Las extensiones añaden a Manager cosas que no vienen incorporadas para todo el mundo: configuraciones y declaraciones de impuestos propias de cada país, cuadros de cuentas ya preparados, diseños de documentos y herramientas para tareas concretas.

## Buscar y abrir una extensión

Haz clic en `Extensions` en la barra superior. El directorio muestra lo que hay disponible, agrupado por región y adaptado a tu idioma.

Entre otras cosas, encontrarás:

| Clase | Ejemplos |
|---|---|
| Herramientas de configuración | Un generador de cuadros de cuentas; una herramienta que copia la configuración de una empresa a otra |
| Apariencia | Temas para los documentos |
| Paquetes por país | Códigos de impuestos, declaraciones de impuestos y ayudas para las nóminas de países concretos, entre ellos Australia, Reino Unido, Irlanda, Nueva Zelanda, Países Bajos, Sudáfrica, Emiratos Árabes Unidos, Arabia Saudí, Baréin, Omán y Ghana |
| Comunidad | Extensiones escritas por otros usuarios |

Haz clic en una extensión para abrirla. Se abre en un panel junto a tu trabajo.

::: tip Empieza por aquí al configurar
Si hay un paquete para tu país, ejecútalo antes de crear códigos de impuestos a mano. Ahorra tiempo y deja bien asignadas las categorías de los informes.
:::

## Qué puede hacer una extensión

Una extensión es una pequeña página web que trabaja con los datos de tu empresa a través de la interfaz de programación de Manager. Actúa como **tú**: solo puede ver y cambiar lo que tu propio usuario tiene permitido. No puede darse más acceso a sí misma.

Eso significa también que una extensión puede cambiar tus datos. Antes de ejecutar una que haga cambios, haz una [copia de seguridad](/admin/backup/).

## Botones personalizados

Un botón personalizado coloca una extensión en una pantalla concreta, para tenerla a un clic justo donde la necesitas.

Ve a `Settings` → `Custom Buttons` y haz clic en `New Custom Button`.

| Campo | Qué introducir |
|---|---|
| `Name` | El texto del botón |
| Origen | Una dirección web externa que empiece por https, o bien el HTML de la propia página |
| `Placement` | La pantalla en la que aparece el botón, por ejemplo la vista de la factura de venta |

## Escribir la tuya

Si sabes escribir una página web, sabes escribir una extensión. Se comunica con Manager a través de la misma interfaz que se describe en [La API](/admin/api/). La documentación para desarrolladores está en [www.manager.io](https://www.manager.io/extend/).

## Extensiones de script antiguas

Las empresas que usaban el tipo anterior de extensión las encuentran en `Settings` → `Obsolete Features`. Se conservan para que los archivos antiguos sigan funcionando, y no deben usarse para nada nuevo.
