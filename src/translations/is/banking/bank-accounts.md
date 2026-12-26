---
title: "Banka- og reiðufjárreikningar"
description: "Bættu við bankareikningum, sjóðum og kreditkortum fyrirtækisins og lærðu að lesa úr stöðunum sem Manager sýnir fyrir hvern reikning."
sourceHash: "cf1b30d7cb99"
---
Banka- eða reiðufjárreikningur í Manager er hver sá staður þar sem fyrirtækið geymir peninga: veltureikningur, sparnaðarreikningur, búðarkassi, smásjóður, greiðsluþjónusta á borð við PayPal eða kreditkort. Manager meðhöndlar þá alla eins.

Kveiktu á flipanum `Bank and Cash Accounts` með `Customize` ef þú hefur ekki þegar gert það.

## Bæta við reikningi

1. Opnaðu `Bank and Cash Accounts` og smelltu á `New Bank or Cash Account`.
2. Fylltu út spjaldið og smelltu á `Create`.

| Reitur | Hvað á að skrá |
|---|---|
| `Name` | Það sem þú kallar reikninginn, til dæmis „Fyrirtækjareikningur hjá ANZ“ eða „Búðarkassi“ |
| `Code` | Stutt kenni, ef þú vilt |
| `Currency` | Sést aðeins ef þú ert með erlenda gjaldmiðla. Hafðu reitinn auðan ef reikningurinn er í grunngjaldmiðlinum þínum |
| `Division` | Sést aðeins ef þú notar víddir |
| `Control account` | Sést aðeins ef þú hefur stofnað sérsniðna safnlykla fyrir bankareikninga. Notaðu reitinn til að sýna kreditkort sem skuld: sjá [Safnlyklar](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Hakaðu við til að skrá IBAN-númerið |
| `Can have pending transactions` | Hakaðu við fyrir reikninga þar sem hægt er að skrá greiðslu áður en bankinn afgreiðir hana. Skýrt hér að neðan |
| `Credit limit` | Hakaðu við til að skrá yfirdráttarheimild eða úttektarheimild korts |
| `Inactive` | Felur reikning sem hefur verið lokað svo hann birtist ekki í listum |

Staða nýs reiknings er núll. Til að skrá það fé sem þegar er á honum ferðu í `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Sjá [Upphafsstöður](/accountants/starting-balances/).

::: note Bættu aðeins við reikningum sem tilheyra fyrirtækinu
Bættu ekki við persónulegum bankareikningi eða persónulegu korti sem er aðeins notað fyrir fyrirtækið stöku sinnum. Skráðu frekar það sem keypt var með því sem [útgjaldakröfu](/purchases/expense-claims/).
:::

Þegar þú bætir við fyrsta reikningnum verða til tveir lyklar í lyklarammanum þínum: `Cash & cash equivalents`, sem sýnir samtölu allra banka- og reiðufjárreikninga þinna á efnahagsreikningi, og `Inter Account Transfers`, sem er skýrður í [Millifærslur milli reikninga](/banking/transfers/).

## Peningar inn, peningar út

Hreyfingar á banka- eða reiðufjárreikningi eru skráðar á þremur flipum:

| Flipi | Það sem er skráð |
|---|---|
| `Receipts` | Peningar sem berast |
| `Payments` | Peningar sem eru greiddir út |
| `Inter Account Transfers` | Peningar sem eru færðir af einum reikningi þínum á annan |

Sjá [Innborganir og greiðslur](/banking/receipts-and-payments/).

## Dálkarnir

| Dálkur | Merking |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Innlesnar færslur sem á enn eftir að velja bókhaldslykil fyrir. Smelltu á töluna til að ganga frá þeim |
| `Cleared balance` | Samtala þeirra færslna sem bankinn hefur afgreitt. Hún á að stemma við bankayfirlitið þitt |
| `Pending deposits` | Peningar sem þú hefur skráð sem móttekna en bankinn hefur ekki enn afgreitt |
| `Pending withdrawals` | Greiðslur sem þú hefur skráð en bankinn hefur ekki enn afgreitt |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Það sem verður á reikningnum þegar allt er gengið í gegn. Þetta er staðan í bókhaldinu þínu |
| `Last Bank Reconciliation` | Dagsetning nýjustu afstemmingar reikningsins |

Notaðu `Edit columns` til að velja hvaða dálkar eru sýndir.

## Í bið og staðfest

Sumar færslur taka tíma. Þú skrifar ávísun þann 28. og birgirinn leggur hana inn þann 4. Þú tekur við kortagreiðslum á föstudegi og peningarnir berast inn á reikninginn þinn á mánudegi.

Ef hakað er við `Can have pending transactions` á reikningnum er reiturinn `Cleared` á hverri innborgun, greiðslu og millifærslu sem tengist honum:

| Val | Merking |
|---|---|
| `On the same date` | Bankinn afgreiddi færsluna á dagsetningu hennar |
| `On a later date` | Skráðu dagsetninguna þegar færslan birtist á bankayfirlitinu. Hafðu dagsetninguna auða á meðan þú bíður enn: þá er færslan `Pending` |

Í bókhaldinu þínu gildir færslan frá eigin dagsetningu. Þegar stemmt er af við bankayfirlitið gildir hún frá dagsetningunni þegar bankinn staðfesti hana. Það er þessi munur sem gerir [bankaafstemmingu](/banking/reconciliation/) mögulega.

Fyrir búðarkassa skaltu ekki haka við `Can have pending transactions`. Reiðufé er aldrei í bið. Þú getur líka sleppt hakinu fyrir bankareikning sem þú færir eingöngu með því að lesa inn bankayfirlit: innlesnar færslur eru alltaf staðfestar á eigin dagsetningu.

### Þegar færsla í bið er staðfest

Á flipanum `Bank and Cash Accounts` smellirðu á töluna undir `Pending deposits` eða `Pending withdrawals` fyrir reikninginn. Manager sýnir lista yfir þær færslur sem enn eru í bið. Smelltu á `Edit` við þá sem er komin í bankann og skráðu dagsetninguna af yfirlitinu.

## Reiðufjárreikningar

Stofnaðu reiðufjárreikning fyrir hvern stað þar sem þú geymir reiðufé: „Búðarkassi“, „Smásjóður“. Skráðu staðgreiðslusölu sem innborganir í kassann og innlögn dagsölunnar í banka sem færslu milli bankareikninga, úr kassanum inn á bankareikninginn.

Teldu reiðuféð reglulega og berðu það saman við stöðuna í Manager. Ef munur er á skaltu skrá greiðslu (vantar í kassann) eða innborgun (of mikið í kassanum) á lykil á borð við „Sjóðsmismunur“.

## Kreditkort

Kreditkort sem tilheyrir fyrirtækinu er bankareikningur með neikvæða stöðu. Innkaup eru greiðslur af kortinu, svo staðan lækkar. Endurgreiðslur og greiðsla kortareikningsins hækka hana aftur.

1. Bættu kortinu við sem bankareikningi. Hakaðu við `Credit limit` til að skrá heimild kortsins.
2. Skráðu hver innkaup sem greiðslu af kortinu.
3. Skráðu greiðslu kortareikningsins sem færslu milli bankareikninga, af bankareikningnum þínum inn á kortið.

Ef þú skuldaðir þegar á kortinu þegar þú byrjaðir að nota Manager skaltu skrá upphafsstöðu þess sem neikvæða fjárhæð.

Þú getur sýnt kortið á efnahagsreikningi á tvo vegu. Báðir eru réttir.

| Hvar kortið birtist | Hvernig | Hentar vel til að |
|---|---|---|
| Innan `Cash & cash equivalents`, til lækkunar | Gerðu ekkert. Þetta er sjálfgefið | Sjá í fljótu bragði hve mikið fé þú átt eftir þegar kortið hefur verið greitt |
| Sem skuld | Stofnaðu sérsniðinn safnlykil fyrir bankareikninga undir skuldum, til dæmis með heitinu „Kreditkort“, og veldu hann í `Control account` á kortinu. Sjá [Safnlyklar](/accountants/control-accounts/) | Sjá það sem þú átt og það sem þú skuldar hvort í sínu lagi. Betra ef þú greiðir kortið ekki upp í hverjum mánuði |

Á flipanum `Bank and Cash Accounts` er staða kortsins neikvæð í báðum tilvikum. Undir skuldum á flipanum `Summary` er sama staða sýnd sem jákvæð fjárhæð sem þú skuldar.

## Lestu inn bankayfirlit í stað þess að slá inn

Ef bankinn þinn leyfir þér að hlaða niður yfirlitum geturðu lesið þau inn og flokkað línurnar í stað þess að skrá hverja innborgun og greiðslu í höndunum. Sjá [Lesa inn bankayfirlit](/banking/import-bank-statements/).
