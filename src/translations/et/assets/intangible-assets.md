---
title: "Immateriaalsed põhivarad ja amortisatsioon"
navTitle: "Immateriaalsed põhivarad"
description: "Tarkvara, litsentsid, patendid ja firmaväärtus. Sama põhimõte mis põhivara puhul, kuid asjade jaoks, mida ei saa katsuda."
sourceHash: "d767ff305c8a"
---
Immateriaalne põhivara on midagi väärtuslikku, millel ei ole füüsilist kuju ja mis kestab kauem kui aasta: ostetud tarkvara, litsents, patent, kaubamärk, frantsiisitasu, ettevõtte ostmisel tekkinud firmaväärtus.

Nagu tavalise (materiaalse) põhivara puhul, jaotatakse selle maksumus kasuliku eluea peale. Immateriaalse põhivara puhul nimetatakse seda jaotamist kulumi asemel **amortisatsiooniks**. Kõik muu toimib samamoodi.

| Põhivara | Immateriaalne põhivara |
|---|---|
| Vahekaart `Fixed Assets` | Vahekaart `Intangible Assets` |
| Vahekaart `Depreciation Entries` | Vahekaart `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Sammud

1. Lülita vahekaardid `Intangible Assets` ja `Amortization Entries` sisse valiku `Customize` alt.
2. Loo vara: `New Intangible Asset`, millele annad väärtused `Item name` ja `Amortization rate`.
3. Kirjenda ost tasumise või ostuarvega. Vali real `Intangible assets, at cost` ja seejärel vara.
4. Kirjenda iga perioodi lõpus amortisatsioon nupuga `New Amortization Entry` või lase see välja arvutada aruandel `Reports` → `Amortization Calculation Worksheet` ja klõpsa aruandes nuppu `New Amortization Entry`.
5. Kui vara müüakse või sellel ei ole enam väärtust, muuda seda, märgi `Disposed intangible asset` ja sisesta kuupäev. Kui müüsid vara, kirjenda kõigepealt laekumine kontole `Intangible assets, at cost` → vara, täpselt nagu põhivara puhul.

Iga sammu üksikasjade kohta loe juhendit [Põhivara ja kulum](/assets/fixed-assets/) ja asenda nimed ülaltoodud tabeli järgi.

Kui vara oli sul olemas juba enne Manageri kasutuselevõttu, sisesta selle soetusmaksumus ja senine amortisatsioon menüüs `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Vara, mis ei tekkinud ostust
Iga immateriaalset põhivara ei osteta ühe tehinguga. Osa ostetava ettevõtte hinnast võib olla firmaväärtus või kliendinimekiri. Arenduskulud, mille kirjendasid algul kuludena, tuleb võib-olla hiljem kajastada varana, näiteks patendina. Sellistel juhtudel tõstab summa ümber [pearaamatu kanne](/accountants/journal-entries/): deebet `Intangible assets, at cost` → vara, kreedit konto, kus kulu praegu on. Millal see on lubatud, otsustavad sinu raamatupidamisstandardid.
:::

## Mis läheb arvesse

| Tavaliselt immateriaalne põhivara | Tavaliselt kulu |
|---|---|
| Mitmeaastase litsentsiga välja ostetud tarkvara | Tarkvara kuutellimused |
| Patent või kaubamärk, mille omandamise eest maksid | Pikendamistasud |
| Mitut aastat kattev frantsiisi- või litsentsitasu | Iga-aastased litsentsitasud |
| Ettevõtte ostmisel makstud firmaväärtus | Reklaam, koolitus |

Immateriaalse vara raamatupidamis- ja maksureeglid on riigiti erinevad. Küsi oma raamatupidajalt, millised sinu kuludest tingimustele vastavad.
