---
title: "Wateja"
description: "Ongeza watu na biashara unaowauzia kwa mkopo, soma kiasi ambacho kila mmoja anadaiwa, na utume taarifa za wateja."
sourceHash: "810b109ce1fd"
---
Katika Manager, mteja ni mtu unayemtumia ankara na ambaye hulipa baadaye. Huhitaji rekodi ya mteja kwa mtu anayelipa papo hapo: rekodi [stakabadhi](/banking/receipts-and-payments/) na uandike jina lake.

Washa kichupo cha `Customers` kupitia `Customize`.

## Ongeza mteja

Fungua `Customers`, bofya `New Customer`, jaza fomu kisha bofya `Create`.

| Sehemu | Inachofanya |
|---|---|
| `Name` | Jina la mteja, linalochapishwa kwenye hati |
| `Code` | Si lazima. Unaweza kuandika kasma badala ya jina unapomchagua mteja |
| `Credit limit` | Kiwango cha juu kabisa ambacho uko tayari kudai. Manager huonyesha kiasi cha mkopo kilichobaki. Haikuzuii kutoa ankara zinazozidi kiwango hicho |
| `Currency` | Huonekana ikiwa una sarafu za kigeni. Kila kadirio, ombi, ankara na hati ya krediti ya mteja huyu huwa katika sarafu hiyo |
| `Billing address` | Hujazwa yenyewe kwenye makadirio, maombi, ankara na hati za krediti |
| `Delivery address` | Hujazwa kwenye uthibitisho wa kufikisha bidhaa. Huonekana ikiwa unatumia kichupo cha `Delivery Notes` |
| `Email` | Hutumika unapomtumia mteja hati kwa barua pepe |
| `Division` | Huonekana ikiwa unatumia idara |
| `Control account` | Huonekana ikiwa umetengeneza akaunti za udhibiti za wateja zilizo zako mwenyewe |
| `Autofill` → `Sales Invoice` → `Due date` | Masharti yako ya malipo kwa mteja huyu, kwa mfano `Net` 30 `Days`. Ankara mpya za mteja huanza na masharti haya |
| `Autofill` → `Billable Time` → `Hourly rate` | Huonekana ikiwa unatumia muda wa kutozwa |
| `Inactive` | Humficha mteja kwenye orodha. Historia yake hubaki |

::: tip Kasma zinafaa kwa nini
`Code` hutofautisha wateja wawili wenye jina moja. Pia hukuwezesha kuweka kila idara au tawi la mteja mmoja mkubwa kama mteja anayejitegemea, kila mmoja akiwa na ankara zake na salio lake.
:::

Kwa jambo lingine lolote unalotaka kulihifadhi kuhusu mteja, kama njia ya kufikisha bidhaa au kanda ya mauzo, ongeza [sehemu maalum](/customize/custom-fields/).

Mteja mpya hadaiwi chochote. Ikiwa mteja alikuwa tayari anadaiwa ulipoanza kutumia Manager, ingiza ankara zake ambazo hazijalipwa: tazama [Masalio ya mwanzo](/accountants/starting-balances/).

## Ondoa mteja

Unaweza kumfuta mteja pale tu ambapo hakuna kitu kinachomrejelea: `Edit`, kisha `Delete`. Mteja akishakuwa na ankara au miamala mingine, Manager hukataa na huorodhesha vitu vinavyomrejelea. Badala yake weka tiki kwenye `Inactive`. Ondoa tiki hiyo mteja akirudi.

## Soma orodha

Tumia `Edit columns` kuchagua safu. Zenye manufaa zaidi ni hizi:

| Safu | Maana |
|---|---|
| `Accounts receivable` | Kiasi ambacho mteja anadaiwa sasa, katika sarafu yake. Bofya ili kuona miamala iliyokizaa |
| `Status` | `Paid` salio likiwa sifuri, `Unpaid` mteja akiwa anadaiwa, `Overpaid` wewe ukiwa unadaiwa na mteja |
| `Available credit` | `Credit limit` ukitoa `Accounts receivable`. Huwa tupu ikiwa hakuna ukomo uliowekwa |
| `Uninvoiced` | Muda wa kutozwa na gharama za kutozwa za mteja ambazo bado hujazitolea ankara. Bofya ili kuzitolea ankara |
| `Qty to deliver` | Bidhaa ulizomtolea mteja ankara lakini bado hujamfikishia |
| `Qty to invoice` | Bidhaa ulizomfikishia mteja lakini bado hujamtolea ankara |
| `Withholding tax receivable` | Kodi ambayo mteja aliizuia kwenye malipo, na ambayo unasubiri cheti chake |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Idadi ya kila aina ya hati alizonazo mteja. Bofya namba ili kuziona |

Jumla ya safu ya `Accounts receivable` ndiyo mstari wa `Accounts receivable` kwenye taarifa yako ya hali ya kifedha.

## Mteja mwenye salio la krediti

`Overpaid` na `Accounts receivable` yenye kiasi hasi humaanisha kwamba wewe ndiye unayedaiwa na mteja. Hili hutokea pale ambapo:

- alilipa amana kabla hujamtolea ankara,
- alilipa mara mbili au alilipa zaidi, au
- ulitoa hati ya krediti baada ya yeye kulipa.

Krediti hiyo hutumika yenyewe kwenye ankara yake inayofuata. Ukitaka kumrudishia fedha badala yake, tazama [Hati za krediti na marejesho ya fedha](/sales/credit-notes/).

## Taarifa za wateja

Taarifa ya mteja ni muhtasari unaomtumia mteja ili kumkumbusha kiasi anachodaiwa. Kuna aina mbili, zote zikiwa chini ya `Reports`:

| Ripoti | Inaonyesha | Itumie |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Kila ankara ambayo haijalipwa, pamoja na tarehe yake ya mwisho ya kulipa na salio lake | Kufuatilia malipo |
| `Customer Statements (Transactions)` | Kila ankara, hati ya krediti na malipo katika kipindi fulani, pamoja na salio linaloendelea | Mteja anapotaka kulinganisha rekodi zake na zako |

Bofya ripoti, kisha `New Report`, chagua mteja na tarehe, halafu `Create`. Kutoka kwenye taarifa unaweza kubofya `Print`, kutengeneza `PDF` au kuituma kwa `Email`.

Taarifa ya mteja haina athari yoyote kwenye akaunti zako. Kwenye taarifa ya miamala, ankara ni debiti (mteja anadaiwa zaidi) na malipo ni krediti (mteja anadaiwa kidogo zaidi).

::: note Mauzo ya fedha taslimu hayaonekani kwenye taarifa za wateja
Taarifa ya mteja huonyesha kilichopita kwenye salio la `Accounts receivable` la mteja. Mauzo yaliyorekodiwa kama stakabadhi tu kwenye akaunti ya mapato hayakuwahi kuligusa salio hilo, kwa hiyo hayaonekani, hata kama ulimchagua mteja kwenye `Paid by`.
:::

## Nani anadaiwa, na amechelewa kiasi gani

`Reports` → `Aged Receivables` huorodhesha ankara ambazo hazijalipwa kulingana na muda ambao zimepitiliza. Iangalie kila wiki. Tazama [Ripoti zote](/reports/all-reports/).

## Lango la mteja

Kwenye toleo la seva na toleo la wingu unaweza kumruhusu mteja kutazama hati zake mwenyewe mtandaoni.

### Tengeneza lango

Nenda `Settings` → `Customer Portals`, bofya `New Customer Portal`, chagua mteja na uweke tiki kwenye vitu anavyoruhusiwa kuona: makadirio ya ankara za mauzo, maombi ya kuuza bidhaa, ankara za mauzo, hati za krediti, uthibitisho wa kufikisha bidhaa.

### Mpe mteja ruhusa ya kuingia

Hakuna jina la mtumiaji wala nywila. Lango ni anuani ya wavuti yenye kitambulisho kirefu cha nasibu, na yeyote aliye na anuani hiyo anaweza kulifungua.

1. Kwenye `Settings` → `Customer Portals`, bofya `View` kwenye lango husika.
2. Sehemu ya `Customer Portal` huonyesha kiungo, `Go to Customer Portal`. Nakili anuani ya kiungo hicho.
3. Mtumie mteja anuani hiyo.

### Mteja anaona nini

- Ukurasa wa `Summary` wenye jina lake, anuani ya malipo, anuani ya kufikisha bidhaa na barua pepe kama ulivyoziweka kwenye rekodi zako.
- Orodha ya kila aina ya hati uliyoiwekea tiki. Orodha ya ankara huonyesha jumla ya kila ankara, kiasi kilichosalia kulipwa na kama imelipwa.
- Kila hati inaweza kufunguliwa na kuchapishwa.

Lango ni la kusoma tu. Mteja hawezi kubadilisha chochote, na hawezi kuona stakabadhi, taarifa za wateja wala ripoti. Husoma data yako ya wakati huo huo, kwa hiyo ankara mpya au iliyohaririwa huonekana mara atakapotazama tena.

### Mambo ya kufahamu

- Kivinjari cha mteja lazima kiweze kuifikia Manager yako. Kwenye toleo la wingu hali huwa hivyo wakati wote. Kwenye toleo la seva, seva yako lazima ifikike kutoka kwenye intaneti. Kwenye toleo la mezani kiungo hufunguka kwenye kompyuta yako mwenyewe tu.
- Ili kubadilisha anachokiona mteja, hariri lango na uweke au uondoe tiki kwenye aina za hati.
- Ili kufunga lango, lihariri na ubofye `Delete`. Anuani huacha kufanya kazi papo hapo.

::: warning Kichukulie kiungo kama ufunguo
Yeyote atakayeipata anuani hiyo ataona hati zilezile, zikiwa na bei zako. Haiwezi kubashiriwa, lakini inaweza kutumwa kwa mtu mwingine. Weka tiki kwenye aina za hati ambazo mteja anazihitaji tu, na ufute lango ikiwa anuani itaangukia mikononi mwa mtu asiyestahili.
:::

## Msambazaji ambaye pia ni mteja

Mtengeneze mara moja kwenye kila kichupo. Kutoka kwenye skrini ya `View` ya mteja, `Copy to` → `New Supplier` hunakili taarifa zake kwenda upande wa pili. Masalio yake mawili hutunzwa kila moja peke yake. Ili kufidia moja kwa jingine, tazama [Kuwalipa wasambazaji](/purchases/paying-suppliers/).
