---
title: "Manager fyrir bókara"
description: "Hvað er öðruvísi í Manager ef þú kannt tvíhliða bókhald nú þegar, og hvers vegna það er byggt þannig. Aðalbókin, safnlyklar, áramót og fleira."
sourceHash: "aa8c8382c328"
---
Ef þú hefur notað önnur bókhaldskerfi kemur flest í Manager þér kunnuglega fyrir sjónir. Fáein atriði virka öðruvísi og ástæða er fyrir hverju þeirra. Þessi síða útskýrir hver þau eru og hvað þú færð út úr þeim, segir hreint út hvar hönnunin skilur eftir vinnu handa þér og vísar á nánari umfjöllun.

## Aðalbókin er leidd út, ekki geymd

Manager geymir skjöl: innborganir, greiðslur, reikninga, launaseðla, dagbókarfærslur. Það geymir ekki bókanir í aðalbók. Aðalbókin er búin til úr skjölunum í hvert sinn sem tölu er þörf, svo aðalbókinni og skjölunum getur aldrei borið á milli.

Það sem þú færð út úr þessu:

- **Vistað skjal er komið í aðalbókina.** Það er ekkert bókunarskref, engar keyrslur og engin óbókuð staða sem þarf að eltast við.
- **Þú lagar villu þar sem hún var gerð.** Leiðréttu gamlan reikning, lykilinn á bak við birgðavöru, safnlykil viðskiptamanns eða hlutfall skattkóða (á skjánum „VSK%“) og allar færslur sem það snertir eru réttar á upprunalegri dagsetningu sinni. Engar bakfærslur og endurskráningar þarf að útskýra síðar.
- **Endurskoðunarslóðin er heil án bakfærslna.** Skjárinn `History` skráir hverja stofnun, breytingu og eyðingu með gildum fyrir og eftir.
- **Þú ákveður hvenær tímabil er endanlegt.** Settu [læsingardaginn](/accountants/lock-date/) þegar búið er að skila tölum fyrir tímabil, og þá er ekki hægt að breyta neinu á þeim degi eða fyrir hann.

## Áramót kalla ekki á lokunarfærslu

Rekstrarlyklum er aldrei lokað á móti eigin fé, því þess þarf ekki. Hver bókun á rekstrarlykil er á sama augnabliki talin með í `Retained earnings` á efnahagsreikningi. Efnahagsreikningur á hvaða degi sem er sýnir því óráðstafað eigið fé að meðtalinni afkomunni fram að þeim degi, og hann stemmir alltaf.

Rekstrarreikningur leggur saman tekju- og gjaldalykla á milli hvaða tveggja dagsetninga sem er, svo nýtt ár byrjar á núlli vegna þess að þú velur nýjar dagsetningar. Enga lokunarkeyrslu þarf að keyra og ekkert þarf að opna aftur ef leiðrétta þarf tölu frá fyrra ári. Hægt er að gera skýrslu um hvaða tímabil sem er á sama hátt: reikningsár, almanaksár eða síðustu tólf mánuði. Sjá [Áramót](/accountants/year-end/).

## Undirbækur eru safnlyklar, sjálfkrafa

Viðskiptamenn, birgjar, bankareikningar, starfsmenn, birgðavörur, rekstrarfjármunir, fjárfestingar, eigendareikningar og sérreikningar eru undirbækur. Hver þeirra safnast upp í safnlykil sem Manager stofnar þegar fyrsta skráningin er gerð: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og svo framvegis.

- Þú getur ekki bókað á safnlykil án þess að tilgreina undirlykilinn. Lína á `Accounts receivable` biður um viðskiptamanninn. Ef undirlykilinn vantar fer fjárhæðin á `Suspense`.
- Undirbókin stemmir alltaf við safnlykilinn sinn, því þetta eru sömu gögnin.
- Þú getur stofnað fleiri safnlykla og tengt einstaka viðskiptamenn, bankareikninga eða eignir við þá, til dæmis til að sýna kreditkort sem skuld. Sjá [Safnlyklar](/accountants/control-accounts/).

## Lyklarammann hannar þú sjálfur

Lyklaramminn hefur nánast enga fasta uppbyggingu. Þú byggir uppsetningu rekstrarreikningsins sjálfur með flokkum, flokkum innan flokka og millisamtölum, svo þrepaskiptur rekstrarreikningur með vergum hagnaði, rekstrarhagnaði og hverri annarri millisamtölu sem þú birtir er aðeins spurning um uppröðun. Það er enginn reitur fyrir „tegund“ lykils: eðli lykils ræðst af því hvar þú setur hann, efnahagsmegin undir `Assets`, `Liabilities` eða `Equity`, eða rekstrarmegin í tekju- eða gjaldaflokk. Tegund lykils og staður hans í reikningsskilunum geta því ekki stangast á.

Af sömu ástæðu er enginn staðlaður lyklarammi. Nýtt fyrirtæki byrjar með aðeins fáeina lykla og safnlyklar bætast við eftir því sem eiginleikar eru teknir í notkun, svo lyklaramminn geymir það sem fyrirtækið þarf í stað staðlaðs lista sem þarf að grisja. Á móti kemur að fyrsta uppsetningin er vinna sem þú vinnur í höndunum. Sjá [Lyklarammi](/accountants/chart-of-accounts/).

Lykilnúmer eru valfrjáls.

## Ófullgerðar skráningar eru vistaðar og merktar, þeim er ekki hafnað

Manager vistar ófullgert skjal og merkir það í stað þess að neita að vista. Lína án lykils, dagbókarfærsla sem stemmir ekki eða óflokkuð innlesin bankafærsla bókar óútskýrðu fjárhæðina á `Suspense`. Vinna tapast aldrei vegna þess að eitt atriði vantar, bókhaldið stemmir áfram og allt sem þarf að skoða er á einum stað. `Suspense` birtist á flipanum `Summary` aðeins þegar staða er á honum, svo hann sést ekki í hreinu bókhaldi. Sjá [Biðreikningurinn](/accountants/suspense/).

## Bókhald á rekstrargrunni, greiðslugrunnur eftir þörfum

Bókhaldið er alltaf fært á rekstrargrunni. Greiðslugrunnur er valkostur í skýrslum (`Accounting method`) í reikningsskilum og skattskýrslum, reiknaður jafnóðum með því að færa hvern reikning í hlutfalli við greidda fjárhæð. Eitt og sama bókhaldið gefur báðar myndirnar. Sjá [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/).

## Greiðslum er ráðstafað sjálfkrafa nema þú segir annað

Innborgun sem er bókuð á `Accounts receivable` fyrir viðskiptamann, án þess að reikningur sé valinn, gengur upp í reikninga þess viðskiptamanns og byrjar á þeim sem er með elsta gjalddagann. Sama gildir um birgja. Veldu reikning á línunni til að ráða þessu sjálfur. Sjá [Að fá greitt](/sales/getting-paid/).

## Erlendur gjaldmiðill er endurmetinn í skýrslum, aldrei með færslu

Stöður í erlendum gjaldmiðli (bankareikningar, viðskiptamenn, birgjar, starfsmenn, sérreikningar) eru umreiknaðar á nýjasta genginu á skýrsludegi eða fyrir hann í hvert sinn sem skýrsla er keyrð. Mismunurinn fer á `Foreign exchange gains (losses)`. Efnahagsreikningur á hvaða degi sem er er því þegar endurmetinn: enga endurmatsfærslu þarf að bóka í lok mánaðar og enga þarf að bakfæra í næsta mánuði.

Rekstrarreikningurinn sýnir eina tölu fyrir gengismun, innleystan og óinnleystan saman. Heildartöluna er fljótlegt að reikna. Skiptinguna ekki, því til þess þarf að fara í gegnum hverja færslu í erlendum gjaldmiðli á tímabilinu, svo hún er aðeins reiknuð þegar þú biður um hana, í sérstakri skýrslu. Þannig haldast reikningsskilin hröð og skiptingin er áfram greining á heildartölunni, ekki bókun í bókhaldinu þínu. Sjá [Gengishagnaður og gengistap](/currencies/gains-and-losses/).

## Birgðir: sívirkt birgðabókhald og kostnaður breytist aðeins þegar þú ákveður það

Birgðabókhaldið er sívirkt. Innkaup eru færð í debet á `Inventory on hand`. Sala bókar kostnaðarverð seldra vara á reikningsdegi miðað við dagsettan einingakostnað. Einingakostnaður er uppfærður þegar þú keyrir `Inventory Cost Correction`, sem reiknar hreyfanlegt vegið meðaltal út frá færslusögunni og sýnir þér hverju lagt er til að breyta áður en nokkuð er vistað.

Þetta skref er haft með ráðnum hug. Ef kostnaður væri endurreiknaður sjálfkrafa myndu innkaup sem eru dagsett aftur í tímann breyta kostnaðarverði seldra vara í síðari mánuðum svo lítið bæri á, jafnvel á tímabilum sem þú hefur þegar skilað tölum fyrir. Mörg kerfi forðast það með því að endurreikna aldrei kostnað eftir færslu sem er dagsett aftur í tímann, og þá hefur þú enga leið til að leiðrétta raunverulega villu. Manager leyfir þér að leiðrétta afturvirkt, en aðeins þegar þú velur það og eftir að þú hefur séð breytingarnar. Þar sem einingakostnaður er geymdar tölur hreyfist bókhaldið þitt heldur ekki við það eitt að ný útgáfa af Manager reikni kostnað öðruvísi.

Það sem þetta krefst af þér: keyrðu leiðréttinguna reglulega og áður en þú skilar tölum. Þangað til bókar sala á vöru án einingakostnaðar núll í kostnað. Sjá [Kostnaðarverð birgða](/inventory/costing/).

Haldið er utan um magn á tvo vegu, eftir eignarhaldi og eftir staðsetningu, svo að vörur sem búið er að reikningsfæra en ekki afhenda sjáist, og einnig vörur sem búið er að afhenda en ekki reikningsfæra.

Eignarhald fylgir reikningnum, ekki hreyfingu vörunnar. Sölureikningur bókar söluna og kostnaðarverð seldra vara. Afhendingarseðill bókar ekkert. Vörur sem þú hefur afhent en ekki reikningsfært eru því áfram á `Inventory on hand` og engar tekjur eru færðar vegna þeirra enn. Innkaupamegin eru vörur sem þú hefur móttekið en ekki fengið reikning fyrir ekki á `Inventory on hand` og engin skuld er færð.

Þessi einföldun er gerð með ráðnum hug. Eitt skjal ræður öllum bókunum, svo að hægt er að skrá afhendingarseðil eða móttökuseðil, breyta honum eða sleppa honum án þess að staða nokkurs lykils hreyfist, og rekstur sem notar þá aldrei er samt með rétt bókhald.

Það sem þetta krefst af þér: ef færa þarf sölu til tekna þegar vörurnar fara út skaltu dagsetja reikninginn á þann dag. `Qty to invoice` og `Qty awaiting invoice` sýna hvað hefur hreyfst án reiknings, svo þú getur athugað það áður en þú skilar tölum. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Afskriftir eru færðar inn, ekki keyrðar eftir áætlun

Manager heldur ekki afskriftaáætlun fyrir hverja eign og bókar ekki afskriftir af sjálfsdáðum. Þú færir inn afskrift hvers tímabils, svo ekkert fer í bókhaldið sem þú hefur ekki séð. Vinnuskýrsla reiknar fjárhæðir með stiglækkandi afskriftum af bókfærðu verði og getur stofnað færsluna fyrir þig; fyrir allar aðrar aðferðir reiknar þú fjárhæðina og færir hana inn. Þegar eignir eru margar er þetta meiri vinna en áætluð keyrsla. Sjá [Rekstrarfjármunir og afskriftir](/assets/fixed-assets/).

## Upphafsstöður hafa enga dagsetningu

Upphafsstöður eru færðar inn undir `Settings` → `Starting Balances`. Þær liggja á undan öllum dagsettum færslum og hver þeirra bókast á móti `Retained earnings`, svo það þarf enga opnunarfærslu sem láta þarf stemma og þú getur fært þær inn einn hluta í einu, í hvaða röð sem er. Viðskiptakröfur og viðskiptaskuldir eru teknar inn sem einstakir ógreiddir reikningar. Sjá [Upphafsstöður](/accountants/starting-balances/).

## Samstarf við viðskiptavini

- Viðskiptavinur með skjáborðsútgáfuna getur sent þér öryggisafrit. Þú lest það inn, vinnur og sendir öryggisafrit til baka. Aðeins annað ykkar ætti að færa inn gögn í einu.
- Í netþjóns- eða skýjaútgáfunni bætir viðskiptavinurinn þér við sem notanda. Sjá [Notendur og aðgangsheimildir](/admin/users-and-permissions/).
- Fjöldabreytingar eru gerðar með því að afrita lista í töflureikni, breyta honum og líma til baka. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

## Flýtivísun

| Þú vilt | Farðu í |
|---|---|
| Sjá prófjöfnuðinn | `Reports` → `Trial Balance` |
| Sjá hreyfingar á einum lykli | Smelltu á stöðu hans á `Summary`, eða `Reports` → `General Ledger Transactions` |
| Bóka leiðréttingu | `Journal Entries` |
| Sjá hvað skjal bókar | [Hvað hver færsla bókar](/reference/postings/) |
| Læsa tímabili | `Settings` → `Lock Date` |
| Sjá hver breytti hverju | `History`, efst til hægri inni í fyrirtækinu |
