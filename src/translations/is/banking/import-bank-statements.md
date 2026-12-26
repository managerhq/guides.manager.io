---
title: "Lesa inn bankayfirlit"
description: "Sæktu yfirlitsskrá hjá bankanum þínum, lestu hana inn og breyttu línunum í flokkaðar innborganir og greiðslur."
sourceHash: "620e975c6a2b"
---
Í stað þess að slá inn hverja innborgun og greiðslu geturðu sótt skrá hjá bankanum þínum og látið Manager stofna þær. Síðan segirðu Manager fyrir hvað hver þeirra var.

## 1. Sæktu skrá hjá bankanum þínum

Leitaðu í netbankanum að „flytja út“ eða „sækja færslur“. Veldu eitt af þessum sniðum ef það er í boði:

| Snið | Skráarending | Athugasemdir |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Áreiðanlegt |
| QIF | `.qif` | Áreiðanlegt |
| MT940 | `.sta`, `.swi`, `.940` | Áreiðanlegt |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Áreiðanlegt |
| IIF | `.iif` | Áreiðanlegt |
| CSV | `.csv` | Virkar ef skráin er með fyrirsagnalínu. Sjá hér að neðan |

Ekki er hægt að lesa inn yfirlit á PDF-formi.

### Ef þú notar CSV

CSV-skrá er einföld tafla og bankar setja sínar upp hver með sínum hætti. Manager þarf:

- Fyrstu línu með dálkafyrirsögnum.
- Dagsetningardálk, til dæmis með fyrirsögninni ``Date`` eða ``Transaction Date``.
- Fjárhæðardálk, til dæmis með fyrirsögninni ``Amount``. Eða tvo dálka, ``Debit`` og ``Credit``.
- Ef vill ``Description``, ``Payee`` og ``Reference``.

Ef skráin frá bankanum þínum er með aðrar fyrirsagnir skaltu opna hana í töflureikni, endurnefna fyrirsagnirnar og vista hana aftur sem CSV.

CSV-skrá segir ekki hvort 03/04 er 3. apríl eða 4. mars. Manager ræður það af öllum dagsetningunum í skránni. Skrá sem nær aðeins yfir fyrstu tólf daga mánaðar gefur honum ekkert til að fara eftir, svo þú skalt yfirfara dagsetningarnar eftir að hafa lesið slíka skrá inn. Notaðu CSV aðeins ef bankinn þinn býður ekkert hinna sniðanna.

## 2. Lestu inn

1. Opnaðu `Bank and Cash Accounts`.
2. Smelltu á `Import bank statement`.
3. Veldu bankareikninginn og skrána. Smelltu á `Next`.
4. Manager sýnir samantekt: stöðuna fyrir og eftir, hve margar færslur verða lesnar inn og hve margar hann þekkti sem þegar innlesnar.
5. Smelltu á `Import`.

Þú getur líka byrjað inni í reikningi: smelltu á `Cleared balance` hans og síðan á `Import bank statement`. Þá er reikningurinn þegar valinn.

Peningar inn verða að innborgun. Peningar út verða að greiðslu. Hvor um sig er stofnuð án bókhaldslykils og er því **óflokkuð**.

Hver færsla fær dagsetningu, lýsingu og tilvísun af yfirlitinu og er staðfest á eigin dagsetningu. Hver greiddi, eða hverjum var greitt, er skilið eftir autt, því yfirlit segir ekki hvort nafn er viðskiptamaður, birgir eða hvorugt. Fylltu út `Paid by` eða `Payee` með bókunarreglu banka eða með því að breyta færslunni.

### Yfirlit sem skarast eru hættulaus

Ef lína í skránni er með sömu dagsetningu og fjárhæð og staðfest færsla sem þegar er á þeim bankareikningi lítur Manager svo á að hún hafi þegar verið lesin inn og sleppir henni. Þú getur því sótt „síðustu 30 daga“ í hverri viku án þess að til verði tvítekningar.

Sama próf getur, í sjaldgæfum tilvikum, sleppt línu sem er ekki tvítekning. Ef tvær ólíkar færslur með sömu fjárhæð voru staðfestar sama dag og þú hafðir þegar skráð aðra þeirra í höndunum getur Manager ekki vitað hvor þeirra tveggja línurnar í skránni eru. Athugaðu fjölda færslna sem þekktust sem þegar innlesnar áður en þú smellir á `Import` og berðu `Cleared balance` saman við yfirlitið á eftir.

### Læsingardagur

Línum sem eru dagsettar á [læsingardegi](/accountants/lock-date/) eða fyrr er sleppt.

## 3. Flokkaðu

Eftir innlestur sýnir flipinn `Bank and Cash Accounts` fjölda undir `Uncategorized Receipts` og `Uncategorized Payments`. Þar til þú gengur frá færslunum liggja fjárhæðir þeirra á lyklinum `Suspense`.

Smelltu á fjöldann. Manager sýnir lista yfir óflokkaðar færslur þess reiknings.

Fyrir hverja línu eru þrír möguleikar:

| Staða | Hvað á að gera |
|---|---|
| Bókunarregla banka á við | Manager sýnir lykilinn sem reglan leggur til. Hakaðu við röðina |
| Engin regla á við og færsla af þessu tagi kemur aftur | Stofnaðu reglu út frá röðinni. Hún er fyllt út með lýsingu línunnar fyrir þig. Sjá [Bókunarreglur banka](/banking/bank-rules/) |
| Stakt tilvik | Opnaðu færsluna með `Edit` og veldu lykilinn |

Þegar þú hefur hakað við þær raðir þar sem tillögurnar eru réttar smellirðu á `Batch Update`. Manager setur tillögulyklana á þær allar í einu.

Endurtaktu fyrir greiðslur.

## 4. Gakktu frá sérstökum línum

Sumar línur eru ekki einfaldar tekjur eða gjöld.

| Lína á yfirlitinu | Hvernig á að flokka hana |
|---|---|
| Viðskiptamaður greiðir reikning | `Accounts receivable` → viðskiptamaðurinn. Láttu reikninginn vera á sjálfvirku vali eða veldu hann |
| Þú greiðir reikning frá birgi | `Accounts payable` → birgirinn |
| Millifærsla á annan reikning þinn eða af honum | `Inter Account Transfers`. Sjá [Millifærslur milli reikninga](/banking/transfers/) |
| Greidd laun | `Employee clearing account` → starfsmaðurinn |
| Úttektir eða framlög eiganda | `Capital Accounts` → eigandinn |
| Ein innlögn sem nær yfir nokkra reikninga | Breyttu innborguninni og bættu við línu fyrir hvern reikning |

::: warning Skráðu ekki sömu færsluna tvisvar
Ef þú hefur þegar skráð innborgun í höndunum fyrir greiðslu frá viðskiptamanni og sama greiðsla kemur síðan í innlestri með annarri dagsetningu ertu með hana tvisvar. Annaðhvort skaltu skrá greiðslur í höndunum eða treysta á innlestur fyrir tiltekinn reikning. Ef þú gerir hvort tveggja skaltu gæta þess að staðfestingardagur og fjárhæð handskráðu færslunnar stemmi við yfirlitið, svo Manager þekki línuna sem þegar innlesna.
:::

::: tip Innlestur sparar innslátt, ekki yfirferð
Lestu yfir það sem var lesið inn og hvernig það var flokkað. Regla getur átt við færslu sem þú hafðir ekki í huga þegar þú bjóst hana til.
:::

## 5. Athugaðu stöðuna

Eftir flokkunina skaltu bera `Cleared balance` reikningsins saman við lokastöðuna á bankayfirlitinu þínu. Þær eiga að vera jafnar. Skráðu það síðan formlega með [bankaafstemmingu](/banking/reconciliation/).

## Afturkalla innlestur

Ef þú last inn ranga skrá eða inn á rangan reikning skaltu opna `History` efst til hægri í fyrirtækinu og afturkalla innlesturinn þaðan. Eða notaðu `Batch Delete` á flipunum `Receipts` og `Payments` til að fjarlægja færslurnar sem hann stofnaði.
