---
title: "Svona færir Manager bókhaldið fyrir þig"
navTitle: "Svona færir Manager bókhaldið"
description: "Þú skráir það sem gerðist sem innborgun, greiðslu eða reikning. Manager breytir því í tvíhliða bókhald. Hér sérðu hvernig þetta tvennt tengist."
sourceHash: "1e9c951303ec"
---
Eldri bókhaldskerfi, og flestar kennslubækur, byrja á dagbókinni: þú skrifar færslu og bókar hana síðan í aðalbók. Manager fer öfugt að. Þú skráir **það sem gerðist**, með þeirri tegund skjals sem fyrirtæki notar hvort eð er, og Manager leiðir færsluna af því.

## Þú skráir skjöl

| Hvað gerðist | Hvað þú skráir í Manager | Flipi |
|---|---|---|
| Peningar bárust á banka- eða reiðufjárreikning | Innborgun | `Receipts` |
| Peningar fóru af banka- eða reiðufjárreikningi | Greiðslu | `Payments` |
| Þú fluttir peninga milli þinna eigin reikninga | Færslu milli bankareikninga | `Inter Account Transfers` |
| Þú gerðir reikning á viðskiptamann sem greiðir síðar | Sölureikning | `Sales Invoices` |
| Birgir gerði þér reikning sem þú greiðir síðar | Innkaupareikning | `Purchase Invoices` |
| Þú endurgreiddir viðskiptamanni eða lækkaðir það sem hann skuldar | Kreditreikning | `Credit Notes` |
| Birgir lækkaði það sem þú skuldar | Debetreikning | `Debit Notes` |
| Einhver greiddi kostnað rekstrarins úr eigin vasa | Útgjaldakröfu | `Expense Claims` |
| Þú reiknaðir út laun starfsmanns | Launaseðil | `Payslips` |
| Allt sem á hvergi annars staðar heima | Dagbókarfærslu | `Journal Entries` |

Aðeins er kveikt á hverjum flipa þegar þú þarft á honum að halda. Fyrirtæki sem selur gegn staðgreiðslu og er ekki með birgðir gæti notað `Bank and Cash Accounts`, `Receipts` og `Payments` og ekkert annað. Sjá [Veldu flipana þína](/start/tabs/).

## Manager býr til færslurnar

Hvert skjal fylgir föstu mynstri. Nokkur dæmi, hvert um sig með fjárhæðina 100 og án skatts:

**Greiðsla fyrir leigu af bankareikningnum**

| Lykill | Debet | Kredit |
|---|--:|--:|
| Leiga | 100.00 | |
| Banki | | 100.00 |

**Sölureikningur fyrir ráðgjöf**

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 100.00 | |
| Ráðgjafartekjur | | 100.00 |

**Innborgun frá þeim viðskiptamanni, sem greiðir reikninginn**

| Lykill | Debet | Kredit |
|---|--:|--:|
| Banki | 100.00 | |
| Viðskiptakröfur | | 100.00 |

Á skjölunum valdir þú aðeins „hvaða bankareikning“, „hvaða viðskiptamann“ og „hvaða tekju- eða gjaldalykil“. Hin hliðin leiddi af tegund skjalsins.

Allur listinn er í [Hvað hver færsla bókar](/reference/postings/).

## Aðalbókin er alltaf uppfærð

Manager geymir ekki aðalbókarfærslur. Það reiknar þær út frá skjölunum þínum í hvert sinn sem það sýnir tölu. Af þessu leiðir þrennt gagnlegt:

- **Það er ekkert „bókunarskref“.** Skjal hefur áhrif á skýrslurnar um leið og þú vistar það.
- **Breyting lagar allt.** Ef þú breytir fjárhæð, dagsetningu eða lykli á gömlum reikningi endurspeglar hver einasta skýrsla breytinguna. Það þarf ekkert að bakfæra og skrá aftur.
- **Eyðing fjarlægir skjalið í raun og veru.** Skjal sem er eytt skilur engin spor eftir í bókhaldinu.

Þetta frelsi er ástæðan fyrir því að Manager er líka með [læsingardag](/accountants/lock-date/): þegar tímabil er endanlegt læsir þú því svo enginn breyti því óvart.

## Sjáðu færslurnar að baki hvaða tölu sem er

Á flipanum `Summary` er hver staða tengill. Smelltu á töluna við hliðina á `Accounts receivable` og Manager sýnir hverjir skulda peningana. Smelltu á stöðu viðskiptamanns og það telur upp reikningana og innborganirnar sem mynda hana. Smelltu á töluna við hliðina á gjaldalykli og þú sérð hverja færslu á honum, með dálkunum `Debit` og `Credit`.

Þegar tala virðist röng er þetta leiðin til að komast að ástæðunni: smelltu á hana og haltu áfram að smella þar til þú kemur að skjalinu.

## Lyklar sem þú þarft aldrei að stofna

Sumir lyklar birtast af sjálfu sér þegar þú byrjar að nota eiginleika:

| Þegar þú bætir við | Bætir Manager við lyklinum |
|---|---|
| Banka- eða reiðufjárreikningi | `Cash & cash equivalents` |
| Viðskiptamanni | `Accounts receivable` |
| Birgi | `Accounts payable` |
| Birgðavöru | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Starfsmanni | `Employee clearing account` |
| Rekstrarfjármun | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Skattkóða (á skjánum „VSK%“) | `Tax payable` |

Hver þeirra er ein lína á efnahagsreikningnum sem dregur saman margar smærri stöður. `Accounts receivable` er samtala þess sem allir viðskiptamenn skulda; fjárhæð hvers viðskiptamanns er á flipanum `Customers`. Bókarar kalla þetta **safnlykla**. Þú getur endurnefnt þá og þú getur skipt þeim upp, en þú getur ekki eytt þeim á meðan eiginleikinn er í notkun. Meira í [Safnlyklar](/accountants/control-accounts/).

Tekju- og gjaldalyklana hannar þú eftir eigin höfði. Sjá [Lyklarammi](/accountants/chart-of-accounts/).

## Þegar Manager veit ekki hvar eitthvað á heima

Ef þú vistar línu án þess að velja lykil fer fjárhæðin á lykil sem heitir `Suspense`. Hann birtist aðeins á flipanum `Summary` þegar eitthvað er á honum. Líttu á hann sem verkefnalista: smelltu á stöðuna, opnaðu hverja færslu og veldu réttan lykil. Í fullfrágengnu bókhaldi er engin staða á `Suspense`. Sjá [Biðreikningurinn](/accountants/suspense/).
