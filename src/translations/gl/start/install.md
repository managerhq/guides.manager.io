---
title: "Instalar Manager e crear unha empresa"
navTitle: "Instalar e crear unha empresa"
description: "Descarga a edición de escritorio, instálaa, crea a túa primeira empresa e introduce os seus datos."
sourceHash: "33e4dbfb909d"
---
Esta guía usa a edición de escritorio, que é gratuíta. Se usas a edición na nube ou a de servidor, salta a [Crear unha empresa](#create-a-business): a partir de aí todo é igual.

## Descargar e instalar

1. Vai a [www.manager.io/download](https://www.manager.io/download/).
2. Descarga o ficheiro para o teu ordenador e ábreo.

| Sistema | Require | Ficheiro |
|---|---|---|
| Windows | Windows 10 (64 bits) ou posterior | `Manager-x64.appx` |
| macOS | macOS 12 ou posterior | `Manager-arm64.dmg` para Apple Silicon, `Manager-x64.dmg` para Intel |
| Linux | Ubuntu 20.04, Fedora 38 ou posterior (64 bits) | `Manager-x86_64.AppImage` |

Para usalo non fai falta ningunha conta, clave de licenza nin conexión a Internet.

## Crear unha empresa

Cando Manager se abre ves a pantalla `Businesses`. Nela aparecen todas as empresas que levas en Manager. A primeira vez está baleira.

1. Fai clic en `Add Business` e despois `Create New Business`.
2. Escribe o nome en `Business Name`.
3. Fai clic en `Create New Business`.

Manager abre a nova empresa. Ten catro pestanas no lado esquerdo: `Summary`, `Journal Entries` (os asentos de diario), `Reports` e `Settings`.

::: tip Unha empresa ou varias?
Unha «empresa» en Manager é unha contabilidade completa. Se levas dúas entidades xurídicas separadas, crea dúas empresas. Se levas unha soa entidade con varias sucursais ou actividades, crea unha empresa e usa as [divisións](/accountants/divisions-and-projects/).
:::

## Introducir os datos da empresa

1. Vai á pestana `Settings`.
2. Fai clic en `Business Details`.
3. Introduce o nome e o enderezo. Imprímense na parte superior das túas facturas e doutros documentos.
4. Para engadir un logotipo, usa o campo `Image`.
5. Fai clic en `Update`.

`Address` é un único cadro, que se imprime tal como o escribes. Pon nel todo o que os clientes necesitan saber de ti: enderezo postal, número de teléfono, enderezo de correo electrónico. Tamén pode ir aí un número de identificación fiscal ou de rexistro da empresa, ou ben nun [campo personalizado](/customize/custom-fields/) colocado en `Business Details`.

::: note Dous nomes
Unha empresa ten dous nomes. O nome que escribiches ao creala é o nome do seu ficheiro e o que amosa a pantalla `Businesses`. `Business Name`, dentro de `Business Details`, é o que se imprime nas facturas e nos informes. Poden ser distintos: un nome curto na lista e o nome comercial completo nos documentos. Se deixas `Business Name` baleiro, os documentos amosan o primeiro nome.
:::

## Establecer a moeda e os formatos

Sen saír de `Settings`:

- `Currencies` → `Base Currency`: introduce o código (por exemplo USD), o nome e o símbolo. A moeda base é a moeda na que se expresan os teus informes. Establécea antes de introducir transaccións.
- `Date & Number Format`: escolle como se amosan as datas, as horas e os números, e en que día empeza a semana no calendario no que seleccionas as datas. Estes formatos pertencen a esta empresa. Outra empresa pode usar outros distintos.

Se traballas con máis dunha moeda, le máis adiante [Como funciona a multimoeda](/currencies/how-it-works/). Aínda non che fai falta.

## Os teus datos gárdanse mentres traballas

Non hai un botón Gardar para a empresa no seu conxunto. Cada vez que fas clic en `Create` ou `Update` nun formulario, o cambio escríbese no disco.

Cada empresa é un ficheiro, que leva o nome da empresa e a extensión `.manager`. Na edición de escritorio estes ficheiros están nun cartafol chamado `Manager.io` dentro do teu cartafol Documentos. Para telos a salvo, fai copias de seguridade: consulta [Copias de seguridade e restauración](/admin/backup/).

## A continuación

- [Orientarte no programa](/start/tour/)
- [Escolle as túas pestanas](/start/tabs/)
- [As túas primeiras transaccións](/start/first-transactions/)
- [Practicar nunha empresa de proba](/start/practice-business/)
