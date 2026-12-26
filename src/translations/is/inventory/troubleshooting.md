---
title: "Vandamál með birgðir og hvernig á að laga þau"
navTitle: "Vandamál með birgðir"
description: "Neikvætt magn, kostnaðarverð seldra vara sem er núll, staða á Negative inventory clearing og magn sem lækkar aldrei."
sourceHash: "2d39c5898243"
---
Flest birgðavandamál eiga sér eina af þremur orsökum: skjöl skráð í rangri röð, gátreitinn sem lætur reikning virka líka sem afhendingarseðil eða móttökuseðil, eða úreltan einingakostnað. Þessi síða telur upp einkennin og lausnina við hverju þeirra.

## Magn til staðar lækkar aldrei (eða hækkar aldrei)

**Einkenni.** Þú hefur selt mánuðum saman og `Qty on hand` er óbreytt. `Qty to deliver` er há tala.

**Orsök.** Ekki er hakað við `Also acts as delivery note` á sölureikningunum þínum og þú skráir ekki afhendingarseðla. Sama vandamál innkaupamegin: `Qty to receive` er há tala vegna þess að ekki er hakað við `Also acts as goods receipt` á innkaupareikningum.

**Lausn.**

1. Til framtíðar skaltu haka við reitinn í `Form Defaults` á flipunum `Sales Invoices` og `Purchase Invoices` (innkaupareikningar).
2. Fyrir reikninga sem þegar eru til skaltu nota `Batch Update` á þeim flipum til að haka við reitinn á þeim öllum í einu. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Kostnaðarverð seldra vara er núll, eða hagnaður virðist of hár

**Einkenni.** `Inventory - cost` er núll eða allt of lágt. `Inventory Profit Margin` sýnir framlegðarhlutfall nálægt 100%.

**Orsök.** Vörurnar hafa engan einingakostnað, eða einingakostnaðurinn er úreltur.

**Lausn.** Keyrðu `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, síðan `Apply Changes`. Sjá [Kostnaðarverð birgða](/inventory/costing/).

## Magn til ráðstöfunar eða Magn til staðar er neikvætt

**Einkenni.** Magn er undir núlli og sýnt með rauðu.

**Orsök.** Samkvæmt skrám þínum hefurðu selt eða afhent meira en þú hefur nokkurn tíma keypt eða móttekið. Manager leyfir þetta, því í raunveruleikanum er salan oft skráð á undan innkaupunum. Algengar ástæður:

| Ástæða | Lausn |
|---|---|
| Innkaupin hafa ekki verið skráð enn | Skráðu þau |
| Innkaupin eru dagsett á eftir sölunni | Leiðréttu dagsetninguna |
| Innkaupin voru skráð á aðra vöru | Breyttu innkaupunum og veldu rétta vöru |
| Sala var skráð tvisvar | Eyddu tvítekningunni |
| Birgðir voru til áður en þú byrjaðir að nota Manager | Skráðu upphafsstöðu fyrir vöruna |
| Einingar stemma ekki: keypt í kössum, selt í stykkjatali | Notaðu eina einingu alls staðar, eða umreiknaðu með framleiðslupöntun |

Smelltu á magnið til að sjá færslurnar í dagsetningaröð og finna hvar það varð fyrst neikvætt.

::: note Staðgreiðslusala á vörum sem þú átt ekki enn
Innborgun tekur vörurnar alltaf samstundis úr hillunni. Ef þú tekur við greiðslu fyrir eitthvað sem er uppselt verður varan neikvæð og ekkert birtist í `Qty to deliver` til að minna þig á að viðskiptamaðurinn bíður enn. Haltu þína eigin skrá yfir það sem þú skuldar. Eða skráðu söluna sem sölureikning án `Also acts as delivery note` og innborgun á móti þeim reikningi: vörurnar birtast þá í `Qty to deliver` þar til þú afhendir þær.
:::

## Staða á Negative inventory clearing

**Einkenni.** Lykill sem heitir `Negative inventory clearing` sýnir stöðu á flipanum `Summary`.

**Hvað þetta er.** Þegar magn vöru í eigu er núll eða neikvætt er ekkert í hillunni sem `Inventory on hand` getur metið til verðs. Kostnaðarfjárhæð sem enn loðir við vöruna er þá sýnd á `Negative inventory clearing` í staðinn, svo að `Inventory on hand` sýni aldrei annað en verðmæti birgða sem þú átt í raun.

Staða þar þýðir: þessar vörur eru með magnið núll eða minna og kostnaður þeirra hefur ekki verið gerður upp.

**Lausn.**

1. Smelltu á stöðuna. Manager telur upp vörurnar sem um ræðir.
2. Taktu á orsökinni: yfirleitt innkaup sem vantar eða eru of seint dagsett, eins og í töflunni hér að ofan.
3. Smelltu á `Recalculate` til að keyra `Inventory Cost Correction`.

Þegar varan er aftur komin með birgðir og kostnaður hennar hefur verið endurreiknaður hverfur staðan af sjálfu sér.

Ef lítil fjárhæð stendur eftir fyrir vöru sem þú hefur ekki lengur á lager er hnappurinn `New Journal Entry` á sama skjá. Hann útbýr færslu sem flytur völdu stöðurnar á `Inventory - cost`.

## Kostnaður alls á flipanum Birgðir stemmir ekki við efnahagsreikninginn

**Athugaðu.**

- `Negative inventory clearing`: fjárhæðir þar eru ekki í `Inventory on hand`.
- Sérsniðnir safnlyklar: vörur sem eru tengdar öðrum safnlykli eru í annarri línu efnahagsreikningsins.
- Dagsetningar: flipinn sýnir stöðuna í dag; efnahagsreikningurinn þinn gæti miðast við annan dag.

`Reports` → `Inventory Value Summary` stemmir af verðmæti í upphafi, hreyfingar og verðmæti í lok fyrir hverja vöru.

## Meðalkostnaður vöru virðist rangur

Smelltu á `Total cost` eða `Qty owned` vörunnar til að sjá lista yfir allar færslur með fjárhæðum.

| Það sem þú sérð | Merking |
|---|---|
| Innkaup með magni en engri fjárhæð, eða fjárhæð en engu magni | Lína sem var rangt skráð. Breyttu skjalinu |
| Innkaup í erlendum gjaldmiðli með undarlegu verðmæti | Gengið á þeim reikningi er rangt |
| Innkaupareikningur með verðum með skatti en engum skattkóða (á skjánum „VSK%“) | Skattur hefur verið tekinn með í kostnaðarverðið |
| Sala með mjög ólíkum einingakostnaði á nálægum dagsetningum | Einingakostnaður var sleginn inn handvirkt, eða leiðrétting er löngu tímabær. Keyrðu `Inventory Cost Correction` |

## Ég breytti gömlum innkaupum og ekkert gerðist með kostnaðarverð seldra vara

Einingakostnaður er aðeins uppfærður þegar þú keyrir `Inventory Cost Correction`. Keyrðu hana.

Ef tímabilið er læst verður einingakostnaði á því ekki breytt. Sjá [Læsingardagur](/accountants/lock-date/).

## Ég get ekki eytt birgðavöru

Hún er notuð á að minnsta kosti einu skjali. Manager telur þau upp. Hakaðu í staðinn við `Inactive` á vörunni: hún hverfur úr listum en saga hennar helst.
