---
title: "Maeneo, uhamishaji na ufutaji wa bidhaa"
description: "Fuatilia bidhaa zilizo mahali zaidi ya pamoja, zihamishe kati ya maeneo hayo, na urekodi bidhaa zilizopotea, kuharibika au kutumika."
sourceHash: "83c1ffe0bb75"
---
## Maeneo ya bidhaa

Ikiwa unaweka bidhaa mahali zaidi ya pamoja, kama vile ghala na duka, au maghala mawili, au gari la mizigo, Manager inaweza kufuatilia idadi iliyopo katika kila eneo.

### Andaa maeneo

Nenda `Settings` → `Inventory Locations`. Daima kuna eneo moja lililojengwa ndani, lile la chaguo-msingi, ambalo unaweza kulibadilisha jina. Bofya `New Inventory Location` kuongeza mengine. Kila moja lina `Name` na `Code` isiyo ya lazima.

Unapoongeza maeneo yako ya kwanza, kila kitu ambacho tayari unacho kipo katika eneo la chaguo-msingi. Hesabu kilichopo wapi, kisha kihamishe kwa [uhamishaji wa bidhaa](#inventory-transfers).

Unapoacha kutumia eneo, lihariri na uweke tiki kwenye `Inactive`. Linatoweka kwenye orodha na historia yake inabaki.

### Yatumie

Mara unapokuwa na eneo zaidi ya moja, nyaraka zinazohamisha bidhaa kihalisi huuliza ni wapi:

| Hati | Sehemu |
|---|---|
| Stakabadhi ya kupokelea mizigo | `To` |
| Uthibitisho wa kufikisha bidhaa | `From` |
| Ankara ya mauzo yenye `Also acts as delivery note` | `Inventory Location` |
| Ankara ya manunuzi yenye `Also acts as goods receipt` | `Inventory Location` |
| Stakabadhi, malipo au madai ya matumizi yenye bidhaa ya ghalani | `Inventory Location` |
| Ufutaji wa bidhaa, agizo la uzalishaji | `Inventory Location` |

Ukiiacha tupu, eneo la chaguo-msingi hutumika.

### Ona idadi kwa kila eneo

- Bofya `Qty on hand` ya bidhaa kwenye kichupo cha `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Maeneo yanahusu `Qty on hand` pekee. Umiliki na gharama hufuatiliwa kwa bidhaa kwa ujumla wake: wastani wa gharama ni uleule popote bidhaa ilipo.

## Uhamishaji wa bidhaa

Uhamishaji huhamisha bidhaa kutoka eneo moja kwenda jingine. Haubadilishi kiasi unachomiliki wala thamani yake, na haugusi akaunti zako.

Washa `Inventory Transfers` kwa kutumia `Customize`. Bofya `New Inventory Transfer`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Lini bidhaa zilihamishwa |
| `Reference` | Si lazima |
| `From` | Eneo zilikotoka |
| `To` | Eneo zilikokwenda |
| Mistari | `Item`, `Qty` |

`Qty on hand` hupungua katika eneo moja na huongezeka katika jingine. Jumla haibadiliki.

Uhamishaji huhamisha chochote kilichopo kihalisi, iwe bado unakimiliki au tayari umemtoza mteja kwa ankara.

## Ufutaji wa bidhaa

Ufutaji huondoa bidhaa ambazo hazipo tena kwa sababu nyingine isiyo mauzo. Kwenye skrini Manager huziita “Bidhaa zilizoharibika”:

- bidhaa zilizoharibika, zilizopitwa na muda wa matumizi au zilizoibwa,
- upungufu uliogunduliwa wakati wa kuhesabu bidhaa,
- bidhaa zilizotumiwa na biashara yenyewe, au zilizotolewa bure kama sampuli.

Washa `Inventory Write-offs`. Bofya `New Write-off`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Lini hasara ilitokea au iligunduliwa |
| `Reference` | Si lazima |
| `Inventory Location` | Bidhaa zilikuwa wapi |
| `Description` | Kwa nini |
| Mistari | `Inventory Item`, `Qty` |
| `Account` | Akaunti ya matumizi inayobeba gharama. Iache kwenye ile ya chaguo-msingi kwa hasara za kawaida |
| `Tax Code` | Ikiwa sheria zako za kodi zinataka kodi kwenye bidhaa zilizochukuliwa kwa matumizi binafsi |
| `Project`, `Division` | Ikiwa unavitumia |

### Unafanya nini

`Qty on hand` na `Qty owned` hupungua. Gharama ya bidhaa, kwa gharama yake ya kizio katika tarehe hiyo, hutoka kwenye `Inventory on hand`.

Kufuta vizio 3 vyenye gharama ya kizio ya 6.00:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Bidhaa zilizoharibika | 18.00 | |
| Bidhaa ghalani | | 18.00 |

### Kuchagua akaunti nyingine

| Hali | Akaunti |
|---|---|
| Sampuli zilizotolewa bure | Akaunti ya matumizi ya masoko |
| Bidhaa zilizotumika ofisini | Akaunti ya matumizi inayohusika |
| Bidhaa zilizogeuzwa kuwa vifaa vya biashara | `Fixed assets, at cost`, kisha rasilimali husika |
| Bidhaa zilizochukuliwa na mmiliki | `Capital Accounts` → mmiliki, kama fedha zilizochukuliwa |

## Bidhaa unazozikuta: kuziingiza kwenye vitabu

Wakati mwingine una zaidi ya kile rekodi zako zinachosema: hesabu inakuta vizio vya ziada, msambazaji alileta zaidi ya alivyotoza kwa ankara, au bidhaa ulizozifuta zinapatikana tena. Hakuna kichupo cha kuingiza bidhaa za ziada. Tumia ingizo la jono.

1. `Journal Entries` → `New Journal Entry`.
2. Weka tiki kwenye `Column` → `Item` na `Column` → `Qty`.
3. Kwenye mstari wa kwanza chagua bidhaa ya ghalani. Akaunti inakuwa `Inventory on hand`. Ingiza `Qty` iliyokutwa na, kwenye `Debit`, thamani ya vizio hivyo.
4. Kwenye mstari wa pili, weka kiasi kilekile upande wa krediti wa akaunti unayoitumia kwa marekebisho ya bidhaa. Akaunti ambayo ufutaji wako huenda ndiyo chaguo la kawaida, ili faida na hasara za kuhesabu bidhaa zifidiane mahali pamoja.

Manager haikukokotolei thamani. Unaichagua wewe:

| Hali | Thamani ya kutumia |
|---|---|
| Vizio vya ziada vilivyokutwa wakati wa kuhesabu | Idadi × `Average cost` ya sasa ya bidhaa. Wastani unabaki uleule |
| Bidhaa zilizofutwa awali ambazo zimepatikana | Kiasi cha ufutaji wa awali, ili ugeuzwe kikamilifu |
| Bidhaa ambayo haijanunuliwa kwa muda mrefu | Idadi × bei ya sasa ya msambazaji, ikiwa kanuni zako za uhasibu zinaruhusu |

Kuingiza taa 2 kwa wastani wa gharama wa 196.06:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Bidhaa ghalani (Taa ya mezani, Idadi 2) | 392.12 | |
| Bidhaa zilizoharibika | | 392.12 |

Ingizo moja la jono linaweza kuingiza bidhaa kadhaa: ongeza mstari wa debiti kwa kila moja na mstari mmoja wa krediti kwa jumla.

## Kuhesabu bidhaa

Hesabu bidhaa zako mara kwa mara: angalau mwishoni mwa mwaka.

1. Ongeza safu ya `Qty on hand` kwenye orodha ya `Inventory Items`, na ubofye `Copy to clipboard` ili kuibandika kwenye lahajedwali kama karatasi ya kuhesabia.
2. Hesabu.
3. Kwa kila bidhaa ambayo hesabu ni **ndogo** kuliko tarakimu ya Manager, ingiza ufutaji wa tofauti hiyo.
4. Kwa kila bidhaa ambayo hesabu ni **kubwa**, tafuta kwanza sababu. Kwa kawaida ununuzi au stakabadhi ya kupokelea mizigo haikuingizwa, au mauzo yaliingizwa mara mbili. Rekebisha hilo. Usipopata sababu, ingiza ziada hiyo kwenye vitabu. Tazama [Bidhaa unazozikuta: kuziingiza kwenye vitabu](#stock-you-find-writing-on).
5. Endesha `Inventory Cost Correction`.

Ili kuingiza mistari mingi ya ufutaji kwa mara moja, tumia `Batch Create`. Tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).
