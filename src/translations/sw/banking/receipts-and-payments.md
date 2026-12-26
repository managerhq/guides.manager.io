---
title: "Stakabadhi na malipo"
description: "Rekodi fedha zinazoingia na zinazotoka. Kila sehemu ya fomu, pamoja na mifano ya hali zinazojitokeza mara kwa mara."
sourceHash: "1afc8d0c0824"
---
**Stakabadhi** hurekodi fedha zinazoingia kwenye akaunti ya benki au ya fedha taslimu. **Malipo** hurekodi fedha zinazotoka kwenye akaunti hiyo. Kwa pamoja, hizi mbili hubeba sehemu kubwa ya kile ambacho biashara ndogo hurekodi.

Fomu hizi mbili zinafanana kama kitu na taswira yake kwenye kioo, kwa hiyo mwongozo huu unaeleza stakabadhi na kutaja pale malipo yanapotofautiana.

## Rekodi stakabadhi

Fungua `Receipts` kisha bofya `New Receipt`.

| Sehemu | Cha kuandika |
|---|---|
| `Date` | Siku ambayo fedha zilipokelewa |
| `Reference` | Si lazima: namba ya stakabadhi, au rejea iliyo kwenye taarifa ya benki |
| `Paid by` | Nani alilipa: `Customer`, `Supplier` au `Other`. Ukichagua `Other` unaweza kuandika jina lolote |
| `Received in` | Akaunti ya benki au ya fedha taslimu ambayo fedha ziliingia |
| `Cleared` | Ni kwa akaunti zinazoweza kuwa na miamala inayosubiri tu. Tazama [Akaunti za benki na fedha taslimu](/banking/bank-accounts/) |
| `Description` | Si lazima: muhtasari wa stakabadhi nzima |

Kisha mistari. Kila mstari husema sehemu ipi ya fedha ilikuwa ya nini.

| Safu | Cha kuandika |
|---|---|
| `Item` | Si lazima. Bidhaa ya ghalani au kitu kisicho cha ghalani. Hujaza sehemu iliyobaki ya mstari |
| `Account` | Fedha zilikuwa za nini |
| `Description` | Maelezo ya ziada, si lazima |
| `Qty`, `Unit price` | Huonekana ukiziwasha safu hizo. Vinginevyo kuna `Amount` moja tu |
| `Tax Code` | Huonekana ukishakuwa na kasma za kodi |
| `Project`, `Division` | Huonekana ikiwa unazitumia na akaunti inaziruhusu |

Bofya `Add line` ili kugawanya stakabadhi moja kwenye akaunti kadhaa. Ukimaliza, bofya `Create`.

Kwenye **malipo**, `Paid by` huwa `Payee` na `Received in` huwa `Paid from`. Mengine yote ni yale yale.

## Kuchagua akaunti

Akaunti hujibu swali “fedha hizi zilikuwa za nini?”.

| Hali | Akaunti ya kuchagua |
|---|---|
| Mauzo ya taslimu | Akaunti yako ya mapato ya mauzo, au chagua bidhaa ya ghalani |
| Mteja analipa ankara | `Accounts receivable`, kisha mteja, kisha ankara |
| Kulipa ankara ya msambazaji | `Accounts payable`, kisha msambazaji, kisha ankara |
| Kulipa bili ambayo hukuwahi kuiingiza kama ankara | Akaunti ya matumizi: pango, umeme, mafuta |
| Mmiliki anaweka fedha au anachukua fedha | `Capital Accounts`, kisha mmiliki |
| Kulipa mshahara wa mwajiriwa | `Employee clearing account`, kisha mwajiriwa |
| Kununua vifaa | `Fixed assets, at cost`, kisha rasilimali husika |
| Kulipa kodi serikalini | `Tax payable` |
| Mkopo uliopokelewa au uliorejeshwa | Akaunti ya mkopo |
| Riba ya benki iliyopokelewa, ada za benki zilizolipwa | Akaunti ya mapato, akaunti ya matumizi |

Ikiwa huna uhakika kama kitu ni mapato au matumizi hata kidogo, soma [Mambo ambayo si mapato wala matumizi](/concepts/not-income-not-expense/).

Ukiacha `Account` tupu, kiasi huenda kwenye `Suspense` hadi utakaporudi na kuchagua akaunti.

## Kodi kwenye stakabadhi na malipo

Viasi vilivyo kwenye stakabadhi na malipo huchukuliwa kuwa **vinajumuisha** kodi, isipokuwa ukisema vinginevyo. Ikiwa ulipokea 110 na kasma ya kodi ni 10%, andika 110, na Manager hukokotoa kuwa 100 ni mapato na 10 ni kodi.

Weka tiki kwenye `Amounts are tax exclusive` ikiwa viasi unavyoandika ni vya kabla ya kodi.

Hii ni kinyume cha ankara, ambako viasi havijumuishi kodi isipokuwa ukiweka tiki kwenye `Amounts are tax inclusive`. Tazama [Kodi kwenye miamala](/tax/tax-on-transactions/).

## Machaguo yaliyo chini ya mistari

| Chaguo | Linachofanya |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Huongeza safu hizo kwenye mistari |
| `Amounts are tax exclusive` | Kodi huongezwa juu ya viasi |
| `Fixed total` | Unaandika jumla iliyopita benki kwa kweli. Mistari ikijumlika kuwa kiasi kingine, tofauti huenda kwenye `Suspense`. Inafaa pale unapoijua jumla lakini bado hujakokotoa mgawanyo wake |
| `Custom title` | Hubadilisha kichwa kwenye hati iliyochapishwa |
| `Footers` | Huongeza maandishi chini ya hati iliyochapishwa |

## Mifano iliyofanyiwa kazi

### Mauzo ya taslimu

Mteja ananunua bidhaa za 55.00, kodi ya 10% ikiwa ndani yake, na analipa taslimu.

- `Received in`: Sanduku la fedha la dukani. `Paid by`: `Other`.
- Mstari: `Account` Mauzo, `Tax Code` 10%, kiasi 55.00.

Manager hurekodi mauzo ya 50.00 na kodi inayodaiwa ya 5.00.

Mauzo ya taslimu si lazima yalipwe kwa noti na sarafu. Ni mauzo yoyote ambayo mteja analipa papo hapo, kwa hiyo ankara haihitajiki. Duka lenye mauzo mengi madogo linaweza kuingiza stakabadhi moja kwa mapato ya siku nzima badala ya moja kwa kila mauzo.

::: note Kile ambacho mauzo ya taslimu hukiacha
Stakabadhi inayokwenda moja kwa moja kwenye akaunti ya mapato au kwenye bidhaa haigusi kamwe `Accounts receivable`. Kwa hiyo haitumii salio la ziada ambalo mteja analo kwako, na haionekani kwenye taarifa ya mteja, hata ukimchagua mteja katika `Paid by`. Ukihitaji lolote kati ya hayo, toa ankara ya mauzo na urekodi stakabadhi dhidi ya ankara hiyo. Ndivyo ilivyo pia unaponunua kwa msambazaji kwa malipo ya kawaida tu.
:::

### Mteja analipa ankara

Njia ya haraka: fungua ankara, bofya `Copy to` → `New Receipt`, chagua akaunti ya benki, bofya `Create`. Tazama [Kulipwa](/sales/getting-paid/).

### Malipo mamoja kwa vitu kadhaa

Unalipa 1,340 kwa duka la vifaa vya ujenzi: 900 za vifaa vya kazi fulani, 240 za zana na 200 za vifaa vya usafi.

- Mistari mitatu, kila mmoja na akaunti yake na kiasi chake.

Taarifa ya benki inaonyesha fedha zilizotoka mara moja za 1,340, na Manager vivyo hivyo, huku matumizi yako yakiwa yamegawanywa ipasavyo.

### Fedha zilizorudishwa na msambazaji

- `Paid by`: `Supplier`, kisha chagua msambazaji.
- Mstari: akaunti ile ile ya matumizi ambayo ununuzi wa awali ulikwenda. Fedha zilizorudishwa hupunguza matumizi hayo.

Ikiwa ununuzi wa awali ulikuwa ankara ya manunuzi yenye hati ya debiti, tumia `Accounts payable` na msambazaji badala yake. Tazama [Hati za debiti](/purchases/debit-notes/).

### Malipo yanayorudishwa

Hundi ya mteja inarudishwa bila kulipwa, au benki inachukua tena fedha zilizowekwa. Tazama [Malipo yaliyorudishwa na yaliyobatilishwa](/banking/bounced-payments/).

## Orodha

Orodha za `Receipts` na `Payments` huonyesha tarehe, lini muamala ulipitishwa na benki, rejea, nani alilipa au alilipwa, akaunti ya benki, maelezo, akaunti zilizotumika na kiasi. Tumia `Search` kutafuta muamala kwa kiasi, jina au rejea.

Uhamisho wa fedha kati ya akaunti haumo kwenye orodha hizi. Una kichupo chake. Aina zote tatu huonekana pamoja unapobofya salio la akaunti kwenye kichupo cha `Bank and Cash Accounts`.

## Hamisha mistari mingi kwenda akaunti nyingine

`Find & recode`, iliyo chini kabisa ya vichupo vya `Receipts` na `Payments`, hubadilisha akaunti au kasma ya kodi kwenye mistari mingi kwa mara moja.

1. Bofya `Find & recode`. Manager huorodhesha mistari ya stakabadhi (au ya malipo), kila mstari peke yake, ili mstari mmoja wa muamala uliogawanywa uweze kubadilishwa bila kugusa mingine.
2. Andika kwenye kisanduku cha kutafutia ili kupunguza orodha. Hutafuta kwenye tarehe, akaunti ya benki, maelezo, akaunti na kasma ya kodi.
3. Weka tiki kwenye mistari ya kubadilisha.
4. Chini kabisa, chagua `Account` mpya, kasma mpya ya kodi, au vyote viwili. Unachokiacha tupu hubaki kilivyo.
5. Bofya `Bulk Update`.

Mistari yenye bidhaa haiorodheshwi, kwa sababu bidhaa ndiyo inayoamua akaunti yake.

::: example Kugawanya akaunti moja ya mapato kuwa tatu
Mtoa huduma za chakula amerekodi kila mauzo kwenye akaunti moja ya “Mauzo”. Sasa anataka kuona harusi na hafla binafsi kila moja peke yake. Anabadilisha jina la “Mauzo” kuwa “Huduma za chakula kwa makampuni”, anaongeza akaunti mbili za mapato, anatafuta stakabadhi za harusi katika `Find & recode`, anaziwekea tiki na kuzihamishia kwenye “Harusi”. Kisha anafanya vivyo hivyo kwa hafla binafsi.
:::

Hii pia ndiyo njia ya haraka ya kurekebisha pale [kanuni ya benki](/banking/bank-rules/) ilipopeleka mistari iliyoingizwa kwenye akaunti isiyo sahihi, au pale mhasibu wako anapoamua mwishoni mwa mwaka kwamba kundi zima la malipo linastahili kuwa kwenye akaunti nyingine ya matumizi.

## Stakabadhi na malipo ambayo huyaandiki mwenyewe

- **Taarifa za benki zilizoingizwa** hukutengenezea stakabadhi na malipo. Tazama [Ingiza taarifa za benki](/banking/import-bank-statements/).
- Stakabadhi na malipo **yanayojirudia**, kama vile pango, yanaweza kuwekwa mara moja tu. Tazama [Miamala inayojirudia](/customize/recurring-transactions/).
- **Nakili kwenda** kutoka kwenye ankara hukujazia stakabadhi au malipo ya ankara hiyo.
