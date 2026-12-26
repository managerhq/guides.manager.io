---
title: "Matatizo ya bidhaa ghalani na jinsi ya kuyatatua"
navTitle: "Matatizo ya bidhaa ghalani"
description: "Idadi hasi, gharama ya mauzo ya sifuri, salio katika Uondoaji wa hesabu hasi, na idadi zisizopungua kamwe."
sourceHash: "2d39c5898243"
---
Matatizo mengi ya bidhaa ghalani hutokana na mojawapo ya sababu tatu: nyaraka zilizoingizwa kwa mpangilio usio sahihi, kisanduku cha “pia hufanya kama”, au gharama za kizio zilizopitwa na wakati. Ukurasa huu unaorodhesha dalili na suluhisho la kila moja.

## Idadi iliyopo haipungui kamwe (au haiongezeki kamwe)

**Dalili.** Umekuwa ukiuza kwa miezi kadhaa na `Qty on hand` haijabadilika. `Qty to deliver` ni kubwa.

**Sababu.** Ankara zako za mauzo hazijawekwa tiki kwenye `Also acts as delivery note`, na huingizi uthibitisho wa kufikisha bidhaa. Kwa upande wa manunuzi: `Qty to receive` ni kubwa kwa sababu ankara za manunuzi hazijawekwa tiki kwenye `Also acts as goods receipt`.

**Suluhisho.**

1. Kwa siku zijazo, weka tiki kwenye kisanduku hicho katika `Form Defaults` kwenye vichupo vya `Sales Invoices` na `Purchase Invoices`.
2. Kwa ankara zilizopo, tumia `Batch Update` kwenye vichupo hivyo ili kuweka tiki kwenye zote kwa mara moja. Tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).

Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

## Gharama ya mauzo ni sifuri, au faida inaonekana kubwa mno

**Dalili.** `Inventory - cost` ni sifuri au ndogo mno. `Inventory Profit Margin` inaonyesha kiwango cha faida kinachokaribia 100%.

**Sababu.** Bidhaa hazina gharama ya kizio, au gharama za kizio zimepitwa na wakati.

**Suluhisho.** Endesha `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, kisha `Apply Changes`. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).

## Idadi ya bidhaa zitakazokuwepo au Idadi iliyopo ni hasi

**Dalili.** Idadi iko chini ya sifuri, na inaonyeshwa kwa rangi nyekundu.

**Sababu.** Kulingana na rekodi zako, uliuza au ulipeleka zaidi ya ulichowahi kununua au kupokea. Manager huruhusu hili litokee, kwa sababu katika hali halisi mauzo mara nyingi huingizwa kabla ya ununuzi. Sababu za kawaida:

| Sababu | Suluhisho |
|---|---|
| Ununuzi bado haujaingizwa | Uingize |
| Ununuzi una tarehe ya baada ya mauzo | Rekebisha tarehe |
| Ununuzi uliingizwa chini ya bidhaa nyingine | Hariri ununuzi na uchague bidhaa sahihi |
| Mauzo yaliingizwa mara mbili | Futa nakala ya pili |
| Kulikuwa na bidhaa kabla hujaanza kutumia Manager | Ingiza salio la mwanzo la bidhaa hiyo |
| Vizio havilingani: zilinunuliwa kwa maboksi, zikauzwa moja moja | Tumia kizio kimoja kila mara, au badilisha kwa agizo la uzalishaji |

Bofya idadi hiyo kuona miamala kwa mpangilio wa tarehe na kugundua ni wapi ilianza kuwa hasi.

::: note Mauzo ya taslimu ya bidhaa ambazo bado huna
Stakabadhi daima huondoa bidhaa kwenye rafu papo hapo. Ukipokea malipo ya kitu ambacho hakipo ghalani, bidhaa inakuwa hasi, na hakuna kinachoonekana katika `Qty to deliver` cha kukukumbusha kwamba mteja bado anasubiri. Weka kumbukumbu yako mwenyewe ya unachodaiwa. Au rekodi mauzo kama ankara ya mauzo isiyo na `Also acts as delivery note`, na stakabadhi dhidi ya ankara hiyo: bidhaa huonekana katika `Qty to deliver` hadi utakapozikabidhi.
:::

## Salio katika Uondoaji wa hesabu hasi

**Dalili.** Akaunti iitwayo `Negative inventory clearing` inaonyesha salio kwenye kichupo cha `Summary`.

**Ni nini.** Idadi inayomilikiwa ya bidhaa inapokuwa sifuri au hasi, hakuna kitu kwenye rafu ambacho `Inventory on hand` inaweza kukithamini. Kiasi chochote cha gharama ambacho bado kimeambatana na bidhaa hiyo huonyeshwa katika `Negative inventory clearing` badala yake, ili `Inventory on hand` ionyeshe daima thamani ya bidhaa unazozimiliki kweli tu.

Salio hapo linamaanisha: bidhaa hizi zina idadi ya sifuri au chini yake, na gharama zake bado hazijasawazishwa.

**Suluhisho.**

1. Bofya salio. Manager huorodhesha bidhaa zinazohusika.
2. Shughulikia chanzo: kwa kawaida ni ununuzi uliokosekana au uliochelewa, kama ilivyo kwenye jedwali hapo juu.
3. Bofya `Recalculate` ili kuendesha `Inventory Cost Correction`.

Mara bidhaa inapokuwa tena ghalani na gharama zake zikakokotolewa upya, salio hujiondoa lenyewe.

Kikibaki kiasi kidogo kwa bidhaa usiyoiweka tena ghalani, skrini hiyohiyo ina kitufe cha `New Journal Entry`. Kinaandaa ingizo linalohamisha masalio yaliyochaguliwa kwenda `Inventory - cost`.

## Jumla ya gharama kwenye kichupo cha Bidhaa ghalani hailingani na taarifa ya hali ya kifedha

**Kagua.**

- `Negative inventory clearing`: viasi vilivyomo humo havimo katika `Inventory on hand`.
- Akaunti maalum za udhibiti: bidhaa zilizopangiwa akaunti nyingine ya udhibiti zipo kwenye mstari mwingine wa taarifa ya hali ya kifedha.
- Tarehe: kichupo kinaonyesha hali ya leo; taarifa yako ya hali ya kifedha inaweza kuwa ya tarehe nyingine.

`Reports` → `Inventory Value Summary` hulinganisha thamani ya mwanzo, mabadiliko na thamani ya mwisho kwa kila bidhaa.

## Wastani wa gharama wa bidhaa unaonekana si sahihi

Bofya `Total cost` au `Qty owned` ya bidhaa ili kuorodhesha kila muamala pamoja na kiasi chake.

| Unachokiona | Maana |
|---|---|
| Ununuzi wenye idadi bila kiasi, au kiasi bila idadi | Mstari ulioingizwa vibaya. Hariri hati |
| Ununuzi kwa sarafu ya kigeni wenye thamani isiyo ya kawaida | Kiwango cha kubadilishia fedha kwenye ankara hiyo si sahihi |
| Ankara ya manunuzi yenye bei zinazojumuisha kodi na isiyo na kasma ya kodi | Kodi imejumuishwa kwenye gharama |
| Mauzo yaliyokokotolewa kwa gharama za kizio zinazotofautiana sana katika tarehe zinazokaribiana | Gharama za kizio ziliingizwa kwa mkono, au marekebisho yamechelewa. Endesha `Inventory Cost Correction` |

## Nilibadilisha ununuzi wa zamani na gharama ya mauzo haikubadilika

Gharama za kizio husasishwa tu unapoendesha `Inventory Cost Correction`. Yaendeshe.

Ikiwa kipindi kimefungwa, gharama za kizio zilizomo hazitabadilishwa. Tazama [Tarehe ya kufunga](/accountants/lock-date/).

## Siwezi kufuta bidhaa ya ghalani

Imetumika kwenye angalau hati moja. Manager huziorodhesha. Badala yake weka tiki kwenye `Inactive` ya bidhaa: inatoweka kwenye orodha na historia yake inabaki.
