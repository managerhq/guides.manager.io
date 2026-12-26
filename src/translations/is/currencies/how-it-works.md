---
title: "Hvernig fleiri gjaldmiðlar virka"
description: "Hugmyndirnar að baki erlendum gjaldmiðlum í Manager, með reikningi í evrum sem þú getur gert tilraunir með."
sourceHash: "e65e509fb28f"
---
Ef þú átt aðeins viðskipti í einum gjaldmiðli geturðu sleppt þessum kafla. Ef þú ert með bankareikning í öðrum gjaldmiðli, eða viðskiptamenn eða birgja þar sem reikningar og greiðslur eru í öðrum gjaldmiðli, skaltu lesa áfram.

## Þrjár hugmyndir

### 1. Einn grunngjaldmiðill

Bókhaldið þitt er fært í einum gjaldmiðli, **grunngjaldmiðlinum** þínum. Allar skýrslur eru í honum. Hver fjárhæð í öðrum gjaldmiðli er umreiknuð í grunngjaldmiðil fyrir bókhaldið.

### 2. Stöður sem eru í erlendum gjaldmiðli

Sumt hefur stöðu sem er í raun í öðrum gjaldmiðli: á evrureikningi í banka eru evrur og viðskiptamaður sem þú gefur út reikninga á í evrum skuldar þér evrur. Manager heldur utan um **erlendu fjárhæðina** og **virði hennar í grunngjaldmiðli** hlið við hlið.

Þetta getur verið í erlendum gjaldmiðli:

- banka- og reiðufjárreikningar
- viðskiptamenn
- birgjar
- starfsmenn
- sérreikningar

Allt annað er alltaf í grunngjaldmiðli: tekju- og gjaldalyklarnir þínir, birgðir, rekstrarfjármunir, eigendareikningar og aðrir efnahagslyklar.

### 3. Gengi breytist, svo virðið breytist

Evra sem þú átt útistandandi jafngildir mismörgum dollurum frá degi til dags. Þess vegna:

- Þegar færsla á sér stað er hún umreiknuð á **gengi þess dags** og virði hennar í grunngjaldmiðli er þar með fest.
- Þegar þú skoðar skýrslu er hver erlend staða sem enn er opin sýnd á **nýjasta genginu á skýrsludegi eða fyrr**.
- Mismunurinn er **gengishagnaður eða gengistap**.

Manager framkvæmir þetta endurmat sjálfur, í hvert sinn sem skýrsla er opnuð. Þú bókar það aldrei.

## Prófaðu

Bókhaldið þitt er í Bandaríkjadollurum. Þú gefur út reikning á viðskiptamann fyrir 1,000 evrur. Dæmið byrjar með tveimur gengisskráningum: daginn sem þú gefur út reikninginn og daginn sem þú færð greitt. Hreyfðu þær.

Notaðu síðan hnappinn „+ Bæta við“ efst í dæminu til að bæta við mánaðarlokaskýrslu þar á milli og eftir það reikningi sem helst ógreiddur.

<div data-widget="currency"></div>

Það sem þú getur prófað:

- Hafðu gengið það sama á báðum dögum. Enginn hagnaður og ekkert tap.
- Hækkaðu gengið á greiðsludegi. Evrurnar verða að fleiri dollurum en þú skráðir sem sölu: hagnaður.
- Þegar mánaðarlokaskýrslunni hefur verið bætt við skaltu hækka gengið í lok janúar. Krafan er fleiri dollara virði: hagnaður kemur fram í janúar þótt ekkert hafi verið greitt. Það er **óinnleystur** hagnaður.
- Breyttu genginu á greiðsludegi aftur. Þegar viðskiptamaðurinn greiðir ræðst hagnaðurinn endanlega af því sem barst í raun. Það er **innleystur** hagnaður.
- Þegar ógreidda reikningnum hefur verið bætt við skaltu taka hakið af `The customer pays in February`. Krafan helst opin og er endurmetin áfram.

## Sama dæmið í tölum

| Dagsetning | Atburður | Gengi (1 EUR =) | Í bókhaldinu |
|---|---|--:|---|
| 10. jan. | Reikningur 1,000 EUR | 1.10 USD | Krafa og sala upp á 1,100 USD |
| 31. jan. | Mánaðarlok | 1.12 USD | Krafan sýnd á 1,120 USD. Hagnaður í janúar: 20 |
| 15. feb. | Viðskiptamaðurinn greiðir; bankinn þinn umreiknar í 1,150 USD | 1.15 USD | Bankinn hækkar um 1,150 USD. Krafan gerð upp. Hagnaður í febrúar: 30 |

Hagnaður alls: 50, það er 1,150 sem bárust að frádregnum 1,100 sem voru skráðir sem sala.

## Hver ákveður gjaldmiðil skjals

Á flestum skjölum velur þú ekki gjaldmiðil. Hann ræðst af því hverjum eða hverju skjalið tilheyrir.

| Skjal | Gjaldmiðill þess er gjaldmiðill |
|---|---|
| Tilboð, sölupöntun, sölureikningur; kreditreikningur | Viðskiptamannsins |
| Innkaupatilboð (á skjánum „Verkbeiðni“), innkaupapöntun, innkaupareikningur; debetreikningur | Birgisins |
| Innborgun, greiðsla | Banka- eða reiðufjárreikningsins |
| Launaseðill | Starfsmannsins |
| Dagbókarfærsla, útgjaldakrafa | Þú velur hann á spjaldinu |

Til að gefa út reikning á einhvern í evrum skaltu því skrá hann sem viðskiptamann í evrum.

## Hvert hagnaður og tap fara

Á einn lykil á rekstrarreikningi: `Foreign exchange gains (losses)`. Manager bætir honum við þegar þú stofnar fyrsta erlenda gjaldmiðilinn.

## Það sem þú þarft að gera

1. Stilltu grunngjaldmiðilinn þinn og bættu við erlendu gjaldmiðlunum. Sjá [Setja upp gjaldmiðla](/currencies/setup/).
2. Skráðu gengi reglulega: að minnsta kosti við hver mánaðarlok og árslok.
3. Merktu bankareikninga, viðskiptamenn og birgja með gjaldmiðli sínum.
4. Skráðu færslur eins og venjulega. Sjá [Færslur í erlendum gjaldmiðli](/currencies/transactions/).

Fjallað er um hvernig lesa á úr hagnaðar- og tapstölunum í [Gengishagnaður og gengistap](/currencies/gains-and-losses/).
