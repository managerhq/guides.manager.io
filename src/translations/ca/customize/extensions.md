---
title: "Extensions"
description: "Complements que configuren els impostos del vostre país, creen un pla de comptes, proporcionen temes per als documents i més."
sourceHash: "388f8d754fd8"
---
Les extensions afegeixen a Manager coses que no hi venen incorporades per a tothom: configuracions d'impostos i declaracions específiques de cada país, plans de comptes ja fets, dissenys de documents i eines per a feines concretes.

## Trobeu i obriu una extensió

Feu clic a `Extensions` a la barra superior. El directori mostra el que hi ha disponible, agrupat per regió i adaptat al vostre idioma.

Hi trobareu, entre altres coses:

| Tipus | Exemples |
|---|---|
| Eines de configuració | Un generador de plans de comptes; una eina que copia la configuració d'una empresa a una altra |
| Aparença | Temes per als documents |
| Paquets de país | Codis d'impost, declaracions d'impostos i ajudes per a les nòmines de països concrets, entre els quals Austràlia, el Regne Unit, Irlanda, Nova Zelanda, els Països Baixos, Sud-àfrica, els Emirats Àrabs Units, l'Aràbia Saudita, Bahrain, Oman i Ghana |
| Comunitat | Extensions escrites per altres usuaris |

Feu clic en una extensió per obrir-la. S'obre en un tauler al costat de la vostra feina.

::: tip Comenceu per aquí quan feu la configuració
Si hi ha un paquet per al vostre país, executeu-lo abans de crear codis d'impost a mà. Estalvia temps i deixa ben posades les categories d'informe.
:::

## Què pot fer una extensió

Una extensió és una petita pàgina web que treballa amb les dades de la vostra empresa a través de la interfície de programació de Manager. Actua com si fóssiu **vós**: només pot veure i canviar el que el vostre usuari té permès. No es pot donar més accés a si mateixa.

Això també vol dir que una extensió pot canviar les vostres dades. Abans d'executar-ne una que faci canvis, feu una [còpia de seguretat](/admin/backup/).

## Botons personalitzats

Un botó personalitzat posa una extensió en una pantalla concreta, de manera que la teniu a un clic allà on la necessiteu.

Aneu a `Settings` → `Custom Buttons` i feu clic a `New Custom Button`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Name` | L'etiqueta del botó |
| Origen | Una adreça web externa que comenci per https, o bé l'HTML de la pàgina mateixa |
| `Placement` | La pantalla on apareix el botó, per exemple la vista de la factura de venda |

## Escriviu la vostra

Si sabeu escriure una pàgina web, podeu escriure una extensió. Es comunica amb Manager a través de la mateixa interfície que es descriu a [L'API](/admin/api/). La documentació per a desenvolupadors és a [www.manager.io](https://www.manager.io/extend/).

## Extensions antigues en forma de script

Les empreses que feien servir el tipus anterior d'extensió les troben a `Settings` → `Obsolete Features`. Es conserven perquè els fitxers antics continuïn funcionant, i no s'han de fer servir per a res de nou.
