---
title: "Weka sarafu"
description: "Weka sarafu ya msingi, ongeza sarafu za kigeni na uingize viwango vya kubadilishia fedha."
sourceHash: "679d68fe80f9"
---
Mipangilio ya sarafu iko katika `Settings` → `Currencies`. Kuna sehemu tatu: `Base Currency`, `Foreign Currencies` na `Exchange Rates`.

## Sarafu ya msingi

Ni sarafu ambayo vitabu na ripoti zako huwa ndani yake. Kwa kawaida ni sarafu ya nchi unakoendesha biashara na kulipa kodi.

Fungua `Base Currency` na ujaze:

| Sehemu | Mfano |
|---|---|
| `Code` | USD |
| `Name` | Dola ya Marekani |
| Ishara kabla ya kiasi | $ |
| Ishara baada ya kiasi | (tupu) |
| Mahali pa desimali | 2 |

::: warning Iweke mara moja tu
Chagua sarafu ya msingi kabla ya kuingiza miamala, na usiibadilishe baadaye. Kubadilisha kasma au mahali pa desimali baadaye hakubadilishi kiasi chochote.
:::

## Sarafu za kigeni

Fungua `Foreign Currencies` kisha bofya `New Foreign Currency` kwa kila sarafu unayoitumia. Sehemu za kujaza ni zile zile za sarafu ya msingi.

Sarafu ukiacha kuitumia, iwekee alama ya `Inactive`.

Kuongeza sarafu ya kwanza ya kigeni hutengeneza akaunti ya `Foreign exchange gains (losses)` na hufanya sehemu za sarafu zionekane kwenye akaunti za benki, wateja, wasambazaji, waajiriwa na akaunti maalum.

## Viwango vya kubadilishia fedha

Fungua `Exchange Rates` kisha bofya `New Exchange Rate`.

| Sehemu | Cha kuandika |
|---|---|
| `Date` | Tarehe ambayo kiwango kinaanza kutumika |
| `Currency` | Sarafu ya kigeni |
| `Exchange rate` | Kipimo kimoja cha sarafu ya kigeni kina thamani ya vipimo vingapi vya sarafu ya msingi |

Fomu husomeka, kwa mfano, `1 EUR = [ ] USD`. Ikiwa kiwango ulichonacho ni cha upande wa pili, tumia kitufe kilicho kando ya sehemu hiyo kukigeuza, ili isomeke `1 USD = [ ] EUR`.

### Jinsi viwango vinavyotumika

- Kiwango hutumika **kuanzia tarehe yake hadi kiwango kinachofuata** utakachoingiza kwa sarafu hiyo. Huhitaji kiwango cha kila siku.
- Hati inapohitaji kiwango, Manager huchukua kile cha karibuni zaidi kilicho katika tarehe ya hati au kabla yake.
- Ripoti inapothaminisha salio la kigeni, huchukua kile cha karibuni zaidi kilicho katika tarehe ya ripoti au kabla yake.

### Viwango viingizwe mara ngapi

| Hali yako | Ingiza viwango |
|---|---|
| Miamala michache tu ya kigeni kwa mwaka | Katika tarehe ya kila muamala, na mwisho wa mwaka |
| Biashara ya kigeni ya mara kwa mara | Angalau kila mwezi, mwisho wa mwezi |
| Masalio ya benki ya kigeni yenye uzito kwa matokeo yako | Kila unapotoa ripoti |

Siku zote ingiza kiwango cha **tarehe ya mwisho wa mwaka wako**, ili taarifa ya hali ya kifedha ithaminishe masalio ya kigeni kwa kiwango cha kufunga.

::: warning Kiwango kisipokuwepo, hutumika 1
Manager isipopata kiwango chochote kabisa cha sarafu fulani, hutumia 1: euro moja huhesabiwa kuwa dola moja. Hakuna kinachokuonya. Salio la kigeni likionekana kuwa na kosa kubwa mno, kagua kama sarafu hiyo ina viwango vya kubadilishia fedha.
:::

### Kuchukua viwango mtandaoni

Nenda `Settings` → `Web Services` na uwashe huduma ya viwango vya kubadilishia fedha. Kisha kitufe cha kuonyesha upya hutokea kando ya sehemu za kiwango cha kubadilishia fedha, nacho huchukua kiwango cha tarehe hiyo.

### Kukagua viwango vilivyo kwenye hati

Kila hati hutunza kiwango ilichohifadhiwa nacho. Orodha ya `Exchange Rates` ina safu ya `Transactions` inayoonyesha miamala mingapi inaangukia katika kipindi cha kila kiwango. Ibofye ili kulinganisha kiwango cha kila muamala na kiwango kilicho kwenye jedwali, na kuvisasisha kwa mkupuo ikiwa uliingiza viwango kwa kuchelewa.

## Onyesha nani na nini kiko katika sarafu ya kigeni

Kwenye kila kimoja kati ya hivi, chagua sarafu katika sehemu ya `Currency`:

- [Akaunti za benki na fedha taslimu](/banking/bank-accounts/)
- [Wateja](/sales/customers/)
- [Wasambazaji](/purchases/suppliers/)
- [Waajiriwa](/payroll/employees/)
- [Akaunti maalum](/assets/special-accounts/)

Iache tupu kwa sarafu ya msingi.

::: warning Chagua sarafu kabla ya muamala wa kwanza
Weka sarafu ya mteja, ya msambazaji au ya akaunti ya benki unapoitengeneza kumbukumbu hiyo. Kuibadilisha baadaye hufanya kila kiasi kilichopo cha kumbukumbu hiyo kichukuliwe kuwa kiko katika sarafu mpya.
:::

Mteja anayetolewa ankara kwa sarafu mbili anahitaji kumbukumbu mbili za mteja, moja kwa kila sarafu.

## Masalio ya mwanzo

Ukianza na masalio ya kigeni, ingiza kiwango cha kila sarafu chini ya `Settings` → `Starting Balances` → `Exchange Rates`. Hubadilisha masalio ya mwanzo ya kigeni, na ndicho kiwango kinachotumika hadi utakapoingiza chenye tarehe. Tazama [Masalio ya mwanzo](/accountants/starting-balances/).
