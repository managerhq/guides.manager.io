---
title: "Akaunti za benki na fedha taslimu"
description: "Ongeza akaunti zako za benki, masanduku ya fedha taslimu na kadi za mkopo, na uelewe masalio ambayo Manager huonyesha kwa kila moja."
sourceHash: "cf1b30d7cb99"
---
Katika Manager, akaunti ya benki au ya fedha taslimu ni mahali popote ambapo biashara huweka fedha: akaunti ya hundi, akaunti ya akiba, sanduku la fedha la dukani, fedha za matumizi madogo madogo, huduma ya malipo kama PayPal, au kadi ya mkopo. Manager huzishughulikia zote kwa namna moja.

Kama bado hujafanya hivyo, washa kichupo cha `Bank and Cash Accounts` kwa kutumia `Customize`.

## Ongeza akaunti

1. Fungua `Bank and Cash Accounts` kisha bofya `New Bank or Cash Account`.
2. Jaza fomu kisha bofya `Create`.

| Sehemu | Cha kuandika |
|---|---|
| `Name` | Jina unaloiita akaunti hiyo, kwa mfano “Akaunti ya biashara ya ANZ” au “Sanduku la fedha la dukani” |
| `Code` | Kasma fupi, si lazima |
| `Currency` | Huonekana tu ikiwa una sarafu za kigeni. Iache tupu kwa sarafu yako ya msingi |
| `Division` | Huonekana tu ikiwa unatumia idara |
| `Control account` | Huonekana tu ikiwa umetengeneza akaunti za udhibiti za kwako mwenyewe kwa ajili ya akaunti za benki. Itumie kuonyesha kadi ya mkopo kama dhima: tazama [Akaunti za udhibiti](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Weka tiki ili kurekodi IBAN |
| `Can have pending transactions` | Weka tiki kwa akaunti ambazo malipo yanaweza kurekodiwa kabla benki haijayashughulikia. Imeelezwa hapa chini |
| `Credit limit` | Weka tiki ili kurekodi ukomo wa ovadrafti au wa kadi |
| `Inactive` | Huficha akaunti iliyofungwa isionekane kwenye orodha |

Akaunti mpya ina salio la sifuri. Ili kuingiza fedha ambazo tayari zimo ndani yake, nenda `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Tazama [Masalio ya mwanzo](/accountants/starting-balances/).

::: note Ongeza tu akaunti ambazo ni mali ya biashara
Usiongeze akaunti binafsi ya benki au kadi binafsi ambayo hutumika kwa biashara mara moja moja tu. Badala yake, rekodi kilichonunuliwa kwa kadi au akaunti hiyo kama [dai la matumizi](/purchases/expense-claims/).
:::

Unapoongeza akaunti yako ya kwanza, akaunti mbili hutengenezwa kwenye jedwali lako la akaunti: `Cash & cash equivalents`, ambayo hujumlisha akaunti zako zote za benki na fedha taslimu kwenye taarifa ya hali ya kifedha, na `Inter Account Transfers`, ambayo imeelezwa katika [Uhamisho wa fedha kati ya akaunti](/banking/transfers/).

## Fedha zinazoingia, fedha zinazotoka

Vichupo vitatu hurekodi mienendo ya fedha katika akaunti ya benki au ya fedha taslimu:

| Kichupo | Hurekodi |
|---|---|
| `Receipts` | Fedha zilizopokelewa |
| `Payments` | Fedha zilizolipwa |
| `Inter Account Transfers` | Fedha zilizohamishwa kutoka akaunti yako moja kwenda nyingine |

Tazama [Stakabadhi na malipo](/banking/receipts-and-payments/).

## Safu

| Safu | Maana |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Miamala iliyoingizwa kutoka benki ambayo bado inahitaji akaunti. Bofya namba ili kuishughulikia |
| `Cleared balance` | Jumla ya miamala ambayo benki imeshaishughulikia. Inapaswa kulingana na taarifa yako ya benki |
| `Pending deposits` | Fedha ulizorekodi kuwa zimepokelewa lakini benki bado haijazishughulikia |
| `Pending withdrawals` | Malipo uliyorekodi lakini benki bado haijayashughulikia |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Kiasi ambacho akaunti itakuwa nacho kila kitu kikishapita benki. Hili ndilo salio lililo kwenye vitabu vyako |
| `Last Bank Reconciliation` | Tarehe ya malinganisho ya benki ya karibuni zaidi ya akaunti hiyo |

Tumia `Edit columns` kuchagua safu zipi zionyeshwe.

## Miamala inayosubiri na iliyopitishwa

Baadhi ya miamala huchukua muda. Unaandika hundi tarehe 28, na msambazaji anaipeleka benki tarehe 4. Unapokea malipo ya kadi siku ya Ijumaa, na fedha zinafika kwenye akaunti yako Jumatatu.

Ikiwa `Can have pending transactions` imewekewa tiki kwenye akaunti, kila stakabadhi, malipo na uhamisho wa akaunti hiyo huwa na sehemu ya `Cleared`:

| Chaguo | Maana |
|---|---|
| `On the same date` | Benki iliushughulikia muamala siku ile ile ya muamala |
| `On a later date` | Andika tarehe ambayo muamala ulionekana kwenye taarifa ya benki. Acha tarehe tupu wakati bado unasubiri: hapo muamala unakuwa `Pending` |

Kwenye vitabu vyako, muamala huhesabiwa kuanzia tarehe yake wenyewe. Kwa ajili ya kulinganisha na taarifa ya benki, huhesabiwa kuanzia tarehe uliyopitishwa na benki. Tofauti hiyo ndiyo inayofanya [malinganisho ya benki](/banking/reconciliation/) yafanye kazi.

Kwa sanduku la fedha taslimu, acha `Can have pending transactions` bila tiki. Fedha taslimu hazisubiri kamwe. Unaweza pia kuiacha bila tiki kwa akaunti ya benki ambayo unaijaza tu kwa kuingiza taarifa za benki: miamala iliyoingizwa hivyo huwa imepitishwa siku zote katika tarehe yake yenyewe.

### Muamala unaosubiri unapopitishwa

Kwenye kichupo cha `Bank and Cash Accounts`, bofya kiasi kilicho chini ya `Pending deposits` au `Pending withdrawals` kwa akaunti husika. Manager huorodhesha miamala ambayo bado inasubiri. Bofya `Edit` kwenye ule ambao umeshafika benki, kisha andika tarehe iliyo kwenye taarifa ya benki.

## Akaunti za fedha taslimu

Tengeneza akaunti ya fedha taslimu kwa kila mahali unapoweka fedha taslimu halisi: “Sanduku la fedha la dukani”, “Fedha za matumizi madogo madogo”. Rekodi mauzo ya taslimu kama stakabadhi zinazoingia kwenye sanduku la fedha, na kupeleka mapato ya siku benki kama uhamisho wa fedha kati ya akaunti, kutoka kwenye sanduku la fedha kwenda akaunti ya benki.

Hesabu fedha taslimu mara kwa mara na uzilinganishe na salio lililo kwenye Manager. Zikitofautiana, rekodi malipo (fedha zimepungua) au stakabadhi (fedha zimezidi) kwenye akaunti kama vile “Ziada na upungufu wa fedha taslimu”.

## Kadi za mkopo

Kadi ya mkopo iliyo mali ya biashara ni akaunti ya benki yenye salio hasi. Manunuzi ni malipo kutoka kwenye kadi, kwa hiyo salio hushuka. Fedha unazorudishiwa na kulipa bili ya kadi hulipandisha tena.

1. Ongeza kadi kama akaunti ya benki. Weka tiki kwenye `Credit limit` ili kurekodi ukomo wa kadi.
2. Rekodi kila ununuzi kama malipo kutoka kwenye kadi.
3. Rekodi kulipa bili ya kadi kama uhamisho wa fedha kati ya akaunti, kutoka akaunti yako ya benki kwenda kwenye kadi.

Ikiwa tayari ulikuwa unadaiwa fedha kwenye kadi ulipoanza kutumia Manager, ingiza salio lake la mwanzo kama kiasi hasi.

Unaweza kuonyesha kadi kwenye taarifa ya hali ya kifedha kwa njia mbili. Zote ni sahihi.

| Kadi inapoonekana | Jinsi ya kufanya | Inafaa kwa |
|---|---|---|
| Ndani ya `Cash & cash equivalents`, ikiipunguza | Usifanye lolote. Hivi ndivyo ilivyo usipobadilisha chochote | Kuona kwa haraka umebakiwa na fedha kiasi gani kadi ikishalipwa |
| Kama dhima | Tengeneza akaunti ya udhibiti ya kwako mwenyewe kwa ajili ya akaunti za benki chini ya dhima, iitwayo kwa mfano “Kadi za mkopo”, kisha ichague katika `Control account` kwenye kadi. Tazama [Akaunti za udhibiti](/accountants/control-accounts/) | Kuona ulichonacho na unachodaiwa kila kimoja peke yake. Ni bora zaidi ikiwa hulipi deni lote la kadi kila mwezi |

Kwenye kichupo cha `Bank and Cash Accounts`, salio la kadi ni hasi kwa njia zote mbili. Chini ya dhima kwenye kichupo cha `Summary`, salio hilo hilo huonyeshwa kama kiasi chanya unachodaiwa.

## Ingiza taarifa za benki badala ya kuandika kwa mkono

Ikiwa benki yako inakuruhusu kupakua taarifa za benki, unaweza kuziingiza na kuainisha mistari yake, badala ya kuandika kila stakabadhi na malipo kwa mkono. Tazama [Ingiza taarifa za benki](/banking/import-bank-statements/).
