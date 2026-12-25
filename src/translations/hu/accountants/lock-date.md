---
title: "Zárolás dátuma"
description: "Megakadályozza, hogy egy lezárt időszakban tranzakciót vegyenek fel, módosítsanak vagy töröljenek."
sourceHash: "39a4e0c0ca23"
---
Mivel a Manager a beszámolókat a bizonylatokból állítja elő, egy régi bizonylat módosítása a régi beszámolókat is megváltoztatja. Ez hasznos, amíg az időszak nyitott, és veszélyes, ha már beszámoltak róla. A zárolás dátuma a lezárt időszakokat védi.

## Beállítás

1. Nyissa meg a `Settings` → `Lock Date` menüpontot.
2. Jelölje be a `Lock accounting periods` négyzetet.
3. Az `Until` mezőben adja meg a védeni kívánt időszak utolsó napját.
4. Kattintson a `Update` gombra.

Amíg a zárolás dátuma be van állítva, a cég tetején egy lakat látható. Ha fölé viszi az egérmutatót, megjelenik a dátum. Ha rákattint, egyenesen a `Lock Date` űrlapra jut.

## Mit tilt

Azokat a tranzakciókat, amelyeknek a kelte **a zárolás dátumára vagy az elé** esik, nem lehet:

- létrehozni,
- törölni, illetve
- úgy szerkeszteni, hogy az megváltoztassa a könyvelést.

Egy zárolt tranzakción továbbra is javíthatja azt, ami nem érinti a számokat, például a leírást.

Tiltja továbbá:

- a zárolt időszakba eső keltű árfolyamokat és készlet-egységköltségeket,
- a zárolt tranzakciók törlését a `Batch Delete` funkcióval,
- azokat az importált bankszámlakivonat-sorokat, amelyeknek a kelte a zárolás dátumára vagy az elé esik; ezeket a program kihagyja.

A `Inventory Cost Correction` csak a zárolás dátuma utáni napokat számítja újra.

## Mikor érdemes előbbre hozni

| Mikor | A zárolás dátuma legyen |
|---|---|
| Benyújtotta egy időszak adóbevallását | Az adott időszak utolsó napja |
| A könyvelője elkészült az éves beszámolóval | Az év zárónapja |
| Befejezett és ellenőrzött egy hónapot | Az adott hónap utolsó napja, ha hónapról hónapra szeretne ellenőrzést |

## Zárolt időszak módosítása

Ha egy zárolt időszakban feltétlenül javítania kell valamit:

1. Nyissa meg a `Settings` → `Lock Date` menüpontot, és tegye korábbra a dátumot, vagy törölje a jelölést a négyzetből.
2. Végezze el a módosítást.
3. Állítsa be újra a zárolás dátumát.

Amíg a zárolás ki van kapcsolva, a lakat nyitva látható, emlékeztetőül, hogy kapcsolja vissza.

A zárolás dátuma a véletlen hibák ellen véd, nem biztonsági korlát: bárki megváltoztathatja, aki meg tudja nyitni a `Lock Date` beállítást. A szerveres és a felhős kiadásban csak azoknak adja meg ezt a jogosultságot, akiknek valóban szükségük van rá. Lásd: [Felhasználók és jogosultságok](/admin/users-and-permissions/).

::: warning Gondolja át, mielőtt feloldja
Ha az időszak számai már eljutottak az adóhatósághoz, egy bankhoz vagy a részvényesekhez, a módosítás azt jelenti, hogy a könyvek többé nem egyeznek azzal, amit jelentettek. Gyakran jobb a helyesbítést a folyó időszakban elvégezni, és feljegyezni az okát.
:::
