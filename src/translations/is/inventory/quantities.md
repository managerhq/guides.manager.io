---
title: "Magntölurnar sem Manager heldur utan um"
navTitle: "Tegundir magns"
description: "Magn til staðar, Magn til ráðstöfunar, Magn afhenda, Magn reikningsfæra, Magn til móttöku, Magn frátekið og hinar tölurnar. Hvað hver þeirra þýðir, hvað breytir henni og hermir til að prófa það."
sourceHash: "41f0388ef16c"
---
Flest birgðakerfi halda eina tölu fyrir hverja vöru: hversu margar einingar eru til. Manager heldur nokkrar, því spurningin „hversu mikið eigum við?“ á sér fleiri en eitt rétt svar.

Segjum að þú hafir gert viðskiptamanni reikning fyrir 10 stólum í gær og stólarnir séu enn í vöruhúsinu þínu að bíða eftir sendlinum. Hversu marga stóla áttu? Tíu standa þarna. Þú átt engan þeirra. Manager sýnir hvort tveggja.

## Tvær spurningar

**Hver á vöruna?** Eignarhald breytist með **reikningum**. Innkaupareikningur gerir vörurnar að þínum. Sölureikningur gerir þær að eign viðskiptamannsins. Það er eignarhaldið sem skiptir máli í bókhaldinu þínu: verðmæti birgða í efnahagsreikningnum er verðmæti þess sem þú átt.

**Hvar er hún?** Staðsetning breytist með **móttökuseðlum og afhendingarseðlum**. Móttökuseðill setur vörur í hilluna þína. Afhendingarseðill tekur þær úr henni. Þessi skjöl bera engar fjárhæðir og snerta aldrei fjárhagsbókhaldið.

Bilið milli spurninganna tveggja gefur tvær tölur til viðbótar: vörur sem þú átt en eru ekki komnar, og vörur í hillunni þinni sem þú átt ekki lengur.

Bilið getur líka verið á hinn veginn, þegar vörur hreyfast á undan reikningnum: vörur í hillunni þinni sem þú átt ekki enn, og vörur sem eru farnar en þú átt samt enn. Það gefur tvær tölur í viðbót.

## Magndálkarnir

Smelltu á `Edit columns` á flipanum `Inventory Items` til að sýna þá.

| Dálkur | Merking | Hvernig hann er reiknaður |
|---|---|---|
| `Qty on hand` | Það sem er í raun í þinni vörslu | Mótteknar vörur að frádregnum afhentum vörum |
| `Qty to receive` | Þú hefur fengið reikning en vörurnar eru ekki komnar | Innkaupareikningar að frádregnum móttökuseðlum |
| `Qty awaiting invoice` | Vörurnar eru komnar en birgirinn hefur ekki gert þér reikning | Móttökuseðlar að frádregnum innkaupareikningum |
| `Qty to deliver` | Þú hefur gert reikning en ekki afhent vörurnar | Sölureikningar að frádregnum afhendingarseðlum |
| `Qty to invoice` | Þú hefur afhent vörurnar en ekki gert reikning | Afhendingarseðlar að frádregnum sölureikningum |
| `Qty owned` | Það sem þú átt | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Lofað á sölupöntunum sem hafa hvorki verið reikningsfærðar né afhentar | Úr sölupöntunum |
| `Qty available` | Það sem þú gætir enn lofað nýjum viðskiptamanni | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Á innkaupapöntunum sem hafa hvorki verið reikningsfærðar né mótteknar | Úr innkaupapöntunum |
| `Qty to be available` | Það sem þú getur selt þegar allt sem er á leiðinni er komið | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Birgðamagnið sem þú vilt eiga | Endurpöntunarmarkið sem er sett á vöruna |
| `Qty to order` | Hversu mikið þarf að kaupa til að ná aftur æskilegu magni | `Qty desired` − `Qty to be available`, þegar það er meira en núll |

`Qty to deliver` og `Qty to invoice` eru tvær hliðar á sömu stöðunni, sem haldið er utan um fyrir hvern viðskiptamann: sölureikningar að frádregnum afhendingarseðlum. Þegar viðskiptamaður hefur fengið reikning fyrir meiru en þú hefur afhent er mismunurinn `Qty to deliver`. Þegar þú hefur afhent meira en þú hefur reikningsfært er hann `Qty to invoice`. Viðskiptamaður er aldrei með hvort tveggja fyrir sömu vöruna.

`Qty to receive` og `Qty awaiting invoice` virka á sama hátt fyrir hvern birgi.

Þar sem haldið er utan um stöðuna fyrir hvern viðskiptamann og hvern birgi jafnar einn ekki annan út. Ef þú skuldar einum viðskiptamanni 10 stóla og hefur afhent öðrum 4 stóla án þess að gera reikning sýnir varan `Qty to deliver` 10 og `Qty to invoice` 4.

Þessa jöfnu er vert að muna, þegar reikningurinn kemur alltaf fyrst (Manager kallar magn í þinni eigu „Magn til ráðstöfunar“):

**Magn til ráðstöfunar = Magn til staðar + Magn til móttöku − Magn afhenda**

Jafnan í heild, fyrir þau tilvik þegar vörur hreyfast líka á undan reikningnum:

**Magn til ráðstöfunar = Magn til staðar + Magn til móttöku − Magn sem bíður reiknings − Magn afhenda + Magn reikningsfæra**

## Prófaðu

Skráðu skjöl fyrir eina vöru og fylgstu með tölunum.

Dæmið byrjar á þeim fjórum skjölum og fjórum magntölum sem mestu skipta. Smelltu á innkaupareikning, móttökuseðil, sölureikning og afhendingarseðil og prófaðu þá síðan í annarri röð: afhentu áður en þú gerir reikning, eða taktu á móti vörum áður en birgirinn gerir þér reikning. `Qty to invoice` og `Qty awaiting invoice` birtast í dæminu í fyrsta sinn sem þú þarft á þeim að halda.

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

### Þegar vörur hreyfast á undan reikningnum

Taflan hér að ofan gerir ráð fyrir að reikningurinn komi fyrst. Þegar vörurnar hreyfast fyrst breytist hin magntalan í parinu:

| Skjal | Hvað breytist |
|---|---|
| Afhendingarseðill fyrir vörur sem ekki hafa verið reikningsfærðar | `Qty to invoice` +q, og `Qty to deliver` breytist ekki |
| Sölureikningur fyrir vörur sem þegar hafa verið afhentar | `Qty to invoice` −q, og `Qty to deliver` breytist ekki |
| Móttökuseðill fyrir vörur sem ekki hafa verið reikningsfærðar | `Qty awaiting invoice` +q, og `Qty to receive` breytist ekki |
| Innkaupareikningur fyrir vörur sem þegar hafa verið mótteknar | `Qty awaiting invoice` −q, og `Qty to receive` breytist ekki |

Í eigu og til staðar breytast eins og í töflunni hér að ofan.

Manager parar saman reikninga og vöruhreyfingar eftir viðskiptamanni og vöru, eða birgi og vöru, ekki skjal fyrir skjal. Sölureikningurinn þarf ekki að tilgreina afhendingarseðilinn og hvorugur þarf að vera tengdur sölupöntun.

Eitt skjal getur gert hvort tveggja að hluta. Ef viðskiptamaður hefur fengið reikning fyrir 6 stólum sem eru enn hjá þér og þú afhendir 10 lækkar `Qty to deliver` um 6 og `Qty to invoice` hækkar um 4.

### Hvernig pantanir losna

Pöntunarlína hættir að teljast frátekin, eða í pöntun, um leið og hún er **annaðhvort** reikningsfærð **eða** afhent, hvort sem gerist fyrr. Upp frá því er haldið utan um magnið fyrir viðskiptamanninn eða birginn, ekki fyrir pöntunina, eða það er einfaldlega farið:

| Hvað gerðist fyrst | Hvert magnið fer |
|---|---|
| Sölureikningur | `Qty to deliver`, þar til þú afhendir |
| Afhendingarseðill | `Qty to invoice`, þar til þú gerir reikning |
| Innkaupareikningur | `Qty to receive`, þar til vörurnar berast |
| Móttökuseðill | `Qty awaiting invoice`, þar til birgirinn gerir þér reikning |

Þess vegna nægir annað hvort til að ljúka pöntuninni. Hvor helmingurinn sem enn er eftir, þá er til magntala sem minnir þig stöðugt á hann.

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

Sama sala þar sem vörurnar fara út fyrst. Skref 1 til 4 eru eins og hér að ofan.

| Skref | Skjal | Til staðar | Til afhendingar | Til reikningsfærslu | Í eigu | Frátekið |
|---|---|--:|--:|--:|--:|--:|
| 4 | Sölupöntun fyrir 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Afhendingarseðill fyrir 8, tengdur pöntuninni | 12 | 0 | 8 | 20 | 0 |
| 6 | Sölureikningur fyrir 8 | 12 | 0 | 0 | 12 | 0 |

Eftir skref 5 eru stólarnir farnir, pöntunin tekur ekkert frá lengur og þú átt enn 20: þeir átta sem eru í `Qty to invoice` eru þínir þar til þú reikningsfærir þá.

## Kafa dýpra

Hver magntala er tengill.

| Smelltu á | Til að sjá |
|---|---|
| `Qty on hand` | Magn á hverri birgðastaðsetningu, síðan færslurnar |
| `Qty owned` | Allar færslur vörunnar, með hlaupandi samtölu |
| `Qty to deliver` | Hvaða viðskiptamenn bíða |
| `Qty to invoice` | Hvaða viðskiptamenn eru með vörur sem þú hefur ekki reikningsfært |
| `Qty to receive` | Hvaða birgjar eiga eftir að afhenda |
| `Qty awaiting invoice` | Hvaða birgjar eiga eftir að gera þér reikning |
| `Qty reserved` | Sölupantanirnar |
| `Qty on order` | Innkaupapantanirnar |

## Endurpöntun

Hakaðu við `Reorder point` á vöru og sláðu inn `Qty desired`. Bættu dálkinum `Qty to order` við listann. Raðaðu eftir honum og þú ert með innkaupalista sem tekur þegar tillit til birgða sem eru á leiðinni og birgða sem þegar hefur verið lofað.

## Hvers vegna þetta virkar svona

Það er gott að þekkja ástæðurnar fyrir þremur ákvörðunum um hvernig Manager telur.

### Pöntun þarf aðeins annað af tvennu

Það gæti virst eðlilegt að pöntun væri opin þar til hún er bæði reikningsfærð og afhent. Manager sleppir henni eftir það fyrra af tvennu, af þessum ástæðum:

- **Ekki nota allir bæði skjölin.** Ef þú hakar við `Also acts as delivery note`, eða heldur alls ekki utan um afhendingar, myndi regla sem biði eftir hvoru tveggja skilja allar pantanir eftir opnar um alla framtíð.
- **Aðeins annað skjalið þarf að vera tengt pöntuninni.** Seinni helmingurinn finnst eftir viðskiptamanni og vöru, svo hann er talinn þótt enginn hafi valið pöntunina á honum.
- **Ekkert tapast.** Helmingurinn sem enn er eftir gleymist ekki, hann er fluttur: í `Qty to deliver` eða `Qty to invoice` þegar um sölu er að ræða, í `Qty to receive` eða `Qty awaiting invoice` þegar um innkaup er að ræða. Þær tölur standa þar til seinna skjalið er skráð.

Pöntun svarar því einni spurningu: er eitthvað á henni sem enginn hefur enn brugðist við? Hvað þú skuldar viðskiptamanni enn, eða viðskiptamaður skuldar þér enn, er spurning um viðskiptamanninn, og þar svarar Manager henni.

### Reikningar og afhendingar eru paraðar saman eftir vöru, ekki ein og ein

Tíu stólar sömu gerðar eru jafngildir. Ef þú afhentir viðskiptamanni 10 í þremur ferðum og reikningsfærir þá einu sinni í lok mánaðarins skiptir ekki máli hvaða reikningslína á við hvaða ferð: 10 afhentir og 10 reikningsfærðir skilja ekkert eftir útistandandi.

Þess vegna þarf sölureikningur ekki að tilgreina afhendingarseðla sína, og þess vegna gengur það án aukaskrefa að reikningsfæra margar litlar afhendingar í einu lagi.

### Hver viðskiptamaður og hver birgir er talinn sérstaklega

Vörur sem þú skuldar einum viðskiptamanni jafnast ekki út á móti vörum sem þú afhentir einhverjum öðrum. Ef þetta tvennt væri lagt saman myndu 10 stólar sem einn viðskiptamaður á enn inni og 10 sem annar fékk afhenta án reiknings sýna að ekkert þyrfti að gera, þegar tvennt þarf að gera. Það sama á við um birgja.

## Neikvætt Magn til staðar

Manager leyfir `Qty on hand` að fara undir núll og sýnir það með rauðu. Það þýðir að meira hefur farið út en komið inn, samkvæmt því sem þú hefur skráð. Algengar ástæður: móttökuseðill sem var ekki skráður, innkaup sem voru skráð á eftir sölunni, eða innkaupareikningur án `Also acts as goods receipt`. Sjá [Vandamál með birgðir](/inventory/troubleshooting/).
