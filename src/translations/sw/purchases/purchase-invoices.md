---
title: "Ankara za manunuzi"
description: "Ingiza ankara ambazo wasambazaji wanakutumia, ili gharama ihesabiwe katika tarehe sahihi na ujue unadaiwa kiasi gani."
sourceHash: "508da6b0f6c5"
---
Ankara ya manunuzi ni ankara kutoka kwa msambazaji ambayo utailipa baadaye. Huitengenezi wewe: msambazaji ndiye anayeitengeneza. Unaiingiza kwenye Manager ili vitabu vyako vionyeshe gharama na deni.

::: note Umelipa papo hapo? Huhitaji ankara ya manunuzi
Ukilipa wakati unaponunua, hakuna deni la kurekodi. Ingiza malipo badala yake na uchague akaunti ya matumizi au bidhaa kwenye mstari wake: tazama [Kuchagua akaunti](/banking/receipts-and-payments/#choosing-the-account). Isipokuwa ni manunuzi yenye kodi ya zuio, ambayo lazima yawe ankara hata kama yamelipwa mara moja.
:::

Washa `Suppliers` na `Purchase Invoices` kupitia `Customize`.

## Ingiza ankara ya manunuzi

Fungua `Purchase Invoices` na ubofye `New Purchase Invoice`.

| Sehemu | Cha kuingiza |
|---|---|
| `Issue date` | Tarehe iliyochapishwa kwenye ankara ya msambazaji |
| `Due date` | `Immediate`, `Net` pamoja na idadi ya siku, au `By` pamoja na tarehe |
| `Reference` | Namba ya ankara ya msambazaji |
| `Supplier` | Imetoka kwa nani |
| `Purchase Quote`, `Purchase Order` | Viungo visivyo vya lazima |
| `Description` | Si lazima |

Mistari:

| Safu | Cha kuingiza |
|---|---|
| `Item` | Bidhaa ya ghalani au kitu kisicho cha ghalani, ikiwa unavitumia. Vitu visivyo vya ghalani vinafaa kwa manunuzi pia: kipe kimojawapo akaunti ya manunuzi na bei chini ya `Settings` → `Non-inventory Items`, kwa kitu unachonunua mara kwa mara, na ukikichagua kinajaza mstari |
| `Account` | Ununuzi ulikuwa wa nini: akaunti ya gharama, au rasilimali kama `Fixed assets, at cost` |
| `Description` | Maelezo ya ziada, si lazima |
| `Qty`, `Unit price` | Idadi na bei ya kila kimoja |
| `Discount` | Ikiwa safu ya punguzo imewashwa |
| `Tax Code` | Kodi ya mstari huo, ikiwa unaweza kuidai irudishwe |
| `Project`, `Division` | Ikiwa unazitumia |

Chaguo zilizo chini ya mistari:

| Chaguo | Inafanya nini |
|---|---|
| `Amounts are tax inclusive` | Bei ulizoandika zinajumuisha kodi |
| `Freight-in` | Inaongeza gharama za usafirishaji na nyinginezo kama hizo kwenye gharama ya bidhaa za ghalani zilizo kwenye ankara. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/). Ikiwa usafirishaji unatozwa na mtu mwingine asiye msambazaji wa bidhaa, tazama [Usafirishaji unaotozwa na mtu mwingine](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ikiwa unalazimika kuzuia kodi unapomlipa msambazaji huyu |
| `Also acts as goods receipt` | Kwa bidhaa za ghalani: bidhaa zilifika pamoja na ankara hii. Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/) |
| `Closed invoice` | Inaficha ankara kwenye orodha ambazo unachagua ankara |

Bofya `Create`.

::: warning Namba za msambazaji au zako mwenyewe, si zote mbili
`Reference` inaweza kubeba namba ya ankara ya msambazaji, au unaweza kuweka tiki kwenye `Automatic reference` na kuiacha Manager izipe ankara namba. Utoaji namba wa kiotomatiki unachukua namba kubwa kuliko zote iliyokwisha kutumika na kuongeza moja, kwa hiyo namba moja tu ya ankara ya msambazaji kama 884213 inaifanya namba ya kiotomatiki inayofuata kuwa 884214. Chagua njia moja na uishikilie.
:::

Kwa ankara inayofanana na uliyoiingiza awali, fungua ankara ya awali na ubofye `Clone`. Ikiwa ulitoa agizo la manunuzi, lifungue na utumie `Copy to` → `New Purchase Invoice`. Tazama [Nukuu za bei za manunuzi, maagizo na stakabadhi za kupokelea mizigo](/purchases/purchase-orders/).

::: tip Ambatisha nakala halisi
Baada ya kuhifadhi, ambatisha skani au picha ya ankara ya msambazaji kutoka kwenye skrini ya kutazama. Utaweza kuipata wakati wowote, na mhasibu wako anaweza kuiona bila kuuliza.
:::

## Inafanya nini kwenye akaunti zako

Ankara ya 500 za matengenezo pamoja na kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Matengenezo na vifaa | 500.00 | |
| Kodi inayopaswa kulipwa | 50.00 | |
| Wadai (msambazaji) | | 550.00 |

Kodi uliyolipa inapunguza kiasi unachodaiwa na mamlaka ya kodi, ndiyo maana ni debiti kwenye `Tax payable`.

Ikiwa mstari una bidhaa ya ghalani, kiasi kinakwenda kwenye `Inventory on hand` badala ya gharama. Kinakuwa gharama pale bidhaa zinapouzwa.

## Uchague nini kama akaunti

| Ankara ni ya | Akaunti |
|---|---|
| Gharama ya uendeshaji: pango, umeme, simu, matengenezo | Akaunti ya gharama |
| Bidhaa za kuuza tena ambazo unazifuatilia kama bidhaa za ghalani | Chagua bidhaa ya ghalani kwenye mstari |
| Vifaa, magari, samani | `Fixed assets, at cost`, kisha rasilimali husika. Tengeneza rasilimali kwanza kwenye kichupo cha `Fixed Assets` |
| Kitu ambacho utamtoza mteja | `Billable expenses`, kisha mteja. Tazama [Muda na gharama za kutozwa](/sales/billable-time/) |
| Gharama inayohusu miezi ijayo, kama bima ya mwaka | Akaunti ya rasilimali ya “Gharama zilizolipwa kabla”, inayotolewa mwezi kwa mwezi kwa [ingizo la jono](/accountants/journal-entries/) |

## Hali

Ni zilezile za ankara za mauzo, kwa upande wako:

| Hali | Maana |
|---|---|
| `Coming due` | Haijalipwa, muda wa kulipa haujafika |
| `Overdue` | Haijalipwa, tarehe ya kulipa imepita |
| `Paid in full` | Hakuna kilichobaki kulipwa |
| `Overpaid` | Ulilipa zaidi ya jumla ya ankara |

Kulipa kunaelezwa katika [Kuwalipa wasambazaji](/purchases/paying-suppliers/).

### Ankara inayoonyesha kuwa imelipwa zaidi

`Overpaid` kwenye ankara inamaanisha kwamba kiasi kilichowekwa dhidi yake ni kikubwa kuliko jumla yake. Bofya `Balance due` ya ankara ili kuona kila muamala uliotumika kwake. Chanzo kwa kawaida huwa kimojawapo cha hivi:

| Chanzo | Suluhisho |
|---|---|
| Malipo yaliandikwa kwa kiasi kisicho sahihi | Hariri malipo |
| Malipo yaliwekwa kwenye ankara isiyo sahihi | Hariri malipo na uchague ankara sahihi |
| Kweli ulilipa zaidi | Hariri malipo na uyagawe katika mistari miwili: mmoja kwa jumla ya ankara huku ankara ikiwa imechaguliwa, mwingine kwa kiasi cha ziada huku `Invoice` ikiachwa kwenye `Automatic`. Kiasi cha ziada kinakwenda kwenye ankara nyingine za msambazaji ambazo hazijalipwa, kuanzia yenye tarehe ya kulipwa ya zamani zaidi, au kinasubiri kama salio la kutumiwa na ankara inayofuata |
| Hati ya debiti ilifika baada ya ankara kulipwa | Ama urudishiwe pesa na urekodi stakabadhi dhidi ya ankara, ama uhariri hati ya debiti na ufute sehemu yake ya `Purchase Invoice` ili kiasi hicho kihifadhiwe kwa ajili ya ankara inayofuata |

Mwambie msambazaji unataka lipi: kurudishiwa pesa, au kiasi hicho kibaki kwenye akaunti yako kwake.

## Jumla yako inapotofautiana na ya msambazaji kwa senti moja

Manager inakokotoa punguzo na kodi mstari kwa mstari na kukadiria kila mstari. Baadhi ya wasambazaji hujumlisha mistari kwanza kisha huweka punguzo au kodi mara moja. Njia hizi mbili zinaweza kutofautiana kwa senti moja au mbili.

::: example
Mistari miwili ya 11.55 na 24.59 yenye punguzo la 3%.

- Mstari kwa mstari: 11.20 + 23.85 = **35.05**
- Kwenye jumla: 36.14 × 0.97 = 35.0558, ikikadiriwa kuwa **35.06**
:::

Ankara yako lazima ilingane na ya msambazaji, vinginevyo taarifa yake na `Accounts payable` yako hazitalingana kamwe. Usitumie punguzo la asilimia katika hali hii. Badala yake:

- andika bei zilizokwisha punguzwa kwenye `Unit price` na uongeze senti inayokosekana kwenye mojawapo, au
- badilisha safu ya `Discount` iwe `Exact amount` na uingize punguzo ambazo jumla yake inalingana na kiasi cha msambazaji.

Haijalishi ni mstari upi unaochukua senti hiyo.

Ikiwa tofauti inatokana na kodi, weka tiki kwenye `Amounts are tax inclusive` na uingize bei zinazojumuisha kodi kutoka kwenye ankara ya msambazaji.

## Ankara zinazojirudia

Pango, ada za usajili wa huduma na ukodishaji vinaweza kuwekwa kama ankara za manunuzi zinazojirudia chini ya `Settings` → `Recurring Transactions`. Tazama [Miamala inayojirudia](/customize/recurring-transactions/).

## Kuingiza ankara nyingi kwa haraka

`Batch Create` kwenye kichupo cha `Purchase Invoices` inakuwezesha kubandika safu kutoka kwenye lahajedwali. Tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).
