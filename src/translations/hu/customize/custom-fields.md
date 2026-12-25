---
title: "Egyéni mezők"
description: "Vegyen fel saját mezőket az űrlapokra: megrendelésszámot a számlákra, adószámot az ügyfelekhez, sorozatszámot a tételsorokhoz."
sourceHash: "5227818c96b7"
---
A Manager űrlapjain megvannak azok a mezők, amelyekre minden vállalkozásnak szüksége van. Az egyéni mezőkkel azokat veheti fel, amelyekre csak az Önének van szüksége.

Példák:

- „Megrendelésszám” az értékesítési számlákon
- „Adószám” az ügyfeleknél és a beszállítóknál
- „Értékesítő” legördülő lista az értékesítési számlákon, hogy az értékesítést személyenként lehessen kimutatni
- „Sorozatszám” a számla minden sorában
- „Garancia lejárata” dátum a befektetett eszközöknél
- Termékfotó a készletcikkeknél

## Egyéni mező létrehozása

Nyissa meg a `Settings` → `Custom Fields` menüpontot. A mezők fajtánként vannak csoportosítva:

| Fajta | Mit tartalmaz | Példa |
|---|---|---|
| `Text Custom Fields` | Egyetlen sor, egy bekezdés vagy egy legördülő listából választott érték | Megrendelésszám, megjegyzések, értékesítő |
| `Number Custom Fields` | Szám | Súly, órák száma |
| `Date Custom Fields` | Dátum | Garancia lejárata |
| `Checkbox Custom Fields` | Igen vagy nem | „Aláírt szerződés megérkezett” |
| `Multiple Value Custom Fields` | Több érték egy listából | Címkék |
| `Image Custom Fields` | Kép | Termékfotó, aláírás |

Nyissa meg a kívánt fajtát, és kattintson az `New Custom Field` gombra.

| Beállítás | Mire való |
|---|---|
| `Name` | A mező felirata az űrlapon |
| `Placement` | Mely űrlapokon jelenik meg a mező. Egy mező több helyre is kerülhet: az „Adószám” mező például az ügyfelekhez és a beszállítókhoz is |
| `Position` | Egy szám. A kisebb számú mezők kerülnek előre |
| `Description` | A mező alatt megjelenő súgószöveg |
| `Show custom field on printed documents` | A mezőt kinyomtatja a bizonylatra |
| `Show at the top of printed documents` | A mezőt nem a bizonylat aljára, hanem a teteje közelébe nyomtatja |
| `Exclude from copying or cloning` | Az érték nem kerül át, amikor a bizonylatot klónozzák vagy más típusú bizonylatba másolják |
| `Inactive` | Elrejti a mezőt, a már beírt értékek viszont megmaradnak |

A szövegmezőknél a típust is megadhatja (egyetlen sor, bekezdés, legördülő lista), legördülő lista esetén pedig a választható értékeket is, soronként egyet.

## Hová helyezhetők a mezők

A cégadatokra; a bankszámlákra, ügyfelekre, beszállítókra, alkalmazottakra, készletcikkekre, nem készletcikkekre, befektetett eszközökre és immateriális javakra, tőkeszámlákra és különleges számlákra, adókódokra és mappákra; valamint szinte minden bizonylatfajtára.

Az értékesítési árajánlatoknál, rendeléseknél, számláknál, jóváírásoknál, szállítóleveleknél, terhelési értesítőknél, áruátvételeknél és készletátviteleknél a mezőt vagy a bizonylat egészére, vagy **minden egyes sorra** helyezheti.

## Mire használható az egyéni mező

| Cél | Hogyan |
|---|---|
| Megjelenítés oszlopként egy listában | A lapon az `Edit columns` gombbal |
| Keresés a mező alapján | A `Search` mező ebben is keres |
| Szűrés és összesítés a mező alapján | [Speciális lekérdezéssel](/reports/custom-reports/) |
| Nyomtatás a bizonylatokra | A `Show custom field on printed documents` beállítással, vagy egy [láblécbe, illetve témába](/customize/themes-and-footers/) illesztve |
| Alapértelmezett érték megadása | A lapon az `Form Defaults` gombbal |
| Értékesítési beszámoló a mező szerint | `Reports` → `Sales Invoice Totals by Custom Field` |
| Kitöltés egyszerre sok rekordnál | `Batch Update`: lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/) |

## Az ügyfelek egyéni mezői átkerülnek a bizonylataikra

Az ügyfélnél megadott mező, például az adószáma, lábléc vagy téma segítségével rányomtatható az ügyfél számláira, így csak egyszer kell beírnia.

## Számmezők a sorokban

A sorokra helyezett egyéni számmező a nyomtatott bizonylaton az oszlop alján összeget mutat. Ha az összegnek nincs értelme, mint például egy „Szélesség” mezőnél, jelölje be a mezőn a `Hide total amount` négyzetet.

## Egyéni mező, projekt, részleg vagy könyvelési számla?

| Mit szeretne | Mit használjon |
|---|---|
| További adatot rögzíteni, és esetleg szűrni is rá | Egyéni mezőt |
| Látni egy munka nyereségét | [Projektet](/accountants/divisions-and-projects/) |
| Eredménykimutatást és mérleget látni egy telephelyről | [Részleget](/accountants/divisions-and-projects/) |
| Összeget látni a pénzügyi kimutatásokban | Könyvelési számlát |

## Régebbi cégek

A régen létrehozott cégek mezői a `Settings` → `Obsolete Features` → `Classic Custom Fields` alatt lehetnek. Új mezőket a `Custom Fields` alatt hozzon létre.
