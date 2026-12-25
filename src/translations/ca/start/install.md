---
title: "Instal·lar Manager i crear una empresa"
navTitle: "Instal·lar i crear una empresa"
description: "Baixeu l'edició d'escriptori, instal·leu-la, creeu la primera empresa i introduïu-ne les dades."
sourceHash: "33e4dbfb909d"
---
Aquesta guia fa servir l'edició d'escriptori, que és gratuïta. Si feu servir l'edició al núvol o l'edició de servidor, aneu directament a [Creeu una empresa](#create-a-business): a partir d'allà tot és igual.

## Baixeu i instal·leu

1. Aneu a [www.manager.io/download](https://www.manager.io/download/).
2. Baixeu el fitxer per al vostre ordinador i obriu-lo.

| Sistema | Requisits | Fitxer |
|---|---|---|
| Windows | Windows 10 (64 bits) o posterior | `Manager-x64.appx` |
| macOS | macOS 12 o posterior | `Manager-arm64.dmg` per a Apple Silicon, `Manager-x64.dmg` per a Intel |
| Linux | Ubuntu 20.04, Fedora 38 o posterior (64 bits) | `Manager-x86_64.AppImage` |

Per fer-lo servir no cal cap compte, cap clau de llicència ni connexió a Internet.

## Creeu una empresa

Quan Manager s'obre, veieu la pantalla `Businesses`. Hi surten totes les empreses que porteu amb Manager. La primera vegada és buida.

1. Feu clic a `Add Business` i després a `Create New Business`.
2. Escriviu el nom a `Business Name`.
3. Feu clic a `Create New Business`.

Manager obre l'empresa nova. Té quatre pestanyes al costat esquerre: `Summary`, `Journal Entries`, `Reports` i `Settings`.

::: tip Una empresa o diverses?
A Manager, una «empresa» és un joc de llibres comptables. Si porteu dues entitats jurídiques separades, creeu dues empreses. Si porteu una sola entitat amb diverses sucursals o activitats, creeu una empresa i feu servir [divisions](/accountants/divisions-and-projects/).
:::

## Introduïu les dades de l'empresa

1. Aneu a la pestanya `Settings`.
2. Feu clic a `Business Details`.
3. Introduïu el nom i l'adreça. S'imprimeixen a la capçalera de les factures i dels altres documents.
4. Per afegir un logotip, feu servir el camp `Image`.
5. Feu clic a `Update`.

`Address` és un sol quadre, que s'imprimeix tal com l'escriviu. Poseu-hi tot el que els clients necessiten de vosaltres: adreça postal, número de telèfon, adreça electrònica. També hi podeu posar un número d'identificació fiscal o de registre mercantil, o bé posar-lo en un [camp personalitzat](/customize/custom-fields/) col·locat a `Business Details`.

::: note Dos noms
Una empresa té dos noms. El nom que vau escriure quan la vau crear és el nom del seu fitxer i el que mostra la pantalla `Businesses`. `Business Name`, a `Business Details`, és el que s'imprimeix a les factures i als informes. Poden ser diferents: un nom curt a la llista i el nom comercial complet als documents. Si deixeu `Business Name` buit, els documents mostren el primer nom.
:::

## Definiu la moneda i els formats

Encara a `Settings`:

- `Currencies` → `Base Currency`: introduïu el codi (per exemple USD), el nom i el símbol. La moneda base és la moneda en què s'expressen els vostres informes. Definiu-la abans d'introduir transaccions.
- `Date & Number Format`: trieu com es mostren les dates, les hores i els nombres, i quin dia comença la setmana al calendari on trieu les dates. Aquests formats pertanyen a aquesta empresa. Una altra empresa en pot fer servir uns altres.

Si treballeu amb més d'una moneda, llegiu més endavant [Multidivisa](/currencies/how-it-works/). Encara no us cal.

## Les dades es desen mentre treballeu

No hi ha cap botó Desa per a l'empresa en conjunt. Cada vegada que feu clic a `Create` o a `Update` en un formulari, el canvi s'escriu al disc.

Cada empresa és un fitxer, que porta el nom de l'empresa i l'extensió `.manager`. A l'edició d'escriptori, aquests fitxers són en una carpeta anomenada `Manager.io` dins de la vostra carpeta Documents. Per tenir-los segurs, feu còpies de seguretat: vegeu [Còpies de seguretat i restauració](/admin/backup/).

## Passos següents

- [Orienteu-vos pel programa](/start/tour/)
- [Trieu les pestanyes](/start/tabs/)
- [Les primeres transaccions](/start/first-transactions/)
- [Practicar en una empresa de prova](/start/practice-business/)
