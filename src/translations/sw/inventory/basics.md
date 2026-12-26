---
title: "Misingi ya bidhaa ghalani"
description: "Bidhaa ya ghalani ni nini, jinsi ya kuiunda, na kinachotokea unapoinunua na kuiuza."
sourceHash: "8b1343ea0c40"
---
Bidhaa ya ghalani ni kitu halisi unachokinunua au kukitengeneza, kukihifadhi na kukiuza. Manager hufuatilia mambo mawili kuihusu: **una ngapi**, na **zilikugharimu kiasi gani**.

Tumia bidhaa za ghalani unapohitaji kujua idadi au faida ya kila bidhaa. Ikiwa unauza huduma pekee, au unanunua bidhaa na kuzitumia papo hapo, huzihitaji. Kwa huduma na ada unazozitoza kwa ankara mara kwa mara, tumia vitu visivyo bidhaa za ghalani: tazama [Ankara za mauzo](/sales/sales-invoices/).

## Wazo zima katika aya moja

Kununua bidhaa si matumizi. Unabadilisha fedha kwa bidhaa, na bidhaa hizo hukaa kwenye taarifa yako ya hali ya kifedha katika akaunti ya `Inventory on hand`. Unapouza bidhaa, mambo mawili hutokea: bei ya mauzo ni mapato (`Inventory - sales`), na gharama ya bidhaa hiyo huhama kutoka `Inventory on hand` kwenda kwenye matumizi (`Inventory - cost`). Tofauti yake ni faida ghafi yako kwenye mauzo hayo.

## Unda bidhaa

Washa kichupo cha `Inventory Items` kwa kutumia `Customize`. Kifungue kisha bofya `New Inventory Item`.

| Sehemu | Inafanya nini |
|---|---|
| `Item code` | Si lazima. Msimbo wa bidhaa au SKU. Huonyeshwa kama “msimbo - jina”. Usitumie namba za mfululizo za utambulisho: kila kizio kingekuwa bidhaa tofauti |
| `Item name` | Jina la bidhaa kwenye nyaraka |
| `Unit Name` | Si lazima: kimoja, boksi, kg, mita. Huchapishwa baada ya idadi. Bidhaa ina kizio kimoja tu, kwa hiyo inunue, iuze na ihesabu kwa kizio hicho |
| `Valuation method` | Lebo inayoonyesha njia unayoitumia. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/) kuona jinsi Manager inavyokokotoa gharama |
| `Division` | Ikiwa unatumia idara |
| `Control account` | Ikiwa umeunda akaunti zako maalum za udhibiti kwa ajili ya bidhaa |
| `Reorder point` | Weka tiki ili kuweka `Qty desired`: kiwango unachotaka kukidumisha. Kisha Manager hukuambia uagize ngapi |
| `Custom income account` | Weka tiki ili mauzo ya bidhaa hii yaende kwenye akaunti nyingine badala ya `Inventory - sales` |
| `Custom expense account` | Weka tiki ili gharama yake ya mauzo iende kwenye akaunti nyingine badala ya `Inventory - cost` |
| `Autofill` → `Line description` | Maandishi yanayowekwa kwenye mstari bidhaa inapochaguliwa |
| `Autofill` → `Purchases` → `Unit price` | Bei yako ya kawaida ya kununulia |
| `Autofill` → `Sales` → `Unit price` | Bei yako ya kawaida ya kuuzia |
| `Autofill` → `Tax Code` | Kasma ya kodi inayowekwa kwenye mstari |
| `Hide item name on printed documents` | Huchapisha msimbo pekee |
| `Inactive` | Huficha bidhaa usiyoiuza tena |

Ukibadilisha baadaye bei au maandishi ya kujaza otomatiki ya bidhaa, mabadiliko hayo yanahusu nyaraka mpya tu. Nyaraka ulizokwisha kuziingiza hubaki na tarakimu zake.

Bidhaa mpya haina idadi yoyote. Kwa bidhaa ambazo tayari unazo, ingiza salio la mwanzo: tazama [Masalio ya mwanzo](/accountants/starting-balances/).

Unapoongeza bidhaa yako ya kwanza, akaunti nne hutokea kwenye orodha yako ya akaunti:

| Akaunti | Aina | Inabeba |
|---|---|---|
| `Inventory on hand` | Rasilimali | Gharama ya bidhaa unazozimiliki |
| `Inventory - sales` | Mapato | Mauzo ya bidhaa za ghalani |
| `Inventory - cost` | Matumizi | Gharama ya bidhaa ulizoziuza |
| `Negative inventory clearing` | Rasilimali | Kwa kawaida huwa tupu. Tazama [Matatizo ya bidhaa ghalani](/inventory/troubleshooting/) |

## Nunua bidhaa

Chagua bidhaa kwenye mstari wa ankara ya manunuzi (au wa malipo, ikiwa unalipa papo hapo). Ingiza idadi na bei uliyolipa.

Ununuzi wa vizio 10 kwa 5.00 kila kimoja:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Bidhaa ghalani | 50.00 | |
| Wadai | | 50.00 |

Bado hakuna matumizi.

## Uza bidhaa

Chagua bidhaa kwenye mstari wa ankara ya mauzo (au wa stakabadhi, kwa mauzo ya fedha taslimu). Ingiza idadi na bei ya kuuzia.

Mauzo ya vizio 4 kwa 12.00 kila kimoja, ambavyo viligharimu 5.00 kila kimoja:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa | 48.00 | |
| Mauzo ya bidhaa | | 48.00 |
| Gharama ya bidhaa | 20.00 | |
| Bidhaa ghalani | | 20.00 |

Faida ghafi: 28.00. Mistari miwili ya mwisho huiandiki kamwe. Manager huiongeza yenyewe, ikitumia gharama ya kizio ya bidhaa hiyo katika tarehe ya mauzo.

::: warning Mambo mawili ambayo lazima uyafanye ili haya yafanye kazi
**1. Iambie Manager bidhaa zinapofika na kuondoka kihalisi.** Ankara hubadilisha nani anamiliki bidhaa. Haiziweki wala kuziondoa kwenye rafu yako isipokuwa ukiweka tiki kwenye `Also acts as goods receipt` (ankara za manunuzi) au `Also acts as delivery note` (ankara za mauzo), au ukiingiza kando stakabadhi za kupokelea mizigo na uthibitisho wa kufikisha bidhaa. Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

**2. Hakikisha gharama za kizio zinaendana na wakati.** Gharama ya mauzo hutokana na gharama ya kizio ya bidhaa, na gharama za kizio husasishwa unapoendesha `Inventory Cost Correction`. Bidhaa isipokuwa na gharama ya kizio, mauzo yake hurekodiwa kwa gharama ya sifuri. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).
:::

## Marejesho na mabadilishano

Bidhaa zinazorudishwa na mteja uliyemtoza kwa ankara hurekodiwa kwa [hati ya krediti](/sales/credit-notes/). Bidhaa unazomrudishia msambazaji aliyekutoza kwa ankara hurekodiwa kwa [hati ya debiti](/purchases/debit-notes/).

Pale ambapo hakuna ankara, kwa sababu bidhaa zililipiwa papo hapo, unaweza kurekodi mabadilishano katika hati moja. Ipe kila bidhaa mstari wake, na uingize idadi **hasi** kwa bidhaa inayorudishwa.

| Nani | Hati | Idadi chanya | Idadi hasi |
|---|---|---|---|
| Mteja anabadilisha bidhaa | Stakabadhi | Bidhaa anayoichukua mteja | Bidhaa anayoirudisha mteja |
| Unabadilishana bidhaa na msambazaji | Malipo | Bidhaa unayoipata | Bidhaa unayoirudisha |

Kwa bidhaa inayorudishwa, tumia bei na kasma ya kodi zilezile za mauzo au ununuzi wa awali. Jumla ni tofauti ya bei. Jumla hasi inamaanisha fedha zinakwenda upande wa pili: kwenye stakabadhi, unamrudishia mteja fedha.

::: example
Mteja aliyelipa 195 taslimu kwa taa anairudisha na badala yake anachukua seti ya taa yenye bei ya 87. Ingiza stakabadhi yenye mistari miwili: seti ya taa, idadi 1, bei 87, na taa, idadi −1, bei 195. Jumla ni −108, kiasi unachomrudishia. Taa zinaongezeka kwa moja na seti za taa zinapungua kwa moja.
:::

Tumia stakabadhi kwa mteja na malipo kwa msambazaji, si kinyume chake. Stakabadhi huichukulia mistari yake kuwa mauzo, kwa hiyo bidhaa inayorudishwa hugeuza mapato na gharama ya mauzo. Malipo huichukulia mistari yake kuwa manunuzi, kwa hiyo bidhaa inayorudishwa hutoka kwenye `Inventory on hand` kwa bei unayoiingiza.

## Soma kichupo cha Bidhaa ghalani

Orodha huanza na safu hizi:

| Safu | Maana |
|---|---|
| `Item name` | |
| `Qty owned` | Unamiliki ngapi |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Kiasi ambacho bidhaa unazozimiliki zilikugharimu. Jumla ya safu hii ndiyo `Inventory on hand` yako |

Kuna safu nyingine nyingi za idadi. Ziongeze kwa `Edit columns`. Zote zimeelezwa katika [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

Bofya tarakimu yoyote kuona miamala iliyoizaa.

## Mpangilio rahisi unaofanya kazi

Kwa duka dogo au mfanyabiashara asiyehitaji uthibitisho wa kufikisha bidhaa wala stakabadhi za kupokelea mizigo:

1. Washa `Inventory Items`, `Suppliers`, `Purchase Invoices`, pamoja na `Customers` na `Sales Invoices` ikiwa unauza kwa mkopo.
2. Katika `Form Defaults` za ankara za manunuzi weka tiki kwenye `Also acts as goods receipt`. Katika `Form Defaults` za ankara za mauzo weka tiki kwenye `Also acts as delivery note`.
3. Unda bidhaa zako pamoja na bei za kuuzia.
4. Ingiza manunuzi na mauzo kadiri yanavyotokea.
5. Mara moja kwa mwezi, au kabla ya kuangalia faida, endesha `Inventory Cost Correction`.
6. Hesabu bidhaa zako mara kwa mara, na ufute tofauti. Tazama [Maeneo, uhamishaji na ufutaji wa bidhaa](/inventory/locations-and-write-offs/).

## Ripoti

| Ripoti | Inaonyesha |
|---|---|
| `Inventory Value Summary` | Kwa kila bidhaa katika kipindi: thamani ya mwanzo, manunuzi, uzalishaji, marekebisho, gharama ya mauzo, thamani ya mwisho |
| `Inventory Quantity Summary` | Hayohayo kwa vizio |
| `Inventory Profit Margin` | Mauzo, gharama ya mauzo, faida na kiwango cha faida kwa kila bidhaa |
| `Inventory Price List` | Bei zako za kuuzia |
| `Inventory Quantity by Location` | Idadi iliyopo katika kila eneo |
