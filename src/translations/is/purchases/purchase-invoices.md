---
title: "Innkaupareikningar"
description: "Skráðu reikningana sem birgjar senda þér, svo að kostnaðurinn teljist á réttum degi og þú vitir hvað þú skuldar."
sourceHash: "508da6b0f6c5"
---
Innkaupareikningur er reikningur frá birgi sem þú greiðir síðar. Þú býrð hann ekki til: það gerir birgirinn. Þú skráir hann í Manager svo að bókhaldið sýni kostnaðinn og skuldina.

::: note Greitt á staðnum? Þú þarft ekki innkaupareikning
Ef þú greiðir um leið og þú kaupir er engin skuld til að skrá. Skráðu greiðslu í staðinn og veldu gjaldalykilinn eða vöruna í línu hennar: sjá [Að velja lykilinn](/banking/receipts-and-payments/#choosing-the-account). Undantekningin er kaup með afdráttarskatti, sem verða að vera reikningur jafnvel þótt þau séu greidd strax.
:::

Kveiktu á flipunum `Suppliers` og `Purchase Invoices` (svo heita innkaupareikningar á skjánum) með `Customize`.

## Skrá innkaupareikning

Opnaðu `Purchase Invoices` og smelltu á `New Purchase Invoice`.

| Reitur | Hvað á að skrá |
|---|---|
| `Issue date` | Dagsetningin sem prentuð er á reikning birgisins |
| `Due date` | `Immediate`, `Net` og dagafjöldi, eða `By` og dagsetning |
| `Reference` | Reikningsnúmer birgisins |
| `Supplier` | Frá hverjum hann er |
| `Purchase Quote`, `Purchase Order` | Valfrjálsar tengingar |
| `Description` | Valfrjálst |

Línurnar:

| Dálkur | Hvað á að skrá |
|---|---|
| `Item` | Birgðavara eða utanbirgðavara, ef þú notar þær. Utanbirgðavörur nýtast líka við innkaup: gefðu slíkri vöru innkaupalykil og verð undir `Settings` → `Non-inventory Items`, fyrir eitthvað sem þú kaupir reglulega, og þá fyllist línan út þegar þú velur vöruna |
| `Account` | Hvað var keypt: gjaldalykill, eða eign á borð við `Fixed assets, at cost` |
| `Description` | Valfrjáls nánari lýsing |
| `Qty`, `Unit price` | Magn og einingarverð |
| `Discount` | Ef afsláttardálkurinn er virkur |
| `Tax Code` | Skatturinn á línunni, ef þú getur fengið hann endurgreiddan |
| `Project`, `Division` | Ef þú notar þau |

Valkostir neðan við línurnar:

| Valkostur | Hvað hann gerir |
|---|---|
| `Amounts are tax inclusive` | Verðin sem þú slóst inn eru með skatti |
| `Freight-in` | Bætir flutningskostnaði og sambærilegum kostnaði við kostnaðarverð birgðavaranna á reikningnum. Sjá [Kostnaðarverð birgða](/inventory/costing/). Ef annar en birgir vörunnar rukkar fyrir flutninginn, sjá [Flutningur sem annar aðili rukkar fyrir](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ef þú þarft að halda eftir skatti þegar þú greiðir þessum birgi |
| `Also acts as goods receipt` | Fyrir birgðavörur: vörurnar komu með þessum reikningi. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/) |
| `Closed invoice` | Felur reikninginn í listum þar sem þú velur reikning |

Smelltu á `Create`.

::: warning Númer birgisins eða þín eigin, ekki hvort tveggja
Reiturinn `Reference` getur geymt reikningsnúmer birgisins, eða þú getur hakað við `Automatic reference` og látið Manager númera reikningana. Sjálfvirk númerun tekur hæsta númerið sem þegar hefur verið notað og bætir einum við, svo eitt reikningsnúmer frá birgi á borð við 884213 gerir næsta sjálfvirka númer að 884214. Veldu aðra aðferðina og haltu þig við hana.
:::

Fyrir reikning sem líkist öðrum sem þú hefur áður skráð opnar þú eldri reikninginn og smellir á `Clone`. Ef þú gerðir innkaupapöntun opnar þú hana og notar `Copy to` → `New Purchase Invoice`. Sjá [Innkaupatilboð, innkaupapantanir og móttökuseðlar](/purchases/purchase-orders/).

::: tip Hengdu frumritið við
Eftir að þú vistar skaltu hengja skannað eintak eða ljósmynd af reikningi birgisins við á skoðunarskjánum. Þú finnur hann þá alltaf og bókarinn þinn getur séð hann án þess að spyrja.
:::

## Áhrifin á lyklana þína

Reikningur fyrir viðgerðir upp á 500 auk 10% skatts:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðhald og viðgerðir | 500.00 | |
| VSK til greiðslu | 50.00 | |
| Viðskiptaskuldir (birgirinn) | | 550.00 |

Skatturinn sem þú greiddir lækkar það sem þú skuldar skattyfirvöldum og þess vegna er hann færður í debet á `Tax payable`.

Ef birgðavara er á línu fer fjárhæðin á `Inventory on hand` í stað gjaldalykils. Hún verður að kostnaði þegar vörurnar eru seldar.

## Hvaða lykil á að velja

| Reikningurinn er fyrir | Lykill |
|---|---|
| Rekstrarkostnað: húsaleigu, rafmagn, síma, viðgerðir | Gjaldalykillinn |
| Vörur til endursölu sem þú heldur utan um sem birgðir | Veldu birgðavöruna á línunni |
| Tæki, ökutæki, húsgögn | `Fixed assets, at cost`, síðan eignin. Stofnaðu eignina fyrst á flipanum `Fixed Assets` |
| Eitthvað sem þú rukkar áfram á viðskiptamann | `Billable expenses`, síðan viðskiptamaðurinn. Sjá [Útseldur tími og endurrukkaður kostnaður](/sales/billable-time/) |
| Kostnað sem nær til komandi mánaða, svo sem árlega tryggingu | Eignalykill, „Fyrirframgreiddur kostnaður“, sem er gjaldfærður mánuð fyrir mánuð með [dagbókarfærslu](/accountants/journal-entries/) |

## Stöður

Þær sömu og á sölureikningum, séð frá þinni hlið:

| Staða | Merking |
|---|---|
| `Coming due` | Ógreiddur, ekki enn kominn á gjalddaga |
| `Overdue` | Ógreiddur, kominn fram yfir gjalddaga |
| `Paid in full` | Ekkert eftir ógreitt |
| `Overpaid` | Þú greiddir meira en heildarfjárhæð reikningsins |

Fjallað er um greiðslur í [Greiðslur til birgja](/purchases/paying-suppliers/).

### Reikningur sem sýnir stöðuna Ofgreitt

`Overpaid` á reikningi þýðir að meira hefur verið fært á móti honum en nemur heildarfjárhæð hans. Smelltu á fjárhæðina í `Balance due` á reikningnum til að sjá allar færslur sem hafa verið jafnaðar á móti honum. Orsökin er yfirleitt ein af þessum:

| Orsök | Lagfæring |
|---|---|
| Greiðslan var slegin inn með rangri fjárhæð | Breyttu greiðslunni |
| Greiðslan var jöfnuð á móti röngum reikningi | Breyttu greiðslunni og veldu réttan reikning |
| Þú greiddir í raun of mikið | Breyttu greiðslunni og skiptu henni í tvær línur: aðra fyrir heildarfjárhæð reikningsins með reikninginn valinn, hina fyrir umframfjárhæðina með `Invoice` látið standa á `Automatic`. Umframfjárhæðin gengur upp í aðra ógreidda reikninga birgisins, elsti gjalddagi fyrst, eða bíður sem inneign upp í næsta reikning |
| Debetreikningur barst eftir að reikningurinn var greiddur | Annaðhvort færðu endurgreitt og skráir innborgunina á móti reikningnum, eða þú breytir debetreikningnum og hreinsar reitinn `Purchase Invoice` svo að inneignin geymist fyrir næsta reikning |

Láttu birginn vita hvort þú vilt: endurgreiðslu, eða að inneignin standi áfram á reikningi þínum hjá honum.

## Þegar heildarfjárhæðin þín víkur um eyri frá fjárhæð birgisins

Manager reiknar afslátt og skatt línu fyrir línu og námundar hverja línu. Sumir birgjar leggja línurnar fyrst saman og reikna síðan afsláttinn eða skattinn einu sinni. Aðferðirnar tvær geta gefið niðurstöður sem muna einum eða tveimur aurum.

::: example
Tvær línur upp á 11.55 og 24.59 með 3% afslætti.

- Línu fyrir línu: 11.20 + 23.85 = **35.05**
- Af heildinni: 36.14 × 0.97 = 35.0558, námundað í **35.06**
:::

Reikningurinn þinn verður að stemma við reikning birgisins, annars stemma yfirlit hans og `Accounts payable` hjá þér aldrei. Ekki nota prósentuafslátt í þessu tilviki. Annaðhvort:

- slærðu afsláttarverðin inn í `Unit price` og bætir eyrinum sem vantar við eitt þeirra, eða
- þú stillir dálkinn `Discount` á `Exact amount` og skráir afslætti sem leggjast saman í tölu birgisins.

Það skiptir ekki máli hvaða lína tekur eyrinn.

Ef mismunurinn stafar af skatti hakar þú við `Amounts are tax inclusive` og skráir verðin með skatti af reikningi birgisins.

## Reikningar sem endurtaka sig

Húsaleigu, áskriftir og leigusamninga má setja upp sem endurtekna innkaupareikninga undir `Settings` → `Recurring Transactions`. Sjá [Endurteknar færslur](/customize/recurring-transactions/).

## Að skrá marga reikninga hratt

Með `Batch Create` á flipanum `Purchase Invoices` getur þú límt inn línur úr töflureikni. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).
