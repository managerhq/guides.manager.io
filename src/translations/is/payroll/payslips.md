---
title: "Launaseðlar"
description: "Settu upp launaliði, stofnaðu launaseðil, greiddu starfsmanninum og skilaðu því sem þú dróst af. Með sýnidæmi."
sourceHash: "594e5123bd7a"
---
Launaseðill sýnir hvað starfsmaður vann sér inn á launatímabili, hvað var dregið af og hvað hann fær útborgað. Í bókhaldinu þínu skráir hann launakostnaðinn og það sem þú skuldar starfsmanninum, skattyfirvöldum og öðrum.

Launaseðill hreyfir enga peninga. Að greiða starfsmanninum er sérstakt skref.

::: note Manager reiknar ekki skatta
Manager þekkir hvorki tekjuskattstöflur né tryggingagjaldshlutföll í þínu landi. Þú reiknar frádrættina, eða notar reiknivél frá skattyfirvöldum þínum, og slærð fjárhæðirnar inn. Skoðaðu `Extensions` á efstu stikunni: fyrir sum lönd er til launaviðbót.
:::

## 1. Setja upp launaliði

Launaliðir eru byggingareiningarnar: þær tegundir launatekna, frádrátta og framlaga sem birtast á launaseðlunum þínum. Settu þá upp einu sinni undir `Settings` → `Payslip Items`.

| Tegund | Hvað það er | Dæmi | Þú velur |
|---|---|---|---|
| Launatekjur | Það sem starfsmaðurinn vinnur sér inn | Mánaðarlaun, tímakaup, yfirvinna, bónus, söluþóknun | Gjaldalykil, til dæmis „Laun“ |
| Frádrættir | Dregið af launum starfsmannsins | Staðgreiðsla tekjuskatts, iðgjald starfsmanns í lífeyrissjóð, endurgreiðsla láns | Yfirleitt skuldalykil, til dæmis „Ógreidd staðgreiðsla“ |
| Framlög | Greidd af þér til viðbótar við laun starfsmannsins | Mótframlag launagreiðanda í lífeyrissjóð, tryggingagjald launagreiðanda | Gjaldalykil og skuldalykil |

Stofnaðu lyklana fyrst í [lyklarammanum](/accountants/chart-of-accounts/) þínum. Dæmigerðir lyklar:

- Gjöld: „Laun starfsmanna“, „Mótframlag í lífeyrissjóð“
- Skuldir: „Ógreidd staðgreiðsla“, „Ógreidd lífeyrisiðgjöld“

Liður sem hefur engan lykil sendir fjárhæðir sínar á `Suspense`.

Nokkur atriði sem hjálpa þegar þú ákveður liði og lykla:

- **Liðir eru það sem starfsmaðurinn sér. Lyklar eru það sem þú sérð.** Nokkrir liðir geta deilt einum lykli. „Dagvinnulaun“, „Orlofslaun“ og „Yfirvinna“ geta öll farið á „Laun starfsmanna“, eða hvert á sinn lykil ef þú vilt hafa þau aðskilin í rekstrarreikningnum. Athugaðu hvort skattyfirvöld þín fara fram á að einhverjar tegundir launa séu gefnar upp sérstaklega.
- **Veldu lykil frádráttar með því að spyrja hver fær peningana.** Skattur fer til skattyfirvalda og félagsgjöld til stéttarfélagsins, svo það eru skuldalyklar. Frádráttur sem reksturinn heldur sjálfur, svo sem endurgreiðsla á láni til starfsmanns, fer á eignalykilinn sem geymir lánið. Sjá [Fyrirframgreiðslur og lán til starfsmanna](/payroll/employees/#advances-and-loans-to-staff).
- **Framlag er bæði kostnaður og skuld.** Þú greiðir það til viðbótar við laun starfsmannsins, svo það er kostnaður. Þú hefur ekki skilað því enn, svo það er líka skuld. Þess vegna hefur framlagsliður tvo lykla. Mótframlag launagreiðanda og iðgjald starfsmannsins í lífeyrissjóð geta deilt einum skuldalykli, enda fer hvort tveggja í sama sjóðinn.
- **Gamlir liðir.** Hakaðu við `Inactive` á lið sem þú notar ekki lengur. Hann helst á eldri launaseðlum.

## 2. Stofna launaseðil

Kveiktu á flipanum `Payslips` með `Customize`. Smelltu á `New Payslip`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Date` | Útborgunardagurinn, eða síðasti dagur launatímabilsins |
| `Reference` | Valfrjálst |
| `Employee` | Fyrir hvern hann er |
| `Description` | Til dæmis „Laun fyrir mars“ |
| Línur undir `Earnings` | `Item`, valfrjáls `Description`, `Units` og taxti (til dæmis tímar × tímakaup; fyrir föst laun, 1 × fjárhæðin) |
| Línur undir `Deductions` | `Item`, `Amount` |
| Línur undir `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Prentar samtölur frá áramótum á launaseðilinn. Sláðu inn dagsetninguna sem samtölurnar byrja á |

Smelltu á `Create`. Launaseðillinn sýnir `Gross pay`, `Deduction`, `Net pay` og `Contribution`.

- **Heildargreiðsla** (heildarlaun) = launatekjur samtals
- **Útborguð laun** = heildarlaun − frádrættir. Þetta er það sem starfsmaðurinn fær.
- **Framlög** breyta ekki útborguðum launum.

## 3. Sýnidæmi

Maria er með 3,000 í laun á mánuði. Þú heldur eftir 450 í tekjuskatt og 150 í lífeyrissjóð hennar. Þú leggur 240 til viðbótar í lífeyrissjóð hennar.

| | Fjárhæð |
|---|--:|
| Launatekjur: Mánaðarlaun | 3,000.00 |
| Frádráttur: Tekjuskattur | 450.00 |
| Frádráttur: Lífeyrissjóður (starfsmaður) | 150.00 |
| **Útborguð laun** | **2,400.00** |
| Framlag: Lífeyrissjóður (launagreiðandi) | 240.00 |

Það sem launaseðillinn gerir í bókhaldinu þínu:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Laun starfsmanna | 3,000.00 | |
| Mótframlag í lífeyrissjóð | 240.00 | |
| Ógreidd staðgreiðsla | | 450.00 |
| Ógreidd lífeyrisiðgjöld | | 390.00 |
| Uppgjörslykill launa (Maria) | | 2,400.00 |

Launakostnaður þinn í mánuðinum er 3,240. Þú skuldar Mariu 2,400, skattyfirvöldum 450 og lífeyrissjóðnum 390.

## 4. Greiða starfsmanninum

Það eru þrjár leiðir til að hefja greiðsluna. Þær enda allar í sömu bókuninni.

| Aðstæður | Gerðu þetta |
|---|---|
| Einn launaseðill fyrir einn starfsmann | Opnaðu launaseðilinn og smelltu á `Copy to` → `New Payment`. Línan er fyllt út með `Employee clearing account`, starfsmanninum og útborguðu laununum. Veldu bankareikninginn í `Paid from` |
| Allir í einu, á útborgunardegi | Opnaðu `Amount to pay` á flipanum `Employees` og smelltu á `New Payment`. Greiðslan er með eina línu fyrir hvern starfsmann sem þú skuldar, með fjárhæðinni sem þú skuldar. Sláðu eitthvað á borð við „Laun“ inn í `Payee` |
| Handvirkt | `Payments` → `New Payment`. `Paid from`: bankareikningurinn þinn. Lína: `Account` `Employee clearing account`, síðan starfsmaðurinn. Fjárhæð: það sem þú ert að greiða |

Ef þú skuldar starfsmanni fyrir fleiri en einn launaseðil, eða líka fyrir útgjaldakröfur, skaltu greiða alla stöðu hans í einni línu. Smelltu á stöðuna á flipanum `Employees` til að sjá úr hverju hún er samsett.

Skráning greiðslu sendir enga peninga. Þú þarft líka að framkvæma millifærslurnar, skrifa ávísanirnar eða fylla launaumslögin.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Uppgjörslykill launa (Maria) | 2,400.00 | |
| Banki | | 2,400.00 |

Staða Mariu er aftur komin í núll.

::: warning Ekki skrá greidd laun sem gjöld
Gjöldin voru skráð með launaseðlinum. Ef greiðslan fer líka á „Laun“ tvöfaldast launakostnaðurinn þinn og `Employee clearing account` heldur áfram að vaxa. Greiðslur til starfsfólks fara á `Employee clearing account`.
:::

## 5. Skila frádrættinum

Þegar þú greiðir skattyfirvöldum skaltu skrá greiðslu á „Ógreidd staðgreiðsla“. Þegar þú greiðir lífeyrissjóðnum skaltu skrá greiðslu á „Ógreidd lífeyrisiðgjöld“. Þessir lyklar eiga að fara aftur í núll eftir hverja greiðslu.

## Launaseðlar sem endurtaka sig

Fyrir starfsfólk á föstum launum sem fær eins launaseðil í hverjum mánuði skaltu setja upp endurtekinn launaseðil undir `Settings` → `Recurring Transactions`. Sjá [Endurteknar færslur](/customize/recurring-transactions/).

## Senda launaseðla

Notaðu `Print`, `PDF` eða `Email` á skoðunarskjá launaseðils. Til að prenta heila launakeyrslu í einu skaltu nota `Batch View` á flipanum `Payslips`.

## Verkefni og víddir

Línur undir launatekjum geta borið `Project` og `Division`, svo hægt er að færa launakostnað á verk eða vídd.

## Algengar spurningar

**Starfsmaður fékk ranga fjárhæð greidda.** Breyttu launaseðlinum. Staða hans sýnir mismuninn, sem þú gerir upp með næstu greiðslu.

**Orlofslaun, veikindalaun, uppbætur.** Stofnaðu launatekjulið fyrir hverja tegund sem þú vilt sjá sérstaklega á launaseðlum og í `Payslip Summary`.

**Hlunnindi sem eru skattlögð en ekki greidd í peningum.** Bættu þeim við sem launatekjulið og dragðu sömu fjárhæð af með frádráttarlið, svo að útborguð laun haldist óbreytt en samtölurnar fyrir skatt séu réttar.

**Verktakar.** Verktaki sem sendir þér reikning er birgir, ekki starfsmaður.
