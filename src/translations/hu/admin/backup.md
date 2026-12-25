---
title: "Biztonsági mentés és visszaállítás"
description: "Készítsen a cégről olyan másolatot, amelyet hiba, számítógép-meghibásodás vagy lopás után vissza tud állítani. Milyen gyakran mentsen, hol tartsa a mentést, és hogyan állítsa vissza."
sourceHash: "2274e2bbb696"
---
A biztonsági mentés egyetlen cég másolata egyetlen fájlban. Ezzel visszaszerezheti a könyvelését lemezhiba, ellopott laptop vagy visszavonhatatlan tévedés után. Enélkül mindent elveszíthet.

Az asztali és a szerveres kiadásban **a biztonsági mentés az Ön felelőssége**. Semmi sem készíti el Ön helyett.

## Biztonsági mentés készítése

1. Nyissa meg a céget.
2. Kattintson a jobb felső sarokban a `Backup` gombra.
3. Válassza ki a beállításokat:

| Beállítás | Mit tesz |
|---|---|
| `Timestamp` | A fájlnévhez hozzáfűzi a mai dátumot, például `Northwind (2026-03-31).manager`. Jelölje be, hogy a mentések ne írják felül egymást |
| `Attachments` | A mentésbe bekerülnek a rekordokhoz csatolt fájlok is. A mentés ilyenkor egy `.tar` fájl, amely a céget és a mellékleteit tartalmazza |

4. Mentse el a fájlt.

Egy mentés egy céget tartalmaz. Ha több cége van, mindegyikről készítsen mentést.

::: warning A mellékletek külön vannak
A `.manager` fájl az összes könyvelési adatot tartalmazza: a tranzakciókat, a beállításokat, az előzményeket és az elküldött e-mailek naplóját. A csatolt fájlokat, például a beszkennelt számlákat, **nem** tartalmazza. Ha használ mellékleteket, jelölje be a `Attachments` négyzetet, különben nem kerülnek be a mentésbe.
:::

## Hol tartsa a mentéseket

Az eredetivel azonos lemezen tárolt mentés megvédi a tévedésektől, a számítógép elvesztésétől azonban nem. Tartson másolatokat máshol is:

- külső meghajtón, amelyet utána leválaszt a gépről,
- felhőalapú tárhelyen,
- másik számítógépen.

Egynél többet őrizzen meg. Ha három héttel ezelőtt romlott el valami, és csak ma vette észre, a tegnapi mentésben ugyanaz a hiba van.

## Milyen gyakran

A próba egyszerű: mentsen olyan gyakran, hogy hajlandó és képes legyen újra rögzíteni mindent, amit az utolsó mentés óta felvitt.

| Tevékenység | Mentés |
|---|---|
| Napi használat | Minden napon, amikor adatot rögzít, de legalább hetente |
| Kötegelt művelet vagy bankszámlakivonat-importálás előtt | Minden alkalommal |
| A Manager frissítése előtt | Minden alkalommal |
| Egy hónap vagy egy év lezárása után | Ezt a mentést őrizze meg véglegesen |

Egyszerű napi rutin: jelölje be a `Timestamp` négyzetet, és minden munkanap végén mentsen egy olyan mappába, amelyet a felhőalapú tárhelye szinkronizál.

## Biztonsági mentés visszaállítása

A visszaállítás azt jelenti, hogy a mentést cégként importálja.

1. Lépjen a `Businesses` képernyőre.
2. Kattintson a `Add Business` → `Import Business` pontra.
3. Válassza ki a mentésfájlt: egy `.manager` fájlt, vagy ha mellékleteket is tartalmaz, egy `.tar` fájlt.
4. Kattintson a `Import Business` gombra.

Az importálás **soha nem ír felül** meglévő céget. Ha már van ugyanilyen nevű cég, az importált cég a neve után egy számot kap, például „Northwind(1)”. Ellenőrizze, hogy valóban ezt akarta-e, majd távolítsa el a régit, és nevezze át az újat.

Az importált cég a fájl nevét kapja. A `Timestamp` beállítással készült mentés ezért dátummal a nevében érkezik, például „Northwind (2026-03-31)”, és ebből látszik, melyik másolattal van dolga. Ha el akarja hagyni a dátumot, nevezze át a fájlt az importálás előtt, vagy használja utána a `Rename` gombot. A bizonylatokra nyomtatott nevet ez nem érinti: az a `Settings` → `Business Details` alatt található `Business Name` mező.

Nyissa meg az importált céget, és nézze meg a `Summary` lapot, mielőtt támaszkodna rá. Ezután gondoskodjon róla, hogy csak egy példány legyen használatban. Két majdnem azonos nevű cég mellett könnyen a rossz helyre kerül a könyvelés.

Gyakorolja be a visszaállítást egyszer, mielőtt szüksége lenne rá.

A Manager újabb verziójával készült mentést egy régebbi verzió nem tudja megnyitni. Előbb frissítse a Managert.

## Visszavonás mentés nélkül

Egyetlen tévedés miatt talán nincs is szükség mentésre:

- **Szerkessze vagy törölje** a hibás tranzakciót. A beszámolók maguktól helyreigazodnak.
- **Az előzmények** a cég jobb felső sarkában minden változást felsorolnak azzal együtt, hogy ki és mikor hajtotta végre, és megmutatják, hogyan nézett ki a rekord korábban. Lásd: [Előzmények, frissítések és karbantartás](/admin/history-and-updates/).
- **Az eltávolított cég** nem törlődik. A kukába kerül, ahonnan visszaállítható.

## Cég eltávolítása

A `Businesses` képernyőn kattintson a `Remove Business` gombra, válassza ki a céget, és erősítse meg. A cég a kukába kerül.

Az eltávolított cégek megtekintéséhez kattintson a kuka ikonra. Innen a `Restore Business` gombbal állíthatja vissza őket. Végleges törlésre csak akkor van lehetőség, ha a cég már több mint 30 napja a kukában van.

## A felhős kiadás

A felhős kiadásban a szolgáltatás készíti Ön helyett a mentéseket. A `Backup` gombbal ettől függetlenül letöltheti a sajátját, és ezt minden év végén érdemes is megtennie.

## Asztali kiadás: automatikus külső másolat

Az asztali kiadás minden céget egyetlen adatmappában tart. Ha ezt a mappát egy felhőalapú tárhely által szinkronizált mappába helyezi át, minden változás automatikusan a számítógépén kívülre is átmásolódik: lásd [Cég áthelyezése](/admin/moving-data/). Ez hasznos kiegészítés, de nem pótolja a dátumozott mentéseket, mert a tévedés is szinkronizálódik.
