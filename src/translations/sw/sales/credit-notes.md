---
title: "Hati za krediti na marejesho ya fedha"
description: "Punguza kiasi ambacho mteja anadaiwa kutokana na bidhaa zilizorudishwa, makosa au punguzo, na umrudishie fedha."
sourceHash: "d6652e82c708"
---
Hati ya krediti ni kinyume cha ankara. Kwenye skrini Manager huiita “Hati ya wadai”, na kichupo chake “Hati za wadaiwa”. Hupunguza kiasi ambacho mteja anadaiwa na hupunguza mapato yako kwa kiasi kilekile. Itumie pale ambapo:

- mteja anarudisha bidhaa,
- ulimtoza zaidi,
- mnakubaliana punguzo baada ya ankara kutolewa, au
- ankara haikupaswa kutolewa na mteja tayari anayo.

Washa `Credit Notes` kupitia `Customize`.

## Tengeneza hati ya krediti

Njia ya haraka zaidi ni kuanzia kwenye ankara: ifungue, `Copy to` → `New Credit Note`. Manager hunakili mteja na mistari, na huiunganisha hati ya krediti na ankara. Ondoa mistari ambayo haihusiki na krediti hii, na urekebishe idadi au bei.

Au bofya `New Credit Note` kwenye kichupo cha `Credit Notes`.

| Sehemu | Cha kuingiza |
|---|---|
| `Issue date` | Tarehe ya krediti |
| `Reference` | Namba ya hati ya krediti |
| `Customer` | Mteja anayepewa krediti |
| `Sales Invoice` | Ankara inayohusika. Iache ikionyesha `Automatic` ili Manager iielekeze krediti kwenye ankara za zamani zaidi za mteja |
| Mistari | Kinachopewa krediti: bidhaa au akaunti ileile, idadi na bei kama kwenye ankara |
| `Amounts are tax inclusive` | Kama kwenye ankara |
| `Also acts as delivery note` | Kwa bidhaa za ghalani zilizorudishwa: bidhaa hurudi ghalani kupitia hati hii ya krediti |

Ingiza idadi na kiasi kama namba chanya. Hati ya krediti tayari inamaanisha “kutoa”.

::: tip Punguzo la bei bila kitu chochote kurudishwa
Ikiwa unapunguza bei ya bidhaa ya ghalani na mteja anabaki na bidhaa, acha `Qty` tupu kwenye mstari huo na uingize kiasi cha punguzo kwenye `Unit price`. Bila idadi, hati ya krediti hupunguza mapato na haigusi akiba ya bidhaa.
:::

Ikiwa unatumia uthibitisho wa kufikisha bidhaa na huweki tiki kwenye `Also acts as delivery note`, rekodi bidhaa zinazorudi kwa [uthibitisho wa kufikisha bidhaa](/sales/delivery-notes/) wenye `Qty` hasi.

## Inafanya nini

Hati ya krediti ya 200 pamoja na kodi ya 10%:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Mauzo | 200.00 | |
| Kodi inayopaswa kulipwa | 20.00 | |
| Wadaiwa (mteja) | | 220.00 |

- Ikiwa ankara haijalipwa, kiasi chake kilichosalia kulipwa hupungua kwa 220.
- Ikiwa ankara ilikuwa imeshalipwa, mteja sasa ana krediti ya 220 kwenye akaunti yake. Hali yake huwa `Overpaid`.

Kwa bidhaa za ghalani, bidhaa zilizorudishwa hurudi kwenye `Inventory on hand` na gharama ya mauzo hubatilishwa.

## Mrudishie mteja fedha

Ikiwa mteja ana krediti na anataka arudishiwe fedha badala ya kuibakiza kwa ajili ya wakati ujao, rekodi malipo:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, kisha chagua mteja.
3. Mstari: `Account` `Accounts receivable`, kisha mteja. Kiasi: fedha zinazorudishwa.
4. `Create`.

Salio la mteja hurudi kuwa sifuri. Ingiza kiasi kama namba chanya. Ikiwa fedha zinazorudishwa zinahusu ankara moja, ichague kwenye `Invoice`; vinginevyo iache kwenye `Automatic`.

::: warning Malipo huhamisha fedha tu
Malipo ya kurudisha fedha yanayokwenda kwenye `Accounts receivable` hayapunguzi mapato yako wala kodi yako, wala hayarudishi bidhaa ghalani. Hati ya krediti ndiyo hufanya hivyo. Ikiwa mteja anastahili kurudishiwa fedha kwa sababu ya bidhaa alizorudisha au kwa kutozwa zaidi, toa hati ya krediti kwanza, kisha ulipe krediti inayotokana nayo.
:::

## Kurudisha fedha za mauzo ya fedha taslimu

Mauzo yaliyorekodiwa kwa stakabadhi bila ankara hayakuwahi kupita kwenye `Accounts receivable`, kwa hiyo hati ya krediti haina cha kupunguza. Batilisha mauzo kwa njia ileile yaliyorekodiwa: kwa stakabadhi, ukitumia namba hasi.

1. Fungua stakabadhi ya awali na ubofye `Clone`, au anza `New Receipt`.
2. Bakiza mstari mmoja kwa kila kitu kinachorudishiwa fedha, ukiwa na `Item` au `Account` ileile na `Tax Code` ileile kama kwenye mauzo.
3. Fanya `Qty` iwe hasi kwa bidhaa zinazorudi. Ikiwa hakuna safu ya `Qty`, weka tiki kwenye `Column` → `Qty`. Kwa punguzo la bei bila kitu kurudishwa, acha `Qty` tupu na uingize kiasi kama namba hasi.
4. `Create`. Stakabadhi ina jumla hasi: fedha hutoka kwenye akaunti ya benki, na mapato na kodi hupungua.

::: warning Usirudishe fedha za mauzo ya bidhaa kwa kutumia malipo
Kwenye malipo, bidhaa ya ghalani humaanisha kwamba unainunua. Fedha zilizorudishwa kwa njia hiyo huchukuliwa kama manunuzi: hazibatilishi mauzo wala gharama yake, na hubadilisha wastani wa gharama ya bidhaa. Stakabadhi yenye idadi hasi huchukuliwa kama mauzo yaliyogeuzwa. Bidhaa hurudi kwenye `Inventory on hand` na gharama ya mauzo hurudishwa.
:::

Ikiwa mnunuzi wa fedha taslimu pia amewekwa kama mteja na angependa kuwa na krediti kwenye akaunti yake kuliko kurudishiwa fedha, unaweza kutoa hati ya krediti badala yake.

## Utumie ipi

| Hali | Fanya hivi |
|---|---|
| Ankara ina kosa na bado haijatumwa | Hariri ankara |
| Ankara imetumwa na sehemu yake lazima ibatilishwe | Hati ya krediti ya sehemu hiyo |
| Ankara imetumwa na ina makosa kabisa | Hati ya krediti ya kiasi chote, kisha ankara mpya iliyo sahihi |
| Mauzo ya fedha taslimu yasiyo na ankara yanarudishiwa fedha | Stakabadhi hasi. Tazama [Kurudisha fedha za mauzo ya fedha taslimu](#refunding-a-cash-sale) |
| Mteja alilipa zaidi kwa bahati mbaya | Hakuna hati ya krediti. Malipo ya ziada tayari ni krediti. Yarudishe kwa malipo, au yaache kwa ajili ya ankara inayofuata |
| Mteja hatalipa kamwe | Hati ya krediti ikiwa sheria zako za kodi zinakuruhusu kudai kodi irudishwe; vinginevyo [ingizo la jono](/accountants/journal-entries/) la deni baya |
