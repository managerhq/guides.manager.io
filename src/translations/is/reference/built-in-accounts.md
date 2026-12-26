---
title: "Innbyggðir lyklar"
description: "Uppflettiefni: allir lyklar sem Manager stofnar sjálft, hvar þeir eru, hvað kallar þá fram og til hvers þeir eru."
sourceHash: "1efad2ad0ded"
---
Manager bætir lyklum við [lyklarammann](/accountants/chart-of-accounts/) þinn eftir því sem þú tekur eiginleika í notkun. Þú getur endurnefnt þá, gefið þeim númer og fært þá í annan flokk. Þú getur ekki eytt þeim á meðan eiginleikinn sem þarf á þeim að halda er í notkun. Þeir hverfa þegar hann er það ekki lengur.

## Efnahagsreikningur: eignir

| Lykill | Birtist þegar | Geymir |
|---|---|---|
| `Cash & cash equivalents` | Þú stofnar banka- eða reiðufjárreikning | Samtölu allra banka- og reiðufjárreikninga |
| `Accounts receivable` | Þú stofnar viðskiptamann | Það sem viðskiptamenn skulda þér |
| `Inventory on hand` | Þú stofnar birgðavöru | Kostnaðarverð birgða sem þú átt |
| `Negative inventory clearing` | Þú stofnar birgðavöru | Kostnað sem tengist vörum þar sem magn í þinni eigu er núll eða neikvætt. Yfirleitt tómur |
| `Fixed assets, at cost` | Þú stofnar rekstrarfjármun | Það sem þú greiddir fyrir rekstrarfjármuni |
| `Fixed assets, accumulated depreciation` | Þú stofnar rekstrarfjármun | Afskriftir sem hafa verið færðar til þessa (neikvæð fjárhæð) |
| `Intangible assets, at cost` | Þú stofnar óefnislega eign | Það sem þú greiddir fyrir óefnislegar eignir |
| `Intangible assets, accumulated amortization` | Þú stofnar óefnislega eign | Afskriftir óefnislegra eigna sem hafa verið færðar til þessa |
| `Investments` | Þú stofnar fjárfestingu | Fjárfestingar á markaðsvirði |
| `Special Accounts` | Þú stofnar sérreikning | Samtölu sérreikninga á sjálfgefna safnlyklinum |
| `Billable time` | Þú skráir útseldan tíma | Vinnu sem hefur verið unnin en ekki enn reikningsfærð |
| `Billable expenses` | Þú virkjar endurrukkaðan kostnað | Kostnað sem á eftir að rukka viðskiptamenn um |
| `Withholding tax receivable` | Þú virkjar hann undir `Settings` → `Withholding tax` | Skatt sem viðskiptamenn héldu eftir og beðið er staðfestingar á |
| `Withholding tax` | Þú skráir innborgun staðgreiðsluskatta | Staðfestan afdráttarskatt sem þú getur fengið dreginn frá |

## Efnahagsreikningur: skuldir

| Lykill | Birtist þegar | Geymir |
|---|---|---|
| `Accounts payable` | Þú stofnar birgi | Það sem þú skuldar birgjum |
| `Tax payable` | Þú stofnar skattkóða (á skjánum „VSK%“) með skatthlutfalli, á sjálfgefna lyklinum | Innheimtan skatt að frádregnum greiddum skatti: það sem þú skuldar skattyfirvöldum |
| `Employee clearing account` | Þú stofnar starfsmann | Það sem þú skuldar starfsmönnum eða þeir skulda þér |
| `Expense claims` | Þú stofnar greiðanda útgjaldakrafna | Það sem þú skuldar fólki sem greiddi kostnað rekstrarins |
| `Withholding tax payable` | Þú virkjar hann undir `Settings` → `Withholding tax` | Skatt sem þú hélst eftir af greiðslum til birgja og skuldar skattyfirvöldum |
| `Interdivisional loan` | Þú stofnar vídd | Það sem víddir skulda hver annarri. Jafnast út í núll fyrir reksturinn í heild |

## Efnahagsreikningur: eigið fé

| Lykill | Birtist þegar | Geymir |
|---|---|---|
| `Retained earnings` | Alltaf | Allan hagnað og tap til þessa, auk mótfærslna upphafsstöðu og beinna bókana |
| `Capital Accounts` | Þú stofnar eigendareikning | Hlut eigenda |
| `Inter Account Transfers` | Þú stofnar banka- eða reiðufjárreikning | Uppgjörslykill fyrir millifærslur sem eru skráðar sem aðskilin greiðsla og innborgun. Á að vera núll |
| `Suspense` | Alltaf, en sést aðeins þegar staða er á honum | Fjárhæðir sem Manager gat ekki komið fyrir. Á að vera núll |

## Rekstrarreikningur: tekjur

| Lykill | Birtist þegar | Geymir |
|---|---|---|
| `Inventory - sales` | Þú stofnar birgðavöru | Sölu á birgðavörum |
| `Billable time - invoiced` | Þú skráir útseldan tíma | Reikningsfærðan tíma |
| `Billable time - movement` | Þú skráir útseldan tíma | Skráðan tíma að frádregnum tíma sem hefur verið reikningsfærður eða afskrifaður |
| `Billable expenses - invoiced` | Þú virkjar endurrukkaðan kostnað | Kostnað sem hefur verið endurrukkaður |
| `Late payment fees` | Þú skráir dráttarvexti | Vanskilagjöld sem viðskiptamenn eru rukkaðir um |
| `Investment gains (losses)` | Þú stofnar fjárfestingu | Breytingu á markaðsvirði fjárfestinga |

## Rekstrarreikningur: gjöld

| Lykill | Birtist þegar | Geymir |
|---|---|---|
| `Inventory - cost` | Þú stofnar birgðavöru | Kostnaðarverð seldra birgðavara |
| Birgðarýrnun | Þú skráir birgðarýrnun | Kostnaðarverð birgða sem hafa verið afskrifaðar |
| `Billable expenses - cost` | Þú virkjar endurrukkaðan kostnað | Kostnaðinn sem var endurrukkaður |
| `Fixed assets - depreciation` | Þú stofnar rekstrarfjármun | Afskriftir tímabilsins |
| `Fixed assets - loss on disposal` | Þú selur eða fargar rekstrarfjármun | Bókfært verð eigna sem eru seldar eða þeim fargað, að frádregnu söluandvirði |
| `Intangible assets - amortization` | Þú stofnar óefnislega eign | Afskriftir óefnislegra eigna á tímabilinu |
| `Intangible assets - loss on disposal` | Þú selur eða fargar óefnislegri eign | Bókfært verð óefnislegra eigna sem eru seldar eða þeim fargað, að frádregnu söluandvirði |
| `Foreign exchange gains (losses)` | Þú stofnar erlendan gjaldmiðil | Gengishagnað og gengistap, innleyst og óinnleyst |
| `Rounding expense` | Þú notar `Rounding` á sölureikningi | Námundunarmismun |

## Safnlyklar og sérsniðnar útgáfur þeirra

Margir efnahagslyklanna hér að ofan eru safnlyklar: ein lína sem sýnir samtölu undirbókar. Þú getur stofnað fleiri af hverri gerð undir `Settings` → `Control Accounts` og tengt færslur við þá. Þegar ekkert notar sjálfgefna lykilinn lengur hverfur hann. Sjá [Safnlyklar](/accountants/control-accounts/).

## Lyklar sem þú stofnar

Allt annað: sölulyklar fyrir þjónustu, öll venjuleg gjöld, lán, hlutafé, áfallin gjöld og fyrirframgreiðslur. Sjá [Lyklarammi](/accountants/chart-of-accounts/).
