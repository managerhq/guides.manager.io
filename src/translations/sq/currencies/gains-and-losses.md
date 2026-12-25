---
title: "Fitimet dhe humbjet nga kursi i këmbimit"
description: "Nga vjen shifra te llogaria „Fitimi (humbja) nga kursi këmbimit valutor“, dallimi midis të realizuarës dhe të parealizuarës, dhe si ta kontrolloni."
sourceHash: "4ab156596423"
---
Nëse mbani gjendje në valutë të huaj, pasqyra juaj e të ardhurave ka një rresht të quajtur `Foreign exchange gains (losses)`. Ju nuk regjistroni kurrë asgjë në të. Kjo faqe shpjegon si arrin Manager te kjo shifër.

## Llogaritja

Sa herë që nxirret një raport për një datë, Manager bën këtë për çdo llogari bankare, klient, furnitor, punonjës dhe llogari të veçantë në valutë të huaj:

1. Mbledh gjendjen në **valutën e huaj** deri në datën e raportit.
2. Mbledh vlerën me të cilën ajo gjendje është regjistruar në **valutën bazë**, duke përdorur kursin me të cilin është futur çdo transaksion.
3. E konverton gjendjen në valutë të huaj me **kursin e mbylljes**: kursin më të fundit të këmbimit në datën e raportit ose para saj.
4. Diferenca midis 3 dhe 2 është fitimi ose humbja.

Bilanci e tregon gjendjen me vlerën sipas kursit të mbylljes. Fitimi ose humbja shkon te `Foreign exchange gains (losses)`.

Për një periudhë, pasqyra e të ardhurave tregon **ndryshimin** e kësaj shifre midis ditës para fillimit të periudhës dhe ditës kur ajo mbaron.

::: example
Një llogari bankare në euro ka 5,000 EUR. Eurot mbërritën kur kursi ishte 1.08, prandaj në libra ato mbahen me 5,400 USD.

| Data e raportit | Kursi i mbylljes | Vlera në bilanc | Fitimi (humbja) deri më sot |
|---|--:|--:|--:|
| 31 mars | 1.10 | 5,500 | 100 |
| 30 prill | 1.07 | 5,350 | (50) |

Pasqyra e të ardhurave për prillin tregon një humbje prej 150: lëvizjen nga +100 në −50.
:::

## Të realizuara dhe të parealizuara

| | Kuptimi |
|---|---|
| **I parealizuar** | Gjendja është ende e hapur. Fitimi ekziston në letër dhe do të ndryshojë me kursin e ardhshëm |
| **I realizuar** | Gjendja është shlyer ose është konvertuar. Fitimi është përfundimtar |

Pasqyra e të ardhurave **nuk** i ndan të dyja. `Foreign exchange gains (losses)` është totali.

Për të parë pjesën e realizuar, përdorni `Reports` → `Realized Currency Gains and Losses`. Ai liston shlyerjet me `Acquisition cost`, `Settlement amount` dhe `Realized Gain` të tyre. Pjesa e parealizuar është shifra e pasqyrës së të ardhurave minus totalin e këtij raporti.

::: accountant
Raporti i të realizuarave i bashkon të gjitha gjendjet në një fond **për çdo valutë**, jo për çdo llogari, dhe çdo pakësim të fondit e vlerëson me kursin mesatar të fondit. Prandaj një transfertë ndërmjet dy llogarive në të njëjtën valutë të huaj nuk është realizim. Nëse rregullat tuaja tatimore kërkojnë një metodë tjetër, si „hyrja e parë, dalja e parë“ sipas faturës, llogariteni jashtë Manager-it.
:::

## Kursi që ka më shumë rëndësi: kursi i mbylljes

Vlera në bilanc e çdo gjendjeje në valutë të huaj varet nga kursi më i fundit i këmbimit në datën e raportit ose para saj. Nëse kursi juaj i fundit i euros është i janarit dhe nxirrni një bilanc për qershorin, eurot vlerësohen me kursin e janarit.

Para se të nxirrni raportet e fundit të periudhës, futni kursin për datën e fundit të periudhës. Shihni [Konfigurimi i valutave](/currencies/setup/).

Nëse nuk ka asnjë kurs, Manager përdor kursin fillestar të këmbimit dhe, nëse nuk ka as të tillë, përdor 1.

## Pse ndryshon shifra kur unë nuk ndryshoj asgjë

Sepse ajo rillogaritet çdo herë. Shtimi i një kursi të ri këmbimi e ndryshon kursin e mbylljes për çdo raport me datë të njëjtë ose të mëvonshme. Kjo është e qëllimshme: kështu gjendjet mbeten në vlerën aktuale.

Raportet për një periudhë të kaluar nuk ndryshojnë, përveç nëse shtoni ose ndryshoni një kurs me datë brenda asaj periudhe ose para saj, ose ndryshoni transaksione në të. Përdorni [datën e mbylljes](/accountants/lock-date/) për ta parandaluar këtë.

## Kontrolli i një gjendjeje

1. Te `Summary`, klikoni llogarinë e kontrollit, për shembull `Accounts receivable`.
2. Klikoni gjendjen e klientit në valutë të huaj.
3. Lista e transaksioneve tregon çdo vlerë në valutën e klientit dhe në valutën bazë, si dhe rivlerësimin si rresht më vete.

Një gjendje zero në valutë të huaj me një gjendje jozero në valutën bazë është normale: ajo vlerë në valutën bazë është fitimi ose humbja e realizuar nga transaksionet e shlyera.

## Probleme të zakonshme

| Simptoma | Shkaku i mundshëm |
|---|---|
| Një fitim ose humbje shumë e madhe | Mungon kursi i këmbimit për valutën (prandaj u përdor 1), një kurs është futur mbrapsht, ose një dokument është ruajtur me kurs të gabuar |
| Një faturë e paguar plotësisht tregon ende një gjendje të vogël | Arkëtimi nuk kishte vlerë në valutë, prandaj u përdor kursi i tabelës. Ndryshoni arkëtimin dhe shkruani vlerën në valutë të huaj |
| Gjendja e një llogarie bankare në valutë të huaj në Manager ndryshon nga ajo e bankës | Krahasojini në valutën e **huaj**. Vlera në valutën bazë nuk do të përputhet kurrë me asgjë që tregon banka |
| Shfaqen fitime në një llogari që ju mendoni se është në valutën bazë | Fusha e saj `Currency` është plotësuar. Kontrolloni kartelën |

## A duhet të bëj ndonjëherë një regjistrim kontabël rivlerësimi?

Jo. Dhe mos bëni një të tillë „për siguri“: Manager do ta zbatonte gjithsesi rivlerësimin e vet dhe fitimi do të numërohej dy herë.
