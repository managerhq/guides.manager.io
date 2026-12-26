---
title: "Ingiza taarifa za benki"
description: "Pakua faili la taarifa kutoka benki yako, liingize, na ugeuze mistari yake kuwa stakabadhi na malipo yaliyoainishwa."
sourceHash: "620e975c6a2b"
---
Badala ya kuandika kila stakabadhi na malipo, unaweza kupakua faili kutoka benki yako na kuiacha Manager izitengeneze. Kisha unaiambia Manager kila moja ilikuwa ya nini.

## 1. Pakua faili kutoka benki yako

Katika huduma yako ya benki mtandaoni, tafuta “hamisha” au “pakua miamala”. Chagua mojawapo ya miundo hii ikiwa inapatikana:

| Muundo | Kiendelezi cha faili | Maelezo |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Wa kuaminika |
| QIF | `.qif` | Wa kuaminika |
| MT940 | `.sta`, `.swi`, `.940` | Wa kuaminika |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Wa kuaminika |
| IIF | `.iif` | Wa kuaminika |
| CSV | `.csv` | Hufanya kazi ikiwa faili lina mstari wa vichwa vya safu. Angalia hapa chini |

Taarifa za benki za PDF haziwezi kuingizwa.

### Ukitumia CSV

Faili la CSV ni jedwali la kawaida tu, na kila benki hulipanga kwa namna yake. Manager inahitaji:

- Mstari wa kwanza wenye vichwa vya safu.
- Safu ya tarehe, yenye kichwa kama ``Date`` au ``Transaction Date``.
- Safu ya kiasi, yenye kichwa kama ``Amount``. Au safu mbili, ``Debit`` na ``Credit``.
- Ukipenda, ``Description``, ``Payee`` na ``Reference``.

Ikiwa faili la benki yako lina vichwa tofauti, lifungue katika programu ya lahajedwali, badilisha majina ya vichwa, kisha lihifadhi tena kama CSV.

Faili la CSV halisemi kama 03/04 ni tarehe 3 Aprili au tarehe 4 Machi. Manager hulitambua hilo kwa kuangalia tarehe zote zilizomo kwenye faili. Faili linalohusu siku kumi na mbili za kwanza za mwezi tu haliipi chochote cha kutegemea, kwa hiyo kagua tarehe baada ya kuingiza faili la namna hiyo. Tumia CSV tu ikiwa benki yako haitoi muundo mwingine wowote kati ya hiyo.

## 2. Ingiza

1. Fungua `Bank and Cash Accounts`.
2. Bofya `Import bank statement`.
3. Chagua akaunti ya benki na faili. Bofya `Next`.
4. Manager huonyesha muhtasari: salio la kabla na la baada, miamala mingapi itaingizwa, na mingapi imeitambua kuwa tayari ilishaingizwa.
5. Bofya `Import`.

Unaweza pia kuanzia ndani ya akaunti: bofya `Cleared balance` yake, kisha `Import bank statement`. Hapo akaunti inakuwa tayari imechaguliwa.

Fedha zinazoingia huwa stakabadhi. Fedha zinazotoka huwa malipo. Kila moja hutengenezwa bila akaunti, kwa hiyo inakuwa **haijaainishwa**.

Kila moja hubeba tarehe, maelezo na rejea kutoka kwenye taarifa ya benki, na huhesabiwa kuwa imepitishwa na benki katika tarehe yake yenyewe. Nani alilipa, au nani alilipwa, huachwa tupu, kwa sababu taarifa ya benki haisemi kama jina ni la mteja, la msambazaji au si la yeyote kati yao. Jaza `Paid by` au `Payee` kwa kanuni ya benki, au kwa kuhariri muamala.

### Taarifa zinazopishana hazina madhara

Ikiwa mstari ulio kwenye faili una tarehe na kiasi sawa na muamala uliopitishwa ambao tayari umo kwenye akaunti hiyo ya benki, Manager huuchukulia kuwa ulishaingizwa na kuuruka. Kwa hiyo unaweza kupakua “siku 30 zilizopita” kila wiki bila kutengeneza nakala rudufu.

Kipimo hicho hicho kinaweza, kwa nadra, kuruka mstari ambao si nakala rudufu. Ikiwa miamala miwili tofauti yenye kiasi sawa ilipitishwa siku moja na ulikuwa umeshaandika mmoja wao kwa mkono, Manager haiwezi kujua mistari ya faili ni upi kati ya hiyo miwili. Kagua idadi ya miamala iliyotambuliwa kuwa tayari ilishaingizwa kabla ya kubofya `Import`, na baadaye linganisha `Cleared balance` na taarifa ya benki.

### Tarehe ya kufunga

Mistari yenye tarehe iliyo sawa na [tarehe ya kufunga](/accountants/lock-date/) au kabla yake hurukwa.

## 3. Ainisha

Baada ya kuingiza, kichupo cha `Bank and Cash Accounts` huonyesha idadi chini ya `Uncategorized Receipts` na `Uncategorized Payments`. Hadi utakapoishughulikia, viasi vyake hukaa kwenye akaunti ya `Suspense`.

Bofya idadi. Manager huorodhesha miamala isiyoainishwa ya akaunti hiyo.

Kwa kila mstari kuna uwezekano wa aina tatu:

| Hali | Cha kufanya |
|---|---|
| Kanuni ya benki inalingana | Manager huonyesha akaunti ambayo kanuni inapendekeza. Weka tiki kwenye mstari |
| Hakuna kanuni inayolingana, na muamala wa aina hii utatokea tena | Tengeneza kanuni kutoka kwenye mstari huo. Hujazwa maelezo ya mstari kwa ajili yako. Tazama [Kanuni za benki](/banking/bank-rules/) |
| Muamala wa mara moja tu | Fungua muamala kwa `Edit` na uchague akaunti |

Ukishaweka tiki kwenye mistari ambayo mapendekezo yake ni sahihi, bofya `Batch Update`. Manager huweka akaunti zilizopendekezwa kwenye yote kwa mara moja.

Rudia kwa malipo.

## 4. Shughulikia mistari maalum

Baadhi ya mistari si mapato au matumizi ya kawaida.

| Mstari kwenye taarifa | Jinsi ya kuuainisha |
|---|---|
| Mteja analipa ankara | `Accounts receivable` → mteja. Acha ankara ichaguliwe kiotomatiki, au ichague mwenyewe |
| Wewe unalipa ankara ya msambazaji | `Accounts payable` → msambazaji |
| Uhamisho kwenda au kutoka akaunti yako nyingine | `Inter Account Transfers`. Tazama [Uhamisho wa fedha kati ya akaunti](/banking/transfers/) |
| Mishahara iliyolipwa | `Employee clearing account` → mwajiriwa |
| Fedha alizochukua au alizochangia mmiliki | `Capital Accounts` → mmiliki |
| Fedha zilizowekwa mara moja kwa ajili ya ankara kadhaa | Hariri stakabadhi na uongeze mstari mmoja kwa kila ankara |

::: warning Usirekodi mara mbili
Ikiwa tayari uliandika stakabadhi kwa mkono kwa malipo ya mteja, kisha malipo hayo hayo yakafika kwenye taarifa iliyoingizwa yakiwa na tarehe tofauti, utakuwa nayo mara mbili. Kwa akaunti fulani, ama andika malipo kwa mkono ama tegemea taarifa zinazoingizwa. Ukifanya yote mawili, hakikisha tarehe ya kupitishwa na kiasi cha yale uliyoandika kwa mkono vinalingana na taarifa ya benki, ili Manager iutambue mstari kuwa ulishaingizwa.
:::

::: tip Kuingiza kunakuokolea kuandika, si kukagua
Pitia kilichoingizwa na jinsi kilivyoainishwa. Kanuni inaweza kulingana na muamala ambao hukuufikiria ulipoiandika.
:::

## 5. Kagua salio

Baada ya kuainisha, linganisha `Cleared balance` ya akaunti na salio la mwisho lililo kwenye taarifa yako ya benki. Yanapaswa kuwa sawa. Kisha lirekodi rasmi kwa [malinganisho ya benki](/banking/reconciliation/).

## Tendua uingizaji

Ikiwa uliingiza faili lisilo sahihi, au kwenye akaunti isiyo sahihi, fungua `History` upande wa juu kulia wa biashara na utendue uingizaji kutoka hapo. Au tumia `Batch Delete` kwenye vichupo vya `Receipts` na `Payments` kuondoa miamala iliyotengenezwa na uingizaji huo.
