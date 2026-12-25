---
title: "Bővítmények"
description: "Kiegészítők, amelyek beállítják az országa adóit, számlatükröt építenek, bizonylattémákat adnak, és még sok mást."
sourceHash: "388f8d754fd8"
---
A bővítmények olyasmivel egészítik ki a Managert, ami nincs mindenkinek beépítve: országspecifikus adóbeállításokkal és adóbevallásokkal, kész számlatükrökkel, bizonylattervekkel és egyes feladatokhoz való eszközökkel.

## Bővítmény keresése és megnyitása

Kattintson a felső sávon a `Extensions` gombra. A katalógus régiónként csoportosítva, az Ön nyelvéhez igazítva sorolja fel, ami elérhető.

Többek között ezeket találja:

| Fajta | Példák |
|---|---|
| Beállítóeszközök | Számlatükör-készítő; eszköz, amely az egyik cég beállításait átmásolja egy másikba |
| Megjelenés | Bizonylattémák |
| Országcsomagok | Adókódok, adóbevallások és bérszámfejtési segédeszközök egyes országokhoz, köztük Ausztráliához, az Egyesült Királysághoz, Írországhoz, Új-Zélandhoz, Hollandiához, Dél-Afrikához, az Egyesült Arab Emírségekhez, Szaúd-Arábiához, Bahreinhez, Ománhoz és Ghánához |
| Közösség | Más felhasználók által írt bővítmények |

A megnyitáshoz kattintson a bővítményre. Egy panelen nyílik meg a munkája mellett.

::: tip Beállításkor itt kezdje
Ha az országához van csomag, futtassa le, mielőtt kézzel hozna létre adókódokat. Időt takarít meg, és a beszámolókategóriák is helyesek lesznek.
:::

## Mire képes egy bővítmény

A bővítmény egy kis weboldal, amely a Manager programozási felületén keresztül dolgozik a cége adataival. **Az Ön nevében** jár el: csak azt láthatja és módosíthatja, amihez az Ön felhasználójának joga van. Önmagának nem adhat több hozzáférést.

Ez azt is jelenti, hogy a bővítmény módosíthatja az adatait. Mielőtt olyat futtatna, amely változtat, készítsen [biztonsági mentést](/admin/backup/).

## Egyéni gombok

Az egyéni gomb egy adott képernyőre helyez ki egy bővítményt, így ott, ahol szüksége van rá, egyetlen kattintással elérhető.

Nyissa meg a `Settings` → `Custom Buttons` menüpontot, és kattintson a `New Custom Button` gombra.

| Mező | Mit írjon be |
|---|---|
| `Name` | A gomb felirata |
| Forrás | Vagy egy https-sel kezdődő külső webcím, vagy magának az oldalnak a HTML-kódja |
| `Placement` | A képernyő, amelyen a gomb megjelenik, például az értékesítési számla megtekintő képernyője |

## Saját bővítmény írása

Ha tud weboldalt írni, bővítményt is tud írni. A bővítmény ugyanazon a felületen keresztül kommunikál a Managerrel, amelyet [Az API](/admin/api/) című útmutató ismertet. A fejlesztői dokumentáció a [www.manager.io](https://www.manager.io/extend/) oldalon található.

## Régebbi szkriptbővítmények

Azok a cégek, amelyek a bővítmények korábbi fajtáját használták, a `Settings` → `Obsolete Features` alatt találják meg őket. Azért maradtak meg, hogy a régi fájlok továbbra is működjenek, újdonsághoz azonban nem érdemes használni őket.
