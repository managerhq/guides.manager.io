---
title: "Kasma za kodi"
description: "Weka kodi ya mauzo, VAT au GST. Viwango, kodi zenye vipengele vingi, utozaji kinyume, na akaunti ambamo kodi hukusanywa."
sourceHash: "c373a0837853"
---
Ikiwa unatoza kodi ya mauzo, VAT au GST, au unaweza kudai kurejeshewa kodi ya vitu unavyonunua, unaieleza Manager jambo hilo kwa kasma za kodi. Kasma ya kodi ni kiwango chenye jina ambacho unakiweka kwenye mstari wa muamala. Kisha Manager hukokotoa kodi na kutunza jumla inayoendelea ya kile unachodaiwa na mamlaka ya kodi.

Ikiwa hujasajiliwa kwa kodi yoyote ya aina hiyo, ruka sehemu hii. Bila kasma za kodi, sehemu za kodi hazionekani.

::: tip Angalia kwanza kama kuna mipangilio iliyo tayari
Fungua `Extensions` kwenye upau wa juu. Nchi nyingi zina kifurushi kinachokuundia kasma sahihi za kodi, na wakati mwingine ripoti za ritani ya kodi. Tazama [Viendelezi](/customize/extensions/).
:::

## Jinsi kodi inavyofanya kazi kwenye vitabu vyako

Kodi unayowatoza wateja si mapato yako. Unaikusanya kwa niaba ya serikali. Kodi unayowalipa wasambazaji, ikiwa unaweza kuidai, si gharama yako. Zote mbili huenda kwenye akaunti moja ya taarifa ya hali ya kifedha, `Tax payable`:

- Kodi ya mauzo huongeza unachodaiwa.
- Kodi ya manunuzi hukipunguza.
- Salio ni kile unachopaswa kuilipa mamlaka ya kodi, au kile wanachopaswa kukurejeshea.

## Unda kasma ya kodi

Nenda `Settings` → `Tax Codes` kisha bofya `New Tax Code`.

| Sehemu | Cha kuingiza |
|---|---|
| `Name` | Utakachokiona unapoichagua, kwa mfano “GST 10%” au “VAT 20% kiwango cha kawaida” |
| `Label` | Si lazima. Kinachochapishwa kwenye hati badala ya jina |
| Kiwango cha kodi | `Zero (0%)`, `Pass-through (100%)` au `Custom %` |
| `Rate` | Kwa `Custom %`: asilimia |
| `Account` | Mahali kodi inapokwenda. Iache kama `Tax payable` isipokuwa unahitaji akaunti tofauti |
| `Reverse charged` | Tazama hapa chini |
| `Custom sales invoice title`, `Custom credit note title` | Ikiwa ankara zinazotumia kasma hii lazima ziwe na kichwa “Ankara ya Kodi”, kwa mfano |
| `Inactive` | Huficha kasma usiyoitumia tena |

### Ninahitaji kasma zipi?

Unda moja kwa kila namna ya utozaji ambayo ritani yako ya kodi inakutaka uiripoti peke yake. Seti ya kawaida:

| Kasma | Kiwango | Kwa ajili ya |
|---|---|---|
| Kiwango cha kawaida | Kiwango cha nchi yako | Mauzo na manunuzi mengi |
| Kiwango kilichopunguzwa | Kiwango cha chini zaidi | Bidhaa na huduma zinazotozwa kodi kwa kiwango kilichopunguzwa |
| Kiwango cha sifuri | `Zero (0%)` | Hutozwa kodi kwa 0%, kama vile mauzo ya nje ya nchi. Bado huripotiwa |
| Iliyosamehewa | `Zero (0%)` | Mauzo yaliyosamehewa kodi, ikiwa ritani yako inataka jumla yake |

Kasma ya kiwango cha sifuri haikokotoi kodi yoyote, lakini muamala huonekana kwenye ripoti za kodi. Mstari usio na kasma ya kodi kabisa huachwa nje ya ripoti za kodi. Hiyo ndiyo tofauti kati ya “hutozwa kodi kwa 0%” na “hauhusiani na kodi hata kidogo”.

## Viwango vingi katika kasma moja

Baadhi ya maeneo hutoza kodi mbili kwenye mauzo yale yale, kama vile kodi ya serikali ya shirikisho na ya jimbo. Chagua `Custom %`, kisha `Multiple rates`, na uongeze mstari kwa kila kipengele ukiwa na `Name`, `Rate` na `Account` yake. Viwango hujumlishwa, na ripoti huonyesha kila kipengele.

Kila kipengele hukokotolewa kwenye kiasi cha mstari peke yake. Ikiwa kodi moja hutozwa juu ya nyingine, ingiza kiwango halisi kinachotokana na hilo kwa kipengele hicho.

Ikiwa vipengele hulipwa kwa mamlaka tofauti, au kwa tarehe tofauti, kipe kila kipengele akaunti yake ya dhima. `Summary` kisha huonyesha unachodaiwa na kila mamlaka, na unailipa kila moja kwa malipo kwenda kwenye akaunti yake.

::: example Kodi ya jimbo, ya kaunti na ya usafiri
Mauzo hutozwa kodi ya 4% na jimbo, 1.5% na kaunti na 0.75% na wilaya ya usafiri. Kasma moja, “Kodi ya mauzo 6.25%”, ina vipengele vitatu, vinavyoingizwa kwenye “Kodi ya mauzo ya jimbo inayopaswa kulipwa”, “Kodi ya mauzo ya kaunti inayopaswa kulipwa” na “Kodi ya usafiri inayopaswa kulipwa”.

Mauzo yanayofikishwa nje ya kaunti hayana kodi ya kaunti. Kwa hayo, unda kasma ya pili, “Kodi ya mauzo 4.75%”, yenye vipengele vya jimbo na vya usafiri tu, vinavyoingizwa kwenye akaunti zile zile mbili.
:::

Unda kasma moja kwa kila mchanganyiko wa vipengele unaoweza kutumika. Kiwango cha kipengele kimoja kinapobadilika, unda kasma mpya zenye kiwango kipya na ubakize akaunti zile zile.

## Kupitisha (100%)

Kwa `Pass-through (100%)` kiasi chote cha mstari ni kodi. Itumie unapolipa kodi peke yake bila kiasi halisi, kama vile VAT ya bidhaa zinazoingizwa nchini inayolipwa kwa forodha au kwa wakala wa usafirishaji.

## Utozaji kinyume

Chini ya utozaji kinyume (reverse charge) unanunua kitu bila kutozwa kodi na ni lazima uihesabu kodi hiyo wewe mwenyewe, kana kwamba wewe ni muuzaji na mnunuzi kwa pamoja. Ni jambo la kawaida kwa huduma zinazonunuliwa kutoka nje ya nchi.

Weka tiki kwenye `Reverse charged` katika kasma ya `Custom %`. Kisha Manager hukokotoa kodi na kuiingiza mara mbili, mara moja kama kodi unayodaiwa na mara moja kama kodi unayoweza kuidai. Mbili hizo hufutana ndani ya `Tax payable`, kiasi unachomlipa msambazaji hakibadiliki, na tarakimu zote mbili huonekana kwenye ripoti zako za kodi.

::: example Programu iliyonunuliwa kutoka nje ya nchi kwa 1,000, yenye utozaji kinyume wa 5%
| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Gharama za kompyuta | 1,000.00 | |
| Kodi inayopaswa kulipwa | 50.00 | |
| Kodi inayopaswa kulipwa | | 50.00 |
| Wadai | | 1,000.00 |

Unamlipa msambazaji 1,000. Ile 50 huripotiwa kama kodi ya mauzo na pia kama kodi ya manunuzi kwa kasma hii.
:::

Kasma ya kiwango cha sifuri ingeacha salio lile lile, lakini ritani za kodi kwa kawaida hutaka tarakimu zote mbili. Hiyo ndiyo kazi ya kasma ya utozaji kinyume.

## Mipango ya kiwango bapa

Chini ya mpango wa kiwango bapa (flat rate) unawatoza wateja kiwango cha kawaida lakini unailipa mamlaka ya kodi asilimia ndogo zaidi, wala hudai kodi ya manunuzi. Tofauti ni yako, unaibakiza kama mapato.

Weka hili kama kasma ya `Multiple rates` yenye vipengele viwili:

| Kipengele | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Kodi ambayo mteja anaiona | Kwa mfano “GST” | 10 | Akaunti yako ya kodi |
| Sehemu unayoibakiza | Acha tupu | -3 | Akaunti ile ile ya kodi |

Mteja hutozwa 10%. Ni 7% tu inayobaki kwenye akaunti ya kodi. Ile 3% nyingine huongezwa kwenye akaunti ya mapato iliyo kwenye mstari.

::: example Mauzo ya 100 chini ya kasma hii
| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa | 110.00 | |
| Mauzo | | 103.00 |
| Kodi inayopaswa kulipwa | | 7.00 |
:::

Vipengele vyote viwili hukokotolewa kwenye kiasi kabla ya kodi. Ikiwa mpango wako unataja asilimia yake kama sehemu ya jumla pamoja na kodi, ibadilishe kwanza. Chini ya mpango kama huo, usitumie kasma ya kodi kwenye manunuzi: yaingize kodi ikiwa imejumuishwa kwenye gharama.

## Akaunti tofauti za kodi

Kwa kawaida kila kasma huingiza kwenye `Tax payable`. Ikiwa unahitaji masalio tofauti, kwa mfano kwa kodi mbili tofauti zinazolipwa kwa mamlaka mbili, unda akaunti za dhima kwenye [jedwali lako la akaunti](/accountants/chart-of-accounts/) na uzichague katika `Account` kwenye kasma ya kodi.

## Fanya kasma za kodi zijijaze zenyewe

Ni mara chache utataka kuchagua kasma ya kodi kwa mkono kwenye kila mstari.

| Weka thamani ya awali kwenye | Wapi | Athari |
|---|---|---|
| Akaunti | `Settings` → `Chart of Accounts` → akaunti → `Autofill` → `Tax Code` | Kuchagua akaunti kwenye mstari hujaza kasma |
| Bidhaa ya ghalani au kitu kisicho cha ghalani | Bidhaa → `Autofill` → `Tax Code` | Kuchagua bidhaa hujaza kasma |

## Kubadilisha kiwango

Serikali inapobadilisha kiwango, **unda kasma mpya ya kodi** kwa kiwango kipya na uiwekee ile ya zamani alama ya `Inactive`. Usihariri kiwango kwenye kasma iliyopo: hilo lingekokotoa upya kodi kwenye kila muamala wa zamani ulioitumia.

Kasma isiyotumika haitolewi tena unapochagua kasma ya kodi kwenye mstari. Miamala ya zamani huibakiza, na unaweza kuondoa tiki kwenye `Inactive` ikiwa kasma hiyo itarudi kutumika. Kasma iliyokwisha kutumika haiwezi kufutwa. Kuibadilisha jina kasma ya zamani, kwa mfano kuwa “GST 10% (hadi 2025)”, hufanya ripoti za zamani ziwe rahisi kusoma.

## Kinachofuata

- [Kodi kwenye miamala](/tax/tax-on-transactions/): viasi vilivyojumuisha kodi na visivyojumuisha kodi.
- [Ripoti za kodi](/tax/tax-reports/): tarakimu za ritani yako, na kulipa kodi.
