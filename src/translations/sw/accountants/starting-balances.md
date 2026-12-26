---
title: "Masalio ya mwanzo"
description: "Jinsi ya kuingiza biashara iliyopo ndani ya Manager. Kuchagua tarehe ya kuanza na kuingiza ulichokuwa nacho na ulichokuwa unadaiwa siku hiyo."
sourceHash: "54928ee58f72"
---
Biashara mpya kabisa haina cha kuleta: ruka mwongozo huu. Biashara ambayo tayari ipo ina masalio ya benki, ankara ambazo hazijalipwa, bidhaa ghalani, vifaa na madeni siku inapoanza kutumia Manager. Hayo ndiyo masalio yake ya mwanzo.

## Chagua tarehe ya kuanza

Chagua siku ambayo kuanzia hapo kila muamala utaingizwa kwenye Manager. Siku ya kwanza ya mwaka wa fedha ndiyo rahisi zaidi, kwa sababu unaweza kuchukua tarakimu kutoka kwenye taarifa ya hali ya kifedha ya kufunga mwaka uliopita. Siku ya kwanza ya mwezi wowote pia inafaa.

Masalio yako ya mwanzo ni masalio ya **mwisho wa siku iliyotangulia**.

Manager haina sehemu ya tarehe ya kuanza. Masalio ya mwanzo huwekwa tu kabla ya kila muamala wenye tarehe. Unaiheshimu tarehe yako ya kuanza kwa kutoingiza miamala ya kawaida yenye tarehe ya kabla yake.

## Mahali masalio ya mwanzo yanapoingizwa

Nenda kwenye `Settings` → `Starting Balances`. Skrini inaorodhesha kifungu kwa kila aina ya akaunti inayoweza kuwa na salio la mwanzo. Fungua kifungu na ubofye `New Starting Balance`.

| Kifungu | Unachoingiza |
|---|---|
| `Bank and Cash Accounts` | Akaunti na `Cleared balance` yake: salio lililo kwenye taarifa ya benki mwanzoni |
| `Sales Invoices` | Kwa ankara iliyolipwa kwa sehemu kabla ya kuanza: ankara na `Partial payment` |
| `Purchase Invoices` | Vivyo hivyo, kwa ankara za wasambazaji |
| `Inventory Items` | Idadi na `Average cost` kwa kila bidhaa |
| `Fixed Assets` | `Acquisition cost` na `Accumulated depreciation` kwa kila rasilimali |
| `Intangible Assets` | Gharama ya manunuzi na limbikizo la kupungua kwa thamani |
| `Investments` | Idadi na `Market price` |
| `Employees` | Kama salio ni `Debit` au `Credit`, na kiasi |
| `Capital Accounts` | `Debit` au `Credit`, na kiasi |
| `Special Accounts` | `Debit` au `Credit`, na kiasi |
| `Balance Sheet Accounts` | Kwa akaunti ulizozitengeneza mwenyewe: `Debit` au `Credit`, na kiasi |
| `Exchange Rates` | Kiwango cha kila fedha ya kigeni mwanzoni |

Akaunti za mapato na za matumizi hazina masalio ya mwanzo. Huanzia sifuri.

::: tip Debiti au krediti?
Rasilimali ni debiti (Manager huiita “Deni”). Dhima na mtaji ni krediti (Manager huiita “Mtoe”). Kwa hiyo mkopo unaodaiwa ni krediti. Mshahara ambao mwajiriwa anakudai ni krediti. Fedha ambazo mwajiriwa anadaiwa na wewe ni debiti.
:::

## Akaunti za benki

Weka salio linaloonekana kwenye taarifa ya benki mwishoni mwa siku iliyotangulia tarehe yako ya kuanza, kwenye `Cleared balance`.

Ikiwa hundi ulizokuwa umeandika au fedha ulizokuwa umeweka benki zilikuwa bado hazijatokea kwenye taarifa, ingiza kila moja kama malipo au stakabadhi ya kawaida, yenye tarehe ilipoandikwa, na uiache ikiwa bado haijashughulikiwa. Tazama [Malinganisho ya benki](/banking/reconciliation/).

Ili kuhakiki, tazama kichupo cha `Bank and Cash Accounts`. `Cleared balance` inapaswa kuwa sawa na taarifa ya benki, na `Actual balance` inapaswa kuwa sawa na salio lililo kwenye vitabu vyako vya zamani, huku `Pending deposits` na `Pending withdrawals` zikiwa ndizo tofauti.

## Wateja na wasambazaji

Hakuna “salio la mwanzo” moja kwa mteja. Manager inahitaji kujua ni ankara zipi hazijalipwa, ili malipo yaweze kuoanishwa nazo na taarifa za wateja na ripoti za umri wa madeni ziwe sahihi.

1. Kwa kila ankara iliyokuwa haijalipwa mwanzoni, itengeneze kwenye kichupo cha `Sales Invoices` ikiwa na tarehe yake ya **awali** ya kutolewa, tarehe ya kulipwa na rejea.
2. Ikiwa ankara ilikuwa imelipwa kwa sehemu, nenda kwenye `Settings` → `Starting Balances` → `Sales Invoices`, bofya `New Starting Balance`, chagua ankara na uweke kiasi kilichokwisha pokelewa kwenye `Partial payment`.

Fanya vivyo hivyo kwa wasambazaji ukitumia `Purchase Invoices`.

Mteja aliyekuwa amekulipa mapema, au uliyekuwa unapaswa kumrudishia fedha, huingizwa kama hati ya krediti.

::: warning Ankara za zamani na faida ya mwaka huu
Ankara yenye tarehe ya kabla ya tarehe yako ya kuanza hubeba mapato yake kwenye tarehe hiyo ya nyuma. Ikiwa kichupo chako cha `Summary` kinaonesha muda wote, mapato hayo yamo ndani ya tarakimu ya faida. Weka kipindi cha Muhtasari kiwe mwaka wako wa fedha wa sasa ili kuyaacha nje: kwenye kichupo cha `Summary` bofya `Edit`, weka tiki kwenye `Show balances for specified period` na uweke tarehe. Tazama [Kichupo cha Muhtasari](/reports/summary/).
:::

## Bidhaa ghalani

Kwa kila bidhaa, kwenye `Settings` → `Starting Balances` → `Inventory Items`:

1. Chagua `Inventory Item`.
2. Weka tiki kwenye `Qty on hand` na uweke idadi iliyopo katika kila eneo.
3. Ikiwa ulikuwa umenunua bidhaa ambazo zilikuwa bado hazijafika, weka tiki kwenye `Qty to receive` na uziingize kwa kila msambazaji. Ikiwa ulikuwa umeuza bidhaa ambazo ulikuwa bado hujazikabidhi, weka tiki kwenye `Qty to deliver` na uziingize kwa kila mteja.
4. Weka `Average cost` ya kila kizio. Manager huonesha `Qty owned` na `Total cost`.

Kisha ongeza gharama ya kizio kwa bidhaa hiyo ili mauzo yako ya kwanza yapate gharama: tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).

::: warning Ankara za zamani pia husogeza bidhaa ghalani
Ankara ambayo haijalipwa unayoiingiza kwa tarehe yake ya awali bado huhesabu bidhaa zilizomo. Ankara ya zamani ya mauzo hutoa vizio vyake ghalani, na ankara ya zamani ya manunuzi huingiza vizio vyake ghalani, juu ya salio la mwanzo. Kwa hiyo idadi ya mwanzo ya bidhaa ni idadi ya **kabla** ya ankara hizo:

- ongeza vizio vilivyomo kwenye ankara za zamani za mauzo ambazo hazijalipwa kwenye ulichohesabu, na
- acha nje vizio vilivyomo kwenye ankara za zamani za manunuzi ambazo hazijalipwa.

Ikiwa bidhaa zilikuwa tayari zimekabidhiwa au zimepokelewa, weka tiki kwenye `Also acts as delivery note` au `Also acts as goods receipt` kwenye ankara ya zamani. Kisha hakikisha kwamba `Qty on hand` kwenye kichupo cha `Inventory Items` ni sawa na kilichokuwa kweli rafuni katika tarehe yako ya kuanza.
:::

## Rasilimali za kudumu

Kwanza tengeneza kila rasilimali kwenye kichupo cha `Fixed Assets`. Kisha chini ya `Starting Balances` → `Fixed Assets` weka `Acquisition cost` yake ya awali na `Accumulated depreciation` hadi tarehe ya kuanza. Tofauti ndiyo thamani yake vitabuni.

## Kila kitu kingine kwenye taarifa ya hali ya kifedha

Mikopo, kodi unayodaiwa, matumizi yaliyolimbikizwa, malipo ya mapema: tengeneza akaunti kwenye jedwali la akaunti, kisha weka salio lake chini ya `Balance Sheet Accounts`.

Kwa `Tax payable`, njia rahisi zaidi ni kuweka ulichokuwa unadaiwa na mamlaka ya kodi mwanzoni kama krediti kwenye akaunti hiyo.

## Jinsi yanavyolingana

Kila salio la mwanzo huingiza upande wake wa pili kwenye `Retained earnings` moja kwa moja. Huingizi kamwe tarakimu ya kulinganisha, na hakuna kitu “kisicholingana” ukiwa bado katikati ya kazi.

Ukishaingiza kila kitu, `Retained earnings` huwa sawa na rasilimali kutoa dhima kutoa mtaji wa wamiliki mwanzoni, kama inavyopaswa kuwa.

## Hakiki kazi yako

1. Fungua `Reports` → `Balance Sheet`, tengeneza ripoti yenye tarehe ya siku iliyotangulia tarehe yako ya kuanza.
2. Ilinganishe mstari kwa mstari na taarifa ya hali ya kifedha ya kufunga kutoka kwenye mfumo wako wa zamani.
3. Linganisha jumla ya `Accounts receivable` na orodha yako ya zamani ya ankara za wateja ambazo hazijalipwa, na `Accounts payable` na ankara za wasambazaji ambazo hazijalipwa.

Ikiwa `Retained earnings` inatofautiana na mfumo wa zamani, kuna kitu kinakosekana au kimeingizwa upande usio sahihi, au taarifa ya zamani ya hali ya kifedha haikuwa inalingana. Tafuta chanzo na urekebishe salio hilo la mwanzo. Usiingize marekebisho kwenye `Retained earnings` ili kuzilazimisha tarakimu zikubaliane: hilo huficha kosa na kuacha akaunti nyingine ikiwa na makosa.

## Ikiwa mfumo wako wa zamani unaweza kutoa urari

Utumie kama orodha yako ya kuhakiki. Kila mstari wa taarifa ya hali ya kifedha uliomo lazima uishie ndani ya Manager kupitia mojawapo ya vifungu vilivyo hapo juu. Mistari ya mapato na matumizi kwenye urari wa mwisho wa mwaka tayari imo ndani ya limbikizo la ziada na haiingizwi.

Ikiwa unaanza katikati ya mwaka na unataka mapato na matumizi ya mwaka huu hadi sasa yawemo kwenye Manager, ama ingiza miamala tangu mwaka ulipoanza, ama ingiza ingizo moja la jono lenye tarehe ya siku iliyotangulia tarehe yako ya kuanza likiwa na jumla za tangu mwanzo wa mwaka za kila akaunti ya mapato na ya matumizi, likilinganishwa na `Retained earnings`.
