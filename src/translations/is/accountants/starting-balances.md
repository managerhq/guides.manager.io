---
title: "Upphafsstöður"
description: "Hvernig þú flytur starfandi fyrirtæki inn í Manager. Val á upphafsdegi og skráning á því sem þú áttir og skuldaðir þann dag."
sourceHash: "54928ee58f72"
---
Glænýtt fyrirtæki hefur ekkert að flytja inn: slepptu þessum leiðbeiningum. Fyrirtæki sem er þegar starfandi á bankainnstæður, ógreidda reikninga, vörubirgðir, tæki og skuldir daginn sem það byrjar að nota Manager. Það eru upphafsstöður þess.

## Veldu upphafsdag

Veldu daginn sem allar færslur verða færðar í Manager frá og með. Fyrsti dagur reikningsárs er auðveldastur, því þá geturðu tekið tölurnar úr lokaefnahagsreikningi síðasta árs. Fyrsti dagur hvaða mánaðar sem er gengur líka.

Upphafsstöðurnar þínar eru stöðurnar **í lok dagsins á undan**.

Manager er ekki með neinn reit fyrir upphafsdaginn. Upphafsstöður eru einfaldlega settar á undan öllum dagsettum færslum. Þú heldur þig við upphafsdaginn með því að færa ekki inn venjulegar færslur sem eru dagsettar fyrir hann.

## Hvar upphafsstöður eru færðar inn

Farðu í `Settings` → `Starting Balances`. Skjárinn sýnir kafla fyrir hverja tegund reiknings sem getur haft upphafsstöðu. Opnaðu kafla og smelltu á `New Starting Balance`.

| Kafli | Það sem þú færir inn |
|---|---|
| `Bank and Cash Accounts` | Reikninginn og `Cleared balance` hans: stöðuna á bankayfirlitinu í upphafi |
| `Sales Invoices` | Fyrir reikning sem var greiddur að hluta fyrir upphafsdag: reikninginn og `Partial payment` |
| `Purchase Invoices` | Það sama, fyrir reikninga frá birgjum |
| `Inventory Items` | Magn og `Average cost` fyrir hverja vöru |
| `Fixed Assets` | `Acquisition cost` og `Accumulated depreciation` fyrir hverja eign |
| `Intangible Assets` | Kostnaðarverð og uppsafnaðar afskriftir |
| `Investments` | Magn og `Market price` |
| `Employees` | Hvort staðan er `Debit` eða `Credit`, og fjárhæðina |
| `Capital Accounts` | `Debit` eða `Credit`, og fjárhæðina |
| `Special Accounts` | `Debit` eða `Credit`, og fjárhæðina |
| `Balance Sheet Accounts` | Fyrir lykla sem þú stofnaðir sjálfur: `Debit` eða `Credit`, og fjárhæðina |
| `Exchange Rates` | Gengi hvers erlends gjaldmiðils í upphafi |

Tekju- og gjaldalyklar hafa engar upphafsstöður. Þeir byrja á núlli.

::: tip Debet eða kredit?
Eignir eru í debet. Skuldir og eigið fé eru í kredit. Lán sem þú skuldar er því í kredit. Laun sem þú skuldar starfsmanni eru í kredit. Fé sem starfsmaður skuldar þér er í debet.
:::

## Bankareikningar

Færðu stöðuna sem bankayfirlitið sýnir í lok dagsins fyrir upphafsdaginn inn í `Cleared balance`.

Ef ávísanir sem þú hafðir gefið út eða innlagnir sem þú hafðir lagt inn voru ekki enn komnar á yfirlitið skaltu færa hverja þeirra inn sem venjulega greiðslu eða innborgun, dagsetta daginn sem hún var gerð, og láta hana vera í bið. Sjá [Bankaafstemming](/banking/reconciliation/).

Til að yfirfara þetta skaltu skoða flipann `Bank and Cash Accounts`. `Cleared balance` á að vera jafnt yfirlitinu og `Actual balance` jafnt stöðunni í gamla bókhaldinu þínu, og mismunurinn á að felast í `Pending deposits` og `Pending withdrawals`.

## Viðskiptamenn og birgjar

Það er engin ein „upphafsstaða“ fyrir viðskiptamann. Manager þarf að vita hvaða reikningar eru ógreiddir svo að hægt sé að jafna greiðslur á móti þeim og yfirlit og aldursgreiningar verði rétt.

1. Stofnaðu hvern reikning sem var ógreiddur í upphafi á flipanum `Sales Invoices` með **upprunalegri** útgáfudagsetningu, gjalddaga og tilvísun.
2. Ef reikningur hafði verið greiddur að hluta skaltu fara í `Settings` → `Starting Balances` → `Sales Invoices`, smella á `New Starting Balance`, velja reikninginn og færa fjárhæðina sem þegar hafði borist inn í `Partial payment`.

Gerðu það sama fyrir birgja með `Purchase Invoices`.

Viðskiptamaður sem hafði greitt þér fyrirfram, eða sem þú skuldaðir endurgreiðslu, er færður inn sem kreditreikningur.

::: warning Gamlir reikningar og hagnaður ársins
Reikningur sem er dagsettur fyrir upphafsdaginn ber tekjurnar sínar á þeirri eldri dagsetningu. Ef flipinn `Summary` sýnir allan tímann eru þær tekjur inni í hagnaðartölunni. Stilltu tímabil samantektarinnar á yfirstandandi reikningsár til að halda þeim utan við: smelltu á `Edit` á flipanum `Summary`, hakaðu við `Show balances for specified period` og stilltu dagsetningarnar. Sjá [Flipinn Samantekt](/reports/summary/).
:::

## Birgðir

Fyrir hverja vöru, undir `Settings` → `Starting Balances` → `Inventory Items`:

1. Veldu vöruna í `Inventory Item`.
2. Hakaðu við `Qty on hand` og færðu inn magnið á hverri staðsetningu.
3. Ef þú hafðir keypt vörur sem voru ekki komnar skaltu haka við `Qty to receive` og færa þær inn eftir birgjum. Ef þú hafðir selt vörur sem þú hafðir ekki afhent skaltu haka við `Qty to deliver` og færa þær inn eftir viðskiptamönnum.
4. Færðu inn `Average cost` á hverja einingu. Manager sýnir `Qty owned` og `Total cost`.

Bættu síðan við einingakostnaði fyrir vöruna svo að fyrstu sölurnar þínar fái kostnaðarverð: sjá [Kostnaðarverð birgða](/inventory/costing/).

::: warning Gamlir reikningar hreyfa líka birgðir
Ógreiddur reikningur sem þú færir inn með upprunalegri dagsetningu telur birgðavörurnar sínar eftir sem áður. Gamall sölureikningur tekur einingarnar sínar út af lager og gamall innkaupareikningur setur einingarnar sínar inn á lager, til viðbótar við upphafsstöðuna. Upphafsmagn vöru er því magnið **áður en** þessir reikningar koma til:

- bættu einingunum á gömlum ógreiddum sölureikningum við það sem þú taldir, og
- slepptu einingunum á gömlum ógreiddum innkaupareikningum.

Ef vörurnar höfðu þegar verið afhentar eða mótteknar skaltu haka við `Also acts as delivery note` eða `Also acts as goods receipt` á gamla reikningnum. Gakktu síðan úr skugga um að `Qty on hand` á flipanum `Inventory Items` sé jafnt því sem var í raun í hillunum á upphafsdeginum.
:::

## Rekstrarfjármunir

Stofnaðu fyrst hverja eign á flipanum `Fixed Assets`. Færðu síðan inn undir `Starting Balances` → `Fixed Assets` upprunalegt `Acquisition cost` hennar og `Accumulated depreciation` fram að upphafsdegi. Mismunurinn er bókfært verð hennar.

## Allt annað á efnahagsreikningnum

Lán, ógreiddir skattar, áfallinn kostnaður, fyrirframgreiðslur: stofnaðu lykilinn í lyklarammanum og færðu síðan stöðu hans inn undir `Balance Sheet Accounts`.

Fyrir `Tax payable` er einfaldast að færa það sem þú skuldaðir skattyfirvöldum í upphafi í kredit á þann lykil.

## Hvernig þetta stemmir

Hver upphafsstaða bókar mótfærsluna sína sjálfkrafa á `Retained earnings`. Þú færir aldrei inn jöfnunartölu og ekkert er „úr jafnvægi“ á meðan þú ert í miðju verki.

Þegar þú hefur fært allt inn er `Retained earnings` jafnt eignum að frádregnum skuldum og að frádregnu fé eigenda í upphafi, eins og það á að vera.

## Yfirfarðu verkið

1. Opnaðu `Reports` → `Balance Sheet` og búðu til skýrslu sem er dagsett daginn fyrir upphafsdaginn.
2. Berðu hana saman línu fyrir línu við lokaefnahagsreikninginn úr gamla kerfinu.
3. Berðu samtölu `Accounts receivable` saman við gamla listann þinn yfir ógreidda reikninga viðskiptamanna, og `Accounts payable` við ógreidda reikninga frá birgjum.

Ef `Retained earnings` er annað en í gamla kerfinu vantar eitthvað eða eitthvað er fært á ranga hlið, eða þá að gamli efnahagsreikningurinn stemmdi ekki. Finndu orsökina og lagaðu þá upphafsstöðu. Ekki bóka leiðréttingu á `Retained earnings` til að þvinga tölurnar til að stemma: það felur villuna og skilur annan lykil eftir rangan.

## Ef gamla kerfið þitt getur flutt út prófjöfnuð

Notaðu hann sem gátlista. Hver efnahagslína á honum þarf að enda í Manager í gegnum einhvern af köflunum hér að ofan. Rekstrarlínur á prófjöfnuði í árslok eru þegar inni í óráðstöfuðu eigin fé og eru ekki færðar inn.

Ef þú byrjar á miðju ári og vilt hafa tekjur og gjöld ársins til þessa í Manager skaltu annaðhvort færa inn færslurnar frá ársbyrjun eða bóka eina dagbókarfærslu, dagsetta daginn fyrir upphafsdaginn, með samtölum hvers tekju- og gjaldalykils frá ársbyrjun, á móti `Retained earnings`.
