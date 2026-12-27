---
title: "Kila muamala huingiza nini"
description: "Rejea: debiti na krediti ambazo Manager huzitoa kutoka kwa kila aina ya hati, pamoja na athari za kodi, bidhaa na sarafu ya kigeni."
sourceHash: "68c539744401"
---
Manager huhifadhi hati na kutoa leja kuu kutoka kwazo. Ukurasa huu unaorodhesha kile ambacho kila hati huingiza kwenye leja. Utumie kutabiri athari ya hati, kueleza tarakimu fulani, au unapoandika programu inayounda hati kupitia [API](/admin/api/).

Kanuni zinazotumika:

- **Dr** ni debiti, **Cr** ni krediti. Kwenye skrini Manager huziita “Deni” na “Mtoe”.
- Maingizo huwekewa tarehe ya hati isipokuwa pale inapoelezwa vinginevyo.
- “Akaunti ya mstari” maana yake ni akaunti iliyochaguliwa kwenye mstari, au akaunti inayotokana na kipengele kilicho kwenye mstari.
- Akaunti za udhibiti huingiziwa kila mara pamoja na akaunti yake ndogo: mteja, msambazaji, mwajiriwa, rasilimali na kadhalika.
- Kiasi hubadilishwa kuwa sarafu ya msingi kwa kiwango cha kubadilishia fedha cha hati.

## Hati zisizoingiza chochote

Hizi hurekodi nia au mienendo halisi ya bidhaa. Haziathiri kamwe salio la akaunti.

| Hati | Athari |
|---|---|
| Kadirio la ankara ya mauzo, nukuu ya bei ya manunuzi | Hakuna |
| Ombi la kuuza bidhaa | `Qty reserved` |
| Agizo la manunuzi | `Qty on order` |
| Uthibitisho wa kufikisha bidhaa | `Qty on hand` hushuka. `Qty to deliver` hushuka, au `Qty to invoice` hupanda ikiwa bidhaa bado hazijatolewa ankara |
| Stakabadhi ya kupokelea mizigo | `Qty on hand` hupanda. `Qty to receive` hushuka, au `Qty awaiting invoice` hupanda ikiwa bidhaa bado hazijatolewa ankara |
| Uhamishaji wa bidhaa | `Qty on hand` huhama kati ya maeneo |

Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

## Benki na fedha taslimu

### Stakabadhi

| | Akaunti |
|---|---|
| Dr | Akaunti ya benki au ya fedha taslimu (ndani ya `Cash & cash equivalents`), kwa jumla yote |
| Cr | Akaunti ya mstari, kwa kiasi halisi cha kila mstari bila kodi |
| Cr | Akaunti ya kasma ya kodi (kwa kawaida `Tax payable`), kwa kodi ya kila mstari |

Athari za ziada:

- Mstari wenye bidhaa ni mauzo ya taslimu: pia huingiza jozi ya gharama ya mauzo iliyoonyeshwa chini ya Ankara ya mauzo, na hupunguza `Qty on hand` na `Qty owned`.
- Mstari usio na akaunti huingizwa kwenye `Suspense`.
- Ukitumia `Fixed total`, tofauti yoyote kati ya jumla na mistari huingizwa kwenye `Suspense`.

### Malipo

| | Akaunti |
|---|---|
| Dr | Akaunti ya mstari, kwa kiasi halisi cha kila mstari bila kodi |
| Dr | Akaunti ya kasma ya kodi, kwa kodi ya kila mstari |
| Cr | Akaunti ya benki au ya fedha taslimu, kwa jumla yote |

Mstari wenye bidhaa huweka debiti kwenye `Inventory on hand` na huongeza `Qty on hand` na `Qty owned`.

### Uhamisho kati ya akaunti

| | Akaunti |
|---|---|
| Dr | Akaunti ya benki iliyopokea fedha |
| Cr | Akaunti ya benki iliyotoa fedha |

Akaunti hizo mbili za benki huingiziwa moja kwa moja. Akaunti ya `Inter Account Transfers` hutumika tu pale uhamisho unaporekodiwa kama malipo na stakabadhi tofauti, kila moja ikielekezwa kwenye akaunti hiyo: tazama [Uhamisho wa fedha kati ya akaunti](/banking/transfers/).

### Malinganisho ya benki

Hayaingizi chochote. Hulinganisha salio la taarifa ya benki na miamala iliyohakikiwa.

## Mauzo

### Ankara ya mauzo

| | Akaunti |
|---|---|
| Dr | `Accounts receivable` (mteja, ankara hii), kwa jumla yote |
| Cr | Akaunti ya mstari, kwa kiasi halisi cha kila mstari bila kodi. Kwa bidhaa: `Inventory - sales`, au akaunti maalum ya mapato ya bidhaa hiyo |
| Cr | Akaunti ya kasma ya kodi, kwa kodi |

Kwa kila mstari wenye bidhaa, zaidi ya hayo:

| | Akaunti | Kiasi |
|---|---|---|
| Dr | `Inventory - cost`, au akaunti maalum ya matumizi ya bidhaa hiyo | Idadi × gharama ya kizio ya bidhaa katika tarehe ya ankara |
| Cr | `Inventory on hand` | Kiasi kilekile |

Machaguo:

| Chaguo | Ingizo |
|---|---|
| `Rounding` | Tofauti ya kukadiria namba huenda kwenye `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (mteja), Cr `Accounts receivable`, kwa kiasi kilichozuiliwa |

Idadi: `Qty owned` hushuka. `Qty to deliver` hupanda, au `Qty on hand` hushuka ikiwa `Also acts as delivery note` imetiwa tiki. Ikiwa bidhaa zilifikishwa kabla ya ankara, `Qty to invoice` hushuka na `Qty to deliver` haibadiliki.

### Hati ya krediti

Ni kinyume cha ankara ya mauzo.

| | Akaunti |
|---|---|
| Dr | Akaunti ya mstari, kiasi bila kodi |
| Dr | Akaunti ya kasma ya kodi, kodi |
| Cr | `Accounts receivable` (mteja; ankara iliyochaguliwa, au inayolinganishwa kiotomatiki) |

Kwa bidhaa: Dr `Inventory on hand`, Cr `Inventory - cost`, kwa gharama ya kizio katika tarehe ya hati ya krediti.

### Ada ya kuchelewa kulipa

| | Akaunti |
|---|---|
| Dr | `Accounts receivable` (mteja, ankara husika) |
| Cr | `Late payment fees` |

### Muda wa kutozwa kwa mteja

| Lini | Dr | Cr |
|---|---|---|
| Unapoingizwa | `Billable time` (mteja) | `Billable time - movement` |
| Unapotolewa ankara, katika tarehe ya ankara | `Billable time - movement` | `Billable time` (mteja) |
| | (na mstari wa ankara huweka krediti kwenye `Billable time - invoiced`) | |
| Unapofutwa, katika tarehe ya kufutwa | `Billable time - movement` | `Billable time` (mteja) |

### Stakabadhi ya kodi ya zuio

| | Akaunti |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (mteja) |

## Manunuzi

### Ankara ya manunuzi

| | Akaunti |
|---|---|
| Dr | Akaunti ya mstari, kiasi bila kodi. Kwa bidhaa: `Inventory on hand` |
| Dr | Akaunti ya kasma ya kodi, kodi |
| Cr | `Accounts payable` (msambazaji, ankara hii), kwa jumla yote |

Machaguo:

| Chaguo | Ingizo |
|---|---|
| `Freight-in` | Kiasi cha usafirishaji huongezwa kwenye mistari ya bidhaa kwa uwiano wa thamani yake |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (msambazaji) |

Idadi: `Qty owned` hupanda. `Qty to receive` hupanda, au `Qty on hand` hupanda ikiwa `Also acts as goods receipt` imetiwa tiki. Ikiwa bidhaa zilipokelewa kabla ya ankara, `Qty awaiting invoice` hushuka na `Qty to receive` haibadiliki.

### Hati ya debiti

Ni kinyume cha ankara ya manunuzi: Dr `Accounts payable`; Cr akaunti ya mstari au `Inventory on hand`; Cr kodi.

### Dai la matumizi

| | Akaunti |
|---|---|
| Dr | Akaunti ya mstari, kiasi bila kodi |
| Dr | Akaunti ya kasma ya kodi, kodi |
| Cr | Hutegemea `Paid by`: mwajiriwa → `Employee clearing account`; akaunti ya mtaji → `Capital Accounts`; mlipaji wa madai ya matumizi → `Expense claims` |

## Mishahara

### Hati ya mshahara

| | Akaunti | Kiasi |
|---|---|---|
| Dr | Akaunti ya matumizi ya kila kipengele cha mapato | Mapato |
| Cr | Akaunti ya kila kipengele cha makato | Makato |
| Cr | `Employee clearing account` (mwajiriwa) | Malipo baada ya makato = mapato − makato |
| Dr | Akaunti ya matumizi ya kila kipengele cha michango | Michango |
| Cr | Akaunti ya dhima ya kila kipengele cha michango | Michango |

## Rasilimali

### Ingizo la uchakavu

| | Akaunti |
|---|---|
| Dr | `Fixed assets - depreciation`, au akaunti maalum ya matumizi ya rasilimali hiyo |
| Cr | `Fixed assets, accumulated depreciation` (rasilimali) |

### Ingizo la kupungua kwa thamani

| | Akaunti |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (rasilimali) |

### Kuondoa rasilimali ya kudumu au mali isiyoshikika

Hii si hati: hutokana na kutia tiki kwenye kisanduku cha kuondoa kilicho kwenye rasilimali. Katika tarehe ya kuondoa:

| | Akaunti | Kiasi |
|---|---|---|
| Dr | Limbikizo la uchakavu (rasilimali) | Limbikizo la uchakavu |
| Dr | `Fixed assets - loss on disposal`, au akaunti iliyochaguliwa | Thamani vitabuni |
| Cr | `Fixed assets, at cost` (rasilimali) | Gharama |

Mapato ya mauzo yaliyorekodiwa dhidi ya rasilimali kwa gharama, yenye tarehe ya siku ya kuondoa au kabla yake, hupunguza kiasi kinachokwenda kwenye hasara ya kuondoa. Tazama [Rasilimali za kudumu na uchakavu](/assets/fixed-assets/).

## Bidhaa

### Ufutaji wa bidhaa

| | Akaunti | Kiasi |
|---|---|---|
| Dr | Akaunti ya ufutaji iliyochaguliwa (ya msingi: akaunti ya matumizi ya bidhaa zilizofutwa) | Idadi × gharama ya kizio katika tarehe hiyo |
| Cr | `Inventory on hand` | Kiasi kilekile |

### Agizo la uzalishaji

| | Akaunti | Kiasi |
|---|---|---|
| Cr | `Inventory on hand`, kwa kila malighafi | Idadi × gharama ya kizio |
| Cr | Kila akaunti ya gharama isiyo ya bidhaa iliyoongezwa | Kiasi kilichoingizwa |
| Dr | `Inventory on hand`, kwa bidhaa iliyokamilika | Jumla ya hivyo vya juu |

### Gharama ya kizio

Kila “gharama ya kizio” iliyotajwa hapo juu ni ingizo la bidhaa hiyo katika `Settings` → `Inventory Unit Costs` lenye tarehe ya karibuni zaidi iliyo siku ya muamala au kabla yake. Pasipo ingizo, gharama ni sifuri. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).

## Ingizo la jono

Ni debiti na krediti zilezile zilizoingizwa, pamoja na mistari ya kodi pale kasma ya kodi inapotumika. Tofauti isiyosawazika huingizwa kwenye `Suspense`.

## Masalio ya mwanzo

Kila salio la mwanzo huingizwa kwenye akaunti yake yenyewe, na upande wake wa pili huchukuliwa kutoka `Retained earnings`. Masalio ya mwanzo hutangulia miamala yote yenye tarehe. Tazama [Masalio ya mwanzo](/accountants/starting-balances/).

## Kodi

| Kwenye mstari | Ingizo |
|---|---|
| Kiasi kisichojumuisha kodi | Kiasi bila kodi huenda kwenye akaunti ya mstari; kodi huongezwa na kuingizwa kwenye akaunti ya kasma ya kodi |
| Kiasi kinachojumuisha kodi | Kodi = kiasi ÷ (100 + kiwango) × kiwango, hutolewa kwenye kiasi hicho; kinachobaki huenda kwenye akaunti ya mstari |
| Kasma ya `Reverse charged` | Kodi huingizwa mara mbili, kama debiti na kama krediti, na jumla yake huwa sifuri |
| Kasma ya `Pass-through (100%)` | Kiasi chote cha mstari huenda kwenye akaunti ya kasma ya kodi |
| Kasma yenye viwango vingi | Kila sehemu huenda kwenye akaunti yake yenyewe |

## Maingizo ambayo Manager huongeza inapotoa ripoti

Haya hayahifadhiwi wala hayafungamani na hati yoyote. Hukokotolewa kila mara ripoti inapoendeshwa.

| Ingizo | Linachofanya | Tazama |
|---|---|---|
| Faida kwenda mtaji | Kila ingizo kwenye akaunti ya mapato au ya matumizi huhesabiwa pia katika `Retained earnings` kwenye taarifa ya hali ya kifedha | [Mwisho wa mwaka](/accountants/year-end/) |
| Uthamini upya wa sarafu ya kigeni | Huonyesha upya kila salio la sarafu ya kigeni kwa kiwango cha karibuni zaidi kilicho siku ya ripoti au kabla yake; tofauti huenda kwenye `Foreign exchange gains (losses)` | [Faida na hasara za sarafu](/currencies/gains-and-losses/) |
| Uthamini upya wa uwekezaji | Huonyesha upya kila uwekezaji kwa idadi × bei ya soko ya karibuni zaidi; tofauti huenda kwenye `Investment gains (losses)` | [Uwekezaji](/assets/investments/) |
| Bidhaa zenye idadi hasi | Huhamisha thamani ya bidhaa ambazo idadi unayomiliki ni sifuri au hasi kutoka `Inventory on hand` kwenda `Negative inventory clearing` | [Matatizo ya bidhaa ghalani](/inventory/troubleshooting/) |
| Ulinganishaji wa ankara wa kiotomatiki | Hutumia stakabadhi, malipo na krediti zisizotaja ankara yoyote kulipia ankara kwa mpangilio wa tarehe ya mwisho ya kulipa | [Kulipwa](/sales/getting-paid/) |
| Msingi wa fedha taslimu | Ripoti inapotumia `Cash basis`: huondoa sehemu ambayo haijalipwa ya mapato, matumizi na kodi ya kila ankara | [Faida si fedha taslimu](/concepts/profit-vs-cash/) |
| Mkopo kati ya idara | Husawazisha kila idara pale muamala unapovuka idara | [Idara na miradi](/accountants/divisions-and-projects/) |
