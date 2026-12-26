---
title: "Kostnaðarverð birgða"
description: "Hvernig Manager reiknar út hvað vörurnar sem þú seldir kostuðu þig. Meðalkostnaður, einingakostnaður og leiðréttingin á birgðakostnaði sem þú þarft að keyra."
sourceHash: "88594c6d35e8"
---
Þegar þú selur vöru þarf Manager að vita hvað varan kostaði þig til að geta sýnt hagnaðinn. Ef þú hefur keypt sömu vöruna á mismunandi verði í gegnum tíðina, hvaða verð gildir þá?

## Meðalkostnaður

Manager notar **hlaupandi vegið meðaltal**. Litið er á allar einingar vöru sem einn pott. Við hver innkaup bætast magn þeirra og kostnaður í pottinn. Kostnaður einnar einingar er heildarkostnaður pottsins deilt með magni hans. Hver sala tekur einingar út á því meðaltali.

::: example
Þú kaupir 10 á 5.00 og síðan 10 á 7.00. Þú átt 20 einingar sem kostuðu 120.00, svo meðaltalið er 6.00. Þú selur 8: kostnaðarverð þeirra er 48.00. Þú átt enn 12 einingar á 6.00, að verðmæti 72.00.
:::

Prófaðu. Keyptu á mismunandi verði og seldu, og fylgstu með meðaltalinu.

<div data-widget="average-cost"></div>

Taktu eftir þessu:

- Innkaup á nýju verði hreyfa meðaltalið fyrir allt sem er til á lager.
- Sala hreyfir ekki meðaltalið.
- Söluverðið kemur kostnaðarverðinu ekkert við.

## Hvar Manager geymir kostnaðinn: einingakostnaður

Manager geymir kostnað á einingu fyrir hverja vöru sem dagsettan lista, undir `Settings` → `Inventory Unit Costs`. Hver færsla hefur `Date`, `Inventory Item` og `Unit cost` í grunngjaldmiðlinum þínum.

Þegar þú selur vöru, afskrifar hana eða notar hana í framleiðslu flettir Manager upp einingakostnaði vörunnar **á dagsetningu færslunnar eða fyrr** og notar þann nýjasta. Færsla gildir þar til önnur með síðari dagsetningu tekur við.

| Ef | Þá |
|---|---|
| Varan hefur einingakostnað á söludegi eða fyrr | Kostnaðarverð sölunnar = magn × sá einingakostnaður |
| Varan hefur alls engan einingakostnað | Kostnaðarverð sölunnar = núll. Magn hreyfist samt. Hagnaður þinn er ofmetinn þar til þú lagar þetta |

## Leiðrétting á birgðakostnaði

Einingakostnaður er **ekki** uppfærður sjálfkrafa í hvert sinn sem þú kaupir. Þú uppfærir hann með því að keyra `Inventory Cost Correction`.

Hún les í dagsetningaröð í gegnum öll innkaup, sölu, afskriftir og framleiðslupantanir fyrir hverja vöru, reiknar hlaupandi meðaltalið á hverjum tímapunkti og ber niðurstöðuna saman við þann einingakostnað sem þú ert með. Síðan sýnir hún þér hverju hún leggur til að breyta.

### Keyra hana

1. Farðu í `Settings` → `Inventory Unit Costs` og smelltu á `Inventory Cost Correction`. Eða smelltu á `Recalculate` fyrir ofan dálkinn `Total cost` á flipanum `Inventory Items`.
2. Manager telur upp, vöru fyrir vöru, hvaða einingakostnað hann myndi stofna, uppfæra eða eyða.
3. Láttu hakið standa við það sem þú samþykkir og smelltu á `Apply Changes`.

Skýrslurnar þínar breytast samstundis: kostnaðarverð seldra vara, hagnaður og verðmæti birgða nota öll nýja einingakostnaðinn.

### Hvenær á að keyra hana

- Áður en þú skoðar hagnað tímabils: að minnsta kosti mánaðarlega.
- Eftir að hafa skráð eða leiðrétt innkaup sem eru dagsett aftur í tímann.
- Eftir að hafa skráð framleiðslupantanir.
- Í árslok, áður en tímabilinu er læst.

### Hvers vegna hún er ekki sjálfvirk

Breyting á einum innkaupum getur breytt kostnaðarverði allrar síðari sölu þeirrar vöru og alls sem framleitt er úr henni. Ef það gerðist hljóðalaust í hvert sinn sem þú vistar skjal myndu eldri tölur hreyfast án viðvörunar. Þar sem þú keyrir hana þegar þér hentar ræður þú því hvenær tölurnar breytast.

Hún virðir [læsingardaginn](/accountants/lock-date/): einingakostnaður á læstu tímabili er látinn ósnertur.

### Þú getur líka sett einingakostnað handvirkt

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Gagnlegt fyrir staðalkostnað, eða til að gefa vöru fyrsta kostnaðarverð sitt daginn sem þú byrjar.

## Sama dæmið með dagsetningum

| Dags | Skjal | Magn | Verðmæti | Magn til ráðstöfunar | Kostnaður alls | Meðaltal |
|---|---|--:|--:|--:|--:|--:|
| 1. mars | Innkaupareikningur, 10 á 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mars | Innkaupareikningur, 10 á 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mars | Sölureikningur, 8 á 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` stofnar einn einingakostnað fyrir vöruna: 15. mars, 6.00. Salan 15. mars bókast þá svona:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 96.00 | |
| Birgðasala | | 96.00 |
| Birgðir, kostnaðarverð | 48.00 | |
| Birgðir til staðar | | 48.00 |

Þar til þú keyrir hana hefur varan engan einingakostnað og síðustu tvær línurnar eru núll.

## Hvað fer inn í kostnaðarverðið

| Skjal | Áhrif á kostnaðarverð |
|---|---|
| Innkaupareikningur, greiðsla eða útgjaldakrafa með vörunni | Bætir línufjárhæðinni, umreiknaðri í grunngjaldmiðil á gengi skjalsins, við `Inventory on hand` |
| `Freight-in` á innkaupareikningi | Bætir sendingarkostnaði, tollum og sambærilegum kostnaði við birgðavörurnar á þeim reikningi, skipt í hlutfalli við verðmæti hverrar línu |
| Innkaupalína með vörunni og tómum reit `Qty` | Bætir fjárhæðinni við verðmæti vörunnar án þess að breyta magninu. Sjá [Flutningskostnaður sem annar aðili rukkar](#freight-billed-by-someone-else) |
| Debetreikningur | Tekur fjárhæðina sem skilað var út |
| Framleiðslupöntun | Kostnaðarverð fullunnu vörunnar er hráefnin sem notuð voru að viðbættum öðrum kostnaði sem þú bætir við. Sjá [Sett og framleiðslupantanir](/inventory/kits-and-production/) |
| Upphafsstaða | Magn til ráðstöfunar × meðalkostnaðurinn sem þú slærð inn |

Skattur sem þú getur fengið endurgreiddan er ekki hluti af kostnaðarverði.

### Dæmi um flutningskostnað

Innkaupareikningur er með tvær línur: vara A á 600 og vara B á 400. Sendingarkostnaður er 100. Hakaðu við `Freight-in` og bættu við línu upp á 100.

- Kostnaðarverð vöru A verður 600 + 60 = 660.
- Kostnaðarverð vöru B verður 400 + 40 = 440.

### Flutningskostnaður sem annar aðili rukkar

`Freight-in` virkar aðeins þegar sendingarkostnaðurinn er á sama innkaupareikningi og vörurnar. Oft er hann það ekki: flutningsfyrirtæki, tollmiðlari eða tollurinn sendir þér sérstakan reikning, eða þú greiðir þeim á staðnum.

Þann kostnað bætir þú handvirkt við vörurnar. Á innkaupareikningnum eða greiðslunni fyrir flutninginn:

1. Bættu við línu og veldu birgðavöruna sem kostnaðurinn tilheyrir.
2. Hreinsaðu reitinn `Qty` svo hann sé tómur.
3. Sláðu kostnaðinn inn sem fjárhæð og segðu í lýsingunni hvað þetta er.

Fjárhæðin bætist við verðmæti vörunnar á `Inventory on hand`. Magnið breytist ekki, svo meðalkostnaður vörunnar hækkar. Bættu við einni línu fyrir hverja vöru sem á hlut í kostnaðinum.

::: example
Þú kaupir 100 einingar á 4.00 af birgi. Sendill rukkar þig um 20.00 fyrir að afhenda þær. Á reikningi sendilsins bætirðu við línu með vörunni, engu magni og 20.00. Varan stendur nú í 100 einingum sem kostuðu 420.00: meðaltalið er 4.20.
:::

Sams konar lína virkar á reikningi birgisins sjálfs, í stað `Freight-in`, þegar ekki á að skipta kostnaðinum í hlutfalli við verðmæti. Þung og ódýr vara á ef til vill að bera meira af sendingarkostnaðinum en létt og dýr. Þú ákveður skiptinguna.

Skjölin tvö mega hafa mismunandi dagsetningar. Viðbótarkostnaðurinn gildir frá dagsetningu flutningsskjalsins. Keyrðu `Inventory Cost Correction` á eftir.

## Hvenær kostnaður er gjaldfærður

Kostnaðarverð seldra vara er skráð á **dagsetningu reikningsins** (eða dagsetningu innborgunar, ef um staðgreiðslusölu er að ræða), ekki á afhendingardegi. Tekjur og kostnaður þeirra lenda á sama tímabili.

## Upphafsstaða þarf líka einingakostnað

Upphafsstaða setur magnið og verðmætið sem þú byrjar með. Hún stofnar ekki einingakostnað. Eftir að hafa skráð upphafsstöður skaltu annaðhvort keyra `Inventory Cost Correction` þegar einhverjar færslur eru komnar, eða bæta við einingakostnaði fyrir hverja vöru, dagsettum á upphafsdegi þínum og jöfnum meðalkostnaði hennar í upphafi.

## Reiturinn Aðferð verðmats

Hver vara hefur reitinn `Valuation method` með valkostunum `First in, first out`, `Weighted average cost` og `Manual`. Hann skráir hvaða aðferð þú notar fyrir vöruna og hægt er að sýna hann sem dálk. `Inventory Cost Correction` reiknar hlaupandi vegið meðaltal.

Skýrslan `Inventory Costing Calculation Worksheet` getur metið lokabirgðir þínar á tilteknum degi annaðhvort eftir aðferðinni fyrst inn, fyrst út eða eftir vegnu meðaltali. Hún er hjálpartæki við útreikninga og breytir ekki bókhaldinu þínu.

## Fyrir bókara

::: accountant
- Birgðabókhaldið er samfellt. Innkaup eru eignfærð á safnlykil birgða; kostnaðarverð seldra vara er gjaldfært á söludegi á dagsetta einingakostnaðinum.
- Einingakostnaður er tímaröð í stofngögnum, ekki lag á færslustigi. Ef einingakostnaðarfærslu er breytt eða eytt er kostnaður allra úttekta innan gildistíma hennar endurreiknaður.
- Leiðréttingin fer í gegnum hverja vöru í tímaröð, heldur utan um hlaupandi magn og verðmæti, setur einingakostnaðinn á hverjum degi með úttektum sem verðmæti ÷ magn og sameinar samliggjandi færslur með sama kostnaði. Hún ítrar þannig að keðjur framleiðslupantana renni saman í stöðuga niðurstöðu.
- Úttektir sem myndu færa magn undir núll fá kostnaðarverð þegar síðari innfærslur hafa komið magninu aftur í núll eða hærra.
- Við gerð skýrslna er verðmæti hverrar vöru sem er með núll eða neikvætt magn í eigu, en á eftirstandandi verðmæti, fært á `Negative inventory clearing`. Sjá [Vandamál með birgðir](/inventory/troubleshooting/).
- `Inventory Value Summary` á að stemma við safnlykla birgða í efnahagsreikningnum.
:::
