---
title: "Komplektid ja tootmistellimused"
description: "Müü mitut artiklit ühe komplektina ja muuda materjalid valmistoodanguks."
sourceHash: "874ed90b192b"
---
Teistest artiklitest koosnevate artiklite jaoks on kaks funktsiooni. Need erinevad ühe asja poolest: **komplekti** ennast ei ole kunagi laos, **tootmistellimus** aga valmistab uue artikli, mis on laos.

| | Laoartikli komplekt | Tootmistellimus |
|---|---|---|
| Mis see on | Kogum, mida müüakse ühe reana | Kirje millegi valmistamise kohta |
| Kas sellel on oma laokogus | Ei | Jah: valmistoode |
| Millal komponendid laost lahkuvad | Müügi hetkel | Tootmise hetkel |
| Milleks sobib | Kinkekomplektid, stardipakid, müügi ajal kokku pandavad komplektid | Tootmine, lattu komplekteerimine, ümberpakendamine |

## Laoartikli komplektid

### Komplekti loomine

Ava `Settings` → `Inventory Kits` ja klõpsa `New Inventory Kit`.

| Väli | Mida sisestada |
|---|---|
| `Item code`, `Item name` | Kuidas komplekt dokumentidel kuvatakse |
| `Unit Name` | Valikuline |
| `Bill of materials` | Ühes komplektis olevad laoartiklid ja igaühe kogus |
| Jaotise `Autofill` väljad | Vaikimisi kirjeldus, müügihind ja käibemaksu kood |
| `Custom income account` | Kui komplektide müük peaks minema mujale kui kontole `Inventory - sales` |

### Komplekti müümine

Vali komplekt müügiarve, tellimuse või hinnapakkumuse väljal `Item`. Klient näeb ühte rida ühe hinnaga.

Telgitagustes väheneb iga komponendi kogus selle võrra, mis saadakse, kui komponendi kogus ühes komplektis korrutada müüdud komplektide arvuga, ja iga komponendi omahind läheb müüdud kaupade kuluks.

::: example
„Kohvi stardikomplekt“ sisaldab 1 kohviveskit ja 2 pakki ube ning seda müüakse hinnaga 90. Müüd 3 komplekti.

- Tulu: 270.
- Ladu: kohviveskeid 3 võrra vähem, oapakke 6 võrra vähem.
- Müüdud kaupade kulu: 3 × kohviveski ühiku omahind + 6 × ubade ühiku omahind.
:::

Kokkupanemise sammu ei ole ja komplekti enda kohta ei ole midagi üle lugeda.

## Tootmistellimused

Tootmistellimus ütleb: „sel kuupäeval kasutasime neid materjale ja valmistasime nii palju seda artiklit“.

### Seadistamine

1. Loo laoartiklid materjalide ja valmistoote jaoks.
2. Lülita `Production Orders` sisse nupu `Customize` alt.

### Tootmise kirjendamine

Klõpsa `New Production Order`.

| Väli | Mida sisestada |
|---|---|
| `Date` | Millal tootmine lõpetati |
| `Reference` | Valikuline |
| `Inventory Location` | Kus see toimus. Materjalid võetakse sellest asukohast ja valmistoodang pannakse samasse asukohta |
| `Description` | Valikuline |
| `Finished item`, `Qty` | Mida valmistasid ja kui palju |
| `Bill of materials` | Iga materjal ja kogu partii jaoks kasutatud **kogus kokku**, mitte ühiku kohta |
| `Add non-inventory cost into production` | Märgi, et lisada kulusid, mis ei ole materjalid. Igal real on `Account` ja `Amount` |

### Mida see teeb

- Iga materjali kogus väheneb.
- Valmistoote kogus suureneb.
- Materjalide maksumusest, arvestatuna nende ühikute omahindadega sel kuupäeval, ja sinu lisatud kuludest kokku saab valmistoodangu omahind.

::: example
Valmistad 100 purki moosi 40 kg puuviljadest (ühiku omahind 2.00), 30 kg suhkrust (ühiku omahind 1.00) ja 100 purgist (ühiku omahind 0.50). Lisad tööjõukulu 60.

| | Kogus | Ühiku omahind | Maksumus |
|---|--:|--:|--:|
| Puuviljad | 40 | 2.00 | 80.00 |
| Suhkur | 30 | 1.00 | 30.00 |
| Purgid | 100 | 0.50 | 50.00 |
| Tööjõud (lisatud kulu) | | | 60.00 |
| **100 purki moosi** | | | **220.00** |

Iga moosipurgi omahind on 2.20.
:::

### Tööjõukulu ja üldkulude lisamine

`Add non-inventory cost into production` viib summa teiselt kontolt valmistoodangu omahinda. Näites kantakse 60 sinu valitud konto kreeditisse, tavaliselt on see palgakulu konto, ja sellest saab osa kontost `Inventory on hand`. See palgakulu jõuab kasumiaruandesse müüdud kaupade kuluna siis, kui moos müüakse, mitte palgana siis, kui see välja maksti.

### Käivita pärast seda Inventory Cost Correction

Valmistoote omahind sõltub selle materjalide ühikute omahindadest ning valmistoote enda ühiku omahinna määrab `Inventory Cost Correction`. Käivita see pärast tootmistellimuste sisestamist. See saab hakkama ka ahelatega, kus ühe tootmistellimuse toodang on teise materjal. Vaata [Laoartiklite omahind](/inventory/costing/).

### Laos oleva artikli remont ja parendused

Tootmistellimusega saab lisada kulu ka artiklile, mis sul juba laos on, ilma seda juurde valmistamata. Sisesta artikkel väljale `Finished item` ja pane välja `Qty` väärtuseks 0. Loetle kasutatud osad jaotises `Bill of materials` ja lisa tööjõukulu valikuga `Add non-inventory cost into production`.

Osad lahkuvad laost. Nende maksumus ja tööjõukulu lisatakse valmistoote väärtusele. Selle kogus jääb samaks, seega keskmine omahind tõuseb.

::: example
Automüüja hoiab iga müügis olevat autot laoartiklina ja laoartiklid on ka varuosad. Enne kasutatud auto müümist paneb töökoda sellele laost kaks uut rehvi ja kulutab tööle 80. Tootmistellimusel on valmistooteks auto kogusega 0, materjaliandmikus kaks rehvi ja lisatud kulu 80. Rehvid lahkuvad laost ja auto omahind tõuseb rehvide maksumuse ja 80 võrra. Kui auto müüakse, saab kogu sellest omahinnast müüdud kaupade kulu.
:::

### Hea teada

- Tootmine kirjendatakse ühe sammuga. Eraldi „lõpetamata toodangu“ etappi ei ole: sisesta tootmistellimus siis, kui kaup on valmis.
- Kui tegelikult kasutatud materjalid erinevad retseptist, sisesta see, mida tegelikult kasutati.
- Ümberpakendamiseks, näiteks 25 kg koti jagamiseks 1 kg kottideks, kasuta tootmistellimust: materjal on 1 suur kott ja valmistoode on 25 väikest kotti.

## Kumba kasutada?

- Hoiad valmistoodangut riiulil ja tahad teada, kui palju seda on: tootmistellimus.
- Paned komplekti kokku alles siis, kui see tellitakse: komplekt.
