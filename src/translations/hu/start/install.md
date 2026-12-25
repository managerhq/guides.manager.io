---
title: "A Manager telepítése és egy cég létrehozása"
navTitle: "Telepítés és cég létrehozása"
description: "Töltse le az asztali kiadást, telepítse, hozza létre az első cégét, és adja meg az adatait."
sourceHash: "33e4dbfb909d"
---
Ez az útmutató az ingyenes asztali kiadást használja. Ha a felhő- vagy a szerverkiadással dolgozik, ugorjon a [Cég létrehozása](#create-a-business) részhez: onnantól minden ugyanúgy működik.

## Letöltés és telepítés

1. Nyissa meg a [www.manager.io/download](https://www.manager.io/download/) oldalt.
2. Töltse le a számítógépének megfelelő fájlt, és nyissa meg.

| Rendszer | Követelmény | Fájl |
|---|---|---|
| Windows | Windows 10 (64 bites) vagy újabb | `Manager-x64.appx` |
| macOS | macOS 12 vagy újabb | `Manager-arm64.dmg` Apple Silicon, `Manager-x64.dmg` Intel processzorhoz |
| Linux | Ubuntu 20.04, Fedora 38 vagy újabb (64 bites) | `Manager-x86_64.AppImage` |

A használatához nem kell sem fiók, sem licenckulcs, sem internetkapcsolat.

## Cég létrehozása

Amikor a Manager elindul, a `Businesses` képernyőt látja. Ez sorolja fel az összes céget, amelyet a Managerben vezet. Az első alkalommal üres.

1. Kattintson a `Add Business`, majd az `Create New Business` gombra.
2. Írja be a nevet a `Business Name` mezőbe.
3. Kattintson az `Create New Business` gombra.

A Manager megnyitja az új céget. A bal oldalon négy lap áll egymás alatt: `Summary`, `Journal Entries`, `Reports` és `Settings`.

::: tip Egy cég vagy több?
A Managerben egy „cég” egyetlen könyvelést jelent. Ha két külön jogi személyt működtet, hozzon létre két céget. Ha egy jogi személye van több telephellyel vagy tevékenységgel, hozzon létre egy céget, és használjon [részlegeket](/accountants/divisions-and-projects/).
:::

## A cég adatainak megadása

1. Nyissa meg a `Settings` lapot.
2. Kattintson a `Business Details` elemre.
3. Adja meg a nevet és a címet. Ezek kerülnek a számlák és a többi bizonylat tetejére.
4. Logót a `Image` mezővel adhat hozzá.
5. Kattintson a `Update` gombra.

A `Address` egyetlen szövegmező, amely pontosan úgy jelenik meg nyomtatásban, ahogyan beírta. Írjon bele mindent, amire az ügyfeleknek szükségük van: postacímet, telefonszámot, e-mail-címet. Az adószám vagy a cégjegyzékszám is kerülhet ide, vagy egy [egyéni mezőbe](/customize/custom-fields/), amelyet a `Business Details` űrlapon helyez el.

::: note Két név
Egy cégnek két neve van. A létrehozáskor beírt név a fájl neve, és ezt mutatja a `Businesses` képernyő. A `Business Details` alatti `Business Name` az, ami a számlákra és a beszámolókra kerül. A kettő eltérhet: a listában egy rövid név, a bizonylatokon a teljes cégnév. Ha a `Business Name` mezőt üresen hagyja, a bizonylatokon az első név jelenik meg.
:::

## A pénznem és a formátumok beállítása

Még mindig a `Settings` lapon:

- `Currencies` → `Base Currency`: adja meg a kódot (például USD), a nevet és a jelet. Az alappénznem az a pénznem, amelyben a beszámolói készülnek. Állítsa be, mielőtt tranzakciókat rögzít.
- `Date & Number Format`: válassza ki, hogyan jelenjenek meg a dátumok, az időpontok és a számok, és melyik nappal kezdődjön a hét a dátumválasztó naptárban. Ezek a formátumok ehhez a céghez tartoznak. Egy másik cég használhat másokat.

Ha egynél több pénznemmel dolgozik, később olvassa el a [Hogyan működik a több pénznem kezelése](/currencies/how-it-works/) című útmutatót. Egyelőre nincs rá szüksége.

## Az adatai munka közben mentődnek

A cég egészére nincs Mentés gomb. Valahányszor egy űrlapon a `Create` vagy a `Update` gombra kattint, a változás a lemezre kerül.

Minden cég egy fájl, amelynek a neve a cég neve, a kiterjesztése pedig `.manager`. Az asztali kiadásban ezek a fájlok a Dokumentumok mappán belül, a `Manager.io` nevű mappában vannak. Hogy biztonságban legyenek, készítsen biztonsági mentéseket: lásd [Biztonsági mentés és visszaállítás](/admin/backup/).

## Következő lépések

- [Tájékozódás a programban](/start/tour/)
- [A lapok kiválasztása](/start/tabs/)
- [Az első tranzakciók](/start/first-transactions/)
- [Gyakorlás egy tesztcégben](/start/practice-business/)
