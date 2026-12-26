---
title: "Maingizo ya jono"
description: "Wakati wa kutumia ingizo la jono, wakati wa kutolitumia, jinsi ya kujaza fomu, na marekebisho ya kawaida pamoja na mifano iliyofanyiwa kazi."
sourceHash: "f523927e0799"
---
Ingizo la jono ndilo mahali pekee katika Manager ambapo unaandika debiti na krediti mwenyewe. Ni kwa ajili ya marekebisho ambayo hakuna hati nyingine inayoyashughulikia. Kwenye skrini, Manager huiita debiti “Deni” na krediti “Mtoe”.

## Wakati wa kulitumia, na wakati wa kutolitumia

Tumia kichupo kilichoundwa kwa kazi husika kila kinapokuwepo. Kinakupa namba, hali, taarifa na ripoti ambazo ingizo la jono halikupi.

| Usitumie ingizo la jono kwa | Tumia badala yake |
|---|---|
| Fedha zilizopokelewa au kulipwa | `Receipts`, `Payments` |
| Kuhamisha fedha kati ya akaunti zako | `Inter Account Transfers` |
| Mauzo na manunuzi ya mkopo | `Sales Invoices`, `Purchase Invoices` |
| Mishahara | `Payslips` |
| Uchakavu | `Depreciation Entries` |
| Hasara za bidhaa ghalani | `Inventory Write-offs` |
| Masalio ya mwanzo | `Settings` → `Starting Balances` |

Tumia ingizo la jono kwa:

- Matumizi yaliyolimbikizwa na malipo ya mapema mwishoni mwa kipindi
- Kusahihisha kiasi kilichowekwa kwenye akaunti isiyo sahihi, pale usipoweza kuhariri hati ya awali
- Kugawa faida kwenye akaunti za mtaji za wabia
- Kutangaza gawio
- Kurekodi riba iliyoongezwa kwenye mkopo
- Kufuta deni baya
- Kuhamisha viasi kati ya akaunti za taarifa ya hali ya kifedha

## Jaza fomu

Fungua `Journal Entries` na ubofye `New Journal Entry`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Tarehe ambayo marekebisho yanaihusu |
| `Reference` | Namba. Weka tiki kwenye `Automatic reference` ili Manager ikuwekee namba za maingizo |
| `Narration` | Kwa nini ingizo linafanywa. Liandike kwa ajili ya mtu atakayelisoma baada ya miaka miwili |
| `Currency` | Ikiwa tu ingizo ni la fedha ya kigeni |

Kila mstari una:

| Safu wima | Cha kuingiza |
|---|---|
| `Account` | Akaunti. Akaunti za udhibiti huuliza mteja, msambazaji, mwajiriwa, rasilimali na kadhalika |
| `Description` | Maelezo ya hiari ya mstari |
| `Debit` au `Credit` | Kiasi, upande mmoja tu |
| `Tax Code` | Ikiwa tu mstari unapaswa kuonekana kwenye ripoti za kodi. Tazama [Mistari yenye kasma ya kodi](#lines-with-a-tax-code) |
| `Project`, `Division` | Ikiwa unazitumia na akaunti inaziruhusu |

Bofya `Add line` kupata mistari zaidi. Ingizo linahitaji angalau miwili.

**Debiti lazima zilingane na krediti.** Manager huonesha tofauti kama `Out of balance` unapoendelea kufanya kazi. Kwenye orodha, safu wima ya `Status` huonesha `Balanced` au `Unbalanced`. Tofauti yoyote katika ingizo lisilolingana huingizwa kwenye `Suspense` ili vitabu kwa ujumla viendelee kulingana.

Machaguo yaliyo chini ya mistari:

- `Column` → `Item`, `Description`, `Qty`: safu wima za ziada, kwa maingizo yanayosogeza bidhaa, kama vile [kuongeza bidhaa unazozikuta ghalani](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: kama mistari yenye kasma ya kodi inahesabiwa kuwa mauzo au manunuzi kwenye ripoti za kodi.
- `Cash transaction for cash flow statement purposes`: weka tiki ikiwa ingizo linawakilisha mzunguko wa fedha taslimu.

### Mistari yenye kasma ya kodi

Kwenye ingizo la jono, kiasi chenye kasma ya kodi daima ni kiasi **kikijumuisha** kodi. Manager hukigawa: sehemu isiyo na kodi huenda kwenye akaunti iliyo kwenye mstari, na sehemu ya kodi huenda kwenye akaunti ya kodi, upande uleule. Mistari isiyo na kasma ya kodi huingizwa kwa kiasi kizima.

Mstari wowote unapokuwa na kasma ya kodi, `For tax purposes, this is` hutokea. Chagua `sale or sale adjustment` au `purchase or purchase adjustment` ili kodi iangukie upande sahihi wa ripoti zako za kodi.

::: example Kuhamishia matumizi yenye kodi kwenye rasilimali ya kudumu
Chanja ya lori jipya iligharimu 100.00 ikijumuisha kodi ya 10%, na ilirekodiwa kama matumizi ya magari huku kodi ikidaiwa. Mhasibu wako anaamua kwamba 100.00 nzima, pamoja na kodi, inastahili kuwa ndani ya gharama ya lori, na kodi haiwezi kudaiwa.

| Akaunti | Kasma ya kodi | Debiti | Krediti |
|---|---|--:|--:|
| Rasilimali thabiti, kwa gharama → lori | | 100.00 | |
| Gharama za magari | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Gharama ya lori hupanda kwa 100.00. Matumizi hupungua kwa 90.91, ambacho ndicho kiasi kilichoingizwa humo mwanzoni, na kodi ya 9.09 iliyodaiwa hugeuzwa.
:::

## Mifano iliyofanyiwa kazi

Viasi ni mifano. Majina ya akaunti yasiyo ya zile za ndani ya mfumo wa Manager ni akaunti ambazo ungezitengeneza mwenyewe.

### Limbikiza matumizi

Umeme uliotumika Desemba, 400, utatozwa Januari.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Umeme | 400.00 | |
| Matumizi yaliyolimbikizwa | | 400.00 |

Tarehe ni 31 Desemba. Bili inapofika Januari, ingiza ankara ya manunuzi dhidi ya “Matumizi yaliyolimbikizwa” badala ya `Electricity`.

### Rekodi malipo ya mapema

Tarehe 1 Oktoba ulilipa 1,200 kwa bima ya mwaka mmoja na ukarekodi malipo dhidi ya “Matumizi yaliyolipwa mapema”. Kufikia 31 Desemba, miezi mitatu imekwisha tumika.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Bima | 300.00 | |
| Matumizi yaliyolipwa mapema | | 300.00 |

### Futa deni baya

Mteja hatalipa kamwe ankara 1042 ya 950.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Madeni mabaya | 950.00 | |
| Wadaiwa → mteja → ankara 1042 | | 950.00 |

Baada ya hapo ankara huonekana kuwa imelipwa. Mapato hubaki pale yaliporekodiwa mwanzoni, kwa hiyo tarakimu zako za mauzo bado huonesha mauzo hayo, na matumizi yaliyo kwenye “Madeni mabaya” huyafuta.

Kufuta deni ni kwa fedha usizoweza kuzikusanya. Bidhaa zilizorudishwa, punguzo la bei na marejesho ya fedha ya dhamana ni [hati za krediti](/sales/credit-notes/), si madeni mabaya.

**Ikiwa ankara ilikuwa na kodi**, ingizo hutegemea kanuni zako za kodi. Muulize mhasibu wako ni ipi inayotumika. Chukua ankara ya 350.00 pamoja na kodi ya 10%, jumla 385.00.

*Kodi bado inapaswa kulipwa ingawa hukulipwa kamwe.* Futa 385.00 nzima bila kasma ya kodi. Kodi ya 35.00 huwa sehemu ya hasara yako.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Madeni mabaya | 385.00 | |
| Wadaiwa → mteja → ankara | | 385.00 |

*Kodi inaweza kudaiwa irudishwe.* Weka viasi vilevile, weka kasma ya kodi ya ankara kwenye mstari wa “Madeni mabaya” na uweke `For tax purposes, this is` iwe `sale or sale adjustment`. Manager huingiza 350.00 kwenye “Madeni mabaya” na kupunguza 35.00 kwenye `Tax payable`.

| Akaunti | Kasma ya kodi | Debiti | Krediti |
|---|---|--:|--:|
| Madeni mabaya | 10% | 385.00 | |
| Wadaiwa → mteja → ankara | | | 385.00 |

**Ikiwa mteja atalipa hatimaye**, usilifute ingizo la kufuta deni. Fanya ingizo lililo kinyume siku utakapojua: debiti `Accounts receivable` kwa mteja na ankara husika, krediti “Madeni mabaya”, kwa kasma ileile ya kodi ikiwa uliitumia. Ankara inakuwa haijalipwa tena, na unarekodi stakabadhi dhidi yake kwa njia ya kawaida.

### Fidia anachodaiwa mteja na wewe kwa unachodaiwa naye

Biashara fulani ni mteja wako na pia msambazaji wako. Wanadaiwa na wewe 1,000 kwenye ankara ya mauzo, nawe unadaiwa nao 200 kwenye ankara ya manunuzi. Mnakubaliana kufidia moja kwa nyingine.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadai → msambazaji → ankara ya manunuzi | 200.00 | |
| Wadaiwa → mteja → ankara ya mauzo | | 200.00 |

Kiasi ni kile kidogo kati ya masalio hayo mawili. Ankara ya manunuzi huonekana kuwa imelipwa, na ankara ya mauzo hubakiwa na 800 za kukusanya.

Ikiwa ankara kadhaa zinahusika, acha `Invoice` ikiwa `Automatic` kwenye mistari yote miwili. Manager hutumia kiasi hicho kwanza kwa ankara zenye tarehe za mapema zaidi za kulipwa.

Ingizo la jono ni kumbukumbu ya ndani isiyo na cha kumtumia mhusika mwingine, kwa hiyo kubalianeni kuhusu fidia hiyo kwa maandishi. Ikiwa ungependa mbadilishane hati, watolee [hati ya krediti](/sales/credit-notes/) kama mteja na uingize [hati ya debiti](/purchases/debit-notes/) kwa ajili yao kama msambazaji, kila moja kwa kiasi kinachofidiwa.

### Ongeza riba kwenye mkopo

Benki imeongeza riba ya 85 kwenye salio la mkopo wako.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Gharama ya riba | 85.00 | |
| Mkopo wa benki | | 85.00 |

### Gawa faida kati ya wabia

Faida ya 60,000 ya mwaka inagawanywa sawa kati ya wabia wawili.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Limbikizo la ziada | 60,000.00 | |
| Akaunti za Mtaji → Mbia A → Gawiwo la Faida | | 30,000.00 |
| Akaunti za Mtaji → Mbia B → Gawiwo la Faida | | 30,000.00 |

Tazama [Akaunti za mtaji](/assets/capital-accounts/).

### Tangaza gawio

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Limbikizo la ziada | 10,000.00 | |
| Gawio la kulipa | | 10,000.00 |

Kulilipa baadaye ni malipo dhidi ya “Gawio la kulipa”.

## Maingizo ya jono yanayojirudia

Kwa ingizo unalolifanya kila mwezi, kama kuachilia malipo ya mapema, weka ingizo la jono linalojirudia chini ya `Settings` → `Recurring Transactions`. Tazama [Miamala inayojirudia](/customize/recurring-transactions/).

## Kugeuza ingizo

Manager haina kitufe cha “kugeuza”. Ili kugeuza limbikizo katika kipindi kijacho, fungua ingizo kwa `View`, bofya `Clone`, badilisha tarehe, na ubadilishane viasi vya debiti na krediti.
