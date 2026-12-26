---
title: "Settu upp Manager og stofnaðu fyrirtæki"
navTitle: "Uppsetning og stofnun fyrirtækis"
description: "Sæktu skjáborðsútgáfuna, settu hana upp, stofnaðu fyrsta fyrirtækið þitt og skráðu upplýsingar um það."
sourceHash: "33e4dbfb909d"
---
Þessar leiðbeiningar miðast við ókeypis skjáborðsútgáfuna. Ef þú notar skýja- eða netþjónsútgáfuna skaltu fara beint í [Stofnaðu fyrirtæki](#create-a-business): allt þaðan í frá er eins.

## Niðurhal og uppsetning

1. Farðu á [www.manager.io/download](https://www.manager.io/download/).
2. Sæktu skrána fyrir tölvuna þína og opnaðu hana.

| Stýrikerfi | Kröfur | Skrá |
|---|---|---|
| Windows | Windows 10 (64-bita) eða nýrra | `Manager-x64.appx` |
| macOS | macOS 12 eða nýrra | `Manager-arm64.dmg` fyrir Apple Silicon, `Manager-x64.dmg` fyrir Intel |
| Linux | Ubuntu 20.04, Fedora 38 eða nýrra (64-bita) | `Manager-x86_64.AppImage` |

Þú þarft hvorki aðgang, leyfislykil né nettengingu til að nota forritið.

## Stofnaðu fyrirtæki

Þegar Manager opnast sérðu skjáinn `Businesses`. Þar eru talin upp öll fyrirtæki sem þú heldur utan um í Manager. Í fyrsta skipti er hann tómur.

1. Smelltu á `Add Business` og síðan á `Create New Business`.
2. Sláðu nafnið inn í reitinn `Business Name`.
3. Smelltu á `Create New Business`.

Manager opnar nýja fyrirtækið. Vinstra megin eru fjórir flipar: `Summary`, `Journal Entries`, `Reports` og `Settings`.

::: tip Eitt fyrirtæki eða fleiri?
„Fyrirtæki“ í Manager er eitt sjálfstætt bókhald. Ef þú rekur tvo aðskilda lögaðila skaltu stofna tvö fyrirtæki. Ef þú rekur einn lögaðila með mörgum útibúum eða starfsþáttum skaltu stofna eitt fyrirtæki og nota [víddir](/accountants/divisions-and-projects/).
:::

## Skráðu upplýsingar um fyrirtækið

1. Farðu í flipann `Settings`.
2. Smelltu á `Business Details`.
3. Sláðu inn nafn og heimilisfang. Þau eru prentuð efst á reikninga og önnur skjöl frá þér.
4. Notaðu reitinn `Image` til að bæta við merki fyrirtækisins.
5. Smelltu á `Update`.

`Address` er einn textareitur sem prentast nákvæmlega eins og þú slærð hann inn. Settu í hann allt sem viðskiptamenn þurfa að vita um þig: póstfang, símanúmer, netfang. Þar má líka setja skattnúmer eða skráningarnúmer fyrirtækisins, eða nota til þess [sérreit](/customize/custom-fields/) sem er staðsettur á `Business Details`.

::: note Tvö nöfn
Fyrirtæki hefur tvö nöfn. Nafnið sem þú slóst inn þegar þú stofnaðir það er heiti skrárinnar og það sem skjárinn `Businesses` sýnir. `Business Name` undir `Business Details` er það sem prentast á reikninga og skýrslur. Þau mega vera ólík: stutt nafn í listanum, fullt rekstrarheiti á skjölum. Ef þú skilur `Business Name` eftir autt sýna skjölin fyrra nafnið.
:::

## Stilltu gjaldmiðil og snið

Áfram í `Settings`:

- `Currencies` → `Base Currency`: sláðu inn kóðann (til dæmis USD), heitið og táknið. Grunngjaldmiðillinn er sá gjaldmiðill sem skýrslurnar þínar eru í. Stilltu hann áður en þú skráir færslur.
- `Date & Number Format`: veldu hvernig dagsetningar, tími og tölur birtast og á hvaða degi vikan byrjar í dagatalinu sem þú velur dagsetningar úr. Þessi snið tilheyra þessu fyrirtæki. Annað fyrirtæki getur notað önnur.

Ef þú átt viðskipti í fleiri en einum gjaldmiðli skaltu lesa [Hvernig fleiri gjaldmiðlar virka](/currencies/how-it-works/) síðar. Þú þarft þess ekki strax.

## Gögnin vistast jafnóðum

Það er enginn Vista-hnappur fyrir fyrirtækið í heild. Í hvert sinn sem þú smellir á `Create` eða `Update` á spjaldi er breytingin skrifuð á diskinn.

Hvert fyrirtæki er ein skrá sem ber nafn fyrirtækisins og endinguna `.manager`. Í skjáborðsútgáfunni eru þessar skrár í möppu sem heitir `Manager.io` inni í skjalamöppunni þinni (Documents). Taktu öryggisafrit til að gæta þeirra: sjá [Öryggisafritun og endurheimt](/admin/backup/).

## Næst

- [Að rata um Manager](/start/tour/)
- [Veldu flipana þína](/start/tabs/)
- [Fyrstu færslurnar þínar](/start/first-transactions/)
- [Æfðu þig í prufufyrirtæki](/start/practice-business/)
