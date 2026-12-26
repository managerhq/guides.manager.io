---
title: "Bankaafstemming"
description: "Sýndu fram á að bókhaldið þitt stemmi við bankayfirlitið og finndu mismuninn þegar það gerir það ekki."
sourceHash: "27eb22e19144"
---
Að stemma af þýðir að ganga úr skugga um að staðan í Manager sé sú sama og staðan á bankayfirlitinu þínu á sama degi. Þannig finnast færslur sem vantar, tvítekningar, rangar fjárhæðir og færslur á röngum reikningi. Gerðu þetta fyrir hvern reikning, í hvert sinn sem yfirlit berst.

## Hugmyndin

Bókhaldið þitt og skrár bankans lýsa sama reikningnum, með einum mun: **tímasetningu**. Þú skráir greiðslu daginn sem þú innir hana af hendi. Bankinn skráir hana daginn sem hún er afgreidd.

Manager leysir þetta með staðfestingardegi á hverri færslu (sjá [Banka- og reiðufjárreikningar](/banking/bank-accounts/)):

- **Afstemmd staða á tilteknum degi** = allt sem bankinn hafði afgreitt fram að þeim degi. Þetta er talan sem verður að vera jöfn yfirlitinu.
- Færslur **í bið** eru í bókhaldinu þínu en ekki enn komnar á yfirlit.

Æfðu þig á dæminu hér að neðan. Í upphafi er eitt atriði rangt í bókhaldinu. Þegar þú hefur lagað það notarðu hnappinn „+ Bæta við“ efst til að prófa ranglega innslegna fjárhæð og síðan ávísun sem bankinn hefur ekki enn afgreitt.

<div data-widget="reconciliation"></div>

## Stemma af reikning

Kveiktu á flipanum `Bank Reconciliations` með `Customize`.

1. Opnaðu `Bank Reconciliations` og smelltu á `New Bank Reconciliation`.
2. Skráðu:
   - `Date`: lokadagsetningu bankayfirlitsins.
   - `Bank account`: reikninginn.
   - `Statement balance`: lokastöðuna sem er prentuð á yfirlitið.
3. Smelltu á `Create`.

Manager ber stöðu yfirlitsins saman við samtölu allra færslna á reikningnum sem höfðu verið staðfestar á þeim degi eða fyrr.

| `Status` | Merking |
|---|---|
| `Reconciled` | Tölurnar tvær stemma. Verkinu er lokið |
| `Not reconciled` | Þeim ber ekki saman. Dálkurinn `Discrepancy` sýnir hve miklu munar |

Ekki er hakað við einstakar línur. Ef samtölurnar stemma á dagsetningu yfirlitsins er reikningurinn afstemmdur.

Smelltu á `View` við afstemmingu til að sjá útreikninginn, sem þú getur prentað út og geymt með gögnunum þínum:

| Lína | Merking |
|---|---|
| `Closing balance as per bank statement` | Talan sem þú skráðir |
| `Pending deposit`, `Pending withdrawal` | Ein lína fyrir hverja færslu sem var komin í bókhaldið þitt á þeim degi en bankinn hafði ekki enn afgreitt |
| `Adjusted closing balance as per bank statement` | Staða yfirlitsins að teknu tilliti til þessara færslna í bið |
| `Closing balance as per balance sheet` | Staða reikningsins í bókhaldinu þínu á þeim degi |
| `Discrepancy` | Mismunurinn á síðustu tveimur. Núll þegar reikningurinn er afstemmdur |

## Finna misræmi

Smelltu á fjárhæðina í `Discrepancy`. Manager leiðir þig í gegnum athugunina:

1. Hann sýnir lokastöðuna sem þú skráðir og lokastöðuna úr næstu afstemmingu á undan, ef hún er til. Gakktu úr skugga um að þú hafir slegið þær rétt inn.
2. Hann sýnir lista yfir færslur sem eru enn í bið. Athugaðu hvort einhver þeirra hafi í raun verið komin í bankann á dagsetningu yfirlitsins. Ef svo er smellirðu á `Edit` og skráir staðfestingardaginn.
3. Hann sýnir lista yfir staðfestar færslur frá síðustu afstemmingu, með hnöppunum `New Receipt` og `New Payment` fyrir línur sem vantar. Nettóhreyfing þessara færslna verður að vera jöfn mismuninum á lokastöðunum tveimur.

Berðu listann saman við yfirlitið.

| Það sem þú finnur | Lagfæring |
|---|---|
| Lína á yfirlitinu sem er ekki í Manager | Skráðu innborgunina eða greiðsluna sem vantar. Bankagjöld og vextir eru algengustu sökudólgarnir |
| Færsla í Manager sem er ekki á yfirlitinu | Ef hún er ekki enn komin í bankann skaltu breyta henni og stilla `Cleared` á `On a later date` án dagsetningar, svo hún sé í bið. Ef hún á ekki að vera til skaltu eyða henni |
| Sama færslan tvisvar | Eyddu annarri |
| Önnur fjárhæð | Leiðréttu fjárhæðina í Manager |
| Rétt fjárhæð, rangur reikningur | Breyttu færslunni og veldu réttan bankareikning |
| Staðfestingardagur á eftir dagsetningu yfirlitsins, eða á undan henni, þegar yfirlitið segir annað | Leiðréttu staðfestingardaginn |

Gagnleg ráð:

- **Misræmið er jafnt fjárhæð einnar færslu:** þá færslu vantar eða hún er tvítekin.
- **Misræmið er tvöföld fjárhæð einnar færslu:** innborgun var skráð sem greiðsla eða öfugt.
- **Misræmið er deilanlegt með 9:** tveir tölustafir víxluðust, til dæmis var 540 slegið inn sem 450.
- **Listinn er langur:** Manager býður þér að skrá lokastöðu fyrir dag um miðbik tímabilsins. Lestu stöðu þess dags af yfirlitinu þínu og skráðu hana. Sá helmingur sem stemmir er þá afstemmdur og þú þarft aðeins að yfirfara hinn. Endurtaktu þetta og fljótlega ertu að skoða fáeina daga í stað heils mánaðar.
- **Misræmið hefur verið til staðar frá fyrra yfirliti:** stemmdu fyrri dagsetninguna af fyrst. Vinndu þig áfram frá síðustu dagsetningu sem stemmdi.

Þegar þú hefur lagað orsökina breytist staðan sjálfkrafa í `Reconciled`. Þú þarft ekki að breyta afstemmingunni.

## Ávísanir og innlagnir á leiðinni

Ávísun sem er skrifuð 28. júní og bankinn afgreiðir 3. júlí er rétt á báðum stöðum:

- Í bókhaldinu þínu fóru peningarnir út 28. júní. Rekstrarreikningur júnímánaðar og efnahagsreikningurinn 30. júní innihalda hana.
- Á yfirlitinu 30. júní birtist hún ekki. Staðfestingardagur hennar er 3. júlí, svo afstemmingin 30. júní sleppir henni.

Þess vegna þarf að vera hakað við `Can have pending transactions` á reikningnum: þá fær hver færsla staðfestingardag sem er óháður dagsetningu hennar sjálfrar.

## Hversu oft

Að minnsta kosti mánaðarlega, fyrir hvern bankareikning og hvert kreditkort. Ef þú lest inn yfirlit vikulega tekur aðeins nokkrar sekúndur í hvert sinn að bera `Cleared balance` saman við stöðu bankans.

## Eftir afstemmingu

Flipinn `Bank and Cash Accounts` sýnir dagsetninguna í `Last Bank Reconciliation`. Þegar heilt tímabil er afstemmt og yfirfarið skaltu íhuga að setja [læsingardag](/accountants/lock-date/).
