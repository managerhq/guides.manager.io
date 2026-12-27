---
title: "Uthibitisho wa kufikisha bidhaa"
description: "Rekodi bidhaa zinazoondoka kwenye eneo lako la biashara kando na kuzitolea ankara."
sourceHash: "e7ca13e9f2eb"
---
Uthibitisho wa kufikisha bidhaa huorodhesha bidhaa zilizokabidhiwa kwa mteja. Una idadi lakini hauna bei. Husafiri pamoja na bidhaa, na mteja huutia saini.

Katika Manager, uthibitisho wa kufikisha bidhaa hubadilisha idadi ya bidhaa ghalani tu. Haugusi akaunti zako kamwe.

## Je, ninahitaji uthibitisho wa kufikisha bidhaa?

| Hali yako | Utumie uthibitisho wa kufikisha bidhaa? |
|---|---|
| Unauza huduma | Hapana |
| Bidhaa huondoka unapotoa ankara, au karibu na wakati huo | Hapana. Badala yake weka tiki kwenye `Also acts as delivery note` kwenye ankara zako |
| Unasafirisha bidhaa kabla au baada ya kutoa ankara, na unahitaji kujua nini bado hakijafikishwa | Ndiyo |
| Una maghala kadhaa na unahitaji kurekodi bidhaa zilitoka ghala lipi | Ndiyo |

::: warning Ikiwa unauza bidhaa za ghalani, chagua mojawapo ya njia hizi mbili
Katika Manager, ankara ya bidhaa za ghalani peke yake haiondoi bidhaa kwenye rafu yako. Hurekodi kwamba mteja anakudai bidhaa (`Qty to deliver`). Bidhaa huondoka kwenye `Qty on hand` unapoingiza uthibitisho wa kufikisha bidhaa, au ankara ikiwa imewekewa tiki kwenye `Also acts as delivery note`.

Usipofanya lolote kati ya hayo mawili, `Qty on hand` haipungui kamwe. Ikiwa hutaki uthibitisho wa kufikisha bidhaa, weka tiki kwenye `Also acts as delivery note` ndani ya `Form Defaults` za ankara za mauzo ili iwe imewashwa kwenye kila ankara mpya.
:::

## Tengeneza uthibitisho wa kufikisha bidhaa

Washa `Delivery Notes`. Njia ya kawaida ni kuanzia kwenye ankara au kwenye ombi la kuuza bidhaa: lifungue kisha `Copy to` → `New Delivery Note`.

| Sehemu | Cha kuingiza |
|---|---|
| `Delivery date` | Siku ambayo bidhaa ziliondoka |
| `Reference` | Namba ya uthibitisho wa kufikisha bidhaa |
| `From` | Mahali bidhaa zilipo ambapo bidhaa ziliondokea |
| `To` | Mteja |
| `Order number`, `Invoice number` | Viungo vya ombi la kuuza bidhaa na ankara ya mauzo |
| `Delivery address` | Kutoka kwenye rekodi ya mteja |
| Mistari | `Item`, `Description`, `Qty` |

Mambo ya kufahamu kuhusu fomu hii:

- `Delivery address` hujazwa pale tu ambapo mteja ana `Delivery address` kwenye rekodi yake. Manager haitumii anuani ya malipo badala yake, kwa hiyo andika anuani ikiwa sehemu hiyo ni tupu.
- Uthibitisho mmoja wa kufikisha bidhaa hutoa bidhaa kutoka mahali pamoja tu pa kuhifadhia bidhaa. Bidhaa zinazoondoka kutoka mahali pawili zinahitaji uthibitisho miwili.
- Kiungo cha ombi la kuuza bidhaa ndicho kinachomwezesha Manager kuachilia `Qty reserved` ya ombi na kubaini `Status` yake. `Copy to` hukujazia viungo hivyo. Ukiandika uthibitisho wa kufikisha bidhaa kuanzia mwanzo, chagua ombi na ankara wewe mwenyewe.
- `Custom title` hubadilisha jina la hati, kwa mfano kuwa “Orodha ya Vifurushi”.
- Bidhaa zinazorudi kutoka kwa mteja: ingiza uthibitisho wa kufikisha bidhaa wenye `Qty` hasi unaoambatana na [hati ya krediti](/sales/credit-notes/), isipokuwa kama hati ya krediti imewekewa tiki kwenye `Also acts as delivery note`.

## Unafanya nini

Kwa kila bidhaa ya ghalani iliyo kwenye uthibitisho:

- `Qty on hand` hupungua.
- `Qty to deliver` hupungua, ikiwa mteja tayari ametolewa ankara ya bidhaa hizo.
- `Qty to invoice` huongezeka, ikiwa bado hajatolewa. Hupungua tena unapomtolea ankara.

`Qty owned` haibadiliki: umiliki huhamia kwa mteja pamoja na ankara, si pamoja na ufikishaji. Hili limeelezwa kwa mfano unaoweza kuuchezea kwenye [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

## Ona kilichosalia kufikishwa

- Kichupo cha `Customers`, safu ya `Qty to deliver`: bofya namba ili kuona bidhaa.
- Kichupo cha `Inventory Items`, safu ya `Qty to deliver`: bofya namba ili kuona wateja.
- Kichupo cha `Sales Orders`, safu ya `Qty reserved`: bidhaa zilizo kwenye maombi ambazo hazijatolewa ankara wala kufikishwa.

## Ona kilichosalia kutolewa ankara

Bidhaa ulizofikisha kabla ya kutoa ankara ni rahisi kuzisahau. Manager huziweka mbele ya macho yako:

- Kichupo cha `Customers`, safu ya `Qty to invoice`: bofya namba ili kuona bidhaa.
- Kichupo cha `Inventory Items`, safu ya `Qty to invoice`: bofya namba ili kuona wateja.
