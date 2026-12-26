---
title: "Listar og lotuaðgerðir"
description: "Veldu dálka, settu sjálfgefin gildi fyrir nýjar færslur, fluttu gögn út í töflureikni og stofnaðu, breyttu eða eyddu mörgum færslum í einu."
sourceHash: "38eaa623057d"
---
Fjórir litlir hnappar neðst til hægri í hverjum lista gera heilmikið gagn: `Edit columns`, `Form Defaults`, `Batch Operations` og `Copy to clipboard`.

## Breyta dálkum

Hver listi getur sýnt mun fleiri dálka en hann gerir í upphafi.

1. Smelltu á `Edit columns`.
2. Hakaðu við dálkana sem á að sýna. Dragðu þá til að breyta röðinni.
3. Smelltu á `Update`.

Sérreitir eru í boði sem dálkar. Það er dálkurinn `Timestamp` líka, en hann sýnir hvenær hverri færslu var síðast breytt.

Valið er vistað fyrir þann flipa.

## Leit

Leitarreiturinn `Search` felur línur sem innihalda ekki það sem þú slærð inn. Hann leitar í texta allra dálka sem eru sýndir: heitum, tilvísunum, lýsingum, fjárhæðum. Lína undir listanum segir þér hve margar línur eru faldar, með tengli til að hreinsa leitina.

Svona er leitað:

- Sláðu inn nokkur orð til að þrengja niðurstöðuna. Lína verður að innihalda þau öll, í hvaða röð sem er: bæði „bob ware“ og „ware bob“ finna „Bob's Hardware“.
- Orðhlutar duga og enginn munur er gerður á hástöfum og lágstöfum.
- Tölur og dagsetningar eru bornar saman sem texti. „55“ finnur reikning 55 og líka stöðuna 1,550.00.
- Gæsalappir hafa enga sérstaka merkingu. Slepptu þeim.
- Leitað er í öllum listanum, ekki bara á síðunni sem þú ert á.
- Aðeins er leitað í dálkum sem eru sýndir. Til að leita eftir einhverju öðru bætir þú fyrst dálkinum við með `Edit columns`.
- Samtölur dálka neðst breytast í samtölu þeirra lína sem fundust.

::: example
Viðskiptamaður spyr um eitthvað sem hann keypti snemma árs 2015. Á flipanum `Sales Invoices` leitar þú að nafni hans og „2015“ saman til að sjá aðeins þá reikninga.
:::

## Röðun

Smelltu á dálkfyrirsögn til að raða listanum eftir þeim dálki. Smelltu aftur á hana til að snúa röðinni við.

Röðun og leit vinna saman: raðaðu fyrst og leitaðu svo, eða öfugt, og hvort tveggja helst í gildi. `Copy to clipboard` og lotuaðgerðirnar nota listann eins og þú hefur þrengt hann.

## Fletta á milli færslna

Þegar þú opnar færslu með `View` úr lista birtast örvar efst til hægri á skoðunarskjánum sem flytja þig á fyrstu, fyrri, næstu og síðustu færslu listans án þess að þú þurfir að fara aftur í hann. Á milli örvanna sérðu hvar þú ert í listanum, til dæmis 5 / 51.

Örvarnar fylgja listanum eins og hann var þegar þú fórst úr honum, að meðtalinni leit og röðun. Leitaðu að viðskiptamanni á flipanum `Sales Invoices`, opnaðu fyrsta reikninginn og flettu aðeins í gegnum reikninga þess viðskiptamanns.

Fyrir nákvæmari síur notar þú [ítarlega fyrirspurn](/reports/custom-reports/).

## Spjald sjálfgefið

`Form Defaults` ákveður með hverju ný færsla á þeim flipa byrjar. Smelltu á hnappinn, fylltu spjaldið út eins og ný færsla á að líta út og smelltu á `Update`. `Reset` hreinsar sjálfgefnu gildin.

Gagnlegustu sjálfgefnu gildin:

| Flipi | Sjálfgefið |
|---|---|
| `Sales Invoices` | Hakað við `Automatic reference`; þinn venjulegi greiðslufrestur í `Due date`; síðufótur með greiðsluupplýsingum; `Also acts as delivery note` ef þú notar ekki afhendingarseðla |
| `Purchase Invoices` (innkaupareikningar) | `Also acts as goods receipt` ef þú notar ekki móttökuseðla |
| `Sales Quotes` | `Automatic reference`; fjöldi daga í `Valid for` |
| `Receipts`, `Payments` | Aðalbankareikningurinn þinn |
| Hvaða skjal sem er | `Custom theme`; gildi í sérreitum |

Sjálfgefin gildi hafa aðeins áhrif á nýjar færslur. Til að breyta þeim sem fyrir eru notar þú `Batch Update`.

Gott að vita:

- `Form Defaults` er ekki aðeins á listum yfir skjöl heldur líka á öðrum listum: `Customers`, `Suppliers`, `Inventory Items` og svo framvegis.
- Dagsetning getur ekki verið sjálfgefið gildi. Nýjar færslur byrja með dagsetningu dagsins í dag.
- `Clone` og `Copy to` taka með sér innihald upprunalega skjalsins, sem kemur þá í stað sjálfgefnu gildanna.

### Tilvísunarnúmer

Reiturinn `Reference` á skjali tekur við hvaða texta sem er: þínu eigin númeri, tékkanúmeri, reikningsnúmeri birgisins. Ef þú hakar í staðinn við `Automatic reference` fyllir Manager númerið út þegar þú smellir á `Create`.

Sjálfvirka númerið er einum hærra en hæsta númerið sem þegar hefur verið notað á þeirri tegund skjals. Til að finna það hæsta lítur Manager aðeins á tölustafina í hverri tilvísun sem fyrir er og hunsar bókstafi og greinarmerki.

::: warning Forskeyti og sjálfvirk númer fara ekki saman
Ef síðasti reikningurinn þinn var sleginn inn sem „INV2018-45“ les Manager það sem 201845 og næsta sjálfvirka númer verður 201846. Notaðu hreinar tölur á öllum tegundum skjala sem þú númerar sjálfvirkt.
:::

Hver tegund skjals hefur sína eigin númeraröð. Þú getur númerað sölureikninga sjálfvirkt og samt slegið inn númer birgjanna sjálfra á innkaupareikninga.

Til að láta númeraröð byrja á tilteknu númeri slærð þú það númer inn á fyrsta skjalið og hakar við `Automatic reference` frá og með því næsta.

## Afrita

`Copy to clipboard` afritar listann eins og hann er sýndur, með dálkunum þínum, leit og röðun, svo þú getir límt hann inn í töflureikni. Þannig flytur þú gögn út úr Manager. Þetta virkar í öllum listum og öllum skýrslum.

## Lotuaðgerðir

Fellilistinn `Batch Operations` býður upp á:

| Aðgerð | Gerir |
|---|---|
| `Batch Create` | Stofnar margar færslur úr línum í töflureikni |
| `Batch Update` | Breytir mörgum færslum sem fyrir eru út frá línum í töflureikni |
| `Batch Recode` | Breytir einum reit í sama gildi í mörgum færslum. Um að flytja línur innborgana og greiðslna á annan lykil, sjá `Find & recode` í [Innborganir og greiðslur](/banking/receipts-and-payments/) |
| `Batch Delete` | Eyðir færslunum sem þú hakar við |
| `Batch View` | Sýnir mörg skjöl á einni síðu, til prentunar |

::: warning Taktu öryggisafrit fyrst
Lotuaðgerðir breyta miklu í einu og ekki er hægt að afturkalla þær í einni aðgerð. Taktu [öryggisafrit](/admin/backup/) fyrir stóra lotu.
:::

### Búa til færslur

Notaðu þetta til að lesa inn viðskiptamenn, birgja, birgðavörur, opnunarreikninga eða hvaðeina annað sem þú átt í töflureikni.

1. Veldu `Batch Operations` → `Batch Create` á flipanum.
2. Smelltu á `Copy to clipboard`. Þá afritast **dálkfyrirsagnirnar** sem Manager býst við.
3. Límdu inn í töflureikni. Þú færð eina fyrirsögn fyrir hvern reit.
4. Fylltu út eina línu fyrir hverja færslu. Hafðu dálka sem þú þarft ekki auða.
5. Veldu fyrirsagnirnar og línurnar þínar, afritaðu þær og límdu inn í reitinn í Manager.
6. Smelltu á `Next`. Manager sýnir hvernig það skildi gögnin.
7. Farðu yfir það og smelltu síðan á `Batch Create`.

Ráð:

- Þar sem dálkur vísar í aðra færslu, til dæmis viðskiptamanninn á reikningi, getur þú slegið inn **heiti eða kenni** færslunnar.
- Ertu ekki viss um hvað dálkur býst við? Stofnaðu eina færslu handvirkt með allt útfyllt, opnaðu síðan `Batch Update` og afritaðu hana út. Sú lína er fyrirmyndin þín.
- Haltu fyrirsagnalínunni nákvæmlega eins og Manager gaf þér hana.
- Prófaðu fyrst þrjár línur.
- Dagsetningar og tölur eiga að vera á því sniði sem stillt er undir `Settings` → `Date & Number Format`.

### Uppfæra færslur

Sama hringferð, en byrjað á gögnum sem fyrir eru.

1. Veldu `Batch Update`. Þrengdu listann fyrst með `Search` eða ítarlegri fyrirspurn ef þú vilt aðeins sumar færslur.
2. `Copy to clipboard` afritar færslurnar með öllum reitum þeirra, þar á meðal lykildálki sem auðkennir hverja færslu.
3. Límdu inn í töflureikni og breyttu því sem þú þarft. **Ekki breyta lykildálkinum eða eyða honum**, og haltu öllum hinum dálkunum, líka þeim sem þú breytir ekki. Þú mátt eyða línum sem þú vilt ekki breyta.
4. Afritaðu allt til baka, `Next`, farðu yfir, `Batch Update`.

Dæmigerð not: nýtt söluverð á allar vörur; safnlykill fyrir marga viðskiptamenn; að haka við `Also acts as delivery note` á öllum eldri reikningum.

`Batch Update` getur ekki bætt færslum við, því ný lína hefur engan lykil. Notaðu `Batch Create` fyrir þær.

### Breyta hakmerkingum

Setur einn reit á eitt gildi í öllum færslum sem þú velur. Dæmigerð not: að flytja færslur af einum lykli á annan þegar þú sameinar tvo lykla.

### Eyða færslum

Hakaðu við færslurnar og staðfestu. Ekki er hægt að eyða færslum sem [læsingardagurinn](/accountants/lock-date/) verndar né færslum sem aðrar færslur byggja á.

Dæmigerð not: að fjarlægja bankayfirlit sem var lesið inn tvisvar eða inn á rangan reikning, og að hreinsa út sýnisfærslur. Notaðu `Search` fyrst svo að aðeins línurnar sem þú ætlar að eyða séu í listanum.

### Skoða færslur

Sýnir valin skjöl hvert á eftir öðru á einni síðu. Prentaðu síðuna til að prenta þau öll: reikninga mánaðarins, launaseðla einnar launakeyrslu, afhendingarseðla dagsins. Til að fá þau öll í einu PDF-skjali prentar þú og velur prentarann „Vista sem PDF“ í tölvunni þinni.

::: example
Viðskiptamaður er hættur að greiða. Á flipanum `Sales Invoices` leitar þú að nafni hans, velur `Batch View`, hakar við gjaldfallnu reikningana og prentar eitt sett af afritum til að senda með áminningunni.
:::

## Klóna og Afrita til

Á skoðunarskjá skjals:

- `Clone` byrjar nýtt skjal af sömu tegund með sama innihaldi.
- `Copy to` byrjar skjal af annarri tegund út frá því: tilboð í pöntun, pöntun í reikning, reikningur í kreditreikning, reikningur í innborgun, hvaða skjal sem er í endurtekna færslu.

Hvorugt vistar neitt fyrr en þú smellir á `Create`, svo þú getur breytt nýja skjalinu fyrst.

Klón afritar allt nema tilvísunina. Tilvísunin byrjar auð, eða sem `Automatic reference` ef það er sjálfgefið á spjaldinu hjá þér, svo klón endurtekur aldrei númer frumritsins. Athugaðu dagsetninguna áður en þú vistar.

`Copy to` sýnir aðeins þær tegundir skjala sem kveikt er á flipanum fyrir. Þegar vörur eru afritaðar úr söluskjali í innkaupaskjal, eða öfugt, skaltu athuga verð og lykla á nýja skjalinu.

Skýrslur hafa líka `Clone`. Það afritar stillingar skýrslunnar, ekki tölurnar: klónaðu skýrslu síðasta tímabils og breyttu dagsetningunum.

## Útreikningar í talnareitum

Talnareitir á spjöldum, eins og `Qty`, `Unit price` og `Amount`, taka við útreikningi í stað tölu. Sláðu inn `3*12.5`, `1200/12` eða `(40+25)*2` og Manager notar útkomuna. Notaðu `+`, `-`, `*`, `/` og sviga, og ekkert jafnaðarmerki.

Samtölur á spjaldinu uppfærast um leið og þú skrifar. Ef útreikningurinn er ófullgerður eða ógildur er reiturinn merktur sem villa þar til þú lagar hann. Aðeins útkoman er vistuð: þegar þú breytir færslunni síðar sérðu töluna, ekki útreikninginn.

## Viðhengi

Á skoðunarskjá skjals, og færslna á borð við viðskiptamenn, birgja og birgðavörur, getur þú hengt við skrár: skannaðan reikning, undirritaðan samning, mynd af kvittun.

- Til að bæta skrá við smellir þú á `New Attachment` neðst á skoðunarskjánum og velur skrána, eða dregur skrána á það svæði.
- Smelltu á heiti viðhengis til að opna það. Þótt þú fjarlægir það af færslunni hefur það engin áhrif á upprunalegu skrána í tölvunni þinni.
- `Attachments` efst til hægri í fyrirtækinu sýnir allar viðhengdar skrár ásamt færslunni sem hver þeirra tilheyrir. Notaðu `Edit` þar til að endurnefna skrá.
- Þegar þú sendir skjal í [tölvupósti](/customize/email/) getur þú sent viðhengi þess með.

Viðhengdar skrár eru geymdar aðskildar frá öðrum gögnum fyrirtækisins. Hakaðu við `Attachments` þegar þú tekur [öryggisafrit](/admin/backup/), annars verða þær skildar eftir.

## Möppur

Sumar skrár tilheyra engri einni færslu: skattframtal ársins, leigusamningur, tryggingarskírteini. Mappa er staður til að hengja þær við.

Kveiktu á flipanum `Folders` með `Customize`, smelltu á `New Folder` og gefðu möppunni lýsingu í reitnum `Description`, til dæmis „Skattgögn 2025“. Opnaðu síðan möppuna með `View` og hengdu skrár við eins og á hverri annarri færslu.

Mappa hefur engin áhrif á bókhaldið þitt. Til að skrá meira um hverja möppu bætir þú við [sérreit](/customize/custom-fields/) sem settur er á möppur og sýnir hann sem dálk.
