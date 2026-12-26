---
title: "Grunnatriði birgða"
description: "Hvað birgðavara er, hvernig þú stofnar hana og hvað gerist þegar þú kaupir hana og selur."
sourceHash: "8b1343ea0c40"
---
Birgðavara er áþreifanlegur hlutur sem þú kaupir eða framleiðir, geymir og selur. Manager heldur utan um tvennt varðandi hana: **hversu margar einingar** þú átt og **hvað þær kostuðu þig**.

Notaðu birgðavörur þegar þú þarft að vita magn eða hagnað af hverri vöru. Ef þú selur eingöngu þjónustu, eða kaupir vörur og notar þær strax, þarftu ekki á þeim að halda. Fyrir þjónustu og gjöld sem þú reikningsfærir aftur og aftur skaltu nota utanbirgðavörur: sjá [Sölureikningar](/sales/sales-invoices/).

## Hugmyndin í einni málsgrein

Kaup á birgðum eru ekki gjöld. Þú skiptir peningum fyrir vörur og vörurnar standa í efnahagsreikningnum þínum á lyklinum `Inventory on hand`. Þegar þú selur vöru gerist tvennt: söluverðið er tekjur (`Inventory - sales`) og kostnaðarverð vörunnar færist af `Inventory on hand` yfir á gjöld (`Inventory - cost`). Mismunurinn er framlegð þín af sölunni.

## Stofna vöru

Kveiktu á flipanum `Inventory Items` með `Customize`. Opnaðu hann og smelltu á `New Inventory Item`.

| Reitur | Hvað hann gerir |
|---|---|
| `Item code` | Valfrjálst. Vörunúmer eða SKU. Birtist sem „númer - heiti“. Ekki nota raðnúmer: þá yrði hvert eintak að sérstakri vöru |
| `Item name` | Það sem varan heitir á skjölum |
| `Unit Name` | Valfrjálst: stk., kassi, kg, metri. Prentast á eftir magni. Vara hefur eina einingu, svo þú skalt kaupa hana, selja og telja í þeirri einingu |
| `Valuation method` | Merking sem skráir hvaða aðferð þú notar. Sjá [Kostnaðarverð birgða](/inventory/costing/) um það hvernig Manager reiknar kostnaðarverð |
| `Division` | Ef þú notar víddir |
| `Control account` | Ef þú hefur stofnað sérsniðna safnlykla fyrir birgðir |
| `Reorder point` | Hakaðu við til að stilla `Qty desired`: það magn sem þú vilt eiga. Manager segir þér þá hversu mikið þarf að panta |
| `Custom income account` | Hakaðu við til að færa sölu þessarar vöru á annan lykil en `Inventory - sales` |
| `Custom expense account` | Hakaðu við til að færa kostnaðarverð seldra vara fyrir hana á annan lykil en `Inventory - cost` |
| `Autofill` → `Line description` | Texti sem settur er á línu þegar varan er valin |
| `Autofill` → `Purchases` → `Unit price` | Venjulegt innkaupsverð þitt |
| `Autofill` → `Sales` → `Unit price` | Venjulegt söluverð þitt |
| `Autofill` → `Tax Code` | Skattkóðinn (á skjánum „VSK%“) sem settur er á línuna |
| `Hide item name on printed documents` | Prentar aðeins vörunúmerið |
| `Inactive` | Felur vöru sem þú selur ekki lengur |

Ef þú breytir síðar sjálfvirkt útfylltum verðum eða texta vöru hefur það aðeins áhrif á ný skjöl. Skjöl sem þú hefur þegar skráð halda sínum tölum.

Ný vara hefur ekkert magn. Fyrir birgðir sem þú átt nú þegar skaltu skrá upphafsstöðu: sjá [Upphafsstöður](/accountants/starting-balances/).

Þegar þú bætir við fyrstu vörunni birtast fjórir lyklar í lyklarammanum þínum:

| Lykill | Tegund | Geymir |
|---|---|---|
| `Inventory on hand` | Eign | Kostnaðarverð birgða sem þú átt |
| `Inventory - sales` | Tekjur | Sölu birgðavara |
| `Inventory - cost` | Gjöld | Kostnaðarverð varanna sem þú seldir |
| `Negative inventory clearing` | Eign | Yfirleitt tómur. Sjá [Vandamál með birgðir](/inventory/troubleshooting/) |

## Kaupa birgðir

Veldu vöruna á línu á innkaupareikningi (eða á greiðslu, ef þú greiðir á staðnum). Sláðu inn magnið og verðið sem þú greiddir.

Kaup á 10 einingum á 5.00:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Birgðir til staðar | 50.00 | |
| Viðskiptaskuldir | | 50.00 |

Engin gjöld enn sem komið er.

## Selja birgðir

Veldu vöruna á línu á sölureikningi (eða á innborgun, ef um staðgreiðslusölu er að ræða). Sláðu inn magnið og söluverðið.

Sala á 4 einingum á 12.00, sem kostuðu 5.00 hver:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 48.00 | |
| Birgðasala | | 48.00 |
| Birgðir, kostnaðarverð | 20.00 | |
| Birgðir til staðar | | 20.00 |

Framlegð: 28.00. Þú slærð aldrei inn seinni tvær línurnar. Manager bætir þeim við og notar einingakostnað vörunnar á söludeginum.

::: warning Tvennt sem þú verður að gera til að þetta virki
**1. Segðu Manager hvenær vörur berast í raun og hvenær þær fara.** Reikningur breytir því hver á vörurnar. Hann færir þær hvorki í hilluna þína né úr henni nema þú hakir við `Also acts as goods receipt` (innkaupareikningar) eða `Also acts as delivery note` (sölureikningar), eða skráir sérstaka móttökuseðla og afhendingarseðla. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

**2. Haltu einingakostnaði uppfærðum.** Kostnaðarverð sölu kemur úr einingakostnaði vörunnar og einingakostnaður er uppfærður þegar þú keyrir `Inventory Cost Correction`. Ef vara hefur engan einingakostnað er sala hennar skráð með kostnaðarverðið núll. Sjá [Kostnaðarverð birgða](/inventory/costing/).
:::

## Skil og skipti

Vörur sem koma til baka frá viðskiptamanni sem þú gerðir reikning á eru skráðar með [kreditreikningi](/sales/credit-notes/). Vörur sem þú sendir til baka til birgis sem gerði þér reikning eru skráðar með [debetreikningi](/purchases/debit-notes/).

Þegar enginn reikningur kemur við sögu, vegna þess að vörurnar voru greiddar á staðnum, geturðu skráð skipti í einu skjali. Settu hverja vöru á sína línu og sláðu inn **neikvætt** magn fyrir vöruna sem er skilað.

| Hver | Skjal | Jákvætt magn | Neikvætt magn |
|---|---|---|---|
| Viðskiptamaður skiptir vöru | Innborgun | Varan sem viðskiptamaðurinn tekur | Varan sem viðskiptamaðurinn skilar |
| Þú skiptir vöru hjá birgi | Greiðsla | Varan sem þú færð | Varan sem þú sendir til baka |

Notaðu sama verð og skattkóða á vöruna sem er skilað og á upphaflegu sölunni eða kaupunum. Samtalan er verðmunurinn. Neikvæð samtala þýðir að peningarnir fara í hina áttina: á innborgun ertu að endurgreiða viðskiptamanninum.

::: example
Viðskiptamaður sem greiddi 195 í reiðufé fyrir lampa skilar honum og tekur í staðinn lampasett sem kostar 87. Skráðu innborgun með tveimur línum: lampasett, magn 1, verð 87, og lampi, magn −1, verð 195. Samtalan er −108, fjárhæðin sem þú greiðir til baka. Lömpum fjölgar um einn og lampasettum fækkar um eitt.
:::

Notaðu innborgun fyrir viðskiptamann og greiðslu fyrir birgi, ekki öfugt. Innborgun lítur á línur sínar sem sölu, svo vara sem er skilað bakfærir tekjur og kostnaðarverð seldra vara. Greiðsla lítur á línur sínar sem innkaup, svo vara sem er skilað fer út af `Inventory on hand` á verðinu sem þú slærð inn.

## Lesa úr flipanum Birgðir

Listinn byrjar á þessum dálkum:

| Dálkur | Merking |
|---|---|
| `Item name` | |
| `Qty owned` | Hversu margar einingar þú átt |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Það sem birgðirnar sem þú átt kostuðu þig. Samtala þessa dálks er staðan á `Inventory on hand` |

Magndálkarnir eru miklu fleiri. Bættu þeim við með `Edit columns`. Þeir eru allir útskýrðir í [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

Smelltu á hvaða tölu sem er til að sjá færslurnar á bak við hana.

## Einföld uppsetning sem virkar

Fyrir litla verslun eða söluaðila sem þarf hvorki afhendingarseðla né móttökuseðla:

1. Kveiktu á `Inventory Items`, `Suppliers` og `Purchase Invoices` (innkaupareikningar), og á `Customers` og `Sales Invoices` ef þú selur í reikning.
2. Hakaðu við `Also acts as goods receipt` í `Form Defaults` fyrir innkaupareikninga. Hakaðu við `Also acts as delivery note` í `Form Defaults` fyrir sölureikninga.
3. Stofnaðu vörurnar þínar með söluverði.
4. Skráðu innkaup og sölu jafnóðum.
5. Keyrðu `Inventory Cost Correction` einu sinni í mánuði, eða áður en þú skoðar hagnað.
6. Teldu birgðirnar öðru hverju og afskrifaðu mismuninn. Sjá [Staðsetningar, tilfærslur og rýrnun](/inventory/locations-and-write-offs/).

## Skýrslur

| Skýrsla | Sýnir |
|---|---|
| `Inventory Value Summary` | Fyrir hverja vöru á tímabili: verðmæti í upphafi, innkaup, framleiðslu, leiðréttingar, kostnaðarverð seldra vara, verðmæti í lok |
| `Inventory Quantity Summary` | Það sama í einingum |
| `Inventory Profit Margin` | Sölu, kostnaðarverð seldra vara, hagnað og framlegðarhlutfall fyrir hverja vöru |
| `Inventory Price List` | Söluverð þín |
| `Inventory Quantity by Location` | Magn til staðar á hverri staðsetningu |
