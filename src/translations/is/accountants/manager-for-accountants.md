---
title: "Manager fyrir bókara"
description: "Hvað er öðruvísi í Manager ef þú kannt tvíhliða bókhald nú þegar. Aðalbókin, safnlyklar, áramót og það sem kemur þér á óvart."
sourceHash: "4dc3ee6ed1d7"
---
Ef þú hefur notað önnur bókhaldskerfi kemur flest í Manager þér kunnuglega fyrir sjónir. Nokkrar hönnunarákvarðanir eru þó það frábrugðnar að gott er að þekkja þær áður en þú byrjar. Þessi síða telur þær upp og vísar á nánari umfjöllun.

## Aðalbókin er leidd út, ekki geymd

Manager geymir skjöl: innborganir, greiðslur, reikninga, launaseðla, dagbókarfærslur. Það geymir ekki bókanir í aðalbók. Aðalbókin er búin til úr skjölunum í hvert sinn sem tölu er þörf.

Afleiðingar:

- **Ekkert bókunarskref, engar keyrslur, engin óbókuð staða.** Vistað skjal er komið í aðalbókina.
- **Breytingar endurbóka söguna.** Ef þú breytir gömlum reikningi, lyklinum á bak við birgðavöru, safnlykli viðskiptamanns eða hlutfalli skattkóða (á skjánum „VSK%“) breytist aðalbókin fyrir allar færslur sem það snertir, á upprunalegu dagsetningunum.
- **Eyðing skilur ekki eftir bakfærslu.** Endurskoðunarslóðin er skjárinn `History`, sem skráir hverja stofnun, breytingu og eyðingu með gildum fyrir og eftir, en ekki keðja af bakfærslum.
- **Þú berð ábyrgð á að tímabil haldist óbreytt.** Notaðu [læsingardaginn](/accountants/lock-date/) þegar búið er að skila tölum fyrir tímabil.

## Það er engin áramótalokun

Rekstrarlyklum er aldrei lokað á móti eigin fé. Hver bókun á rekstrarlykil er á sama augnabliki talin með í `Retained earnings` á efnahagsreikningi. Efnahagsreikningur á hvaða degi sem er sýnir því óráðstafað eigið fé að meðtalinni afkomunni fram að þeim degi, og hann stemmir alltaf.

Rekstrarreikningur leggur einfaldlega saman tekju- og gjaldalykla á milli tveggja dagsetninga. Nýtt ár byrjar á núlli vegna þess að þú velur nýjar dagsetningar. Sjá [Áramót](/accountants/year-end/).

## Undirbækur eru safnlyklar, sjálfkrafa

Viðskiptamenn, birgjar, bankareikningar, starfsmenn, birgðavörur, rekstrarfjármunir, fjárfestingar, eigendareikningar og sérreikningar eru undirbækur. Hver þeirra safnast upp í safnlykil sem Manager stofnar þegar fyrsta skráningin er gerð: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og svo framvegis.

- Þú getur ekki bókað á safnlykil án þess að tilgreina undirlykilinn. Lína á `Accounts receivable` biður um viðskiptamanninn. Ef undirlykilinn vantar fer fjárhæðin á `Suspense`.
- Undirbókin stemmir alltaf við safnlykilinn sinn, því þetta eru sömu gögnin.
- Þú getur stofnað fleiri safnlykla og tengt einstaka viðskiptamenn, bankareikninga eða eignir við þá, til dæmis til að sýna kreditkort sem skuld. Sjá [Safnlyklar](/accountants/control-accounts/).

## Lyklaramminn er nánast tómur í byrjun

Það er enginn staðlaður lyklarammi og enginn reitur fyrir „tegund“ lykils. Eðli lykils ræðst af því hvar þú setur hann: efnahagsmegin undir `Assets`, `Liabilities` eða `Equity`, eða rekstrarmegin í tekju- eða gjaldaflokk. Þú byggir uppsetningu rekstrarreikningsins sjálfur með flokkum og millisamtölum. Sjá [Lyklarammi](/accountants/chart-of-accounts/).

Lykilnúmer eru valfrjáls.

## Biðreikningur í stað villuboða

Manager vill frekar vista ófullgert skjal og merkja það en að neita að vista. Lína án lykils, dagbókarfærsla sem stemmir ekki eða óflokkuð innlesin bankafærsla bókar óútskýrðu fjárhæðina á `Suspense`, sem birtist á flipanum `Summary` aðeins þegar staða er á honum. Sjá [Biðreikningurinn](/accountants/suspense/).

## Bókhald á rekstrargrunni, greiðslugrunnur eftir þörfum

Bókhaldið er alltaf fært á rekstrargrunni. Greiðslugrunnur er valkostur í skýrslum (`Accounting method`) í reikningsskilum og skattskýrslum, reiknaður jafnóðum með því að færa hvern reikning í hlutfalli við greidda fjárhæð. Eitt og sama bókhaldið gefur báðar myndirnar. Sjá [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/).

## Greiðslum er ráðstafað sjálfkrafa nema þú segir annað

Innborgun sem er bókuð á `Accounts receivable` fyrir viðskiptamann, án þess að reikningur sé valinn, gengur upp í reikninga þess viðskiptamanns og byrjar á þeim sem er með elsta gjalddagann. Sama gildir um birgja. Veldu reikning á línunni til að ráða þessu sjálfur. Sjá [Að fá greitt](/sales/getting-paid/).

## Erlendur gjaldmiðill er endurmetinn í skýrslum, aldrei með færslu

Stöður í erlendum gjaldmiðli (bankareikningar, viðskiptamenn, birgjar, starfsmenn, sérreikningar) eru umreiknaðar á nýjasta genginu á skýrsludegi eða fyrir hann í hvert sinn sem skýrsla er keyrð. Mismunurinn fer á `Foreign exchange gains (losses)`. Þú bókar aldrei endurmatsfærslu. Innleystar og óinnleystar fjárhæðir eru ekki aðgreindar í rekstrarreikningi; sérstök skýrsla sýnir innleysta hlutann. Sjá [Gengishagnaður og gengistap](/currencies/gains-and-losses/).

## Birgðir: sívirkt birgðabókhald með kostnaðarútreikningi sem þú keyrir

Birgðabókhaldið er sívirkt. Innkaup eru færð í debet á `Inventory on hand`. Sala bókar kostnaðarverð seldra vara á reikningsdegi miðað við dagsettan einingakostnað. Þessum einingakostnaði er ekki haldið við sjálfkrafa: þú keyrir `Inventory Cost Correction`, sem reiknar hreyfanlegt vegið meðaltal út frá færslusögunni og uppfærir hann. Þangað til bókar sala á vöru án einingakostnaðar núll í kostnað. Sjá [Kostnaðarverð birgða](/inventory/costing/).

Haldið er utan um magn á tvo vegu, eftir eignarhaldi og eftir staðsetningu, svo að vörur sem búið er að reikningsfæra en ekki afhenda sjáist. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Afskriftir eru færðar inn, ekki keyrðar eftir áætlun

Það er engin sjálfvirk afskriftakeyrsla. Vinnuskýrsla reiknar fjárhæðir með stiglækkandi afskriftum af bókfærðu verði og getur stofnað færsluna fyrir þig; allt annað færir þú inn sem fjárhæð. Sjá [Rekstrarfjármunir og afskriftir](/assets/fixed-assets/).

## Upphafsstöður hafa enga dagsetningu

Upphafsstöður eru færðar inn undir `Settings` → `Starting Balances`. Þær liggja á undan öllum dagsettum færslum og hver þeirra bókast á móti `Retained earnings`, svo það þarf enga opnunarfærslu sem láta þarf stemma. Viðskiptakröfur og viðskiptaskuldir eru teknar inn sem einstakir ógreiddir reikningar. Sjá [Upphafsstöður](/accountants/starting-balances/).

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
