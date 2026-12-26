---
title: "Muda wa kutozwa na gharama za kutozwa"
navTitle: "Muda na gharama za kutozwa"
description: "Rekodi saa ulizofanya kazi na gharama ulizolipa kwa niaba ya mteja kadiri zinavyotokea, kisha uzitolee ankara baadaye kwa hatua moja."
sourceHash: "ae06c467bf8b"
---
Ikiwa unatoza kwa saa, au unamlipia mteja gharama kisha unamtoza, unahitaji mahali pa kukusanyia viwango hivyo hadi utakapotoa ankara. Manager ina mahali pa kila kimoja. Kwenye skrini, Manager huuita muda wa kutozwa “Muda wa kushughulikia ankara ya malipo” na gharama za kutozwa “Ankara ya matumizi”.

## Muda wa kutozwa

### Uandae

Washa `Billable Time` kupitia `Customize`. Ikiwa mteja ana kiwango chake cha kawaida kwa saa, kiingize kwenye rekodi ya mteja chini ya `Autofill` → `Billable Time` → `Hourly rate`.

### Rekodi muda

Fungua `Billable Time` na ubofye `New Billable Time`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Siku ambayo kazi ilifanyika |
| `Customer` | Kazi ilikuwa ya nani |
| `Description` | Kilichofanyika. Haya huwa maandishi ya mstari wa ankara |
| `Hourly rate` | Hujazwa kutoka kwa mteja |
| `Hours`, `Minutes` | Muda uliotumika |
| `Status` | Huanza ikiwa `Uninvoiced`. Usiiguse: kutoa ankara huibadilisha kwa niaba yako |

Muda wa kutozwa ni rekodi ya kazi itakayotozwa. Si saa ya mahudhurio: hauna muda wa kuanza na wa kumaliza, na hauingii kwenye hati za mishahara.

Ili kurekodi nani alifanya kazi au ilikuwa kazi ya aina gani, ongeza [sehemu maalum](/customize/custom-fields/) kwenye muda wa kutozwa, kwa mfano jina la mfanyakazi au orodha ya aina za huduma. Zinaweza kuonekana kama safu kwenye kichupo, ambapo unaweza kutafuta na kupanga kwa kuzitumia.

### Utolee ankara

1. Fungua kichupo cha `Customers`. Safu ya `Uninvoiced` huonyesha thamani ya muda ambao bado haujatozwa kwa kila mteja.
2. Bofya kiasi hicho. Manager huorodhesha maingizo.
3. Weka tiki kwenye yale ya kutoza na ubofye `New Sales Invoice`.

Manager hutengeneza ankara yenye mstari mmoja kwa kila ingizo na hubadilisha maingizo hayo kuwa `Invoiced`. Kila ingizo sasa huonyesha ankara ambamo liliwekwa.

Ankara hiyo ni ankara ya kawaida. Bofya `Edit` ili kuongeza mistari mingine, kubadilisha bei au kutoa punguzo kabla ya kuituma. Anzia kwenye orodha ya `Uninvoiced` na uongeze mistari mingine baadaye: kwenye ankara hakuna kitufe cha kuvuta muda ndani yake.

### Kutoza kidogo kuliko ulichorekodi

| Lini | Cha kufanya |
|---|---|
| Kabla ya kutoa ankara, hutautoza kamwe | Hariri ingizo na uweke `Status` kuwa `Written-off` |
| Kabla ya kutoa ankara, utatoza sehemu yake | Hariri ingizo na upunguze muda au kiwango |
| Wakati wa kutoa ankara | Hariri ankara mpya na ushushe bei au uingize `Discount` kwenye mstari |
| Baada ya kutoa ankara | [Hati ya krediti](/sales/credit-notes/) yenye mstari unaokwenda kwenye `Billable time - invoiced`, ankara ikiwa imechaguliwa. Ikiwa mteja hawezi kulipa tu, lifute deni badala yake: tazama [Maingizo ya jono](/accountants/journal-entries/) |

### Hali

| Hali | Maana |
|---|---|
| `Uninvoiced` | Umerekodiwa na unasubiri kutozwa |
| `Invoiced` | Uko kwenye ankara ya mauzo |
| `Written-off` | Hautatozwa. Hariri ingizo, weka hali hii na tarehe uliyokata tamaa nalo |

### Unafanya nini kwenye akaunti zako

::: accountant
Muda wa kutozwa hutambuliwa kama mapato kazi inapofanyika, si inapotolewa ankara.

Ingizo la 300 linaporekodiwa (Manager huonyesha jina lilelile kwa akaunti ya rasilimali na kwa akaunti ya mapato ya muda uliotolewa ankara; mabano yanazitofautisha):

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Muda wa kushughulikia ankara ya malipo (rasilimali) | 300.00 | |
| Mtiririko wa Muda wa kushughulikia ankara ya malipo (mapato) | | 300.00 |

Linapotolewa ankara, ingizo hilo hubatilishwa katika tarehe ya ankara na mstari wa ankara huweka krediti kwenye `Billable time - invoiced`:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa | 300.00 | |
| Muda wa kushughulikia ankara ya malipo (mapato) | | 300.00 |
| Mtiririko wa Muda wa kushughulikia ankara ya malipo (mapato) | 300.00 | |
| Muda wa kushughulikia ankara ya malipo (rasilimali) | | 300.00 |

Mapato halisi katika hatua hizo mbili ni 300, yaliyotambuliwa kazi ilipofanyika. `Billable time` kwenye taarifa ya hali ya kifedha ni kazi yako inayoendelea ambayo bado haijatozwa. Kufuta hubatilisha ingizo la kwanza katika tarehe ya kufuta.

Ukibadilisha bei kwenye ankara, ni mstari wa `Billable time - invoiced` tu unaobadilika. Ubatilisho huwa daima wa zile 300 zilizorekodiwa. Ukiutolea muda ankara ya 250, mapato huishia kuwa 250: zile 300 zilizotambuliwa awali, ukitoa 300 zilizobatilishwa, ukijumlisha 250 zilizotolewa ankara.
:::

Kwa maneno rahisi: muda ambao bado haujatozwa huonekana kama rasilimali kwenye kichupo chako cha `Summary` na tayari huhesabiwa kama mapato.

`Reports` → `Billable Time Summary` hutoa jumla kwa kila mteja.

## Gharama za kutozwa

Gharama ya kutozwa ni gharama unayomlipia mteja na utakayomtoza baadaye: msafirishaji wa vifurushi, ada ya kuwasilisha nyaraka, vifaa vya kazi yake.

### Ziandae

Nenda `Settings` → `Billable Expenses` na uweke tiki kwenye `Enabled`. Manager huongeza akaunti ya `Billable expenses`.

### Rekodi gharama

Unaporekodi malipo, ankara ya manunuzi au madai ya matumizi ya gharama hiyo, chagua `Billable expenses` kama akaunti kwenye mstari kisha uchague `Customer`.

Kwa wakati huu gharama hiyo si matumizi yako. Hukaa kwenye taarifa ya hali ya kifedha kama kitu cha kurejeshewa.

Unaweza kufanya vivyo hivyo kwenye mstari wa ingizo la jono. [Hati ya debiti](/purchases/debit-notes/) kutoka kwa msambazaji kwa gharama uliyokuwa umeifanya ya kutozwa nayo huenda kwenye `Billable expenses` na kwa mteja yuleyule. Huonekana kama kiasi hasi cha kumpitishia mteja.

::: note Kodi kwenye gharama
- **Kodi unayoweza kudai irudishwe** (VAT au GST kwenye manunuzi yako): tumia kasma ya kodi kwenye mstari wa manunuzi kama kawaida. Kodi huenda kwenye akaunti yako ya kodi na ni gharama halisi bila kodi tu inayokuwa ya kutozwa.
- **Kodi usiyoweza kudai irudishwe**: usitumie kasma ya kodi na uingize bei kamili. Kodi ni sehemu ya gharama unayompitishia mteja.
:::

### Zitolee ankara

Huonekana kwenye safu ileile ya `Uninvoiced` kwenye kichupo cha `Customers`, pamoja na muda wa kutozwa. Bofya kiasi, weka tiki kwenye gharama, na ubofye `New Sales Invoice`.

::: accountant
Wakati wa kutoa ankara, mstari wa ankara huweka krediti kwenye `Billable expenses - invoiced` (mapato) na gharama ya awali huachiliwa kutoka kwenye rasilimali ya `Billable expenses` kwenda kwenye `Billable expenses - cost` (matumizi). Taarifa ya mapato na matumizi kisha huonyesha kiasi ulichomtoza mteja na gharama yake kwenye mistari tofauti.
:::

Ikiwa orodha ina kiasi hasi kutoka kwenye hati ya debiti, kiwekee tiki pamoja na gharama inayohusika nacho. Vinginevyo utamtoza mteja gharama kamili na wewe kubaki na krediti ya msambazaji.

### Kuongeza na kupunguza bei

Mstari wa ankara huanza kwa kiasi cha gharama. Badilisha bei kwenye ankara ukiongeza faida au ukiamua kubeba sehemu ya gharama. Ni kiasi kinachokwenda kwenye `Billable expenses - invoiced` tu kinachobadilika. Kiasi kinachoachiliwa kwenda kwenye `Billable expenses - cost` huwa daima kile ulicholipa, kwa hiyo tofauti kati ya akaunti hizo mbili ni faida au hasara yako kwenye gharama unazowatoza wateja.

::: example
Ulilipa 350 kwa vifaa vya mteja na unamtolea ankara ya 400. `Billable expenses - invoiced` huonyesha 400, `Billable expenses - cost` huonyesha 350, na faida ni 50.
:::

### Gharama ambayo hutairejeshewa

| Lini | Cha kufanya |
|---|---|
| Kabla ya kutoa ankara | Hariri malipo au ankara ya manunuzi na ubadilishe akaunti kwenye mstari kutoka `Billable expenses` kwenda akaunti ya kawaida ya matumizi. Inakuwa matumizi yako mwenyewe |
| Wakati wa kutoa ankara | Shusha bei au ingiza `Discount` kwenye mstari wa ankara. Punguzo la 100% humwachia mteja gharama yote |
| Baada ya kutoa ankara | [Hati ya krediti](/sales/credit-notes/) yenye mstari unaokwenda kwenye `Billable expenses - invoiced`. Hii hupunguza kiasi ambacho mteja anadaiwa na huiacha gharama kama ilivyokuwa. Huwezi kuchagua `Billable expenses` yenyewe kwenye hati ya krediti |

### Kuweka gharama kwenye ankara kwa mkono

Orodha ya `Uninvoiced` ndiyo njia salama. Ukiandika tozo hiyo kwenye ankara wewe mwenyewe, chagua `Billable expenses - invoiced` kama akaunti kwenye mstari. Kisha iambie Manager ni gharama ipi inayohusika:

- **Gharama ilikuwa imesharekodiwa.** Hariri malipo au ankara ya manunuzi. Kwenye mstari wa `Billable expenses`, badilisha `Invoice` kutoka `Uninvoiced` kuwa ankara hiyo ya mauzo.
- **Gharama inakuja baadaye.** Unapoirekodi, chagua `Billable expenses`, mteja, na ankara hiyo ya mauzo kwenye `Invoice`.

::: warning
Ukiruka hatua hii, gharama hubaki kwenye `Billable expenses` kana kwamba bado haijatozwa. Rasilimali zako na faida yako vyote huonekana vikubwa kuliko uhalisia hadi utakapoiunganisha.
:::
