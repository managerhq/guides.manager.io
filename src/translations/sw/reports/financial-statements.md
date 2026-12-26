---
title: "Taarifa za kifedha"
description: "Unda taarifa ya mapato na matumizi, taarifa ya hali ya kifedha, taarifa ya mtiririko wa fedha na taarifa ya badiliko la mtaji, zikiwa na safu za kulinganisha."
sourceHash: "3a6493047119"
---
Taarifa za kifedha ni ripoti unazowapa wamiliki, benki na mamlaka za kodi. Ziko kwenye kichupo cha `Reports` chini ya `Financial Statements`.

## Jinsi ripoti zinavyofanya kazi katika Manager

Ripoti huhifadhiwa, kama zilivyo hati.

1. Bofya jina la ripoti. Utaona ripoti za aina hiyo ulizowahi kuziunda.
2. Bofya `New Report`.
3. Jaza fomu na ubofye `Create`.

Ripoti hukokotolewa upya kila unapoifungua, kwa hiyo wakati wote huonyesha data yako ya sasa. Ili kutengeneza toleo la mwaka huu, fungua lile la mwaka jana, bofya `Clone` na ubadilishe tarehe.

Kile ambacho Manager huhifadhi ni maelezo ya ripoti: tarehe zake, kichwa, safu na machaguo. Haihifadhi tarakimu. Mambo mawili hutokana na hilo:

- Kufuta ripoti iliyohifadhiwa hakupotezi chochote. Unaweza kuiunda tena na kupata tarakimu zilezile, kwa sababu miamala haijaguswa.
- Unaweza kuandaa ripoti ya mwaka mzima siku ya kwanza ya mwaka. Kila unapoifungua, huonyesha mwaka hadi siku hiyo.

Kila tarakimu ndani ya ripoti inaweza kubofywa ili kuona miamala iliyo nyuma yake. Ukiwa kwenye ripoti unaweza kutumia `Print`, kutengeneza `PDF`, kuituma kwa `Email`, au kutumia `Copy to clipboard` ili kuibandika kwenye lahajedwali.

## Machaguo yanayopatikana kwenye ripoti nyingi

| Chaguo | Kazi yake |
|---|---|
| `Title`, `Description` | Kichwa kilicho juu ya ripoti |
| Safu | Kipindi kimoja au zaidi. Tazama hapa chini |
| `Accounting method` | `Accrual basis` au `Cash basis`. Tazama [Faida si fedha taslimu](/concepts/profit-vs-cash/) |
| `Rounding` | Hukadiria tarakimu, kwa mfano hadi namba nzima au maelfu |
| `Groups to collapse` | Huonyesha kundi la akaunti kama mstari mmoja |
| `Show account codes` | Huonyesha namba za akaunti kando ya majina yake |
| `Exclude zero balances` | Huacha akaunti zilizo tupu |
| `Footer` | Maandishi yaliyo chini |

## Safu za kulinganisha

Ripoti inaweza kuwa na safu kadhaa. Kila safu ina tarehe zake yenyewe na, katika baadhi ya ripoti, idara yake yenyewe.

Bofya `Add comparative column` ili kuongeza safu. Matumizi yake:

| Unataka | Safu |
|---|---|
| Mwaka huu ukilinganishwa na mwaka jana | Safu mbili zenye tarehe za kila mwaka |
| Mwezi kwa mwezi | Safu kumi na mbili, moja kwa kila mwezi |
| Tawi kwa tawi | Safu moja kwa kila [idara](/accountants/divisions-and-projects/), tarehe zilezile |
| Halisi na limbikizi | Safu moja ya mwezi, na moja ya mwaka hadi sasa |

## Taarifa ya Mapato na Matumizi

Mapato ukitoa matumizi kwa kipindi fulani. Kila safu ina tarehe za `From` na `To`, jina ambalo si la lazima na idara ambayo si ya lazima.

Mpangilio wake, pamoja na jumla ndogo kama faida ghafi, hutokana na upande wa mapato na matumizi wa [jedwali lako la akaunti](/accountants/chart-of-accounts/).

Jinsi ya kuisoma:

| Mstari | Swali linalojibiwa |
|---|---|
| Mauzo ukitoa gharama ya mauzo = faida ghafi | Je, unauza kwa bei iliyo juu ya gharama ya bidhaa zenyewe? |
| Faida ghafi ukitoa gharama za uendeshaji | Je, faida hiyo ghafi inatosha kulipia gharama za kuendesha biashara? |
| `Net profit (loss)` | Kinachobaki |

`Profit and Loss Statement by Group` huonyesha undani wa kundi moja, na hufaa pale ripoti kuu inapoonyesha kundi hilo kama mstari mmoja.

## Taarifa ya Hali ya Kifedha

Rasilimali, dhima na mtaji katika tarehe fulani. Kila safu ina `Date` moja tu.

`Layout` huamua mpangilio wake:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` hujumuisha faida yote hadi tarehe ya ripoti. Hakuna mstari wa pekee wa “mapato ya mwaka huu”: kwa mchanganuo huo tumia Taarifa ya Badiliko la Mtaji.

`Balance Sheet by Group` huonyesha undani wa kundi moja.

## Taarifa ya Mtiririko wa Fedha

Hueleza kwa nini salio la benki lilibadilika katika kipindi fulani, katika sehemu tatu:

| Sehemu | Yaliyomo kwa kawaida |
|---|---|
| Shughuli za uendeshaji | Fedha kutoka kwa wateja, fedha kwa wasambazaji na wafanyakazi, kodi |
| Shughuli za uwekezaji | Kununua na kuuza vifaa na uwekezaji |
| Shughuli za ufadhili | Mikopo iliyopokelewa na kurejeshwa, michango ya wamiliki na fedha walizochukua |

Huja katika miundo miwili: `Direct method`, inayoorodhesha fedha zilizopokelewa na kulipwa, na `Indirect method`, inayoanzia kwenye faida na kuirekebisha kwa vipengele ambavyo si fedha taslimu.

Sehemu ambamo mienendo ya akaunti huangukia huwekwa kwenye akaunti yenyewe, katika sehemu ya `Cash Flow Statement`. Makundi ya taarifa hii hutengenezwa kwenye `Settings` → `Cash Flow Statement Groups`.

## Taarifa ya Badiliko la Mtaji

Kwa kila akaunti ya mtaji katika kipindi fulani: salio mwanzoni, mienendo, salio mwishoni. Kwa `Retained earnings` huonyesha faida au hasara ya kipindi kama mstari wake wa pekee. Hapa ndipo unapoona faida ya mwaka ikiwa imetengwa na ile ya miaka iliyotangulia.

## Urari na leja kuu

Chini ya `General Ledger`:

| Ripoti | Inaonyesha |
|---|---|
| `Trial Balance` | Kila akaunti pamoja na salio lake la debiti au la krediti. Jumla ya debiti ni sawa na jumla ya krediti |
| `General Ledger Summary` | Kwa kila akaunti: salio la mwanzo, debiti, krediti, salio la mwisho |
| `General Ledger Transactions` | Kila ingizo la leja, la akaunti zote au la moja |

Hizi ndizo ambazo mhasibu au mkaguzi wa hesabu atakuomba.

## Taarifa kutokana na tarakimu ulizo nazo tayari

Wakati mwingine unahitaji taarifa ya kipindi ambacho hakikuwahi kuingizwa kwenye Manager: benki inaomba taarifa ya mapato na matumizi ya mwaka jana, au unataka miaka ya nyuma iwe safu za kulinganisha. Ikiwa unazijua jumla, kwa mfano kutoka kwenye lahajedwali, huhitaji kuingiza kila muamala.

1. Unda ingizo moja la jono lenye tarehe ya siku ya mwisho ya kipindi.
2. Weka krediti kwenye kila akaunti ya mapato kwa jumla yake ya kipindi, na debiti kwenye kila akaunti ya matumizi kwa jumla yake.
3. Sawazisha ingizo hilo dhidi ya `Retained earnings`: kwa debiti ikiwa kipindi kilipata faida.
4. Unda `Profit and Loss Statement` ya kipindi hicho. Rudia kwa kila kipindi cha nyuma na uviongeze kama safu za kulinganisha.

Taarifa ya hali ya kifedha haiathiriki, kwa sababu faida ni sehemu ya `Retained earnings` hata hivyo. Tazama [Maingizo ya jono](/accountants/journal-entries/).

## Bajeti na utabiri

Chini ya `Forecasts` kwenye kichupo cha `Reports` kuna ripoti mbili. Zinafanya kazi kwa njia tofauti.

### Bajeti

Bajeti, ambayo Manager huiita “Makisio”, ni mpango wa kipindi kimoja unaoulinganisha na kile kilichotokea kweli. Huandikwa ndani ya ripoti yenyewe.

1. Bofya `Profit and Loss Statement (Actual vs Budget)`, kisha `New Report`.
2. Ingiza `From` na `To`, chagua `Accounting method`, na `Division` ikiwa bajeti ni ya idara moja.
3. Ongeza mstari kwa kila akaunti ya mapato na ya matumizi unayoipangia bajeti, pamoja na `Amount` yake ya kipindi. Ingiza mapato kama namba chanya na matumizi kama namba hasi.
4. Ukipenda, tia tiki `Exclude zero balances` na `Round decimals`. Bofya `Create`.

Ripoti huonyesha tarakimu halisi na za bajeti kando kwa kando kwa kipindi hicho. Ripoti moja hubeba bajeti moja. Kwa bajeti ya kila mwezi, unda ya kwanza, kisha tumia `Clone` kuinakili kwa kila mwezi unaofuata na ubadilishe tarehe na kiasi.

Jenga kwanza [jedwali lako la akaunti](/accountants/chart-of-accounts/): unaweza kupanga bajeti kwa akaunti zilizopo tu.

### Utabiri

Utabiri hukadiria mapato na matumizi ya siku zijazo kutokana na kiasi cha kuanzia na kiwango cha ukuaji.

1. Nenda kwenye `Settings` → `Forecasts` na ubofye `New Forecast`.
2. Ingiza `Date` ya kiasi cha kwanza cha utabiri na uchague katika `Repeat` kinajirudia mara ngapi, kuanzia `Every day` hadi `Every year`, au `Never` kwa kiasi kimoja tu.
3. Ikiwa kinajirudia, ingiza `Growth`: asilimia ambayo kila kiasi kinazidi kile kilichotangulia. Tumia tarakimu hasi kwa upungufu.
4. Ongeza mstari kwa kila akaunti pamoja na `Amount` yake ya kuanzia. Mapato ni chanya, matumizi ni hasi.
5. Nenda kwenye `Reports` → `Forecast Profit & Loss Statement` → `New Report` na uongeze safu kwa kila kipindi unachotaka kukiona. Ripoti hii huonekana ukishakuwa na utabiri.

::: example
Utabiri wenye tarehe 1 Aprili, `Every month`, `Growth` 5%, wenye mauzo ya 10,000, hutoa 10,000 mwezi Aprili, 10,500 mwezi Mei na 11,025 mwezi Juni.
:::

Mambo ya kujua:

- **Kila utabiri huhesabiwa katika kila ripoti ya utabiri.** Huwezi kuchagua ni tabiri zipi ripoti itumie. Tia tiki `Inactive` kwenye utabiri ili kuuacha nje.
- Unaweza kulitumia hilo kwa faida yako. Tengeneza utabiri mmoja wa mapato yanayokua kwa 5% na mwingine wa matumizi yanayokua kwa 2%, na ripoti itaziunganisha.
- Linganisha `Repeat` na safu unazokusudia kuzitolea ripoti. Kwa safu za kila mwezi, ingiza kiasi cha kila mwezi kinachojirudia `Every month`.

Ukisharidhika na utabiri, andika tarakimu zake kwenye ripoti ya bajeti ili kufuatilia matokeo halisi dhidi yake.

## Kushiriki taarifa na wengine

Zipe ripoti vichwa vilivyo wazi na ujumuishe kipindi. Ikiwa unatuma seti ileile kila mwezi, weka ripoti moja iliyohifadhiwa ya kila aina na uinakili kila mwezi.
