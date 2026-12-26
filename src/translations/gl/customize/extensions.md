---
title: "Extensións"
description: "Complementos que configuran os impostos do teu país, constrúen un plan de contas, achegan temas para os documentos e moito máis."
sourceHash: "388f8d754fd8"
---
As extensións engaden a Manager cousas que non veñen incorporadas para todo o mundo: configuracións e declaracións fiscais específicas de cada país, plans de contas xa preparados, deseños de documentos e ferramentas para tarefas concretas.

## Atopar e abrir unha extensión

Fai clic en `Extensions` na barra superior. O directorio amosa o que hai dispoñible, agrupado por rexión e adaptado ao teu idioma.

Entre o que vas atopar:

| Clase | Exemplos |
|---|---|
| Ferramentas de configuración | Un construtor de plans de contas; unha ferramenta que copia a configuración dunha empresa a outra |
| Aparencia | Temas para os documentos |
| Paquetes de países | Códigos de imposto, declaracións fiscais e axudas para as nóminas de países concretos, entre eles Australia, o Reino Unido, Irlanda, Nova Zelandia, os Países Baixos, Suráfrica, os Emiratos Árabes Unidos, Arabia Saudita, Bahrain, Omán e Ghana |
| Comunidade | Extensións escritas por outros usuarios |

Fai clic nunha extensión para abrila. Ábrese nun panel ao lado do teu traballo.

::: tip Empeza por aquí ao configurar
Se hai un paquete para o teu país, execútao antes de crear códigos de imposto á man. Aforra tempo e deixa ben postas as categorías dos informes.
:::

## Que pode facer unha extensión

Unha extensión é unha pequena páxina web que traballa cos datos da túa empresa a través da interface de programación de Manager. Actúa no **teu** nome: só pode ver e cambiar o que o teu propio usuario ten permitido. Non pode darse a si mesma máis acceso.

Iso tamén quere dicir que unha extensión pode cambiar os teus datos. Antes de executar unha que faga cambios, fai unha [copia de seguridade](/admin/backup/).

## Botóns personalizados

Un botón personalizado pon unha extensión nunha pantalla concreta, de modo que a tes a un clic alí onde a precisas.

Vai a `Settings` → `Custom Buttons` e fai clic en `New Custom Button`.

| Campo | Que introducir |
|---|---|
| `Name` | A etiqueta do botón |
| Orixe | Un enderezo web externo que empece por https, ou o HTML da propia páxina |
| `Placement` | A pantalla na que aparece o botón, por exemplo a vista da factura de venda |

## Escribir a túa propia

Se sabes escribir unha páxina web, sabes escribir unha extensión. Comunícase con Manager a través da mesma interface que se describe en [A API](/admin/api/). A documentación para desenvolvedores está en [www.manager.io](https://www.manager.io/extend/).

## Extensións de script antigas

As empresas que usaban a clase anterior de extensión atópanas en `Settings` → `Obsolete Features`. Consérvanse para que os ficheiros antigos sigan funcionando, e non deben usarse para nada novo.
