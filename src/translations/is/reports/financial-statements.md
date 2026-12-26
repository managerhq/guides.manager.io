---
title: "Reikningsskil"
description: "Búðu til rekstrarreikning, efnahagsreikning, sjóðstreymisyfirlit og eiginfjáryfirlit, með samanburðardálkum."
sourceHash: "3a6493047119"
---
Reikningsskilin eru skýrslurnar sem þú afhendir eigendum, bönkum og skattyfirvöldum. Þær eru á flipanum `Reports` undir `Financial Statements`.

## Hvernig skýrslur virka í Manager

Skýrslur eru vistaðar, eins og skjöl.

1. Smelltu á heiti skýrslu. Þú sérð þær skýrslur af þeirri gerð sem þú hefur stofnað áður.
2. Smelltu á `New Report`.
3. Fylltu út spjaldið og smelltu á `Create`.

Skýrslan er reiknuð upp á nýtt í hvert sinn sem þú opnar hana, þannig að hún endurspeglar alltaf núverandi gögn. Til að gera útgáfu þessa árs opnar þú skýrslu síðasta árs, smellir á `Clone` og breytir dagsetningunum.

Það sem Manager vistar er skilgreining skýrslunnar: dagsetningar hennar, titill, dálkar og valkostir. Tölurnar eru ekki vistaðar. Af því leiðir tvennt:

- Ekkert tapast þótt vistaðri skýrslu sé eytt. Þú getur stofnað hana aftur og fengið sömu tölur, vegna þess að færslurnar eru óhreyfðar.
- Þú getur sett skýrslu upp fyrir allt árið á fyrsta degi ársins. Í hvert sinn sem þú opnar hana sýnir hún það sem liðið er af árinu.

Smella má á hverja tölu í skýrslu til að sjá færslurnar á bak við hana. Úr skýrslu getur þú valið `Print`, búið til `PDF`, sent hana með `Email` eða notað `Copy to clipboard` til að líma hana inn í töflureikni.

## Valkostir sem flestar skýrslur eiga sameiginlega

| Valkostur | Hvað hann gerir |
|---|---|
| `Title`, `Description` | Fyrirsögn skýrslunnar |
| Dálkar | Eitt eða fleiri tímabil. Sjá hér að neðan |
| `Accounting method` | `Accrual basis` eða `Cash basis`. Sjá [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/) |
| `Rounding` | Námundar tölur, til dæmis að heilum einingum eða þúsundum |
| `Groups to collapse` | Sýnir flokk lykla sem eina línu |
| `Show account codes` | Sýnir númer við hliðina á heitum lykla |
| `Exclude zero balances` | Sleppir tómum lyklum |
| `Footer` | Texti neðst |

## Samanburðardálkar

Skýrsla getur haft nokkra dálka. Hver dálkur hefur sínar eigin dagsetningar og, í sumum skýrslum, sína eigin vídd.

Smelltu á `Add comparative column` til að bæta dálki við. Notkunardæmi:

| Þú vilt | Dálkar |
|---|---|
| Þetta ár á móti síðasta ári | Tveir dálkar með dagsetningum hvors árs |
| Mánuð fyrir mánuð | Tólf dálkar, einn fyrir hvern mánuð |
| Útibú fyrir útibú | Einn dálkur fyrir hverja [vídd](/accountants/divisions-and-projects/), sömu dagsetningar |
| Tímabilið og uppsafnað | Einn dálkur fyrir mánuðinn, annar fyrir það sem liðið er af árinu |

## Rekstrarreikningur

Tekjur að frádregnum gjöldum á tímabili. Hver dálkur hefur dagsetningarnar `From` og `To`, valfrjálst heiti og valfrjálsa vídd.

Uppsetning hans, þar með taldar millisamtölur eins og framlegð, kemur úr rekstrarhlið [lyklarammans](/accountants/chart-of-accounts/) þíns.

Svona lest þú hann:

| Lína | Spurningin sem hún svarar |
|---|---|
| Sala að frádregnu kostnaðarverði seldra vara = framlegð | Selur þú vörurnar á hærra verði en þær kosta þig? |
| Framlegð að frádregnum rekstrarkostnaði | Dugar sú framlegð fyrir kostnaðinum við að reka fyrirtækið? |
| `Net profit (loss)` | Það sem eftir stendur |

`Profit and Loss Statement by Group` sýnir sundurliðun eins flokks, sem kemur sér vel þegar sá flokkur er dreginn saman í aðalskýrslunni.

## Efnahagsreikningur

Eignir, skuldir og eigið fé á tilteknum degi. Hver dálkur hefur eina dagsetningu í `Date`.

`Layout` ræður uppröðuninni:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` inniheldur allan hagnað fram að skýrsludegi. Engin sérstök lína er fyrir „hagnað ársins“: þá sundurliðun færð þú í skýrslunni Eiginfjáryfirlit.

`Balance Sheet by Group` sýnir sundurliðun eins flokks.

## Sjóðstreymisyfirlit

Skýrir hvers vegna bankastaðan breyttist á tímabili, í þremur köflum:

| Kafli | Dæmigert innihald |
|---|---|
| Rekstrarhreyfingar | Peningar frá viðskiptamönnum, peningar til birgja og starfsfólks, skattur |
| Fjárfestingarhreyfingar | Kaup og sala á tækjum og fjárfestingum |
| Fjármögnunarhreyfingar | Lán sem eru tekin og endurgreidd, framlög eigenda og úttektir þeirra |

Það er til í tveimur útgáfum: `Direct method`, sem sýnir móttekið og greitt handbært fé, og `Indirect method`, sem byrjar á hagnaði og leiðréttir fyrir liðum sem eru ekki handbært fé.

Í hvaða kafla hreyfingar lykils lenda er stillt á lyklinum, í reitnum `Cash Flow Statement`. Flokkar fyrir yfirlitið eru stofnaðir undir `Settings` → `Cash Flow Statement Groups`.

## Eiginfjáryfirlit

Fyrir hvern eiginfjárlykil á tímabili: staða í byrjun, hreyfingar, staða í lok. Fyrir `Retained earnings` sýnir það hagnað eða tap tímabilsins sem sérstaka línu. Hér sérð þú hagnað ársins aðskilinn frá hagnaði fyrri ára.

## Prófjöfnuður og aðalbókin

Undir `General Ledger`:

| Skýrsla | Sýnir |
|---|---|
| `Trial Balance` | Alla lykla með debet- eða kreditstöðu hvers þeirra. Samtala debets er jöfn samtölu kredits |
| `General Ledger Summary` | Fyrir hvern lykil: upphafsstöðu, debet, kredit, lokastöðu |
| `General Ledger Transactions` | Allar bókanir, fyrir alla lykla eða einn |

Þetta er það sem bókari eða endurskoðandi biður um.

## Yfirlit úr tölum sem þú átt þegar

Stundum þarftu yfirlit fyrir tímabil sem var aldrei fært í Manager: banki biður um rekstrarreikning síðasta árs, eða þú vilt hafa fyrri ár sem samanburðardálka. Ef þú þekkir samtölurnar, til dæmis úr töflureikni, þarftu ekki að slá inn hverja færslu.

1. Stofnaðu eina dagbókarfærslu, dagsetta síðasta dag tímabilsins.
2. Færðu samtölu tímabilsins í kredit á hvern tekjulykil og í debet á hvern gjaldalykil.
3. Jafnaðu færsluna á móti `Retained earnings`: í debet ef hagnaður varð á tímabilinu.
4. Stofnaðu skýrsluna `Profit and Loss Statement` fyrir það tímabil. Endurtaktu þetta fyrir hvert fyrra tímabil og bættu þeim við sem samanburðardálkum.

Efnahagsreikningurinn breytist ekki, vegna þess að hagnaður er hvort sem er hluti af `Retained earnings`. Sjá [Dagbókarfærslur](/accountants/journal-entries/).

## Áætlanir og spár

Undir `Forecasts` á flipanum `Reports` eru tvær skýrslur. Þær virka hvor á sinn hátt.

### Áætlun

Áætlun er fjárhagsáætlun fyrir eitt tímabil sem þú berð saman við það sem gerðist í raun. Hún er slegin inn í sjálfa skýrsluna.

1. Smelltu á `Profit and Loss Statement (Actual vs Budget)` og síðan á `New Report`.
2. Fylltu út `From` og `To`, veldu `Accounting method` og veldu `Division` ef áætlunin er fyrir eina vídd.
3. Bættu við línu fyrir hvern tekju- og gjaldalykil sem þú ert að áætla, með fjárhæð tímabilsins í `Amount`. Sláðu tekjur inn sem jákvæða tölu og gjöld sem neikvæðar tölur.
4. Hakaðu við `Exclude zero balances` og `Round decimals` ef þú vilt. Smelltu á `Create`.

Skýrslan sýnir rauntölur og áætlunartölur hlið við hlið fyrir það tímabil. Ein skýrsla geymir eina áætlun. Til að hafa áætlun fyrir hvern mánuð stofnar þú þá fyrstu, notar síðan `Clone` fyrir hvern mánuð sem á eftir kemur og breytir dagsetningunum og fjárhæðunum.

Settu [lyklarammann](/accountants/chart-of-accounts/) þinn upp fyrst: þú getur aðeins áætlað fyrir lykla sem eru til.

### Spá

Spá framreiknar tekjur og gjöld fram í tímann út frá upphafsfjárhæð og vaxtarhlutfalli.

1. Farðu í `Settings` → `Forecasts` og smelltu á `New Forecast`.
2. Sláðu dagsetningu fyrstu spáfjárhæðarinnar inn í `Date` og veldu í `Repeat` hve oft hún endurtekur sig, frá `Every day` til `Every year`, eða `Never` fyrir staka fjárhæð.
3. Ef hún endurtekur sig skaltu fylla út `Growth`: hundraðshlutann sem hver fjárhæð er hærri en sú næsta á undan. Notaðu neikvæða tölu fyrir samdrátt.
4. Bættu við línu fyrir hvern lykil með upphafsfjárhæðinni í `Amount`. Tekjur eru jákvæðar, gjöld neikvæð.
5. Farðu í `Reports` → `Forecast Profit & Loss Statement` → `New Report` og bættu við dálki fyrir hvert tímabil sem þú vilt sjá. Þessi skýrsla birtist þegar þú ert með spá.

::: example
Spá dagsett 1. apríl, `Every month`, `Growth` 5%, með sölu upp á 10,000, gefur 10,000 í apríl, 10,500 í maí og 11,025 í júní.
:::

Gott að vita:

- **Allar spár teljast með í öllum spáskýrslum.** Þú getur ekki valið hvaða spár skýrsla notar. Hakaðu við `Inactive` á spá til að sleppa henni.
- Það getur þú nýtt þér. Gerðu eina spá fyrir tekjur sem vaxa um 5% og aðra fyrir gjöld sem vaxa um 2%, og skýrslan leggur þær saman.
- Láttu `Repeat` passa við dálkana sem þú ætlar að hafa í skýrslunni. Fyrir mánaðardálka slærðu inn mánaðarfjárhæðir sem endurtaka sig með `Every month`.

Þegar spáin er orðin eins og þú vilt hafa hana slærðu tölur hennar inn í áætlunarskýrslu til að fylgjast með rauntölum á móti henni.

## Að deila yfirlitum

Gefðu skýrslum skýra titla og hafðu tímabilið með. Ef þú sendir sama skýrslupakkann í hverjum mánuði skaltu eiga eina vistaða skýrslu af hverri gerð og klóna hana í hverjum mánuði.
