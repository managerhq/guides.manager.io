---
title: "Innkaupatilboð, innkaupapantanir og móttökuseðlar"
navTitle: "Pantanir og móttökuseðlar"
description: "Biddu birgja um verð, leggðu inn pantanir og skráðu vörumóttöku aðskilið frá reikningnum."
sourceHash: "5aa6aea78fda"
---
Þessi þrjú skjöl standa í kringum innkaupareikninginn. Ekkert þeirra hefur áhrif á bókhaldslyklana þína. Innkaupatilboð heita „Verkbeiðnir“ á skjánum í Manager.

| Skjal | Segir | Hefur áhrif á lykla | Hefur áhrif á birgðamagn |
|---|---|---|---|
| Innkaupatilboð (Verkbeiðni) | „Hvað myndi þetta kosta?“ eða „Þetta bauð birgirinn“ | Nei | Nei |
| Innkaupapöntun | „Við pöntum þetta“ | Nei | `Qty on order` |
| Innkaupareikningur | „Við skuldum birginum“ | Já | Já |
| Móttökuseðill | „Vörurnar eru komnar“ | Nei | Já |

Notaðu aðeins það sem þú þarft. Fyrirtæki sem kaupir beint yfir búðarborðið þarf ekkert þeirra.

## Keðjan

Hvert skjal má afrita yfir í það næsta með `Copy to`:

1. Innkaupatilboð → `New Purchase Order`
2. Innkaupapöntun → `New Goods Receipt` þegar vörurnar berast
3. Innkaupapöntun → `New Purchase Invoice` þegar reikningurinn berst

Nýja skjalið er tengt því sem það var búið til úr.

`Copy to` nær líka frá sölu yfir í innkaup. Ef þú kaupir vörur fyrst þegar viðskiptamaður hefur pantað þær opnar þú sölutilboðið, sölupöntunina eða sölureikninginn og notar `Copy to` → `New Purchase Order`. Línurnar fylgja með og þú velur birginn. Þegar línurnar koma frá fleiri en einum birgi afritar þú einu sinni fyrir hvern þeirra og eyðir línunum sem eiga ekki við.

## Innkaupatilboð

Kveiktu á flipanum `Purchase Quotes`. Notaðu hann til að skrá tilboð frá birgjum, eða til að senda verðfyrirspurn.

Hakaðu við `Request for quotation` til að búa til skjal sem telur upp það sem þú vilt án verða, til að senda birgjum.

Þegar birgirinn svarar getur þú annaðhvort breytt fyrirspurninni, tekið hakið af `Request for quotation` og fyllt út verðin hans, eða látið fyrirspurnina standa óbreytta og skráð tilboð hans sem annað innkaupatilboð. Með seinni leiðinni geymist hvort tveggja.

| Staða | Hvenær |
|---|---|
| `Active` | Opið |
| `Accepted` | Innkaupapöntun eða innkaupareikningur hefur verið búinn til úr því |
| `Cancelled` | Þú hakaðir við `Cancelled` |

## Innkaupapantanir

Kveiktu á flipanum `Purchase Orders`. Smelltu á `New Purchase Order`, skráðu birginn og línurnar og sendu pöntunina til birgisins með `Email`, `PDF` eða `Print`.

| Dálkur | Merking |
|---|---|
| `Order Amount` | Verðmæti pöntunarinnar |
| `Invoice Amount` | Samtala innkaupareikninga sem tengdir eru henni |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eða `Invoiced` |
| `Qty on order` | Fyrir birgðavörur: það sem hefur hvorki verið reikningsfært né móttekið enn |
| `Status` | `Pending`, `Completed` eða `Cancelled` |

Innkaupapöntun á birgðavörum hækkar `Qty on order` fyrir þær vörur. Þannig sérðu að vörur eru á leiðinni áður en þú pantar aftur fyrir mistök.

`Status` segir þér hvort enn þurfi að sinna pöntuninni:

- `Pending` á meðan einhver birgðavara á henni hefur hvorki verið reikningsfærð né móttekin.
- `Completed` þegar hver birgðavara á henni hefur annaðhvort verið reikningsfærð eða móttekin, hvort sem gerist fyrr.
- `Cancelled` ef þú hakaðir við `Cancelled`.

Annað hvort nægir, því upp frá því heldur Manager utan um vörurnar fyrir birginn, ekki fyrir pöntunina. Vörur sem hafa verið reikningsfærðar en ekki enn mótteknar birtast í `Qty to receive`. Vörur sem hafa verið mótteknar en ekki enn reikningsfærðar birtast í `Qty awaiting invoice`. Hvort tveggja eru dálkar á flipunum `Suppliers` og `Inventory Items`. Pöntun með stöðuna `Completed` getur því enn átt eftir vörur eða reikning, og þar er þess að leita. Um ástæðurnar fyrir þessu, sjá [Hvers vegna þetta virkar svona](/inventory/quantities/#why-it-works-this-way).

Pöntun án birgðavara fær stöðuna `Completed` þegar tengdir reikningar hennar ná samtals fjárhæðinni í `Order Amount`. Ef pöntun er bæði með birgðavörur og aðrar línur fylgir `Status` aðeins birgðavörunum, svo þú skalt líka athuga `Invoice Status`.

Línur innkaupapöntunar geta borið gildi í reitnum `Project`. Flipinn [Verkefni](/accountants/divisions-and-projects/) sýnir óreikningsfærðar innkaupapantanir sem skuldbundinn kostnað.

Hakaðu við `Cancelled` á pöntun sem verður ekki afgreidd.

## Móttökuseðlar

Móttökuseðill skráir að vörur hafi borist í raun. Á honum er magn en engin verð.

### Þarf ég móttökuseðla?

| Aðstæður þínar | Nota móttökuseðla? |
|---|---|
| Þú heldur engar birgðir | Nei |
| Vörur og reikningur berast saman, eða því sem næst | Nei. Hakaðu við `Also acts as goods receipt` á innkaupareikningum |
| Vörur berast á undan eða eftir reikningnum og þú þarft að vita hvað er ókomið | Já |
| Þú ert með fleiri en eina birgðastaðsetningu og þarft að skrá hvert vörurnar fóru | Já |

::: warning Ef þú kaupir birgðavörur skaltu velja aðra leiðina
Innkaupareikningur fyrir birgðavörur gerir vörurnar að þinni eign í Manager en setur þær ekki í hilluna hjá þér. Þær bíða í `Qty to receive` þar til móttökuseðill er skráður eða hakað er við `Also acts as goods receipt` á reikningnum.

Ef þú vilt ekki nota móttökuseðla skaltu haka við `Also acts as goods receipt` í `Form Defaults` fyrir innkaupareikninga.
:::

### Stofna móttökuseðil

Kveiktu á flipanum `Goods Receipts`. Afritaðu úr innkaupapöntuninni eða reikningnum, eða smelltu á `New Goods Receipt`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Hvenær vörurnar bárust |
| `Reference` | Þitt númer, eða númer afhendingarseðils birgisins |
| `From` | Birgirinn |
| `To` | Birgðastaðsetningin sem vörurnar fóru á |
| Tengingar við pöntun og reikning | Innkaupapöntunin og innkaupareikningurinn |
| Línur | `Item`, `Qty` |

Hann hækkar `Qty on hand`. Ef birgirinn hefur þegar reikningsfært vörurnar lækkar hann `Qty to receive`. Ef ekki hækkar hann `Qty awaiting invoice`, sem lækkar aftur þegar þú skráir innkaupareikninginn. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Vantar upp á sendingu

Birgirinn sendir 80 af 100 sem pantaðar voru.

1. Móttökuseðill fyrir 80. `Qty on hand` hækkar um 80, og `Qty awaiting invoice` sýnir 80 þar til reikningurinn er skráður.
2. Ef hann reikningsfærir allar 100 sýnir `Qty to receive` 20 þar til afgangurinn berst.
3. Ef hann reikningsfærir aðeins 80 sýnir pöntunin `Partially Invoiced` og `Qty on order` sýnir 20.
