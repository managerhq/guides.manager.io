---
title: "Ankara za mauzo"
description: "Tengeneza ankara, elewa kila chaguo lililo kwenye fomu, na usome hali za ankara."
sourceHash: "dc61139d94e2"
---
Ankara ya mauzo humwambia mteja kiasi anachodaiwa na anapaswa kulipa kufikia lini. Kwenye vitabu vyako hufanya mambo mawili katika tarehe yake ya kutolewa: hurekodi mapato, na hurekodi kwamba mteja anadaiwa.

::: note Umelipwa papo hapo? Huhitaji ankara
Ankara ni ya mteja anayelipa baadaye. Mteja akilipa wakati wa mauzo, rekodi stakabadhi badala yake na uchague akaunti yako ya mauzo au bidhaa kwenye mstari wake: tazama [Mauzo ya taslimu](/banking/receipts-and-payments/#a-cash-sale). Isipokuwa ni mauzo yenye kodi ya zuio, ambayo lazima yawe ankara hata kama yamelipwa mara moja.
:::

Washa `Customers` na `Sales Invoices` kupitia `Customize`.

## Tengeneza ankara

Fungua `Sales Invoices` na ubofye `New Sales Invoice`.

### Sehemu ya juu ya fomu

| Sehemu | Cha kuingiza |
|---|---|
| `Issue date` | Tarehe ya ankara. Mapato huhesabiwa kuanzia tarehe hii |
| `Due date` | `Immediate`, `Net` ikifuatiwa na idadi ya siku baada ya tarehe ya kutolewa, au `By` ikifuatiwa na tarehe maalum |
| `Reference` | Namba ya ankara. Weka tiki kwenye `Automatic reference` na Manager itatumia namba inayofuata baada ya ile kubwa zaidi iliyokwisha tumika. Ni tarakimu za rejea zilizopo tu zinazosomwa, kwa hiyo epuka viambishi awali kama INV- unapotumia namba za otomatiki: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Unayemtolea ankara. Masharti yake ya malipo na anuani yake ya malipo hujazwa |
| `Sales Quote`, `Sales Order` | Viungo vya hiari vya kadirio au ombi ambalo ankara hii imetokana nalo. Huonekana baada ya kuchagua mteja |
| `Billing address` | Kutoka kwa mteja. Unaweza kuibadilisha kwa ankara hii |
| `Exchange rate` | Kwa wateja wa sarafu ya kigeni tu |
| `Description` | Kichwa cha hiari cha ankara nzima |

### Mistari

| Safu | Cha kuingiza |
|---|---|
| `Item` | Bidhaa ya ghalani, kitu kisicho cha ghalani au kifungashio cha bidhaa. Ukichagua kimojawapo, maelezo, bei, akaunti na kasma ya kodi hujazwa |
| `Account` | Akaunti ya mapato ya mstari huu. Hujazwa ikiwa ulichagua bidhaa |
| `Description` | Unachotoza |
| `Qty` | Idadi |
| `Unit price` | Bei ya kimoja |
| `Discount` | Huonekana ukiwasha safu ya punguzo. Asilimia au kiasi |
| `Tax Code` | Huonekana ukishakuwa na kasma za kodi |
| `Project`, `Division` | Huonekana ikiwa unazitumia |

Jumla ya mstari = `Qty` × `Unit price` − `Discount`. Bofya `Add line` kupata mistari zaidi.

Punguzo lililoingizwa kwenye safu ya `Discount` haliwekwi kwenye akaunti yake yenyewe. Hufanya mstari kuwa mdogo zaidi, kwa hiyo mapato yanayorekodiwa hupungua, sawasawa na kama ungeandika bei ya chini zaidi. Ukitaka kuona punguzo ulilotoa kama tarakimu kwenye akaunti zako, ongeza mstari tofauti badala yake: chagua akaunti kama “Mapunguzo yaliyotolewa”, eleza punguzo hilo na uliingize kama `Unit price` hasi.

Huhitaji bidhaa. Kwa biashara rahisi, andika maelezo, chagua akaunti yako ya mauzo na uingize bei. Bidhaa hukuepusha kuandika unapouza vitu vilevile mara kwa mara: tazama [Vitu visivyo vya ghalani](#non-inventory-items) hapa chini.

### Machaguo

Chini ya mistari kuna orodha ya visanduku vya kuweka tiki. Kila kimoja huwasha kipengele fulani kwa ankara hii.

| Chaguo | Linachofanya |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Huonyesha safu hizo |
| `Amounts are tax inclusive` | Bei ulizoandika tayari zina kodi ndani yake. Bila tiki, kodi huongezwa juu yake |
| `Rounding` | Hukadiria jumla ya ankara hadi namba kamili iliyo karibu. Tofauti huenda kwenye `Rounding expense` |
| `Withholding tax` | Kwa wateja ambao lazima wazuie kodi wanapokulipa. Tazama [Kodi ya zuio](/tax/withholding-tax/) |
| `Early payment discount` | Hutoa punguzo ikilipwa ndani ya idadi fulani ya siku |
| `Late payment fees` | Hutoza asilimia ya kila mwezi ikichelewa kulipwa. Tazama [Ada za kuchelewa kulipa na punguzo la malipo ya awali](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Kwa ankara za sarafu ya kigeni, huchapisha pia jumla katika sarafu yako mwenyewe |
| `Custom title` | Hubadilisha neno “Ankara” lililo juu, kwa mfano kuwa “Ankara ya Kodi” |
| `Custom theme` | Hutumia mpangilio tofauti wa hati. Tazama [Mandhari na vijachini](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Huziacha nje ya ankara iliyochapishwa |
| `Show item images`, `Show tax amount column` | Huziongeza kwenye ankara iliyochapishwa |
| `Also acts as delivery note` | Kwa ankara zenye bidhaa za ghalani: bidhaa huondoka ghalani mwako kupitia ankara hii. Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/) |
| `Footers` | Maandishi ya chini, kama taarifa za benki |
| `Closed invoice` | Kwenye ankara zilizopo. Huificha ankara kwenye orodha ambazo unachagua ankara |

Bofya `Create`. Utaona ankara iliyokamilika.

::: tip Weka mara moja
Ikiwa unaweka tiki kwenye machaguo yaleyale kwenye kila ankara, yaweke kuwa chaguo-msingi. Kwenye orodha ya `Sales Invoices` bofya `Form Defaults`, jaza fomu jinsi ankara mpya inavyopaswa kuanza, na ubofye `Update`. Namba za otomatiki, masharti ya malipo na maandishi ya chini ndiyo ya kawaida. Tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).
:::

## Anzia kwenye hati iliyopo

Ni mara chache utahitaji kuandika ankara kuanzia mwanzo.

| Pa kuanzia | Jinsi |
|---|---|
| Ankara ya awali ya kitu kilekile | Ifungue na ubofye `Clone` |
| Kadirio, ombi au uthibitisho wa kufikisha bidhaa | Ifungue hati hiyo, `Copy to` → `New Sales Invoice`. Tazama [Makadirio na maombi](/sales/quotes-and-orders/) |
| Ankara ya manunuzi ya bidhaa unazoziuza tena | Ifungue, `Copy to` → `New Sales Invoice`. Mistari huja ikiwa na bei zako za kuuzia. Chagua mteja |
| Muda wa kutozwa na gharama za kutozwa | Kutoka kwenye safu ya `Uninvoiced` kwenye kichupo cha `Customers`. Tazama [Muda na gharama za kutozwa](/sales/billable-time/) |

::: tip Sasisha bei ya zamani
Ankara iliyorudufiwa au iliyonakiliwa hubeba bei za hati ilikotoka. Ikiwa umebadilisha bei ya bidhaa tangu hapo, futa sehemu ya `Item` kwenye mstari na uchague bidhaa ileile tena. Manager hujaza bei ya sasa ya bidhaa, pamoja na maelezo yake ya kawaida, idadi na kasma ya kodi, kwa hiyo vikague baadaye. Hili hufanya kazi kwenye kila fomu yenye bidhaa.
:::

## Itume

Kutoka kwenye skrini ya kutazama ankara:

- `Print` huichapisha.
- `PDF` huipakua.
- `Email` huituma kama kiambatanisho cha PDF, mara [barua pepe](/customize/email/) ikishaandaliwa.

## Ankara inafanya nini kwenye akaunti zako

Ankara ya 1,000 pamoja na kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa (mteja) | 1,100.00 | |
| Mauzo | | 1,000.00 |
| Kodi inayopaswa kulipwa | | 100.00 |

Ikiwa mistari ina bidhaa za ghalani, gharama ya bidhaa hizo huhama kutoka `Inventory on hand` kwenda `Inventory - cost` katika tarehe hiyohiyo. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).

## Hali

Safu ya `Status` hukuambia kila ankara imefikia wapi.

| Hali | Maana |
|---|---|
| `Coming due` | Haijalipwa, na tarehe ya mwisho ya kulipa haijapita |
| `Overdue` | Haijalipwa, na tarehe ya mwisho ya kulipa imepita |
| `Paid in full` | Hakuna kilichobaki kulipwa |
| `Overpaid` | Kiasi kilichopokelewa dhidi ya ankara ni kikubwa kuliko jumla yake |

`Balance due` huonyesha kiasi ambacho bado hakijalipwa. Bofya ili kuona malipo na krediti zilizoelekezwa kwenye ankara. `Days to Due Date` na `Days overdue` hukusaidia kupanga kulingana na uharaka.

Kurekodi malipo kumeelezwa kwenye [Kulipwa](/sales/getting-paid/).

## Kubadilisha au kufuta ankara

- **Kosa, kabla mteja hajaifanyia kazi:** bofya `Edit` kwenye ankara na uirekebishe.
- **Mteja tayari anayo:** iache ankara na utoe [hati ya krediti](/sales/credit-notes/), ili rekodi zako na zake zionyeshe hati zilezile.
- **Imetengenezwa kimakosa:** `Edit`, kisha `Delete`. Ankara yenye malipo dhidi yake haiwezi kufutwa hadi malipo hayo yabadilishwe.

Ikiwa ankara ina tarehe iliyo ndani ya kipindi kilichofungwa, tazama [Tarehe ya kufunga](/accountants/lock-date/).

## Vitu visivyo vya ghalani

Ikiwa unatoza huduma zilezile mara kwa mara, zitengeneze mara moja chini ya `Settings` → `Non-inventory Items`. Kila kimoja kina jina, maelezo ya chaguo-msingi, bei ya kuuzia, akaunti ya mapato na kasma ya kodi. Ukichagua kitu hicho kwenye mstari, vyote hivyo hujazwa.

Kitu kisicho cha ghalani hakina idadi ghalani wala gharama. Kwa bidhaa unazoziweka ghalani, tumia [bidhaa za ghalani](/inventory/basics/).

## Ankara zinazojirudia

Kwa mteja unayemtoza kiasi kilekile kila mwezi, andaa ankara ya mauzo inayojirudia chini ya `Settings` → `Recurring Transactions`, au fungua ankara iliyopo na utumie `Copy to` → `New Recurring Sales Invoice`. Tazama [Miamala inayojirudia](/customize/recurring-transactions/).

## Ripoti zenye manufaa

| Ripoti | Inaonyesha |
|---|---|
| `Aged Receivables` | Ankara ambazo hazijalipwa kulingana na umri wake |
| `Sales Invoice Totals by Customer` | Uliyemuuzia zaidi katika kipindi fulani |
| `Sales Invoice Totals by Item` | Ulichouza zaidi |
| `Sales Invoice Totals by Custom Field` | Mauzo yaliyopangwa kwa sehemu yako mwenyewe, kama muuzaji |

Ripoti hizo tatu za jumla huhesabu ankara za mauzo tu. Mauzo yaliyorekodiwa kama stakabadhi bila ankara hayamo ndani yake, kwa hiyo jumla zake zinaweza kuwa chini kuliko akaunti zako za mauzo.

`Sales Invoice Totals by Custom Field` inaweza kupanga kwa sehemu maalum iliyo kwenye ankara, kwenye mstari wa ankara, kwa mteja, kwenye bidhaa ya ghalani au kwenye kitu kisicho cha ghalani. Hilo linajibu maswali mengi: mauzo kwa kila muuzaji (sehemu kwenye ankara), kwa kila nchi (sehemu kwa mteja), kwa kila chapa (sehemu kwenye bidhaa). Mauzo ambayo sehemu hiyo ni tupu huachwa nje ya ripoti. Tazama [Sehemu maalum](/customize/custom-fields/).
