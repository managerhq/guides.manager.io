---
title: "Magntölurnar sem Manager heldur utan um"
navTitle: "Tegundir magns"
description: "Magn til staðar, Magn til ráðstöfunar, Magn afhenda, Magn til móttöku, Magn frátekið og hinar tölurnar. Hvað hver þeirra þýðir, hvað breytir henni og hermir til að prófa það."
sourceHash: "7a78d14c9cc2"
---
Flest birgðakerfi halda eina tölu fyrir hverja vöru: hversu margar einingar eru til. Manager heldur nokkrar, því spurningin „hversu mikið eigum við?“ á sér fleiri en eitt rétt svar.

Segjum að þú hafir gert viðskiptamanni reikning fyrir 10 stólum í gær og stólarnir séu enn í vöruhúsinu þínu að bíða eftir sendlinum. Hversu marga stóla áttu? Tíu standa þarna. Þú átt engan þeirra. Manager sýnir hvort tveggja.

## Tvær spurningar

**Hver á vöruna?** Eignarhald breytist með **reikningum**. Innkaupareikningur gerir vörurnar að þínum. Sölureikningur gerir þær að eign viðskiptamannsins. Það er eignarhaldið sem skiptir máli í bókhaldinu þínu: verðmæti birgða í efnahagsreikningnum er verðmæti þess sem þú átt.

**Hvar er hún?** Staðsetning breytist með **móttökuseðlum og afhendingarseðlum**. Móttökuseðill setur vörur í hilluna þína. Afhendingarseðill tekur þær úr henni. Þessi skjöl bera engar fjárhæðir og snerta aldrei fjárhagsbókhaldið.

Bilið milli spurninganna tveggja gefur tvær tölur til viðbótar: vörur sem þú átt en eru ekki komnar, og vörur í hillunni þinni sem þú átt ekki lengur.

## Magndálkarnir

Smelltu á `Edit columns` á flipanum `Inventory Items` til að sýna þá.

| Dálkur | Merking | Hvernig hann er reiknaður |
|---|---|---|
| `Qty on hand` | Það sem er í raun í þinni vörslu | Mótteknar vörur að frádregnum afhentum vörum |
| `Qty to receive` | Þú hefur fengið reikning en vörurnar eru ekki komnar | Innkaupareikningar að frádregnum móttökuseðlum |
| `Qty to deliver` | Þú hefur gert reikning en ekki afhent vörurnar | Sölureikningar að frádregnum afhendingarseðlum |
| `Qty owned` | Það sem þú átt | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Lofað á sölupöntunum sem hafa hvorki verið reikningsfærðar né afhentar | Úr sölupöntunum |
| `Qty available` | Það sem þú gætir enn lofað nýjum viðskiptamanni | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Á innkaupapöntunum sem hafa hvorki verið reikningsfærðar né mótteknar | Úr innkaupapöntunum |
| `Qty to be available` | Það sem þú getur selt þegar allt sem er á leiðinni er komið | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Birgðamagnið sem þú vilt eiga | Endurpöntunarmarkið sem er sett á vöruna |
| `Qty to order` | Hversu mikið þarf að kaupa til að ná aftur æskilegu magni | `Qty desired` − `Qty to be available`, þegar það er meira en núll |

Þessa jöfnu er vert að muna (Manager kallar magn í þinni eigu „Magn til ráðstöfunar“):

**Magn til ráðstöfunar = Magn til staðar + Magn til móttöku − Magn afhenda**

## Prófaðu

Skráðu skjöl fyrir eina vöru og fylgstu með tölunum.

Dæmið byrjar á þeim fjórum skjölum og fjórum magntölum sem mestu skipta. Smelltu á innkaupareikning, móttökuseðil, sölureikning og afhendingarseðil og prófaðu þá síðan í annarri röð: afhentu áður en þú gerir reikning, eða gerðu reikning áður en vörurnar berast.

Þegar það er orðið ljóst skaltu nota hnappinn „+ Bæta við“ efst í dæminu til að bæta við reikningum sem færa birgðir í einu skrefi, síðan pöntunum og loks endurpöntun.

<div data-widget="inventory-qty"></div>

## Hverju hvert skjal breytir

`q` er magnið á línunni. Strik þýðir engin breyting.

| Skjal | Í eigu | Til staðar | Til móttöku | Til afhendingar | Frátekið | Í pöntun |
|---|---|---|---|---|---|---|
| Innkaupapöntun | – | – | – | – | – | +q |
| Innkaupareikningur | +q | – | +q | – | – | −q ef tengdur pöntuninni |
| Innkaupareikningur með `Also acts as goods receipt` | +q | +q | – | – | – | −q ef tengdur |
| Móttökuseðill | – | +q | −q | – | – | −q ef tengdur og ekki enn reikningsfært |
| Debetreikningur (skil til birgis) | −q | – | −q | – | – | – |
| Debetreikningur með `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Sölupöntun | – | – | – | – | +q | – |
| Sölureikningur | −q | – | – | +q | −q ef tengdur pöntuninni | – |
| Sölureikningur með `Also acts as delivery note` | −q | −q | – | – | −q ef tengdur | – |
| Afhendingarseðill | – | −q | – | −q | −q ef tengdur og ekki enn reikningsfært | – |
| Kreditreikningur (skil frá viðskiptamanni) | +q | – | – | −q | – | – |
| Kreditreikningur með `Also acts as delivery note` | +q | +q | – | – | – | – |
| Innborgun með vörunni á línu (staðgreiðslusala) | −q | −q | – | – | – | – |
| Greiðsla eða útgjaldakrafa með vörunni (staðgreiðslukaup) | +q | +q | – | – | – | – |
| Rýrnunarfærsla birgða | −q | −q | – | – | – | – |
| Birgðatilfærsla | – | −q á einni staðsetningu, +q á annarri | – | – | – | – |
| Framleiðslupöntun | Fullunnin vara +, hráefni − | Það sama | – | – | – | – |

Staðgreiðslusala og staðgreiðslukaup færa vörur samstundis: það er ekkert stig „til afhendingar“ þegar viðskiptamaðurinn gengur út með vörurnar.

### Hvernig pantanir losna

Pöntunarlína hættir að teljast frátekin, eða í pöntun, um leið og hún er **annaðhvort** reikningsfærð **eða** afhent, hvort sem gerist fyrr. Upp frá því er haldið utan um magnið í `Qty to deliver` eða `Qty to receive`, eða það er einfaldlega farið.

Til að þetta virki verður reikningurinn eða afhendingarseðillinn að vera tengdur pöntuninni. Það er hann þegar þú býrð hann til með `Copy to` úr pöntuninni, eða velur pöntunina á spjaldi hans.

## Gátreiturinn sem ræður öllu

Á sölureikningi: `Also acts as delivery note`.
Á innkaupareikningi: `Also acts as goods receipt`.

| | Hakað við reitinn | Ekki hakað við reitinn |
|---|---|---|
| Sölureikningur | Vörur fara strax út úr `Qty on hand` | Vörur eru áfram til staðar og birtast í `Qty to deliver` þar til þú skráir afhendingarseðil |
| Innkaupareikningur | Vörur bætast strax við `Qty on hand` | Vörur birtast í `Qty to receive` þar til þú skráir móttökuseðil |

Þetta er val á hverju skjali, ekki stilling fyrir reksturinn eða vöruna. Manager athugar ekki hvort kveikt er á flipunum `Delivery Notes` eða `Goods Receipts`.

::: warning Algengustu birgðamistökin
Ef þú hakar aldrei við reitinn og skráir aldrei afhendingarseðla eða móttökuseðla stendur `Qty on hand` í stað þar sem það byrjaði, á meðan `Qty to deliver` og `Qty to receive` vaxa endalaust. `Qty owned` er samt rétt.

Ákveddu hvora leiðina þú ferð og stilltu það síðan í `Form Defaults`:

- **Vörur hreyfast með reikningnum:** hakaðu við báða reitina í `Form Defaults` fyrir sölureikninga og innkaupareikninga.
- **Vörur hreyfast sérstaklega:** hafðu reitina óhakaða og notaðu flipana `Delivery Notes` og `Goods Receipts`.
:::

## Sýnidæmi

Þú selur stóla. Ekkert á lager.

| Skref | Skjal | Til staðar | Til móttöku | Til afhendingar | Í eigu | Frátekið | Í pöntun |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Innkaupapöntun fyrir 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Innkaupareikningur fyrir 20, tengdur pöntuninni | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Móttökuseðill fyrir 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Sölupöntun fyrir 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Sölureikningur fyrir 8, tengdur pöntuninni | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Afhendingarseðill fyrir 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Eftir skref 4 er `Qty available` 12: tuttugu í hillunni, átta lofað. Eftir skref 5 er það enn 12: tuttugu í hillunni, átta í eigu viðskiptamanns.

## Kafa dýpra

Hver magntala er tengill.

| Smelltu á | Til að sjá |
|---|---|
| `Qty on hand` | Magn á hverri birgðastaðsetningu, síðan færslurnar |
| `Qty owned` | Allar færslur vörunnar, með hlaupandi samtölu |
| `Qty to deliver` | Hvaða viðskiptamenn bíða |
| `Qty to receive` | Hvaða birgjar eiga eftir að afhenda |
| `Qty reserved` | Sölupantanirnar |
| `Qty on order` | Innkaupapantanirnar |

## Endurpöntun

Hakaðu við `Reorder point` á vöru og sláðu inn `Qty desired`. Bættu dálkinum `Qty to order` við listann. Raðaðu eftir honum og þú ert með innkaupalista sem tekur þegar tillit til birgða sem eru á leiðinni og birgða sem þegar hefur verið lofað.

## Neikvætt Magn til staðar

Manager leyfir `Qty on hand` að fara undir núll og sýnir það með rauðu. Það þýðir að meira hefur farið út en komið inn, samkvæmt því sem þú hefur skráð. Algengar ástæður: móttökuseðill sem var ekki skráður, innkaup sem voru skráð á eftir sölunni, eða innkaupareikningur án `Also acts as goods receipt`. Sjá [Vandamál með birgðir](/inventory/troubleshooting/).
