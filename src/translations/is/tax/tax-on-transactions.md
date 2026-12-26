---
title: "Skattur á færslum"
description: "Að setja skattkóða á línu, fjárhæðir með og án skatts, og hvernig gátreiturinn er ólíkur eftir skjölum."
sourceHash: "faf4d62d41a2"
---
Þegar þú átt að minnsta kosti einn [skattkóða](/tax/tax-codes/) (á skjánum „VSK%“) birtist dálkurinn `Tax Code` á línum færslnanna þinna (þannig merkir Manager skattkóða á skjánum). Veldu kóða á línu og Manager reiknar skattinn fyrir þá línu.

## Með eða án skatts

Verð má gefa upp **án** skatts („100 auk skatts“) eða **með** skatti („110 með skatti“). Þú segir Manager hvora töluna þú ert að slá inn.

<div data-widget="tax"></div>

Útreikningurinn, fyrir fjárhæðina 110 með 10%:

| Þú slærð inn | Merking | Skattur | Nettó | Alls |
|---|---|--:|--:|--:|
| 110, án skatts | 110 fyrir skatt | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, með skatti | 110 að skatti meðtöldum | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Skattur er reiknaður og námundaður á hverri línu.

## Gátreiturinn er ólíkur eftir skjölum

Hér misstíga margir sig.

| Skjal | Fjárhæðir eru taldar | Til að breyta því hakar þú við |
|---|---|---|
| Tilboð, sölupantanir og sölureikningar; kreditreikningar | **Án** skatts | `Amounts are tax inclusive` |
| Innkaupatilboð (í Manager „Verkbeiðni“), innkaupapantanir og innkaupareikningar; debetreikningar | **Án** skatts | `Amounts are tax inclusive` |
| Útgjaldakröfur | **Án** skatts | `Amounts are tax inclusive` |
| Innborganir og greiðslur | **Með** skatti | `Amounts are tax exclusive` |
| Dagbókarfærslur | **Með** skatti, alltaf | – |

Rökin: reikningur er yfirleitt byggður upp úr verði án skatts. Innborgun eða greiðsla byggist á fjárhæðinni sem fór í raun um bankann, og hún er með skatti.

Ef þú vinnur alltaf á sama hátt skaltu stilla gátreitinn í `Form Defaults` fyrir þann flipa.

::: warning Verð á vörum er ekki umreiknað
Söluverð eða kaupverð sem vistað er á birgðavöru eða utanbirgðavöru er fyllt út eins og það er. Það er ekki endurreiknað þótt þú hakir við gátreitinn eða takir hakið af. Ákveddu hvort vöruverðið þitt er með skatti og stilltu gátreitinn í samræmi við það.
:::

## Hvað er bókað

Nettófjárhæðin fer á lykilinn á línunni. Skatturinn fer á lykil skattkóðans, að jafnaði `Tax payable`.

Sala upp á 100 auk 10% skatts:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 110.00 | |
| Sala | | 100.00 |
| VSK til greiðslu | | 10.00 |

Innkaup upp á 100 auk 10% skatts:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðgerðir | 100.00 | |
| VSK til greiðslu | 10.00 | |
| Viðskiptaskuldir | | 110.00 |

Eftir báðar færslurnar er staðan á `Tax payable` núll: þú innheimtir 10 og greiddir 10.

## Línur þar sem þú átt ekki að nota skattkóða

- **Greiðsla reiknings.** Lína í innborgun eða greiðslu sem fer á `Accounts receivable` eða `Accounts payable` hefur engan skattkóða. Gengið var frá skattinum á reikningnum.
- **Peningar sem eru hvorki sala né innkaup:** millifærslur, lán, peningar eigandans, laun.
- **Greiðsla til skattyfirvalda.** Það er greiðsla á `Tax payable` án skattkóða.
- **Innkaup þar sem þú getur ekki fengið skattinn endurgreiddan.** Skráðu alla fjárhæðina án skattkóða, þannig að skatturinn verði hluti af kostnaðinum.

## Útgjöld sem eru að hluta til einkaneysla

Þegar hluti innkaupa er til einkanota eigandans fæst skatturinn af þeim hluta yfirleitt ekki endurgreiddur. Skiptu innkaupunum í tvær línur: hlut rekstrarins með skattkóðanum, og einkahlutann, að skatti hans meðtöldum, án skattkóða og bókaðan á eigandann.

::: example Eldsneyti fyrir 110 með 10% skatti, helmingurinn til einkanota
Skráð á greiðslu, þar sem fjárhæðir eru með skatti:

| Lína | Lykill | Fjárhæð | Skattkóði |
|---|---|--:|---|
| Hlutur rekstrarins | Bifreiðakostnaður | 55.00 | GST 10% |
| Einkahluti | Eigendareikningur eigandans, sem úttekt | 55.00 | Enginn |

| Lykill | Debet | Kredit |
|---|--:|--:|
| Bifreiðakostnaður | 50.00 | |
| VSK til greiðslu | 5.00 | |
| Eigendareikningar (eigandi) | 55.00 | |
| Banki | | 110.00 |

Af skattinum, sem er 10, fást aðeins 5 endurgreiddir og skattskýrslur sýna innkaup upp á 50.
:::

Sama skipting virkar á innkaupareikningi og útgjaldakröfu. Spurðu bókarann þinn hvaða hlutfall er heimilt.

## Skattur á dagbókarfærslum

Ef lína í dagbókarfærslu á að koma fram í skattskýrslum gefur þú henni skattkóða. Fjárhæðin er talin vera með skatti og Manager skilur skattinn frá. Notaðu `For tax purposes, this is` til að segja hvort hún telst sala eða innkaup.

## Blönduð hlutföll á einu skjali

Hver lína hefur sinn eigin skattkóða, svo á einum reikningi geta verið línur í almennu þrepi, lægra þrepi og núllþrepi.

## Skattdálkurinn á prentuðum skjölum

Hakaðu við `Show tax amount column` á skjali til að prenta skattinn á hverri línu. Samtölur fyrir hvern skattkóða prentast neðst.

## Skattur á greiðslugrunni

Ef þú gefur skatt upp þegar þú færð greitt, ekki þegar þú gefur út reikning, skráir þú samt allt á sama hátt. Veldu `Cash basis` í reitnum `Accounting method` í skattskýrslunum. Sjá [Skattskýrslur](/tax/tax-reports/).
