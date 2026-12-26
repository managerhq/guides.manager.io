---
title: "Malinganisho ya benki"
description: "Thibitisha kwamba kumbukumbu zako zinakubaliana na taarifa ya benki, na utafute tofauti pale zisipokubaliana."
sourceHash: "27eb22e19144"
---
Kulinganisha ni kuhakikisha kwamba salio lililo kwenye Manager linakubaliana na salio lililo kwenye taarifa yako ya benki katika tarehe ile ile. Hunasa miamala iliyokosekana, miamala iliyorudiwa, viasi visivyo sahihi na miamala iliyo kwenye akaunti isiyo sahihi. Fanya hivyo kwa kila akaunti, kila taarifa ya benki inapofika.

## Wazo lenyewe

Vitabu vyako na kumbukumbu za benki vinaeleza akaunti ile ile, kwa tofauti moja: **wakati**. Wewe hurekodi malipo siku unayoyafanya. Benki huyarekodi siku yanaposhughulikiwa.

Manager hulishughulikia hili kwa tarehe ya kupitishwa na benki iliyo kwenye kila muamala (tazama [Akaunti za benki na fedha taslimu](/banking/bank-accounts/)):

- **Salio lililopitishwa katika tarehe fulani** = kila kitu ambacho benki ilikuwa imeshakishughulikia kufikia tarehe hiyo. Hii ndiyo namba inayopaswa kuwa sawa na taarifa ya benki.
- Miamala **inayosubiri** imo kwenye vitabu vyako lakini bado haipo kwenye taarifa ya benki.

Fanya mazoezi kwenye mfano ulio hapa chini. Unaanza ukiwa na kosa moja kwenye vitabu. Ukishalirekebisha, tumia kitufe cha “+ Ongeza” kilicho juu kujaribu kiasi kilichoandikwa vibaya, kisha hundi ambayo benki bado haijaishughulikia.

<div data-widget="reconciliation"></div>

## Linganisha akaunti

Washa kichupo cha `Bank Reconciliations` kwa kutumia `Customize`.

1. Fungua `Bank Reconciliations` kisha bofya `New Bank Reconciliation`.
2. Andika:
   - `Date`: tarehe ya mwisho ya taarifa ya benki.
   - `Bank account`: akaunti husika.
   - `Statement balance`: salio la mwisho lililochapishwa kwenye taarifa.
3. Bofya `Create`.

Manager hulinganisha salio la taarifa na jumla ya miamala yote ya akaunti iliyokuwa imepitishwa na benki katika tarehe hiyo au kabla yake.

| `Status` | Maana |
|---|---|
| `Reconciled` | Viwili hivyo vinakubaliana. Umemaliza |
| `Not reconciled` | Vinatofautiana. Safu ya `Discrepancy` huonyesha kwa kiasi gani |

Hakuna kuweka alama kwenye mstari mmoja mmoja. Jumla zikikubaliana katika tarehe ya taarifa, akaunti imelinganishwa.

Bofya `View` kwenye malinganisho ili kuona ukokotoaji wake, ambao unaweza kuuchapisha kwa ajili ya kumbukumbu zako:

| Mstari | Maana |
|---|---|
| `Closing balance as per bank statement` | Kiasi ulichoandika |
| `Pending deposit`, `Pending withdrawal` | Mstari mmoja kwa kila muamala uliokuwa kwenye vitabu vyako kufikia tarehe hiyo ambao benki ilikuwa bado haijaushughulikia |
| `Adjusted closing balance as per bank statement` | Salio la taarifa baada ya kuzingatia miamala hiyo inayosubiri |
| `Closing balance as per balance sheet` | Salio la akaunti kwenye vitabu vyako katika tarehe hiyo |
| `Discrepancy` | Tofauti kati ya hayo mawili ya mwisho. Ni sifuri akaunti ikiwa imelinganishwa |

## Tafuta chanzo cha tofauti

Bofya kiasi kilicho kwenye `Discrepancy`. Manager hukuongoza hatua kwa hatua katika ukaguzi:

1. Huonyesha salio la mwisho uliloandika, na lile la malinganisho yaliyotangulia ikiwa yapo. Hakikisha uliyaandika kwa usahihi.
2. Huorodhesha miamala ambayo bado inasubiri. Kagua kama wowote kati yake ulikuwa umeshafika benki kufikia tarehe ya taarifa. Ikiwa ndivyo, bofya `Edit` na uandike tarehe ya kupitishwa.
3. Huorodhesha miamala iliyopitishwa tangu malinganisho yaliyotangulia, pamoja na vitufe vya `New Receipt` na `New Payment` kwa mistari iliyokosekana. Mabadiliko halisi ya jumla ya miamala hii lazima yawe sawa na tofauti kati ya masalio hayo mawili ya mwisho.

Linganisha orodha na taarifa ya benki.

| Unachokikuta | Marekebisho |
|---|---|
| Mstari ulio kwenye taarifa ambao haumo kwenye Manager | Ingiza stakabadhi au malipo yaliyokosekana. Ada za benki na riba ndizo hukosekana mara nyingi |
| Muamala ulio kwenye Manager ambao haumo kwenye taarifa | Ikiwa bado haujafika benki, uhariri na uweke `Cleared` kuwa `On a later date` bila tarehe, ili uwe unasubiri. Ikiwa haupaswi kuwepo, ufute |
| Muamala ule ule mara mbili | Futa mmoja |
| Kiasi tofauti | Rekebisha kiasi kwenye Manager |
| Kiasi sahihi, akaunti isiyo sahihi | Hariri muamala na uchague akaunti sahihi ya benki |
| Tarehe ya kupitishwa iliyo baada ya tarehe ya taarifa, au kabla yake, wakati taarifa inasema vinginevyo | Rekebisha tarehe ya kupitishwa |

Mbinu zinazosaidia:

- **Tofauti ni sawa na kiasi cha muamala mmoja:** muamala huo umekosekana au umerudiwa.
- **Tofauti ni mara mbili ya kiasi cha muamala fulani:** stakabadhi iliingizwa kama malipo, au kinyume chake.
- **Tofauti inagawanyika kwa 9:** tarakimu mbili zilibadilishana nafasi, kwa mfano 540 iliandikwa 450.
- **Orodha ni ndefu:** Manager hukupa nafasi ya kuandika salio la mwisho la tarehe iliyo katikati ya kipindi. Soma salio la siku hiyo kwenye taarifa yako na uliandike. Nusu inayokubaliana sasa imelinganishwa, na unakagua nusu nyingine tu. Rudia, na baada ya muda mfupi utakuwa unaangalia siku chache badala ya mwezi mzima.
- **Tofauti imekuwepo tangu taarifa ya awali:** linganisha kwanza tarehe ile ya awali. Songa mbele kuanzia tarehe ya mwisho iliyolingana.

Ukishakirekebisha chanzo, hali hubadilika yenyewe kuwa `Reconciled`. Huhitaji kuhariri malinganisho.

## Hundi na fedha zilizowekwa ambazo ziko njiani

Hundi iliyoandikwa tarehe 28 Juni ambayo benki inaishughulikia tarehe 3 Julai ni sahihi mahali pote pawili:

- Kwenye vitabu vyako fedha zilitoka tarehe 28 Juni. Taarifa ya mapato na matumizi ya Juni na taarifa ya hali ya kifedha ya tarehe 30 Juni zinaijumuisha.
- Kwenye taarifa ya benki ya tarehe 30 Juni haionekani. Tarehe yake ya kupitishwa ni 3 Julai, kwa hiyo malinganisho ya tarehe 30 Juni yanaiacha nje.

Ndiyo maana akaunti inahitaji `Can have pending transactions` iwe imewekewa tiki: huupa kila muamala tarehe ya kupitishwa iliyo tofauti na tarehe yake wenyewe.

## Mara ngapi

Angalau kila mwezi, kwa kila akaunti ya benki na kila kadi ya mkopo. Ukiingiza taarifa za benki kila wiki, kulinganisha `Cleared balance` na salio la benki huchukua sekunde chache tu kila mara.

## Baada ya kulinganisha

Kichupo cha `Bank and Cash Accounts` huonyesha tarehe katika `Last Bank Reconciliation`. Kipindi kizima kikishalinganishwa na kukaguliwa, fikiria kuweka [tarehe ya kufunga](/accountants/lock-date/).
