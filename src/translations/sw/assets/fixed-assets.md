---
title: "Rasilimali za kudumu na uchakavu"
description: "Rekodi vifaa, magari na majengo, sambaza gharama yake katika miaka unayovitumia, na ushughulikie kuviuza au kuviondoa."
sourceHash: "60f9b8881bfa"
---
Rasilimali ya kudumu ni kitu ambacho biashara inakinunua ili kukitumia kwa miaka kadhaa: gari, mashine, kompyuta, samani, jengo. Gharama yake si gharama ya mwaka unaokinunua. Inasambazwa katika muda wake wote wa matumizi. Sehemu inayotozwa kila mwaka inaitwa **uchakavu**.

::: owner
Unanunua gari la mizigo kwa 20,000 na unatarajia kulitumia kwa miaka mitano. Kama 20,000 zote zingeingia kwenye faida ya mwaka huu, mwaka huu ungeonekana mbaya sana na minne inayofuata ingeonekana mizuri kupita kiasi, ingawa gari lilifanya kazi kwa kiwango kilekile kila mwaka. Uchakavu unatoza sehemu kwa kila mwaka.
:::

## Akaunti tatu

| Akaunti | Aina | Inabeba |
|---|---|---|
| `Fixed assets, at cost` | Rasilimali | Ulicholipa kwa rasilimali hizo |
| `Fixed assets, accumulated depreciation` | Rasilimali (hasi) | Uchakavu wote uliotozwa hadi sasa |
| `Fixed assets - depreciation` | Gharama | Uchakavu uliotozwa katika kipindi |

**Thamani ya vitabuni** = gharama − limbikizo la uchakavu. Ndiyo thamani ambayo rasilimali inaonyeshwa nayo kwenye taarifa ya hali ya kifedha.

## 1. Tengeneza rasilimali

Washa `Fixed Assets` kupitia `Customize`. Bofya `New Fixed Asset`.

| Sehemu | Cha kuingiza |
|---|---|
| `Item code` | Si lazima: namba ya rasilimali |
| `Item name` | Kwa mfano “Gari la kusambaza mizigo, ABC-123” |
| `Description` | Si lazima: namba ya utambulisho, mahali ilipo |
| `Depreciation rate` | Asilimia kwa mwaka. Inatumiwa na jedwali la ukokotoaji wa uchakavu |
| `Division` | Ikiwa unatumia idara |
| Akaunti za udhibiti | Ikiwa ulitengeneza zako maalum, kwa gharama na kwa limbikizo la uchakavu |
| `Custom depreciation expense account` | Ili kutoza uchakavu wa rasilimali hii kwenye akaunti nyingine ya gharama |

Hakuna sehemu ya gharama. Gharama inatoka kwenye muamala ulioinunulia.

## 2. Rekodi ununuzi

Kwenye malipo au ankara ya manunuzi ya rasilimali:

1. Kwenye mstari, chagua akaunti `Fixed assets, at cost`.
2. Chagua rasilimali kwenye sehemu ya `Fixed asset` inayojitokeza.
3. Ingiza kiasi.

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Rasilimali thabiti, kwa gharama (Gari la kusambaza mizigo) | 20,000.00 | |
| Fedha taslimu na usawa | | 20,000.00 |

`Acquisition cost` ya rasilimali sasa inaonekana kwenye kichupo cha `Fixed Assets`.

Kutengeneza rasilimali hakurekodi chochote kwenye akaunti zako. Hadi utakapoingiza ununuzi, inakaa kwenye kichupo cha `Fixed Assets` bila gharama. Hati utakayotumia inategemea jinsi ulivyolipa:

| Ulivyoinunua | Rekodi |
|---|---|
| Ulilipa papo hapo kutoka akaunti ya benki au ya fedha taslimu | Malipo |
| Kwa mkopo kutoka kwa msambazaji | [Ankara ya manunuzi](/purchases/purchase-invoices/) |
| Mtu alilipa kutoka mfukoni mwake | [Dai la matumizi](/purchases/expense-claims/) |
| Kwa mkopo uliomlipa msambazaji moja kwa moja | [Ingizo la jono](/accountants/journal-entries/): debiti `Fixed assets, at cost` → rasilimali, krediti akaunti ya mkopo |

::: note Marejesho ya mkopo si sehemu ya rasilimali
Mkopo unapolipia rasilimali, tengeneza kwanza akaunti ya dhima kwa ajili ya mkopo huo. Marejesho yanakwenda kwenye akaunti hiyo ya mkopo, na riba kwenye akaunti ya gharama. Hayabadilishi gharama ya rasilimali, uchakavu wake wala thamani yake ya vitabuni.
:::

Gharama za baadaye zinazoiboresha rasilimali, kama injini mpya, zinaongezwa kwa njia ileile. Matengenezo na huduma za kawaida ni gharama za kawaida.

Ikiwa ulikuwa tayari unaimiliki rasilimali kabla ya kuanza kutumia Manager, ingiza gharama yake na uchakavu wake hadi sasa chini ya `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Rekodi uchakavu

Manager haitozi uchakavu kiotomatiki. Wewe ndiye unayeingiza uchakavu, kwa kawaida mara moja kwa mwaka au mara moja kwa mwezi.

Washa `Depreciation Entries`. Bofya `New Depreciation Entry`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Siku ya mwisho ya kipindi |
| `Reference`, `Description` | Si lazima |
| Mistari | `Fixed asset` na `Amount` kwa kila rasilimali |

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Uchakavu - Rasilimali za Kudumu | 4,000.00 | |
| Limbikizo la uchakavu, wa rasiimali (Gari la kusambaza mizigo) | | 4,000.00 |

Manager inajumlisha unachoingiza. Kwenye kichupo cha `Fixed Assets`, bofya tarakimu ya `Depreciation` ya rasilimali ili kuona kila ingizo lililofanywa kwa ajili yake.

::: example Mstari mnyoofu, kila mwezi
Mashine ya kufungashia inagharimu 10,500 na inatarajiwa kudumu miaka 10, yaani miezi 120. Kila mwezi unaingiza 10,500 ÷ 120 = 87.50.
:::

### Iache Manager ikokotoe

`Reports` → `Depreciation Calculation Worksheet` inakukokotolea viwango hivyo.

1. Bofya `New Report` na uingize kipindi.
2. Kwa kila rasilimali inaonyesha uchakavu inaoukokotoa, uchakavu ambao umeshauingiza kwa kipindi hicho, na tofauti.
3. Bofya `New Depreciation Entry` kwenye ripoti. Manager inajaza ingizo la uchakavu lenye tofauti hizo, lenye tarehe ya siku ya mwisho ya kipindi. Kagua tarakimu, badilisha unazohitaji kubadilisha, na ubofye `Create`.

Jedwali hilo linatumia njia ya **salio linalopungua**: kila kipindi linatumia `Depreciation rate` ya rasilimali kwenye thamani ya vitabuni ya mwanzo wa kipindi, kwa uwiano wa idadi ya siku. Rasilimali zilizonunuliwa katikati ya kipindi zinatozwa uchakavu kuanzia siku uliyozinunua.

Mambo mawili ya kujua:

- **Fanya kazi kwa mpangilio wa tarehe.** Jedwali linaanzia kwenye thamani ya vitabuni ya kila rasilimali katika siku ya kwanza ya kipindi. Ikiwa uchakavu wa kipindi cha awali haujaingizwa bado, thamani hiyo ya vitabuni ni kubwa mno na matokeo pia. Ingiza vipindi vya awali kwanza.
- **Kiwango ni kwa siku 365.** Uchakavu wa siku moja ni kiwango cha mwaka ÷ 365, kwa hiyo mwaka mrefu unatoa kiasi kikubwa kidogo sana kuliko mwaka wa kawaida.

### Njia mbili zikilinganishwa

| Njia | Kiasi cha kila mwaka | Mwenendo |
|---|---|---|
| Mstari mnyoofu | Gharama × kiwango | Kilekile kila mwaka, hadi sifuri |
| Salio linalopungua | Thamani ya vitabuni × kiwango | Kikubwa mwanzoni, kidogo baadaye, hakifiki sifuri kabisa |

<div data-widget="depreciation"></div>

Ikiwa unatumia mstari mnyoofu, au njia yoyote ambayo kanuni zako za kodi zinaagiza, kokotoa viwango mwenyewe na uviandike kwenye ingizo la uchakavu. Jedwali hilo ni msaada, si sharti.

## Soma kichupo cha Rasilimali za Kudumu

| Safu | Maana |
|---|---|
| `Acquisition cost` | Jumla ya ulicholipa |
| `Depreciation` | Limbikizo la uchakavu |
| `Book value` | Gharama ukitoa uchakavu |
| `Status` | `Active` au `Disposed` |

`Reports` → `Fixed Asset Summary` inaonyesha gharama, uchakavu na thamani ya vitabuni kwa kipindi: daftari la rasilimali za kudumu.

## 4. Uza au ondoa rasilimali

Rasilimali inapouzwa, inapotupwa, inapopotea au inapotolewa bure, iondoe kwenye taarifa ya hali ya kifedha. Vinginevyo gharama na limbikizo la uchakavu vinaendelea kukua vikiwa na rasilimali ambazo huna tena.

Fanya kwa mpangilio huu:

1. **Toza uchakavu** hadi tarehe ya kuiondoa, ikiwa huo ndio utaratibu wako.
2. **Ikiwa uliiuza, rekodi mauzo kwanza.** Ingiza stakabadhi (au ankara ya mauzo, ikiwa mnunuzi analipa baadaye) yenye tarehe ya siku ya kuiondoa au kabla yake. Kwenye mstari chagua akaunti `Fixed assets, at cost` kisha rasilimali, na uingize bei ya mauzo. Hili linapunguza thamani ambayo rasilimali imeandikwa nayo kwenye vitabu vyako.
3. **Iwekee alama kuwa imeondolewa.** Hariri rasilimali, weka tiki kwenye `Disposed fixed asset`, ingiza `Date of disposal` na ubofye `Update`.

Katika tarehe ya kuiondoa Manager inaondoa chochote kilichobaki kwa rasilimali hiyo kwenye `Fixed assets, at cost` na kwenye `Fixed assets, accumulated depreciation`, na kuweka tofauti kwenye akaunti ya gharama `Fixed assets - loss on disposal`. Ili kutumia akaunti nyingine, ichague kwenye sehemu ya `Account` inayojitokeza kando ya tarehe.

Kwa kuwa bei ya mauzo ilikwisha kutolewa kwenye rasilimali, kiasi kinachofika kwenye `Fixed assets - loss on disposal` ni thamani ya vitabuni ukitoa bei ya mauzo: hasara yako kwenye mauzo. Ikiwa uliuza kwa zaidi ya thamani ya vitabuni ni gharama hasi, yaani faida. Ikiwa uliitupa rasilimali na hukupata chochote, ni thamani yote ya vitabuni.

::: example
Gari liligharimu 20,000 na lina limbikizo la uchakavu la 12,000, kwa hiyo thamani yake ya vitabuni ni 8,000. Unaliuza kwa 9,500.

Stakabadhi:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Fedha taslimu na usawa | 9,500.00 | |
| Rasilimali thabiti, kwa gharama (Gari la kusambaza mizigo) | | 9,500.00 |

Kuondolewa, kunakofanywa na Manager:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Limbikizo la uchakavu, wa rasiimali (Gari la kusambaza mizigo) | 12,000.00 | |
| Rasilimali thabiti, kwa gharama (Gari la kusambaza mizigo) | | 10,500.00 |
| Hasara ya kuharibika - Rasilimali ya Kudumu | | 1,500.00 |

Krediti ya 1,500 kwenye akaunti ya gharama: faida ya 1,500 kwenye mauzo.
:::

::: warning Rekodi mauzo kabla ya kuweka tiki
Rasilimali iliyoondolewa haiwezi tena kuchaguliwa kwenye miamala mipya, na ni viasi tu vyenye tarehe ya siku ya kuiondoa au kabla yake ndivyo vinavyojumuishwa katika kuiondoa. Ikiwa umeshaiondoa rasilimali, ama uondoe tiki, uingize mauzo na uweke tiki tena, ama urekodi stakabadhi moja kwa moja kwenye `Fixed assets - loss on disposal`. Kiasi cha faida ni kilekile kwa njia zote mbili.
:::

`Reports` → `Fixed Asset Summary` inaonyesha habari nzima ya kipindi. Kwa kila rasilimali, manunuzi yanaonekana chini ya `Acquisition cost`, mauzo yaliyorekodiwa kama ilivyoelezwa hapo juu chini ya `Consideration received`, na viasi vilivyoondolewa wakati wa kuiondoa chini ya `Profit (loss)`. Mauzo yaliyorekodiwa moja kwa moja kwenye `Fixed assets - loss on disposal` hayaonekani kwenye ripoti hii, kwa sababu hayakuingizwa kwenye rasilimali.

Rasilimali iliyoondolewa inabaki kwenye kichupo cha `Fixed Assets` ikiwa na hali ya `Disposed`, na historia yake inahifadhiwa.

## Kufuta gharama yote katika mwaka wa kwanza

Baadhi ya kanuni za kodi zinakuruhusu kukata gharama yote ya rasilimali katika mwaka unaoinunua. Hata hivyo tengeneza rasilimali na urekodi ununuzi kama ilivyoelezwa hapo juu. Kisha ingiza ingizo la uchakavu la gharama yote. Rasilimali inabaki kwenye daftari lako ikiwa na thamani ya vitabuni ya sifuri, na hivyo ndivyo unavyotaka: bado unaimiliki, na ukiiuza baadaye bei ya mauzo ni faida.

Ikiwa kanuni hizo zinataka rasilimali iendelee kutumika kwa idadi fulani ya miaka, fuatilia kwa [sehemu maalum](/customize/custom-fields/) kwenye rasilimali za kudumu, kwa mfano tarehe ilipoanza kutumika, njia iliyotumika na tarehe ambayo kipindi kinaisha. Zikionyeshwa kama safu, zinakigeuza kichupo cha `Fixed Assets` kuwa daftari unaloweza kulikagua kabla ya kuondoa chochote.

## Vitu vya thamani ndogo

Biashara nyingi huweka kiwango ambacho chini yake ununuzi ni gharama tu, hata kama kitu hicho kinadumu kwa miaka: stepla, kiti. Kanuni zako za kodi zinaweza kuwa zimekuwekea kiwango hicho.
