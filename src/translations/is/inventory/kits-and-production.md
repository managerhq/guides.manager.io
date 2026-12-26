---
title: "Sett og framleiðslupantanir"
description: "Seldu nokkrar vörur saman sem einn pakka og breyttu hráefnum í fullunnar vörur."
sourceHash: "874ed90b192b"
---
Tveir eiginleikar sjá um vörur sem eru settar saman úr öðrum vörum. Á þeim er einn munur: **sett** er aldrei sjálft til á lager, en **framleiðslupöntun** býr til nýja vöru sem er það.

| | Birgðasett | Framleiðslupöntun |
|---|---|---|
| Hvað það er | Pakki sem er seldur sem ein lína | Skráning á því að eitthvað var framleitt |
| Hefur eigið birgðamagn | Nei | Já: fullunna varan |
| Hvenær íhlutir fara af lager | Við sölu | Við framleiðslu |
| Hentar fyrir | Gjafasett, byrjendapakka, pakka sem eru settir saman við sölu | Framleiðslu, samsetningu á lager, umpökkun |

## Birgðasett

### Stofna sett

Farðu í `Settings` → `Inventory Kits` og smelltu á `New Inventory Kit`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Item code`, `Item name` | Hvernig settið birtist á skjölum |
| `Unit Name` | Valfrjálst |
| `Bill of materials` | Birgðavörurnar í einu setti og magn hverrar þeirra |
| Reitirnir undir `Autofill` | Sjálfgefin lýsing, söluverð og skattkóði (á skjánum „VSK%“) |
| `Custom income account` | Ef sala setta á að fara annað en á `Inventory - sales` |

### Selja sett

Veldu settið í reitnum `Item` á sölureikningi, sölupöntun eða tilboði. Viðskiptamaðurinn sér eina línu með einu verði.

Á bak við tjöldin lækkar magn hvers íhlutar um magn hans í hverju setti margfaldað með fjölda seldra setta, og kostnaðarverð hvers íhlutar færist á kostnaðarverð seldra vara.

::: example
„Byrjendasett fyrir kaffi“ inniheldur 1 kvörn og 2 poka af baunum og selst á 90. Þú selur 3 sett.

- Tekjur: 270.
- Birgðir: kvörnum fækkar um 3, baunapokum fækkar um 6.
- Kostnaðarverð seldra vara: 3 × einingakostnaður kvarnarinnar + 6 × einingakostnaður baunanna.
:::

Það er ekkert samsetningarskref og ekkert að telja fyrir settið sjálft.

## Framleiðslupantanir

Framleiðslupöntun segir: „þennan dag notuðum við þessi hráefni og framleiddum svona margar einingar af þessari vöru“.

### Uppsetning

1. Stofnaðu birgðavörur fyrir hráefnin og fyrir fullunnu vöruna.
2. Kveiktu á flipanum `Production Orders` með `Customize`.

### Skrá framleiðslu

Smelltu á `New Production Order`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Date` | Hvenær framleiðslunni lauk |
| `Reference` | Valfrjálst |
| `Inventory Location` | Hvar framleiðslan fór fram. Hráefnin eru tekin af þessari staðsetningu og fullunnu vörurnar settar á hana |
| `Description` | Valfrjálst |
| `Finished item`, `Qty` | Hvað þú framleiddir og hversu mikið |
| `Bill of materials` | Hvert hráefni og **heildarmagnið** sem notað var í alla lotuna, ekki á hverja einingu |
| `Add non-inventory cost into production` | Hakaðu við til að bæta við kostnaði sem er ekki hráefni. Hver lína hefur `Account` og `Amount` |

### Hvað hún gerir

- Magn hvers hráefnis lækkar.
- Magn fullunnu vörunnar hækkar.
- Kostnaður hráefnanna, á einingakostnaði þeirra þann dag, að viðbættum þeim kostnaði sem þú bættir við, verður kostnaðarverð fullunnu vörunnar.

::: example
Þú framleiðir 100 krukkur af sultu úr 40 kg af ávöxtum (einingakostnaður 2.00), 30 kg af sykri (einingakostnaður 1.00) og 100 krukkum (einingakostnaður 0.50). Þú bætir við 60 í vinnulaun.

| | Magn | Einingakostnaður | Kostnaður |
|---|--:|--:|--:|
| Ávextir | 40 | 2.00 | 80.00 |
| Sykur | 30 | 1.00 | 30.00 |
| Krukkur | 100 | 0.50 | 50.00 |
| Vinnulaun (viðbættur kostnaður) | | | 60.00 |
| **100 krukkur af sultu** | | | **220.00** |

Hver sultukrukka kostar 2.20.
:::

### Bæta við vinnulaunum og óbeinum kostnaði

`Add non-inventory cost into production` færir fjárhæð af öðrum lykli yfir í kostnaðarverð fullunnu vörunnar. Í dæminu eru 60 færðar í kredit á lykilinn sem þú velur, yfirleitt gjaldalykilinn fyrir laun, og verða hluti af `Inventory on hand`. Sá launakostnaður kemur síðan fram í rekstrarreikningnum sem kostnaðarverð seldra vara þegar sultan er seld, en ekki sem laun þegar þau voru greidd.

### Keyra Leiðréttingu á birgðakostnaði á eftir

Kostnaðarverð fullunninnar vöru ræðst af einingakostnaði hráefna hennar, og einingakostnaður fullunnu vörunnar sjálfrar er settur af `Inventory Cost Correction`. Keyrðu hana eftir að hafa skráð framleiðslupantanir. Hún ræður við keðjur, þar sem afurð einnar framleiðslupöntunar er hráefni annarrar. Sjá [Kostnaðarverð birgða](/inventory/costing/).

### Viðgerðir og endurbætur á vöru á lager

Framleiðslupöntun getur líka bætt kostnaði við vöru sem þú átt þegar, án þess að framleiða meira af henni. Skráðu vöruna í `Finished item` og 0 í `Qty`. Teldu upp varahlutina sem notaðir voru í `Bill of materials` og bættu vinnulaunum við með `Add non-inventory cost into production`.

Varahlutirnir fara af lager. Kostnaður þeirra, og vinnulaunin, bætast við verðmæti fullunnu vörunnar. Magn hennar helst óbreytt, svo meðalkostnaður hennar hækkar.

::: example
Bílasali heldur hverjum bíl sem er til sölu sem birgðavöru, og varahlutum líka sem birgðavörum. Áður en notaður bíll er seldur setur verkstæðið tvö ný dekk af lager undir hann og ver 80 í vinnulaun. Framleiðslupöntunin er með bílinn sem fullunna vöru með magnið 0, tvö dekk í framleiðsluseðlinum og 80 í viðbættan kostnað. Dekkin fara af lager og kostnaðarverð bílsins hækkar um kostnaðarverð dekkjanna að viðbættum 80. Þegar bíllinn er seldur verður allur sá kostnaður að kostnaðarverði seldra vara.
:::

### Gott að vita

- Framleiðsla er skráð í einu skrefi. Það er ekkert sérstakt stig fyrir „vörur í vinnslu“: skráðu framleiðslupöntunina þegar vörurnar eru tilbúnar.
- Ef hráefnin sem voru notuð í raun eru önnur en í uppskriftinni skaltu skrá það sem var notað í raun.
- Til að umpakka, til dæmis að skipta 25 kg sekk í 1 kg poka, skaltu nota framleiðslupöntun: hráefnið er 1 sekkur og fullunna varan er 25 pokar.

## Hvort á ég að nota?

- Þú geymir fullunnar vörur í hillunni og vilt vita hversu margar þær eru: framleiðslupöntun.
- Þú setur pakkann aðeins saman þegar hann er pantaður: sett.
