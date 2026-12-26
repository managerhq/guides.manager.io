---
title: "Hagnaður er ekki það sama og handbært fé"
description: "Hvers vegna fyrirtæki sem skilar hagnaði getur orðið peningalaust, hvað rekstrargrunnur og greiðslugrunnur þýða og hvernig Manager leyfir þér að sjá hvort tveggja."
sourceHash: "eaab2c916b02"
---
Nýir fyrirtækjaeigendur horfa oft á stöðuna í bankanum til að meta hvernig reksturinn gengur. Það er röng tala til þess. Fyrirtæki getur skilað hagnaði og verið peningalítið, eða tapað peningum og átt góða stöðu í bankanum.

## Hvers vegna þetta tvennt er ólíkt

Fernt hreyfir handbært fé án þess að snerta hagnað, eða hagnað án þess að snerta handbært fé:

| Atburður | Handbært fé | Hagnaður |
|---|---|---|
| Þú gerir reikning á viðskiptamann sem greiðir í næsta mánuði | Engin breyting enn | Eykst núna |
| Birgir gerir þér reikning og þú greiðir í næsta mánuði | Engin breyting enn | Minnkar núna |
| Þú kaupir búnað eða birgðir | Minnkar núna | Engin breyting enn (þetta verður að gjöldum síðar, sem afskriftir eða þegar birgðirnar seljast) |
| Þú tekur lán, greiðir af láni eða eigandinn leggur inn fé eða tekur út | Breytist | Breytist aldrei |

## Tvær leiðir til að telja

**Rekstrargrunnur** telur tekjur þegar þú aflar þeirra (dagsetning reikningsins) og gjöld þegar þú stofnar til þeirra (dagsetning reiknings frá birgi). Þannig mæla bókarar afkomu og þannig færir Manager bókhaldið þitt.

**Greiðslugrunnur** telur tekjur þegar peningarnir berast og gjöld þegar peningarnir fara. Sum skattyfirvöld leyfa litlum fyrirtækjum að gera upp á þennan hátt.

Dæmið hér að neðan er sama fyrirtækið talið á báða vegu. Það byrjar með einum reikningi: breyttu mánuðinum sem hann er gefinn út í og mánuðinum sem hann er greiddur í. Notaðu síðan hnappinn „+ Bæta við“ efst til að bæta við hlutagreiðslum og að því loknu reikningi frá birgi og leigu.

<div data-widget="cash-accrual"></div>

## Sama dæmið í töflu

Viðskiptamaður fær reikning upp á 4,000 í janúar, greiðir helminginn í febrúar og afganginn í mars. Reikningur frá birgi upp á 1,500 er dagsettur í janúar og greiddur í febrúar. Leigan er 500 á mánuði.

| Mánuður | Rekstrargrunnur: tekjur | Rekstrargrunnur: gjöld | Rekstrargrunnur: hagnaður | Greiðslugrunnur: tekjur | Greiðslugrunnur: gjöld | Greiðslugrunnur: hagnaður |
|---|--:|--:|--:|--:|--:|--:|
| Janúar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febrúar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Mars | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Apríl | 0 | 500 | (500) | 0 | 500 | (500) |
| **Alls** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Samtölurnar stemma. Aðeins tímasetningin er ólík.

## Í Manager velurðu fyrir hverja skýrslu

Þú segir Manager aldrei að „þetta fyrirtæki sé á greiðslugrunni“. Þú skráir alltaf reikninga á útgáfudegi þeirra og innborganir á þeim degi sem peningarnir bárust. Síðan velurðu í hverri skýrslu í reitnum `Accounting method`: `Accrual basis` eða `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` og skattskýrslurnar eru allar með þennan valkost.
- Flipinn `Summary` er með gátreitinn `Show balances on cash basis` á spjaldinu sem opnast með `Edit`.

Á greiðslugrunni telur Manager hvern reikning í hlutfalli við það hve mikið af honum hefur verið greitt. Reikningur sem er greiddur að hálfu sýnir helming tekna sinna og helming skattsins. Ógreiddir reikningar falla út úr `Accounts receivable` og `Accounts payable`.

::: tip Hvorn ætti ég að nota?
Notaðu rekstrargrunn til að stýra rekstrinum: hann segir þér hvort þú ert í raun að græða. Notaðu greiðslugrunn aðeins þar sem skattareglurnar þínar krefjast hans. Ef þú ert ekki viss um hvor á við um þig skaltu spyrja bókarann þinn eða skattyfirvöld.
:::

## Að fylgjast með handbæru fé

Notaðu þetta til að sjá hvert handbæra féð fór:

- Flipinn `Bank and Cash Accounts` sýnir stöðu hvers reiknings.
- Skýrslan `Cash Flow Statement` skýrir breytinguna á handbæru fé yfir tímabil, skipt í rekstrarhreyfingar, fjárfestingarhreyfingar og fjármögnunarhreyfingar.
- Skýrslan `Aged Receivables` sýnir hverjir skulda þér peninga og hve lengi. Ógreiddir reikningar eru hagnaður sem þú getur ekki eytt enn.

Meira í [Reikningsskil](/reports/financial-statements/).
