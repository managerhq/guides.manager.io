---
title: "Dagbókarfærslur"
description: "Hvenær á að nota dagbókarfærslu, hvenær ekki, hvernig spjaldið er fyllt út og algengar leiðréttingar með útfærðum dæmum."
sourceHash: "f523927e0799"
---
Dagbókarfærsla er eini staðurinn í Manager þar sem þú slærð sjálfur inn debet og kredit. Hún er fyrir leiðréttingar sem ekkert annað skjal nær yfir.

## Hvenær á að nota hana og hvenær ekki

Notaðu sérhæfða flipann hvenær sem hann er til. Hann gefur þér númeraröð, stöður, yfirlit og skýrslur sem dagbókarfærsla gefur ekki.

| Ekki nota dagbókarfærslu fyrir | Notaðu í staðinn |
|---|---|
| Fé sem þú færð eða greiðir | `Receipts`, `Payments` |
| Flutning á fé milli reikninganna þinna | `Inter Account Transfers` |
| Sölu og innkaup í reikning | `Sales Invoices`, `Purchase Invoices` (innkaupareikningar) |
| Laun | `Payslips` |
| Afskriftir | `Depreciation Entries` |
| Birgðarýrnun | `Inventory Write-offs` |
| Upphafsstöður | `Settings` → `Starting Balances` |

Notaðu dagbókarfærslu fyrir:

- Áfallinn kostnað og fyrirframgreiðslur í lok tímabils
- Leiðréttingu á fjárhæð sem var sett á rangan lykil, þegar þú getur ekki breytt upprunalegu færslunni
- Ráðstöfun hagnaðar á eigendareikninga félagsmanna
- Ákvörðun um arðgreiðslu
- Skráningu vaxta sem bætast við lán
- Afskrift tapaðrar kröfu
- Endurflokkun á milli efnahagslykla

## Fylla út spjaldið

Opnaðu `Journal Entries` og smelltu á `New Journal Entry`.

| Reitur | Það sem þú færir inn |
|---|---|
| `Date` | Dagsetningin sem leiðréttingin á við |
| `Reference` | Númer. Hakaðu við `Automatic reference` til að láta Manager númera færslurnar fyrir þig |
| `Narration` | Hvers vegna færslan er gerð. Skrifaðu það fyrir þann sem les það eftir tvö ár |
| `Currency` | Aðeins ef færslan er í erlendum gjaldmiðli |

Í hverri línu er:

| Dálkur | Það sem þú færir inn |
|---|---|
| `Account` | Lykillinn. Safnlyklar biðja um viðskiptamanninn, birginn, starfsmanninn, eignina og svo framvegis |
| `Description` | Valfrjáls skýring við línuna |
| `Debit` eða `Credit` | Fjárhæðin, aðeins öðrum megin |
| `Tax Code` | Skattkóði (á skjánum „VSK%“), aðeins ef línan á að koma fram í skattskýrslum. Sjá [Línur með skattkóða](#lines-with-a-tax-code) |
| `Project`, `Division` | Ef þú notar þau og lykillinn leyfir þau |

Smelltu á `Add line` til að fá fleiri línur. Færsla þarf að minnsta kosti tvær.

**Debet verður að vera jafnt kredit.** Manager sýnir mismuninn sem `Out of balance` á meðan þú vinnur. Í listanum sýnir dálkurinn `Status` annaðhvort `Balanced` eða `Unbalanced`. Mismunur í færslu sem stemmir ekki er bókaður á `Suspense` svo að bókhaldið í heild stemmi samt.

Valkostir fyrir neðan línurnar:

- `Column` → `Item`, `Description`, `Qty`: aukadálkar fyrir færslur sem hreyfa birgðavörur, til dæmis þegar þú [færir inn birgðir sem þú finnur](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: hvort línur með skattkóða teljast sala eða innkaup í skattskýrslum.
- `Cash transaction for cash flow statement purposes`: hakaðu við ef færslan stendur fyrir hreyfingu á handbæru fé.

### Línur með skattkóða

Í dagbókarfærslu er fjárhæð með skattkóða alltaf fjárhæðin **með** skatti. Manager skiptir henni: nettóhlutinn fer á lykilinn á línunni og skatthlutinn fer á skattlykilinn, sömu megin. Línur án skattkóða bókast að fullu.

Þegar einhver lína er með skattkóða birtist `For tax purposes, this is`. Veldu `sale or sale adjustment` eða `purchase or purchase adjustment` svo að skatturinn lendi réttum megin í skattskýrslunum þínum.

::: example Skattlagður kostnaður fluttur á rekstrarfjármun
Grind á nýjan vörubíl kostaði 100.00 með 10% skatti og var færð sem bifreiðakostnaður með innskatti. Bókarinn þinn ákveður að allar 100.00, að skattinum meðtöldum, eigi heima í kostnaðarverði vörubílsins og að ekki megi nýta skattinn sem innskatt.

| Lykill | VSK% | Debet | Kredit |
|---|---|--:|--:|
| Rekstrarfjármunir, á kostnaðarverði → vörubíllinn | | 100.00 | |
| Bifreiðakostnaður | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Kostnaðarverð vörubílsins hækkar um 100.00. Kostnaðurinn lækkar um 90.91, sem er það sem var bókað á hann í upphafi, og 9.09 af innskatti eru bakfærðar.
:::

## Útfærð dæmi

Fjárhæðirnar eru dæmi. Lyklaheiti önnur en þau innbyggðu í Manager eru lyklar sem þú myndir stofna.

### Færa áfallinn kostnað

Rafmagn sem var notað í desember, 400, verður reikningsfært í janúar.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Rafmagn | 400.00 | |
| Áfallinn kostnaður | | 400.00 |

Dagsett 31. desember. Þegar reikningurinn berst í janúar skaltu færa innkaupareikninginn á „Áfallinn kostnaður“ í staðinn fyrir `Electricity`.

### Færa fyrirframgreiðslu

Þann 1. október greiddir þú 1,200 fyrir tryggingu til eins árs og færðir greiðsluna á „Fyrirframgreiddur kostnaður“. Þann 31. desember eru þrír mánuðir liðnir af henni.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Tryggingar | 300.00 | |
| Fyrirframgreiddur kostnaður | | 300.00 |

### Afskrifa tapaða kröfu

Viðskiptamaður mun aldrei greiða reikning 1042 að fjárhæð 950.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Tapaðar kröfur | 950.00 | |
| Viðskiptakröfur → viðskiptamaðurinn → reikningur 1042 | | 950.00 |

Reikningurinn sýnist þá greiddur. Tekjurnar standa þar sem þær voru upphaflega færðar, svo sölutölurnar þínar sýna söluna áfram, og kostnaðurinn á „Tapaðar kröfur“ vegur á móti henni.

Afskrift er fyrir fé sem þú getur ekki innheimt. Vöruskil, verðlækkanir og endurgreiðslur vegna ábyrgðar eru [kreditreikningar](/sales/credit-notes/), ekki tapaðar kröfur.

**Ef skattur var á reikningnum** fer færslan eftir skattareglunum sem gilda hjá þér. Spurðu bókarann þinn hvað á við. Tökum reikning upp á 350.00 að viðbættum 10% skatti, samtals 385.00.

*Skatturinn er áfram til greiðslu þótt þú hafir aldrei fengið greitt.* Afskrifaðu allar 385.00 án skattkóða. Skatturinn, 35.00, verður hluti af tapinu þínu.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Tapaðar kröfur | 385.00 | |
| Viðskiptakröfur → viðskiptamaðurinn → reikningurinn | | 385.00 |

*Hægt er að fá skattinn til baka.* Færðu inn sömu fjárhæðir, settu skattkóða reikningsins á línuna „Tapaðar kröfur“ og stilltu `For tax purposes, this is` á `sale or sale adjustment`. Manager bókar 350.00 á „Tapaðar kröfur“ og dregur 35.00 frá `Tax payable`.

| Lykill | VSK% | Debet | Kredit |
|---|---|--:|--:|
| Tapaðar kröfur | 10% | 385.00 | |
| Viðskiptakröfur → viðskiptamaðurinn → reikningurinn | | | 385.00 |

**Ef viðskiptamaðurinn greiðir þrátt fyrir allt** skaltu ekki eyða afskriftinni. Gerðu gagnstæða færslu daginn sem þú fréttir af því: debet `Accounts receivable` fyrir viðskiptamanninn og reikninginn, kredit „Tapaðar kröfur“, með sama skattkóða ef þú notaðir hann. Reikningurinn er þá ógreiddur á ný og þú skráir innborgunina á hann á venjulegan hátt.

### Jafna það sem viðskiptamaður skuldar þér á móti því sem þú skuldar honum

Fyrirtæki er bæði viðskiptamaður þinn og birgir. Það skuldar þér 1,000 samkvæmt sölureikningi og þú skuldar því 200 samkvæmt innkaupareikningi. Þið semjið um að jafna öðru á móti hinu.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptaskuldir → birgirinn → innkaupareikningurinn | 200.00 | |
| Viðskiptakröfur → viðskiptamaðurinn → sölureikningurinn | | 200.00 |

Fjárhæðin er lægri staðan af þessum tveimur. Innkaupareikningurinn sýnist greiddur og 800 standa eftir til innheimtu á sölureikningnum.

Ef um nokkra reikninga er að ræða skaltu láta `Invoice` standa á `Automatic` á báðum línum. Manager lætur fjárhæðina ganga fyrst upp í reikningana með elstu gjalddagana.

Dagbókarfærsla er innri skráning og ekkert er sent gagnaðilanum, svo þið skuluð staðfesta jöfnunina skriflega ykkar á milli. Ef þú vilt frekar skiptast á skjölum skaltu gefa út [kreditreikning](/sales/credit-notes/) á hann sem viðskiptamann og færa inn [debetreikning](/purchases/debit-notes/) á hann sem birgi, hvorn um sig fyrir fjárhæðina sem er jöfnuð.

### Bæta vöxtum við lán

Bankinn bætti 85 í vexti við stöðu lánsins þíns.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Vaxtagjöld | 85.00 | |
| Bankalán | | 85.00 |

### Skipta hagnaði á milli félagsmanna

Hagnaði ársins, 60,000, er skipt jafnt á milli tveggja félagsmanna.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Óráðstafað eigið fé | 60,000.00 | |
| Eigendareikningar → Félagsmaður A → Hlutdeild í hagnaði | | 30,000.00 |
| Eigendareikningar → Félagsmaður B → Hlutdeild í hagnaði | | 30,000.00 |

Sjá [Eigendareikningar](/assets/capital-accounts/).

### Ákveða arðgreiðslu

| Lykill | Debet | Kredit |
|---|--:|--:|
| Óráðstafað eigið fé | 10,000.00 | |
| Ógreiddur arður | | 10,000.00 |

Þegar arðurinn er greiddur síðar er það greiðsla á „Ógreiddur arður“.

## Endurteknar dagbókarfærslur

Fyrir færslu sem þú gerir í hverjum mánuði, til dæmis gjaldfærslu á fyrirframgreiðslu, skaltu setja upp endurtekna dagbókarfærslu undir `Settings` → `Recurring Transactions`. Sjá [Endurteknar færslur](/customize/recurring-transactions/).

## Að bakfæra færslu

Manager er ekki með neinn „bakfæra“-hnapp. Til að bakfæra áfallinn kostnað á næsta tímabili skaltu opna færsluna með `View`, smella á `Clone`, breyta dagsetningunni og víxla debet- og kreditfjárhæðunum.
