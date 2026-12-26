---
title: "Færslur í erlendum gjaldmiðli"
description: "Reikningar, innborganir, greiðslur og millifærslur þar sem erlendur gjaldmiðill kemur við sögu, þar á meðal greiðsla erlends reiknings af bankareikningi í grunngjaldmiðli."
sourceHash: "0b6732fe6993"
---
Færsla í erlendum gjaldmiðli er skráð eins og hver önnur, með einum eða tveimur reitum til viðbótar. Hvaða reitir birtast fer eftir gjaldmiðlum þeirra aðila og reikninga sem koma við sögu.

## Sami gjaldmiðill báðum megin

Viðskiptamaður í evrum greiðir inn á evrureikninginn þinn í banka. Birgir í evrum fær greitt af honum.

Skjalið er í evrum. Reiturinn `Exchange rate` birtist efst.

- Hafðu hann auðan og þá setur Manager inn nýjasta gengið úr töflunni `Exchange Rates` sem er skráð á dagsetningu skjalsins eða fyrr.
- Eða sláðu inn raunverulega gengið.

Gengið er vistað á skjalinu og fylgir því. Þótt töflunni sé breytt síðar breytast vistuð skjöl ekki.

Sama gildir um reikninga: sölureikningur á viðskiptamann í evrum er í evrum og hefur reitinn `Exchange rate`.

## Ólíkir gjaldmiðlar: reiturinn fyrir fjárhæð í gjaldmiðli

Oft eru hliðarnar tvær hvor í sínum gjaldmiðli. Viðskiptamaður í evrum greiðir og peningarnir lenda á dollarareikningnum þínum í banka sem dollarar.

Þegar lykill línu tilheyrir aðila sem er með annan gjaldmiðil en skjalið birtist aukareitur á þeirri línu, merktur með kenni hins gjaldmiðilsins. Köllum hann **fjárhæð í gjaldmiðli**.

Þú skráir þá báðar fjárhæðirnar, sem eru einmitt upplýsingarnar á bankayfirlitinu þínu og reikningnum:

| Reitur | Skráðu |
|---|---|
| Fjárhæð línunnar | Það sem hreyfðist á bankareikningnum, í gjaldmiðli bankareikningsins |
| Fjárhæð í gjaldmiðli | Það sem gert er upp með því, í gjaldmiðli viðskiptamannsins eða birgisins |

Gengið felst í fjárhæðunum tveimur. Þú þarft aldrei að reikna það út.

Reiturinn birtist á línum á `Accounts receivable`, `Accounts payable`, `Employee clearing account`, sérreikninga og bankareikninga.

### Dæmi: evrureikningur greiddur inn á dollarareikning

Þú gafst út reikning á viðskiptamann í evrum fyrir 1,000 EUR. Bankinn þinn leggur 1,150 USD inn á reikninginn þinn.

Á innborguninni:

- `Received in`: bankareikningurinn í USD.
- Lína: `Accounts receivable` → viðskiptamaðurinn → reikningurinn.
- Fjárhæð: 1,150.00.
- Fjárhæð í gjaldmiðli (EUR): 1,000.00.

Reikningurinn er greiddur að fullu, í evrum. Bankareikningurinn þinn hefur hækkað um 1,150 dollara.

### Dæmi: birgi í evrum greitt af dollarareikningi

Reikningur birgisins er 2,000 EUR. Bankinn þinn tekur 2,240 USD út af reikningnum þínum.

Á greiðslunni:

- `Paid from`: bankareikningurinn í USD.
- Lína: `Accounts payable` → birgirinn → reikningurinn.
- Fjárhæð: 2,240.00.
- Fjárhæð í gjaldmiðli (EUR): 2,000.00.

### Dæmi: viðskiptamaður í grunngjaldmiðli greiðir inn á erlendan reikning

Viðskiptamaður í dollurum greiðir 500 USD af reikningi sínum inn á evrureikninginn þinn og þar leggjast inn 455 EUR.

- `Received in`: bankareikningurinn í EUR. Fjárhæð: 455.00.
- Fjárhæð í gjaldmiðli (USD): 500.00.

### Ef þú skilur fjárhæð í gjaldmiðli eftir auða

Manager umreiknar með töflunni `Exchange Rates` miðað við dagsetningu skjalsins. Niðurstaðan stemmir sjaldnast nákvæmlega við reikninginn, svo lítil staða verður eftir á honum. Skráðu fjárhæð í gjaldmiðli hvenær sem þú veist hana.

## Millifærslur milli þinna eigin reikninga

Á [færslu milli bankareikninga](/banking/transfers/) þar sem reikningarnir eru hvor í sínum gjaldmiðli birtist annar reitur, `Amount`, við hliðina á `Received in`. Skráðu það sem fór út af öðrum reikningnum og það sem barst inn á hinn.

| Reikningar | Þú skráir |
|---|---|
| Grunngjaldmiðill ↔ erlendur gjaldmiðill | Báðar fjárhæðirnar. Gengið felst í þeim |
| Erlendur ↔ annar erlendur gjaldmiðill | Báðar fjárhæðirnar og að auki `Exchange rate` fyrir gjaldmiðil reikningsins sem greitt er af, svo hægt sé að meta millifærsluna í grunngjaldmiðli |

## Bankagjöld og álag bankans

Gengi bankans þíns er yfirleitt lakara en markaðsgengið og hann kann að taka gjald. Skráðu það sem raunverulega gerðist: fjárhæðina sem í raun barst inn á reikninginn þinn eða fór út af honum. Álag bankans endar á `Foreign exchange gains (losses)` án nokkurrar aukavinnu. Sérstakt gjald sem kemur fram á yfirlitinu er sérstök greiðsla, eða önnur lína á sömu greiðslu, á lykil fyrir bankakostnað.

## Dagbókarfærslur og útgjaldakröfur

Þessar tvær færslutegundir hafa sinn eigin reit, `Currency`. Veldu erlendan gjaldmiðil og þá eru allar fjárhæðir á skjalinu í honum, umreiknaðar á því gengi sem er í reitnum `Exchange rate` á skjalinu.

## Birgðir og rekstrarfjármunir keyptir í erlendum gjaldmiðli

Birgðir og rekstrarfjármunir eru alltaf færðir í grunngjaldmiðli. Erlendur innkaupareikningur er umreiknaður á sínu eigin gengi og það virði í grunngjaldmiðli verður kostnaðarverð vörunnar eða eignarinnar. Það er ekki endurmetið síðar. Gættu þess að gengið á slíkum reikningi sé rétt, því það ræður kostnaðarverðinu þínu.

## Að prenta erlendan reikning með heildarfjárhæð í grunngjaldmiðli

Á sölureikningi á erlendan viðskiptamann hakarðu við `Total amount in base currency` til að prenta heildarfjárhæðina einnig í þínum eigin gjaldmiðli. Sum skattyfirvöld krefjast þess.
