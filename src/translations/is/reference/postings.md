---
title: "Hvað hver færsla bókar"
description: "Uppflettiefni: debet- og kreditfærslurnar sem Manager leiðir af hverri gerð skjals, þar með talin áhrif skatts, birgða og erlendra gjaldmiðla."
sourceHash: "68c539744401"
---
Manager geymir skjöl og leiðir aðalbókina af þeim. Þessi síða sýnir hvað hvert skjal bókar. Notaðu hana til að sjá fyrir áhrif skjals, til að skýra tölu eða þegar þú skrifar hugbúnað sem stofnar skjöl í gegnum [Forritaskilin (API)](/admin/api/).

Ritháttur:

- **D** er debet, **K** er kredit.
- Bókanir eru dagsettar á dagsetningu skjalsins nema annað sé tekið fram.
- „Lykill línunnar“ merkir lykilinn sem valinn er á línunni, eða lykilinn sem leiðir af vörunni á línunni.
- Safnlyklar eru alltaf bókaðir ásamt undirreikningi sínum: viðskiptamanninum, birginum, starfsmanninum, eigninni og svo framvegis.
- Fjárhæðir eru umreiknaðar í grunngjaldmiðil á gengi skjalsins.

## Skjöl sem bóka ekkert

Þessi skjöl skrá fyrirætlanir eða vöruhreyfingar. Þau hafa aldrei áhrif á stöðu lykils.

| Skjal | Áhrif |
|---|---|
| Tilboð til viðskiptamanns, innkaupatilboð | Engin |
| Sölupöntun | `Qty reserved` |
| Innkaupapöntun | `Qty on order` |
| Afhendingarseðill | `Qty on hand` lækkar. `Qty to deliver` lækkar, eða `Qty to invoice` hækkar ef vörurnar hafa ekki verið reikningsfærðar enn |
| Móttökuseðill | `Qty on hand` hækkar. `Qty to receive` lækkar, eða `Qty awaiting invoice` hækkar ef vörurnar hafa ekki verið reikningsfærðar enn |
| Birgðatilfærsla | `Qty on hand` færist milli staðsetninga |

Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Banki og reiðufé

### Innborgun

| | Lykill |
|---|---|
| D | Banka- eða reiðufjárreikningurinn (innan `Cash & cash equivalents`), með heildarfjárhæðinni |
| K | Lykill línunnar, með nettófjárhæð hverrar línu |
| K | Lykill skattkóðans (á skjánum „VSK%“; yfirleitt `Tax payable`), með skattinum af hverri línu |

Önnur áhrif:

- Lína með birgðavöru er staðgreiðslusala: hún bókar einnig færsluparið fyrir kostnaðarverð seldra vara sem sýnt er undir Sölureikningur og lækkar `Qty on hand` og `Qty owned`.
- Lína án lykils bókast á `Suspense`.
- Með `Fixed total` bókast allur mismunur á heildarfjárhæðinni og línunum á `Suspense`.

### Greiðsla

| | Lykill |
|---|---|
| D | Lykill línunnar, með nettófjárhæð hverrar línu |
| D | Lykill skattkóðans, með skattinum af hverri línu |
| K | Banka- eða reiðufjárreikningurinn, með heildarfjárhæðinni |

Lína með birgðavöru færist í debet á `Inventory on hand` og hækkar `Qty on hand` og `Qty owned`.

### Færsla milli bankareikninga

| | Lykill |
|---|---|
| D | Bankareikningurinn sem tekur við fénu |
| K | Bankareikningurinn sem greitt er af |

Bankareikningarnir tveir eru bókaðir beint. Lykillinn `Inter Account Transfers` er aðeins notaður þegar millifærsla er skráð sem aðskilin greiðsla og innborgun sem eru báðar bókaðar á hann: sjá [Millifærslur milli reikninga](/banking/transfers/).

### Bankaafstemming

Bókar ekkert. Hún ber stöðu bankayfirlits saman við afstemmdar færslur.

## Sala

### Sölureikningur

| | Lykill |
|---|---|
| D | `Accounts receivable` (viðskiptamaður, þessi reikningur), með heildarfjárhæðinni |
| K | Lykill línunnar, með nettófjárhæð hverrar línu. Fyrir birgðavöru: `Inventory - sales` eða sérsniðinn tekjulykill vörunnar |
| K | Lykill skattkóðans, með skattinum |

Fyrir hverja línu með birgðavöru bætist við:

| | Lykill | Fjárhæð |
|---|---|---|
| D | `Inventory - cost` eða sérsniðinn gjaldalykill vörunnar | Magn × einingakostnaður vörunnar á reikningsdegi |
| K | `Inventory on hand` | Sama fjárhæð |

Valkostir:

| Valkostur | Bókun |
|---|---|
| `Rounding` | Námundunarmismunurinn á `Rounding expense` |
| `Withholding tax` | D `Withholding tax receivable` (viðskiptamaður), K `Accounts receivable`, með fjárhæðinni sem haldið er eftir |

Magn: `Qty owned` lækkar. `Qty to deliver` hækkar, eða `Qty on hand` lækkar ef hakað er við `Also acts as delivery note`. Ef vörurnar voru afhentar á undan reikningnum lækkar `Qty to invoice` og `Qty to deliver` breytist ekki.

### Kreditreikningur

Andstæða sölureiknings.

| | Lykill |
|---|---|
| D | Lykill línunnar, nettófjárhæð |
| D | Lykill skattkóðans, skattur |
| K | `Accounts receivable` (viðskiptamaður; reikningurinn sem er valinn eða sjálfvirk jöfnun) |

Fyrir birgðavörur: D `Inventory on hand`, K `Inventory - cost`, á einingakostnaði dagsins sem kreditreikningurinn er dagsettur.

### Dráttarvextir

| | Lykill |
|---|---|
| D | `Accounts receivable` (viðskiptamaður, reikningurinn) |
| K | `Late payment fees` |

### Útseldur tími

| Hvenær | D | K |
|---|---|---|
| Við skráningu | `Billable time` (viðskiptamaður) | `Billable time - movement` |
| Við reikningsfærslu, á reikningsdegi | `Billable time - movement` | `Billable time` (viðskiptamaður) |
| | (og reikningslínan færist í kredit á `Billable time - invoiced`) | |
| Við afskrift, á afskriftardegi | `Billable time - movement` | `Billable time` (viðskiptamaður) |

### Innborgun staðgreiðsluskatta

| | Lykill |
|---|---|
| D | `Withholding tax` |
| K | `Withholding tax receivable` (viðskiptamaður) |

## Innkaup

### Innkaupareikningur

| | Lykill |
|---|---|
| D | Lykill línunnar, nettófjárhæð. Fyrir birgðavöru: `Inventory on hand` |
| D | Lykill skattkóðans, skattur |
| K | `Accounts payable` (birgir, þessi reikningur), með heildarfjárhæðinni |

Valkostir:

| Valkostur | Bókun |
|---|---|
| `Freight-in` | Flutningskostnaðinum er bætt við birgðalínurnar í hlutfalli við verðmæti þeirra |
| `Withholding tax` | D `Accounts payable`, K `Withholding tax payable` (birgir) |

Magn: `Qty owned` hækkar. `Qty to receive` hækkar, eða `Qty on hand` hækkar ef hakað er við `Also acts as goods receipt`. Ef vörurnar voru mótteknar á undan reikningnum lækkar `Qty awaiting invoice` og `Qty to receive` breytist ekki.

### Debetreikningur

Andstæða innkaupareiknings: D `Accounts payable`; K lykill línunnar eða `Inventory on hand`; K skattur.

### Útgjaldakrafa

| | Lykill |
|---|---|
| D | Lykill línunnar, nettófjárhæð |
| D | Lykill skattkóðans, skattur |
| K | Fer eftir `Paid by`: starfsmaður → `Employee clearing account`; eigendareikningur → `Capital Accounts`; greiðandi útgjaldakrafna → `Expense claims` |

## Laun

### Launaseðill

| | Lykill | Fjárhæð |
|---|---|---|
| D | Gjaldalykill hvers launatekjuliðar | Launatekjur |
| K | Lykill hvers frádráttarliðar | Frádrættir |
| K | `Employee clearing account` (starfsmaður) | Útborguð laun = launatekjur − frádrættir |
| D | Gjaldalykill hvers framlagsliðar | Framlög |
| K | Skuldalykill hvers framlagsliðar | Framlög |

## Eignir

### Afskriftafærsla

| | Lykill |
|---|---|
| D | `Fixed assets - depreciation` eða sérsniðinn gjaldalykill eignarinnar |
| K | `Fixed assets, accumulated depreciation` (eign) |

### Afskriftafærsla óefnislegra eigna

| | Lykill |
|---|---|
| D | `Intangible assets - amortization` |
| K | `Intangible assets, accumulated amortization` (eign) |

### Sala eða förgun rekstrarfjármunar eða óefnislegrar eignar

Ekki skjal: þetta leiðir af því að hakað er við gátreitinn um sölu eða förgun á eigninni. Á þeim degi sem eignin er seld eða henni fargað:

| | Lykill | Fjárhæð |
|---|---|---|
| D | Uppsafnaðar afskriftir (eign) | Uppsafnaðar afskriftir |
| D | `Fixed assets - loss on disposal` eða lykillinn sem er valinn | Bókfært verð |
| K | `Fixed assets, at cost` (eign) | Kostnaðarverð |

Söluandvirði sem er bókað á kostnaðarverð eignarinnar, dagsett á þeim degi eða fyrr, lækkar fjárhæðina sem fer á tap af sölu eða förgun. Sjá [Rekstrarfjármunir](/assets/fixed-assets/).

## Birgðir

### Birgðarýrnun

| | Lykill | Fjárhæð |
|---|---|---|
| D | Rýrnunarlykillinn sem er valinn (sjálfgefið: gjaldalykillinn Birgðarýrnun) | Magn × einingakostnaður þann dag |
| K | `Inventory on hand` | Sama fjárhæð |

### Framleiðslupöntun

| | Lykill | Fjárhæð |
|---|---|---|
| K | `Inventory on hand`, fyrir hvert hráefni | Magn × einingakostnaður |
| K | Hver lykill annars kostnaðar en birgða sem bætt er við | Fjárhæðin sem slegin er inn |
| D | `Inventory on hand`, fyrir fullunnu vöruna | Samtala þess sem er hér að ofan |

### Einingakostnaður

Allur „einingakostnaður“ hér að ofan er skráning vörunnar undir `Settings` → `Inventory Unit Costs` með nýjustu dagsetninguna sem er á færsludegi eða fyrr. Ef engin skráning er til er kostnaðurinn núll. Sjá [Kostnaðarverð birgða](/inventory/costing/).

## Dagbókarfærsla

Nákvæmlega það debet og kredit sem slegið er inn, auk skattlína þar sem skattkóði er notaður. Mismunur sem stemmir ekki bókast á `Suspense`.

## Upphafsstöður

Hver upphafsstaða bókast á sinn eigin lykil og mótfærslan fer á `Retained earnings`. Upphafsstöður koma á undan öllum dagsettum færslum. Sjá [Upphafsstöður](/accountants/starting-balances/).

## Skattur

| Á línunni | Bókun |
|---|---|
| Fjárhæð án skatts | Nettófjárhæðin á lykil línunnar; skatti bætt við og hann bókaður á lykil skattkóðans |
| Fjárhæð með skatti | Skattur = fjárhæð ÷ (100 + hlutfall) × hlutfall, tekinn út úr fjárhæðinni; afgangurinn á lykil línunnar |
| Kóði með `Reverse charged` | Skatturinn er bókaður tvisvar, í debet og í kredit, og jafnast út í núll |
| Kóði með `Pass-through (100%)` | Öll fjárhæð línunnar á lykil skattkóðans |
| Kóði með fleiri en eitt hlutfall | Hver hluti á sinn eigin lykil |

## Færslur sem Manager bætir við í skýrslum

Þessar færslur eru ekki geymdar og tengjast engu skjali. Þær eru reiknaðar í hvert sinn sem skýrsla er keyrð.

| Færsla | Hvað hún gerir | Sjá |
|---|---|---|
| Hagnaður á eigið fé | Hver bókun á tekju- eða gjaldalykil er einnig talin með í `Retained earnings` í efnahagsreikningi | [Áramót](/accountants/year-end/) |
| Endurmat erlendra gjaldmiðla | Endurmetur hverja stöðu í erlendum gjaldmiðli á nýjasta gengi á skýrsludegi eða fyrr; mismunurinn fer á `Foreign exchange gains (losses)` | [Gengishagnaður og gengistap](/currencies/gains-and-losses/) |
| Endurmat fjárfestinga | Endurmetur hverja fjárfestingu sem magn × nýjasta markaðsverð; mismunurinn fer á `Investment gains (losses)` | [Fjárfestingar](/assets/investments/) |
| Neikvæðar birgðir | Færir verðmæti vara þar sem magn í þinni eigu er núll eða neikvætt af `Inventory on hand` á `Negative inventory clearing` | [Vandamál með birgðir](/inventory/troubleshooting/) |
| Sjálfvirk jöfnun reikninga | Ráðstafar innborgunum, greiðslum og kreditfærslum sem tilgreina engan reikning á reikninga í röð eftir gjalddaga | [Að fá greitt](/sales/getting-paid/) |
| Greiðslugrunnur | Þegar skýrsla notar `Cash basis`: fjarlægir ógreidda hlutann af tekjum, gjöldum og skatti hvers reiknings | [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/) |
| Millideildarlán | Jafnar hverja vídd þegar færsla nær yfir fleiri en eina vídd | [Víddir og verkefni](/accountants/divisions-and-projects/) |
