---
title: "Jinsi Manager inavyokutunzia vitabu vya hesabu"
navTitle: "Jinsi Manager inavyotunza vitabu"
description: "Unarekodi kilichotokea kama stakabadhi, malipo au ankara. Manager inakigeuza kuwa maingizo ya pande mbili. Hivi ndivyo viwili hivyo vinavyoungana."
sourceHash: "1e9c951303ec"
---
Mifumo ya zamani ya uhasibu, na vitabu vingi vya kiada, huanzia kwenye jono: unaandika ingizo, kisha unalipeleka kwenye leja. Manager inafanya kinyume. Unarekodi **kilichotokea**, ukitumia aina ya hati ambayo biashara tayari inayo, na Manager inatoa ingizo kutokana nayo.

## Unarekodi hati

| Kilichotokea | Unachoingiza ndani ya Manager | Kichupo |
|---|---|---|
| Fedha ziliingia kwenye akaunti ya benki au ya fedha taslimu | Stakabadhi | `Receipts` |
| Fedha zilitoka kwenye akaunti ya benki au ya fedha taslimu | Malipo | `Payments` |
| Ulihamisha fedha kati ya akaunti zako mwenyewe | Uhamisho kati ya akaunti | `Inter Account Transfers` |
| Ulimtoza mteja atakayelipa baadaye | Ankara ya mauzo | `Sales Invoices` |
| Msambazaji alikutoza nawe utalipa baadaye | Ankara ya manunuzi | `Purchase Invoices` |
| Ulimrudishia mteja fedha au ulipunguza anachodaiwa | Hati ya krediti | `Credit Notes` |
| Msambazaji alipunguza unachodaiwa | Hati ya debiti | `Debit Notes` |
| Mtu alilipa gharama ya biashara kutoka mfukoni mwake | Madai ya matumizi | `Expense Claims` |
| Ulikokotoa malipo ya mwajiriwa | Hati ya mshahara | `Payslips` |
| Chochote kisichoingia mahali pengine popote | Ingizo la jono | `Journal Entries` |

Kila kichupo huwashwa pale tu unapokihitaji. Biashara inayouza kwa fedha taslimu na isiyo na bidhaa ghalani inaweza kutumia `Bank and Cash Accounts`, `Receipts` na `Payments` bila kingine chochote. Tazama [Chagua vichupo vyako](/start/tabs/).

## Manager inatengeneza maingizo

Kila hati ina muundo usiobadilika. Mifano michache, kila mmoja kwa kiasi cha 100 bila kodi:

**Malipo ya pango kutoka akaunti ya benki**

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Pango | 100.00 | |
| Fedha taslimu na usawa | | 100.00 |

**Ankara ya mauzo ya huduma za ushauri**

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa | 100.00 | |
| Mapato ya ushauri | | 100.00 |

**Stakabadhi kutoka kwa mteja huyo, akilipa ankara**

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Fedha taslimu na usawa | 100.00 | |
| Wadaiwa | | 100.00 |

Kwenye hati ulichagua tu “akaunti ipi ya benki”, “mteja yupi” na “akaunti ipi ya mapato au ya matumizi”. Upande wa pili ulitokana na aina ya hati yenyewe.

Orodha kamili iko katika [Kila muamala huingiza nini](/reference/postings/).

## Leja iko sawa na wakati kila mara

Manager haihifadhi maingizo ya leja. Inayakokotoa kutoka kwenye hati zako kila inapoonyesha takwimu. Mambo matatu yenye manufaa yanatokana na hili:

- **Hakuna hatua ya “kuposti”.** Hati huathiri ripoti mara tu unapoihifadhi.
- **Kuhariri hurekebisha kila kitu.** Ukibadilisha kiasi, tarehe au akaunti kwenye ankara ya zamani, kila ripoti inaonyesha badiliko hilo. Hakuna cha kubatilisha na kuingiza upya.
- **Kufuta huiondoa kabisa.** Hati iliyofutwa haiachi alama yoyote kwenye akaunti.

Uhuru huo ndiyo sababu Manager pia ina [tarehe ya kufunga](/accountants/lock-date/): kipindi kikishakamilika, unakifunga ili mtu yeyote asikibadilishe kwa bahati mbaya.

## Ona maingizo yaliyo nyuma ya namba yoyote

Kwenye kichupo cha `Summary`, kila salio ni kiungo. Bofya takwimu iliyo kando ya `Accounts receivable` na Manager itaonyesha nani anadaiwa fedha hizo. Bofya salio la mteja nayo itaorodhesha ankara na stakabadhi zinazoliunda. Bofya takwimu iliyo kando ya akaunti ya matumizi nawe utaona kila muamala uliomo, ukiwa na safu wima za `Debit` na `Credit`.

Namba inapoonekana si sahihi, hivi ndivyo unavyogundua sababu: ibofye, na uendelee kubofya hadi ufike kwenye hati.

## Akaunti ambazo hulazimiki kuziunda kamwe

Baadhi ya akaunti hutokea zenyewe unapoanza kutumia kipengele fulani:

| Unapoongeza | Manager inaongeza akaunti |
|---|---|
| Akaunti ya benki au ya fedha taslimu | `Cash & cash equivalents` |
| Mteja | `Accounts receivable` |
| Msambazaji | `Accounts payable` |
| Bidhaa | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Mwajiriwa | `Employee clearing account` |
| Rasilimali ya kudumu | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Kasma ya kodi | `Tax payable` |

Kila moja ni mstari mmoja kwenye taarifa ya hali ya kifedha unaojumlisha masalio mengi madogo. `Accounts receivable` ni jumla ya kiasi wanachodaiwa wateja wote; kiasi cha kila mteja kiko kwenye kichupo cha `Customers`. Wahasibu huziita **akaunti za udhibiti**. Unaweza kuzibadilisha majina, na unaweza kuzigawanya, lakini huwezi kuzifuta wakati kipengele kinatumika. Zaidi katika [Akaunti za udhibiti](/accountants/control-accounts/).

Akaunti za mapato na matumizi unazibuni wewe mwenyewe. Tazama [Jedwali la akaunti](/accountants/chart-of-accounts/).

## Manager isipojua mahali pa kuweka kitu

Ukihifadhi mstari bila kuchagua akaunti, kiasi kinakwenda kwenye akaunti iitwayo `Suspense`. Inatokea kwenye kichupo cha `Summary` pale tu inapokuwa na kitu. Ichukulie kama orodha ya mambo ya kufanya: bofya salio, fungua kila muamala na uchague akaunti sahihi. Vitabu vya hesabu vilivyokamilika havina salio la `Suspense`. Tazama [Akaunti ya “Ingizo lisilojulikana”](/accountants/suspense/).
