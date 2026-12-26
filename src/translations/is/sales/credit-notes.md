---
title: "Kreditreikningar og endurgreiðslur"
description: "Lækkaðu skuld viðskiptamanns vegna vöruskila, villna eða afsláttar og greiddu peninga til baka."
sourceHash: "d6652e82c708"
---
Kreditreikningur er andstæða sölureiknings. Hann lækkar það sem viðskiptamaðurinn skuldar þér og lækkar tekjur þínar um sömu fjárhæð. Notaðu hann þegar:

- viðskiptamaðurinn skilar vörum,
- þú rukkaðir of mikið,
- þið semjið um afslátt eftir að reikningur var gefinn út, eða
- reikning hefði ekki átt að gefa út og viðskiptamaðurinn er þegar kominn með hann.

Kveiktu á `Credit Notes` með `Customize`.

## Að stofna kreditreikning

Fljótlegast er að byrja á reikningnum: opnaðu hann og veldu `Copy to` → `New Credit Note`. Manager afritar viðskiptamanninn og línurnar og tengir kreditreikninginn við reikninginn. Fjarlægðu línurnar sem ekki á að kreditfæra og lagaðu magn eða verð.

Þú getur líka smellt á `New Credit Note` á flipanum `Credit Notes`.

| Reitur | Hvað á að skrá |
|---|---|
| `Issue date` | Dagsetning kreditfærslunnar |
| `Reference` | Númer kreditreikningsins |
| `Customer` | Hver fær kreditfærsluna |
| `Sales Invoice` | Reikningurinn sem hún tengist. Láttu reitinn standa á `Automatic` til að Manager jafni inneigninni á móti elstu reikningum viðskiptamannsins |
| Línur | Það sem er kreditfært: sama vara eða lykill, magn og verð og á reikningnum |
| `Amounts are tax inclusive` | Eins og á reikningnum |
| `Also acts as delivery note` | Fyrir birgðavörur sem er skilað: vörurnar fara aftur á lager með þessum kreditreikningi |

Skráðu magn og fjárhæðir sem jákvæðar tölur. Kreditreikningur þýðir þegar „mínus“.

::: tip Verðlækkun án þess að neinu sé skilað
Ef þú gefur afslátt af birgðavöru og viðskiptamaðurinn heldur vörunni skaltu skilja `Qty` eftir autt á þeirri línu og skrá fjárhæð lækkunarinnar í `Unit price`. Þegar ekkert magn er skráð lækkar kreditreikningurinn tekjur en hreyfir ekki við birgðum.
:::

Ef þú notar afhendingarseðla og hakar ekki við `Also acts as delivery note` skaltu skrá vörurnar sem koma til baka með [afhendingarseðli](/sales/delivery-notes/) þar sem `Qty` er neikvætt.

## Hvað hann gerir

Kreditreikningur upp á 200 að viðbættum 10% VSK:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Sala | 200.00 | |
| VSK til greiðslu | 20.00 | |
| Viðskiptakröfur (viðskiptamaðurinn) | | 220.00 |

- Ef reikningurinn er ógreiddur lækka eftirstöðvar hans um 220.
- Ef reikningurinn var þegar greiddur á viðskiptamaðurinn nú 220 í inneign hjá þér. Staða hans verður `Overpaid`.

Þegar um birgðavörur er að ræða koma vörurnar sem var skilað aftur inn á `Inventory on hand` og kostnaðarverð seldra vara er bakfært.

## Að greiða peningana til baka

Ef viðskiptamaðurinn á inneign og vill fá hana endurgreidda frekar en að geyma hana til næstu viðskipta skaltu skrá greiðslu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, og veldu viðskiptamanninn.
3. Lína: `Account` `Accounts receivable`, síðan viðskiptamaðurinn. Fjárhæð: endurgreiðslan.
4. `Create`.

Staða viðskiptamannsins fer aftur í núll. Skráðu fjárhæðina sem jákvæða tölu. Ef endurgreiðslan tilheyrir einum tilteknum reikningi velurðu hann í `Invoice`; annars læturðu reitinn standa á `Automatic`.

::: warning Greiðslan færir aðeins peninga
Endurgreiðsla sem er bókuð á `Accounts receivable` lækkar hvorki tekjur þínar né skattinn og setur engar vörur aftur á lager. Það gerir kreditreikningurinn. Ef viðskiptamaðurinn á rétt á endurgreiðslu vegna vöruskila eða ofrukkunar skaltu fyrst gefa út kreditreikninginn og síðan greiða út inneignina sem hann myndar.
:::

## Að endurgreiða staðgreiðslusölu

Sala sem var skráð með innborgun og án reiknings fór aldrei í gegnum `Accounts receivable`, svo kreditreikningur hefur ekkert til að lækka. Bakfærðu söluna á sama hátt og hún var skráð: með innborgun, með neikvæðum tölum.

1. Opnaðu upphaflegu innborgunina og smelltu á `Clone`, eða byrjaðu á `New Receipt`.
2. Hafðu eina línu fyrir hvert atriði sem er endurgreitt, með sama gildi í `Item` eða `Account` og sama `Tax Code` og í sölunni.
3. Hafðu `Qty` neikvætt fyrir vörur sem koma til baka. Ef enginn dálkur er fyrir `Qty` skaltu haka við `Column` → `Qty`. Ef um afslátt er að ræða og engu er skilað skilurðu `Qty` eftir autt og skráir fjárhæðina sem neikvæða tölu.
4. `Create`. Innborgunin er með neikvæða heildarfjárhæð: peningar fara út af bankareikningnum og tekjur og skattur lækka.

::: warning Ekki endurgreiða vörusölu með greiðslu
Á greiðslu þýðir birgðavara að þú sért að kaupa hana. Endurgreiðsla sem er skráð þannig er meðhöndluð sem innkaup: hún bakfærir hvorki söluna né kostnaðarverð hennar og hún breytir meðalkostnaðarverði vörunnar. Innborgun með neikvæðu magni er meðhöndluð sem öfug sala. Vörurnar fara aftur inn á `Inventory on hand` og kostnaðarverð seldra vara er bakfært.
:::

Ef staðgreiðslukaupandinn er líka skráður sem viðskiptamaður og vill frekar eiga inneign hjá þér en fá peningana til baka geturðu gefið út kreditreikning í staðinn.

## Hvað á að nota

| Aðstæður | Gerðu þetta |
|---|---|
| Villa er í reikningnum og hann hefur ekki verið sendur | Breyttu reikningnum |
| Reikningurinn var sendur og bakfæra þarf hluta hans | Kreditreikningur fyrir þeim hluta |
| Reikningurinn var sendur og er rangur að öllu leyti | Kreditreikningur fyrir allri fjárhæðinni og síðan nýr, réttur reikningur |
| Endurgreiða á staðgreiðslusölu sem enginn reikningur var gerður fyrir | Neikvæð innborgun. Sjá [Að endurgreiða staðgreiðslusölu](#refunding-a-cash-sale) |
| Viðskiptamaðurinn greiddi of mikið fyrir mistök | Enginn kreditreikningur. Ofgreiðslan er þegar orðin inneign. Endurgreiddu hana með greiðslu eða láttu hana bíða næsta reiknings |
| Viðskiptamaður mun aldrei greiða | Kreditreikningur ef skattareglur leyfa þér að fá skattinn endurgreiddan; annars [dagbókarfærsla](/accountants/journal-entries/) fyrir tapaðri kröfu |
