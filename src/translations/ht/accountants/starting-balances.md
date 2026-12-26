---
title: "Balans douvèti"
description: "Kijan pou ou mennen yon biznis ki deja egziste nan Manager. Chwazi yon dat kòmansman epi antre sa ou te genyen ak sa ou te dwe jou sa a."
sourceHash: "54928ee58f72"
---
Yon biznis ki fèk kòmanse pa gen anyen pou li mennen: sote gid sa a. Yon biznis ki deja egziste gen balans labank, fakti ki poko peye, estòk, ekipman ak dèt jou li kòmanse sèvi ak Manager. Se sa ki balans douvèti li yo.

## Chwazi yon dat kòmansman

Chwazi jou apati li tout tranzaksyon pral antre nan Manager. Premye jou yon ane fiskal se sa ki pi fasil, paske ou ka pran chif yo nan bilan fèmti ane pase a. Premye jou nenpòt mwa mache tou.

Balans douvèti ou yo se balans yo **nan fen jou ki vin anvan an**.

Manager pa gen chan pou dat kòmansman an. Balans douvèti yo senpleman chita anvan tout tranzaksyon ki gen dat. Ou respekte dat kòmansman ou lè ou pa antre tranzaksyon òdinè ki gen dat anvan l.

## Ki kote balans douvèti yo antre

Ale nan `Settings` → `Starting Balances`. Ekran an montre yon seksyon pou chak kalite kont ki ka gen youn. Louvri yon seksyon epi klike sou `New Starting Balance`.

| Seksyon | Sa ou antre |
|---|---|
| `Bank and Cash Accounts` | Kont lan ak `Cleared balance` li: balans ki sou etadkont labank lan nan kòmansman an |
| `Sales Invoices` | Pou yon fakti ki te peye an pati anvan kòmansman an: fakti a ak `Partial payment` |
| `Purchase Invoices` | Menm bagay la, pou fakti founisè |
| `Inventory Items` | Kantite ak `Average cost` pou chak itèm |
| `Fixed Assets` | `Acquisition cost` ak `Accumulated depreciation` pou chak aktif |
| `Intangible Assets` | Pri akizisyon ak amòtisman akimile |
| `Investments` | Kantite ak `Market price` |
| `Employees` | Si balans lan se yon `Debit` oswa yon `Credit`, ak montan an |
| `Capital Accounts` | `Debit` oswa `Credit`, ak montan an |
| `Special Accounts` | `Debit` oswa `Credit`, ak montan an |
| `Balance Sheet Accounts` | Pou kont ou kreye ou menm: `Debit` oswa `Credit`, ak montan an |
| `Exchange Rates` | To pou chak deviz etranje nan kòmansman an |

Kont revni ak kont depans pa gen balans douvèti. Yo kòmanse a zewo.

::: tip Debi oswa kredi?
Aktif yo se debi. Pasif ak kapital pwòp se kredi. Kidonk yon prè ou dwe se yon kredi. Salè ou dwe yon anplwaye se yon kredi. Lajan yon anplwaye dwe ou se yon debi.
:::

## Kont labank

Antre balans ki sou etadkont labank lan nan fen jou ki vin anvan dat kòmansman ou an, nan `Cleared balance`.

Si chèk ou te ekri oswa depo ou te fè pa t ko sou etadkont lan, antre chak kòm yon peman oswa yon resi òdinè, ak dat li te ekri a, epi kite l an atant. Gade [Rekonsilyasyon bankè](/banking/reconciliation/).

Pou ou verifye, gade tab `Bank and Cash Accounts` la. `Cleared balance` dwe egal ak etadkont lan, epi `Actual balance` dwe egal ak balans ki nan ansyen liv ou yo; se `Pending deposits` ak `Pending withdrawals` ki fè diferans lan.

## Kliyan ak founisè

Pa gen yon sèl «balans douvèti» pou yon kliyan. Manager bezwen konnen ki fakti ki poko peye, pou peman yo ka mare ak fakti yo epi pou etadkont kont yo ak rapò laj kreyans yo kòrèk.

1. Pou chak fakti ki pa t ko peye nan kòmansman an, kreye l nan tab `Sales Invoices` la ak dat emisyon **orijinal** li, dat echeyans li ak referans li.
2. Si yon fakti te peye an pati, ale nan `Settings` → `Starting Balances` → `Sales Invoices`, klike sou `New Starting Balance`, chwazi fakti a epi antre montan ou te deja resevwa a nan `Partial payment`.

Fè menm bagay la pou founisè yo ak `Purchase Invoices`.

Yon kliyan ki te peye ou davans, oswa ou te dwe yon ranbousman, antre kòm yon nòt kredi.

::: warning Ansyen fakti ak pwofi ane sa a
Yon fakti ki gen dat anvan dat kòmansman ou pote revni li nan dat ki pi bonè sa a. Si tab `Summary` ou a montre tout peryòd yo, revni sa a antre nan chif pwofi a. Mete peryòd Rezime a sou ane fiskal kouran ou pou ou retire l: sou tab `Summary` la klike sou `Edit`, koche `Show balances for specified period` epi mete dat yo. Gade [Tab Rezime a](/reports/summary/).
:::

## Envantè

Pou chak itèm, nan `Settings` → `Starting Balances` → `Inventory Items`:

1. Chwazi `Inventory Item`.
2. Koche `Qty on hand` epi antre kantite ki nan chak anplasman.
3. Si ou te achte machandiz ki pa t ko rive, koche `Qty to receive` epi antre yo pa founisè. Si ou te vann machandiz ou pa t ko remèt, koche `Qty to deliver` epi antre yo pa kliyan.
4. Antre `Average cost` pou chak inite. Manager montre `Qty owned` ak `Total cost`.

Apre sa, ajoute yon kou inite pou itèm nan pou premye vant ou yo ka pran yon kou: gade [Kalkil kou envantè](/inventory/costing/).

::: warning Ansyen fakti yo deplase estòk tou
Yon fakti ki poko peye ou antre ak dat orijinal li toujou konte itèm envantè li yo. Yon ansyen fakti vant retire inite li yo nan estòk la, epi yon ansyen fakti acha mete inite li yo nan estòk la, anplis balans douvèti a. Kidonk kantite douvèti yon itèm se kantite **anvan** fakti sa yo:

- ajoute inite ki sou ansyen fakti vant ki poko peye yo sou sa ou te konte a, epi
- pa mete inite ki sou ansyen fakti acha ki poko peye yo.

Si machandiz yo te deja remèt oswa resevwa, koche `Also acts as delivery note` oswa `Also acts as goods receipt` sou ansyen fakti a. Apre sa, verifye si `Qty on hand` sou tab `Inventory Items` la egal ak sa ki te vrèman sou etajè a nan dat kòmansman ou an.
:::

## Imobilizasyon

Kreye chak aktif sou tab `Fixed Assets` la anvan. Apre sa, anba `Starting Balances` → `Fixed Assets`, antre `Acquisition cost` orijinal li ak `Accumulated depreciation` jiska dat kòmansman an. Diferans lan se valè kontab li.

## Tout lòt bagay ki sou bilan an

Prè, taks ou dwe, chaj pou peye, chaj peye davans: kreye kont lan nan plan kontab la, apre sa antre balans li anba `Balance Sheet Accounts`.

Pou `Tax payable`, fason ki pi senp lan se antre sa ou te dwe otorite fiskal la nan kòmansman an kòm yon kredi sou kont sa a.

## Kijan li balanse

Chak balans douvèti pase kontrepati li nan `Retained earnings` otomatikman. Ou pa janm antre yon chif pou fè balanse, epi anyen pa «dezekilibre» pandan ou nan mitan travay la.

Lè ou fin antre tout bagay, `Retained earnings` egal ak aktif yo mwens pasif yo mwens kapital pwopriyetè yo nan kòmansman an, e se sa li dwe ye.

## Verifye travay ou

1. Louvri `Reports` → `Balance Sheet`, kreye yon rapò ki gen dat jou ki vin anvan dat kòmansman ou an.
2. Konpare l liy pa liy ak bilan fèmti ansyen sistèm ou an.
3. Konpare total `Accounts receivable` ak ansyen lis fakti kliyan ki poko peye ou a, epi `Accounts payable` ak fakti founisè ki poko peye yo.

Si `Retained earnings` diferan ak ansyen sistèm nan, gen yon bagay ki manke oswa ki antre sou move bò a, oswa ansyen bilan an pa t balanse. Jwenn kòz la epi korije balans douvèti sa a. Pa pase yon ajisteman nan `Retained earnings` pou fòse chif yo dakò: sa kache erè a epi li kite yon lòt kont ki pa kòrèk.

## Si ansyen sistèm ou an ka ekspòte yon balans verifikasyon

Sèvi avè l kòm lis verifikasyon ou. Chak liy bilan ki sou li dwe rive nan Manager atravè youn nan seksyon ki anwo yo. Liy pèt ak pwofi ki sou yon balans verifikasyon fen ane deja andedan benefis non repati yo, epi yo pa antre.

Si ou kòmanse nan mitan yon ane epi ou vle revni ak depans ane sa a jiska jodi a nan Manager, swa ou antre tranzaksyon ki fèt depi ane a kòmanse yo, swa ou pase yon sèl antre jounal ki gen dat jou ki vin anvan dat kòmansman ou an, ak total chak kont revni ak chak kont depans depi kòmansman ane a, ak kontrepati a nan `Retained earnings`.
