---
title: "Orodha na zana za mkupuo"
description: "Chagua safu, weka thamani za awali za rekodi mpya, hamisha data kwenda kwenye lahajedwali, na unda, badilisha au futa rekodi nyingi kwa mara moja."
sourceHash: "38eaa623057d"
---
Vitufe vinne vidogo vilivyo chini kulia mwa kila orodha hufanya kazi kubwa: `Edit columns`, `Form Defaults`, `Batch Operations` na `Copy to clipboard`.

## Hariri safu

Kila orodha inaweza kuonyesha safu nyingi zaidi kuliko inavyoonyesha mwanzoni.

1. Bofya `Edit columns`.
2. Weka tiki kwenye safu za kuonyeshwa. Ziburute ili kubadilisha mpangilio wake.
3. Bofya `Update`.

Sehemu maalum hutolewa kama safu. Vivyo hivyo safu ya `Timestamp`, inayoonyesha ni lini kila rekodi ilibadilishwa mara ya mwisho.

Chaguo lako huhifadhiwa kwa kichupo hicho.

## Tafuta

Kisanduku cha `Search` huficha mistari isiyo na kile unachoandika. Hutafuta kwenye maandishi ya kila safu inayoonyeshwa: majina, rejea, maelezo, viasi. Mstari ulio chini ya orodha hukuambia ni mistari mingapi imefichwa, ukiwa na kiungo cha kufuta utafutaji.

Jinsi inavyolinganisha:

- Andika maneno kadhaa ili kupunguza matokeo. Mstari lazima uwe na yote, kwa mpangilio wowote: “bob ware” na “ware bob” yote mawili hupata “Bob's Hardware”.
- Sehemu za maneno hulingana, na herufi kubwa na ndogo hazina tofauti.
- Namba na tarehe hulinganishwa kama maandishi. “55” hupata ankara namba 55, na pia salio la 1,550.00.
- Alama za nukuu hazina maana maalum. Ziache.
- Orodha nzima hutafutwa, si ukurasa ulipo tu.
- Ni safu zinazoonyeshwa tu ndizo hutafutwa. Ili kutafuta kwa kitu kingine, ongeza kwanza safu yake kwa `Edit columns`.
- Jumla za safu zilizo chini hubadilika kuwa jumla ya mistari iliyopatikana.

::: example
Mteja anauliza kuhusu kitu alichonunua mwanzoni mwa 2015. Kwenye `Sales Invoices`, tafuta jina lake pamoja na “2015” ili kuona ankara hizo tu.
:::

## Panga

Bofya kichwa cha safu ili kupanga orodha kwa safu hiyo. Kibofye tena ili kugeuza mpangilio.

Kupanga na kutafuta hufanya kazi pamoja: panga kwanza kisha tafuta, au kinyume chake, na vyote viwili huendelea kufanya kazi. `Copy to clipboard` na operesheni za mkupuo hutumia orodha kama ulivyoipunguza.

## Pitia rekodi moja baada ya nyingine

Unapofungua rekodi kwa `View` kutoka kwenye orodha, mishale iliyo juu kulia mwa skrini ya kutazama hukupeleka kwenye rekodi ya kwanza, iliyotangulia, inayofuata na ya mwisho ya orodha hiyo, bila kurudi kwenye orodha. Katikati ya mishale unaona ulipo, kwa mfano 5 / 51.

Mishale hufuata orodha kama ilivyokuwa ulipoiacha, pamoja na utafutaji wako na mpangilio wako. Tafuta mteja kwenye `Sales Invoices`, fungua ankara ya kwanza, kisha pitia ankara za mteja huyo tu.

Kwa vichujio sahihi zaidi, tumia [swali la kina](/reports/custom-reports/).

## Fomu zilizopendekezwa

`Form Defaults` huweka kile ambacho rekodi mpya kwenye kichupo hicho huanza nacho. Kibofye, jaza fomu jinsi rekodi mpya inavyopaswa kuonekana, kisha bofya `Update`. `Reset` hufuta thamani hizo za awali.

Thamani za awali zenye manufaa zaidi:

| Kichupo | Thamani ya awali |
|---|---|
| `Sales Invoices` | `Automatic reference` ikiwa na tiki; masharti yako ya kawaida ya `Due date`; kijachini chenye maelezo ya malipo; `Also acts as delivery note` ikiwa hutumii uthibitisho wa kufikisha bidhaa |
| `Purchase Invoices` | `Also acts as goods receipt` ikiwa hutumii stakabadhi za kupokelea mizigo |
| `Sales Quotes` | `Automatic reference`; siku za `Valid for` |
| `Receipts`, `Payments` | Akaunti yako kuu ya benki |
| Hati yoyote | `Custom theme`; thamani za sehemu maalum |

Thamani za awali huathiri rekodi mpya tu. Ili kubadilisha zilizopo, tumia `Batch Update`.

Mambo ya kujua:

- `Form Defaults` ipo kwenye orodha za rekodi na pia za hati: `Customers`, `Suppliers`, `Inventory Items` na kadhalika.
- Tarehe haiwezi kuwa thamani ya awali. Rekodi mpya huanza na tarehe ya leo.
- `Clone` na `Copy to` huhamisha maudhui ya hati ya asili, nayo huchukua nafasi ya thamani za awali.

### Namba za rejea

Sehemu ya `Reference` kwenye hati hupokea maandishi yoyote: namba yako mwenyewe, namba ya hundi, namba ya ankara ya msambazaji. Badala yake, weka tiki kwenye `Automatic reference` na Manager itajaza namba unapobofya `Create`.

Namba ya kiotomatiki ni moja zaidi ya namba kubwa kuliko zote iliyokwisha kutumika kwenye aina hiyo ya hati. Ili kuipata namba hiyo kubwa, Manager huangalia tarakimu tu zilizo katika kila rejea iliyopo na hupuuza herufi na alama za uakifishaji.

::: warning Viambishi awali na namba za kiotomatiki havichangamani
Ikiwa ankara yako ya mwisho iliandikwa kama “INV2018-45”, Manager huisoma kama 201845, na namba ya kiotomatiki inayofuata ni 201846. Tumia namba tupu kwenye aina yoyote ya hati unayoipa namba kiotomatiki.
:::

Kila aina ya hati ina mfuatano wake. Unaweza kuzipa ankara za mauzo namba kiotomatiki na bado ukaandika namba za wasambazaji wenyewe kwenye ankara za manunuzi.

Ili kuanza mfuatano kwa namba fulani, andika namba hiyo kwenye hati ya kwanza na uweke tiki kwenye `Automatic reference` kuanzia hati ya pili.

## Nakili kwenye ubao wa kunakili

`Copy to clipboard` hunakili orodha kama inavyoonyeshwa, pamoja na safu zako, utafutaji na mpangilio, ili uweze kuibandika kwenye lahajedwali. Hivi ndivyo unavyohamisha data kutoka Manager. Hufanya kazi kwenye kila orodha na kila ripoti.

## Operesheni za Kundi

Orodha kunjuzi ya `Batch Operations` hutoa:

| Operesheni | Hufanya nini |
|---|---|
| `Batch Create` | Huunda rekodi nyingi kutoka kwenye mistari ya lahajedwali |
| `Batch Update` | Hubadilisha rekodi nyingi zilizopo kutoka kwenye mistari ya lahajedwali |
| `Batch Recode` | Hubadilisha sehemu moja kuwa thamani ile ile kwenye rekodi nyingi. Kwa kuhamisha mistari ya stakabadhi na malipo kwenda akaunti nyingine, tazama `Find & recode` kwenye [Stakabadhi na malipo](/banking/receipts-and-payments/) |
| `Batch Delete` | Hufuta rekodi unazoziwekea tiki |
| `Batch View` | Huonyesha hati nyingi kwenye ukurasa mmoja, kwa ajili ya kuchapisha |

::: warning Tengeneza nakala rudufu kwanza
Operesheni za mkupuo hubadilisha mambo mengi kwa mara moja na hakuna njia moja ya kutendua. Tengeneza [nakala rudufu](/admin/backup/) kabla ya operesheni kubwa ya mkupuo.
:::

### Kuunda kwa mkupuo: “Tengeneza miamala ya kuingizwa kwa mkupuo”

Itumie kuingiza wateja, wasambazaji, bidhaa za ghalani, ankara za kianzio, au kitu kingine chochote ulicho nacho kwenye lahajedwali.

1. Kwenye kichupo, chagua `Batch Operations` → `Batch Create`.
2. Bofya `Copy to clipboard`. Hii hunakili **vichwa vya safu** ambavyo Manager inavitarajia.
3. Bandika kwenye lahajedwali. Unapata kichwa kimoja kwa kila sehemu.
4. Jaza mstari mmoja kwa kila rekodi. Acha tupu safu usizozihitaji.
5. Chagua vichwa na mistari yako, vinakili, kisha bandika kwenye kisanduku kilicho ndani ya Manager.
6. Bofya `Next`. Manager huonyesha ilichokielewa.
7. Kikague, kisha bofya `Batch Create`.

Vidokezo:

- Pale safu inaporejelea rekodi nyingine, kama vile mteja kwenye ankara, unaweza kuandika **jina au kasma** ya rekodi hiyo.
- Huna hakika safu inatarajia nini? Unda rekodi moja kwa mkono ikiwa imejazwa kila kitu, kisha fungua `Batch Update` na uinakili. Mstari huo ndio kielelezo chako.
- Acha mstari wa vichwa kama Manager ilivyokupa hasa.
- Jaribu mistari mitatu kwanza.
- Tarehe na namba zinapaswa kuwa katika muundo uliowekwa chini ya `Settings` → `Date & Number Format`.

### Kusasisha kwa mkupuo: “Ingiza miamala kwa mkupuo”

Ni mzunguko ule ule, ukianzia kwenye data iliyopo.

1. Chagua `Batch Update`. Punguza orodha kwanza kwa `Search` au kwa swali la kina ikiwa unataka baadhi ya rekodi tu.
2. `Copy to clipboard` hunakili rekodi pamoja na sehemu zake zote, ikiwemo safu ya ufunguo inayotambulisha kila rekodi.
3. Bandika kwenye lahajedwali na ubadilishe unachohitaji. **Usibadilishe wala kufuta safu ya ufunguo**, na ubakize safu nyingine zote, hata zile usizozibadilisha. Unaweza kufuta mistari usiyotaka kuibadilisha.
4. Nakili kila kitu na ukirudishe, `Next`, kagua, `Batch Update`.

Matumizi ya kawaida: bei mpya za kuuzia kwa bidhaa zote; akaunti ya udhibiti kwa wateja wengi; kuweka tiki kwenye `Also acts as delivery note` katika kila ankara ya zamani.

`Batch Update` haiwezi kuongeza rekodi, kwa sababu mstari mpya hauna ufunguo. Kwa hizo tumia `Batch Create`.

### Kubadilisha sehemu moja kwa mkupuo: “Rekodi wa kundi”

Huweka sehemu moja kuwa thamani moja kwenye kila rekodi unayoichagua. Matumizi ya kawaida: kuhamisha miamala kutoka akaunti moja kwenda nyingine unapounganisha akaunti mbili.

### Futa miamala mingi kwa pamoja

Weka tiki kwenye rekodi kisha thibitisha. Rekodi zinazolindwa na [tarehe ya kufunga](/accountants/lock-date/), na rekodi ambazo rekodi nyingine zinazitegemea, haziwezi kufutwa.

Matumizi ya kawaida: kuondoa taarifa ya benki iliyoingizwa mara mbili au kwenye akaunti isiyo sahihi, na kuondoa rekodi za mfano. Tumia `Search` kwanza ili mistari unayokusudia kuifuta pekee ndiyo iorodheshwe.

### Mtazamo wa Kikundi

Huonyesha hati zilizochaguliwa moja baada ya nyingine kwenye ukurasa mmoja. Chapisha ukurasa huo ili kuzichapisha zote: ankara za mwezi, hati za mishahara za awamu moja ya malipo, uthibitisho wa kufikisha bidhaa wa siku hiyo. Ili kupata PDF moja ya zote, chapisha na uchague printa ya kompyuta yako ya “Save as PDF” (hifadhi kama PDF).

::: example
Mteja ameacha kulipa. Kwenye `Sales Invoices`, tafuta jina lake, chagua `Batch View`, weka tiki kwenye ankara zilizopitisha muda wa kulipwa, na uchapishe seti moja ya nakala ili kuituma pamoja na kikumbusho chako.
:::

## Kunakili hati: “Bonyeza hapo kutekeleza” na “Nakili kwenda”

Kwenye skrini ya kutazama hati:

- `Clone` huanzisha hati mpya ya aina ile ile yenye maudhui yale yale.
- `Copy to` huanzisha hati ya aina nyingine kutokana nayo: kadirio kwenda ombi la kuuza bidhaa, ombi la kuuza bidhaa kwenda ankara, ankara kwenda hati ya krediti, ankara kwenda stakabadhi, hati yoyote kwenda muamala unaojirudia.

Hakuna kati ya hizo inayohifadhi chochote hadi ubofye `Create`, hivyo unaweza kubadilisha hati mpya kwanza.

Nakala ya aina hii hunakili kila kitu isipokuwa rejea. Rejea huanza tupu, au kama `Automatic reference` ikiwa hiyo ndiyo thamani ya awali ya fomu yako, hivyo nakala hairudii kamwe namba ya hati ya asili. Kagua tarehe kabla ya kuhifadhi.

`Copy to` huorodhesha aina za hati ambazo vichupo vyake vimewashwa tu. Bidhaa zinaponakiliwa kutoka hati ya mauzo kwenda hati ya manunuzi, au kinyume chake, kagua bei na akaunti kwenye hati mpya.

Ripoti nazo zina `Clone`. Hunakili mipangilio ya ripoti, si tarakimu zake: nakili ripoti ya kipindi kilichopita kisha ubadilishe tarehe.

## Hesabu ndani ya sehemu za namba

Sehemu za namba kwenye fomu, kama vile `Qty`, `Unit price` na `Amount`, hukubali hesabu badala ya namba. Andika `3*12.5`, `1200/12` au `(40+25)*2` na Manager itatumia jibu lake. Tumia `+`, `-`, `*`, `/` na mabano, bila alama ya sawasawa.

Jumla kwenye fomu husasishwa kadiri unavyoandika. Ikiwa hesabu haijakamilika au si sahihi, sehemu huwekewa alama ya hitilafu hadi uirekebishe. Ni jibu tu ndilo linalohifadhiwa: unapohariri rekodi baadaye unaona namba, si hesabu.

## Viambatanisho

Kwenye skrini ya kutazama hati, na ya rekodi kama vile wateja, wasambazaji na bidhaa za ghalani, unaweza kuambatisha mafaili: ankara iliyoskaniwa, mkataba uliosainiwa, picha ya risiti.

- Ili kuongeza kimoja, bofya `New Attachment` chini ya skrini ya kutazama na uchague faili, au buruta faili hadi kwenye eneo hilo.
- Bofya jina la kiambatanisho ili kukifungua. Kukiondoa kwenye rekodi hakugusi faili la asili lililo kwenye kompyuta yako.
- `Attachments` upande wa juu kulia wa biashara huorodhesha kila faili lililoambatishwa pamoja na rekodi linalohusika nayo. Tumia `Edit` hapo ili kulibadilisha jina.
- Unapotuma hati kwa [barua pepe](/customize/email/), unaweza kutuma viambatanisho vyake pamoja nayo.

Mafaili yaliyoambatishwa huhifadhiwa kando na data nyingine za biashara yako. Weka tiki kwenye `Attachments` unapotengeneza [nakala rudufu](/admin/backup/), la sivyo yataachwa nje.

## Makabrasha

Baadhi ya mafaili hayahusiani na muamala wowote mmoja: ritani ya kodi ya mwaka, mkataba wa upangaji, hati ya bima. Kabrasha ni mahali pa kuyaambatisha.

Washa kichupo cha `Folders` kwa `Customize`, bofya `New Folder` na ulipe `Description`, kama vile “Nyaraka za kodi za 2025”. Kisha fungua kabrasha kwa `View` na uambatishe mafaili kama kwenye rekodi nyingine yoyote.

Kabrasha halina athari yoyote kwenye hesabu zako. Ili kurekodi mengi zaidi kuhusu kila kabrasha, ongeza [sehemu maalum](/customize/custom-fields/) iliyowekwa kwenye makabrasha na uionyeshe kama safu.
