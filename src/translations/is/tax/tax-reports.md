---
title: "Skattskýrslur og greiðsla skatts"
description: "Fáðu tölurnar fyrir skattskýrsluna þína, farðu yfir þær og skráðu greiðsluna til skattyfirvalda."
navTitle: "Skattskýrslur"
sourceHash: "b35b156167b0"
---
Í lok hvers skatttímabils þarftu tvennt: tölurnar sem fara á skattskýrsluna og skráningu á greiðslunni eða endurgreiðslunni.

## Skýrslurnar

Þær eru á flipanum `Reports` undir fyrirsögninni `Tax Codes`, þegar þú átt skattkóða (á skjánum „VSK%“).

| Skýrsla | Sýnir | Notaðu hana fyrir |
|---|---|---|
| `Tax Summary` | Fyrir hvern skattkóða: innheimtan skatt af sölu, greiddan skatt af innkaupum og mismuninn | Helstu tölurnar í skattskýrsluna |
| `Tax Audit` | Fyrir hvern skattkóða: nettósölu og nettóinnkaup og skattinn, með sundurliðun niður á hverja færslu | Yfirferð á tölunum og svör við spurningum um þær |
| `Tax Totals` | Fyrir hvern skattkóða og þátt: samtölu án skatts, skatt, samtölu með skatti | Skattskýrslur sem biðja um skattskylda veltu |
| `Tax Transactions` | Allar línur með skatti á tímabilinu | Heildarlista, til yfirferðar eða útflutnings |
| `Tax Reconciliation` | Skattlyklana: upphafsstöðu, skatt sem verður til af skattkóðum, greiðslur og endurgreiðslur, lokastöðu | Sönnun þess að efnahagsreikningurinn stemmi við skattskýrslurnar þínar |
| `Taxable Sales per Customer` | Skattskylda sölu flokkaða eftir viðskiptamönnum | Skattskýrslur sem telja upp viðskiptamenn |
| `Taxable Purchases per Supplier` | Skattskyld innkaup flokkuð eftir birgjum | Skattskýrslur sem telja upp birgja |

## Stofna skýrslu

1. Smelltu á heiti skýrslunnar og síðan á `New Report`.
2. Sláðu inn tímabilið í reitina `From` og `To`.
3. Veldu aðferð í reitnum `Accounting method`:
   - `Accrual basis`: skatturinn telst á reikningsdegi.
   - `Cash basis`: skatturinn telst þegar reikningurinn er greiddur, í hlutfalli við það sem greitt er.
4. Smelltu á `Create`.

Skýrslur eru vistaðar. Á næsta tímabili opnar þú skýrslu síðasta tímabils, smellir á `Clone` og breytir dagsetningunum.

## Farðu yfir áður en þú skilar

1. **Tæmdu lykilinn `Suspense`** og flokkaðu allar innlesnar bankafærslur. Það sem er óflokkað hefur engan skattkóða.
2. **Opnaðu `Tax Audit`** og renndu yfir færslur hvers kóða. Leitaðu að innkaupum með kóða sem ætlaður er sölu og að háum eða ókunnuglegum fjárhæðum.
3. **Leitaðu að kóðum sem vantar.** Smelltu á stöðu tekjulykils á flipanum `Summary` og gakktu úr skugga um að allar línur sem eiga að bera skatt geri það.
4. **Stemmdu af.** Í `Tax Reconciliation` á lokastaða lykilsins `Tax payable` að vera fjárhæðin sem þú ert að fara að greiða, að viðbættu því sem er ógreitt frá fyrri tímabilum.

## Skrá greiðsluna

Þegar þú greiðir skattyfirvöldum:

1. `Payments` → `New Payment`.
2. `Paid from`: bankareikningurinn þinn. `Payee`: `Other`, skattyfirvöld.
3. Lína: `Account` `Tax payable`. Fjárhæð: það sem þú greiddir. **Enginn skattkóði.**

| Lykill | Debet | Kredit |
|---|--:|--:|
| VSK til greiðslu | 1,850.00 | |
| Banki | | 1,850.00 |

Endurgreiðsla frá skattyfirvöldum er á sama hátt innborgun á `Tax payable`.

Eftir greiðsluna á `Tax payable` aðeins að sýna skatt sem orðið hefur til eftir lok tímabilsins sem þú greiddir fyrir.

## Námundun og leiðréttingar

Skattskýrslur eru oft námundaðar að heilum einingum. Ef þú greiðir 1,850 og bókhaldið segir 1,850.37 verða 0.37 eftir á `Tax payable`. Hreinsaðu það út með lítilli dagbókarfærslu á gjalda- eða tekjulykil.

Sektir og vextir sem skattyfirvöld leggja á eru ekki skattur: bókaðu þau á gjaldalykil, ekki á `Tax payable`.

## Læstu tímabilinu

Eftir skil skaltu setja [læsingardaginn](/accountants/lock-date/) á síðasta dag tímabilsins, svo að tölurnar sem þú gafst upp geti ekki breyst.

## Skattskýrslur einstakra landa

Í skattskýrslum sumra landa eru reitir sem samsvara ekki skattkóðum einn á móti einum. Athugaðu `Extensions` á efstu stikunni fyrir landið þitt: nokkrar viðbætur bjóða upp á vinnublað eða skattskýrslu með opinberu uppsetningunni. Sjá [Viðbætur](/customize/extensions/).
