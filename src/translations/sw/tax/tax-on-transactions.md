---
title: "Kodi kwenye miamala"
description: "Kuweka kasma ya kodi kwenye mstari, viasi vilivyojumuisha kodi na visivyojumuisha kodi, na pale kisanduku cha kuteua kinapotofautiana kati ya hati."
sourceHash: "faf4d62d41a2"
---
Ukishakuwa na angalau [kasma moja ya kodi](/tax/tax-codes/), safu ya `Tax Code` huonekana kwenye mistari ya miamala yako. Chagua kasma kwenye mstari na Manager itakokotoa kodi ya mstari huo.

## Pamoja na kodi au bila kodi

Bei inaweza kutajwa **kabla** ya kodi (“100 jumlisha kodi”) au **pamoja** na kodi (“110 pamoja na kodi”). Unaieleza Manager ni namba ya aina gani unayoiandika.

<div data-widget="tax"></div>

Ukokotoaji, kwa kiasi cha 110 kwa 10%:

| Unaandika | Maana | Kodi | Halisi | Jumla |
|---|---|--:|--:|--:|
| 110, bila kodi | 110 kabla ya kodi | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, pamoja na kodi | 110 pamoja na kodi | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Kodi hukokotolewa na kukaribishwa kwenye kila mstari.

## Kisanduku cha kuteua hutofautiana kwenye hati tofauti

Jambo hili huwachanganya watu.

| Hati | Viasi huchukuliwa kuwa | Ili kubadilisha, weka tiki kwenye |
|---|---|---|
| Makadirio ya ankara za mauzo, maombi ya kuuza bidhaa na ankara za mauzo; hati za krediti | **Bila** kodi | `Amounts are tax inclusive` |
| Nukuu za bei za manunuzi, maagizo ya manunuzi na ankara za manunuzi; hati za debiti | **Bila** kodi | `Amounts are tax inclusive` |
| Madai ya matumizi | **Bila** kodi | `Amounts are tax inclusive` |
| Stakabadhi na malipo | **Pamoja** na kodi | `Amounts are tax exclusive` |
| Maingizo ya jono | **Pamoja** na kodi, daima | – |

Sababu yake: ankara kwa kawaida hujengwa kutokana na bei za kabla ya kodi. Stakabadhi au malipo huanzia kwenye kiasi kilichopita benki kwa kweli, ambacho kina kodi ndani yake.

Ikiwa kila mara unafanya kazi kwa njia moja, weka kisanduku hicho katika `Form Defaults` kwa kichupo hicho.

::: warning Bei za bidhaa hazibadilishwi
Bei ya kuuzia au bei ya kununulia iliyohifadhiwa kwenye bidhaa ya ghalani au kitu kisicho cha ghalani hujazwa kama ilivyo. Kuweka au kuondoa tiki kwenye kisanduku hakuikokotoi upya. Amua kama bei za bidhaa zako zinajumuisha kodi, na uweke kisanduku kulingana na hilo.
:::

## Kinachoingizwa kwenye vitabu

Kiasi halisi huenda kwenye akaunti iliyo kwenye mstari. Kodi huenda kwenye akaunti ya kasma ya kodi, kwa kawaida `Tax payable`.

Mauzo ya 100 jumlisha kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa | 110.00 | |
| Mauzo | | 100.00 |
| Kodi inayopaswa kulipwa | | 10.00 |

Manunuzi ya 100 jumlisha kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Matengenezo | 100.00 | |
| Kodi inayopaswa kulipwa | 10.00 | |
| Wadai | | 110.00 |

Baada ya yote mawili, `Tax payable` ni sifuri: ulikusanya 10 na ukalipa 10.

## Mistari ambayo hupaswi kutumia kasma ya kodi

- **Kulipa ankara.** Mstari wa stakabadhi au wa malipo unaokwenda kwenye `Accounts receivable` au `Accounts payable` hauna kasma ya kodi. Kodi ilishashughulikiwa kwenye ankara.
- **Fedha ambazo si mauzo wala manunuzi:** uhamisho, mikopo, fedha za mmiliki, mishahara.
- **Kuilipa mamlaka ya kodi.** Hayo ni malipo kwenda `Tax payable` bila kasma ya kodi.
- **Manunuzi ambayo huwezi kudai kodi yake.** Ingiza kiasi kamili bila kasma ya kodi, ili kodi iwe sehemu ya gharama.

## Gharama ambazo kwa sehemu ni binafsi

Sehemu ya manunuzi inapokuwa kwa matumizi binafsi ya mmiliki, kodi ya sehemu hiyo kwa kawaida haiwezi kudaiwa. Gawa manunuzi katika mistari miwili: sehemu ya biashara ikiwa na kasma ya kodi, na sehemu binafsi, pamoja na kodi yake, bila kasma ya kodi na ikiingizwa kwa mmiliki.

::: example Mafuta ya 110 pamoja na kodi ya 10%, nusu yake ikiwa binafsi
Imeingizwa kwenye malipo, ambapo viasi vinajumuisha kodi:

| Mstari | Akaunti | Kiasi | Kasma ya kodi |
|---|---|--:|---|
| Sehemu ya biashara | Gharama za magari | 55.00 | GST 10% |
| Sehemu binafsi | Akaunti ya mtaji ya mmiliki, kama fedha zilizochukuliwa | 55.00 | Hakuna |

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Gharama za magari | 50.00 | |
| Kodi inayopaswa kulipwa | 5.00 | |
| Akaunti za Mtaji (mmiliki) | 55.00 | |
| Fedha taslimu na usawa | | 110.00 |

Ni 5 tu kati ya kodi ya 10 inayodaiwa, na ripoti za kodi huonyesha manunuzi ya 50.
:::

Mgawanyo huo huo hufanya kazi kwenye ankara ya manunuzi au kwenye madai ya matumizi. Muulize mhasibu wako ni sehemu gani inaruhusiwa.

## Kodi kwenye maingizo ya jono

Ikiwa mstari wa ingizo la jono unapaswa kuonekana kwenye ripoti za kodi, upe kasma ya kodi. Kiasi huchukuliwa kuwa kinajumuisha kodi, na Manager huitenga kodi. Tumia `For tax purposes, this is` kueleza kama unahesabiwa kuwa mauzo au manunuzi.

## Viwango mchanganyiko kwenye hati moja

Kila mstari una kasma yake ya kodi, hivyo ankara moja inaweza kuchanganya mistari ya kiwango cha kawaida, ya kiwango kilichopunguzwa na ya kiwango cha sifuri.

## Safu ya kodi kwenye hati zilizochapishwa

Weka tiki kwenye `Show tax amount column` katika hati ili kuchapisha kodi ya kila mstari. Jumla za kila kasma ya kodi huchapishwa chini.

## Kodi kwa msingi wa fedha taslimu

Ikiwa unaripoti kodi unapolipwa, si unapotoa ankara, bado unaingiza kila kitu kwa njia ile ile. Chagua `Cash basis` kama `Accounting method` kwenye ripoti za kodi. Tazama [Ripoti za kodi](/tax/tax-reports/).
