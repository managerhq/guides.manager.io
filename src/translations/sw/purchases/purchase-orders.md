---
title: "Nukuu za bei za manunuzi, maagizo na stakabadhi za kupokelea mizigo"
navTitle: "Maagizo na stakabadhi za mizigo"
description: "Waulize wasambazaji bei, toa maagizo, na urekodi kuwasili kwa bidhaa kando na ankara."
sourceHash: "5aa6aea78fda"
---
Hati hizi tatu zinaizunguka ankara ya manunuzi. Hakuna hata moja inayoathiri akaunti zako.

| Hati | Inasema | Inaathiri akaunti | Inaathiri idadi ya bidhaa ghalani |
|---|---|---|---|
| Nukuu ya bei ya manunuzi | “Hiki kingegharimu kiasi gani?” au “Hiki ndicho msambazaji alichotoa” | Hapana | Hapana |
| Agizo la manunuzi | “Tunaagiza hiki” | Hapana | `Qty on order` |
| Ankara ya manunuzi | “Tunadaiwa na msambazaji” | Ndiyo | Ndiyo |
| Stakabadhi ya kupokelea mizigo | “Bidhaa zimefika” | Hapana | Ndiyo |

Tumia unachohitaji tu. Biashara inayonunua dukani papo hapo haihitaji hata moja.

## Mnyororo

Kila moja inaweza kunakiliwa kwenda inayofuata kwa `Copy to`:

1. Nukuu ya bei ya manunuzi → `New Purchase Order`
2. Agizo la manunuzi → `New Goods Receipt` bidhaa zinapofika
3. Agizo la manunuzi → `New Purchase Invoice` ankara inapofika

Hati mpya inaunganishwa na ile iliyotokana nayo.

`Copy to` pia inavuka kutoka mauzo kwenda manunuzi. Ikiwa unanunua bidhaa pale tu mteja anapokuwa ameziagiza, fungua kadirio la ankara ya mauzo, ombi la kuuza bidhaa au ankara ya mauzo na utumie `Copy to` → `New Purchase Order`. Mistari inahamia na wewe unachagua msambazaji. Mistari inapotoka kwa wasambazaji kadhaa, nakili mara moja kwa kila mmoja na ufute mistari isiyohusika.

## Nukuu za bei za manunuzi

Washa `Purchase Quotes`, jina la Manager la nukuu za bei za manunuzi. Zitumie kurekodi bei zinazotolewa na wasambazaji, au kutuma ombi.

Weka tiki kwenye `Request for quotation` ili kutoa hati inayoorodhesha unachotaka bila bei, ya kuwatumia wasambazaji.

Msambazaji anapojibu, ama uhariri ombi, uondoe tiki kwenye `Request for quotation` na ujaze bei zake, ama uliache ombi kama lilivyo na uingize bei alizotoa kama nukuu ya pili ya bei ya manunuzi. Njia ya pili inahifadhi kumbukumbu ya zote mbili.

| Hali | Lini |
|---|---|
| `Active` | Iko wazi |
| `Accepted` | Agizo la manunuzi au ankara ya manunuzi imetengenezwa kutoka kwake |
| `Cancelled` | Uliweka tiki kwenye `Cancelled` |

## Maagizo ya manunuzi

Washa `Purchase Orders`. Bofya `New Purchase Order`, ingiza msambazaji na mistari, kisha umtumie msambazaji kwa `Email`, `PDF` au `Print`.

| Safu | Maana |
|---|---|
| `Order Amount` | Thamani ya agizo |
| `Invoice Amount` | Jumla ya ankara za manunuzi zilizounganishwa nalo |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` au `Invoiced` |
| `Qty on order` | Kwa bidhaa za ghalani: kile ambacho bado hakijatolewa ankara wala kupokelewa |
| `Status` | `Pending`, `Completed` au `Cancelled` |

Agizo la manunuzi la bidhaa za ghalani linaongeza `Qty on order` ya bidhaa hizo, jambo linalokujulisha kwamba bidhaa ziko njiani kabla hujaagiza tena kimakosa.

`Status` inakuambia kama agizo bado linahitaji kushughulikiwa:

- `Pending` wakati bidhaa yoyote ya ghalani iliyomo haijatolewa ankara wala kupokelewa.
- `Completed` mara kila bidhaa ya ghalani iliyomo inapokuwa ama imetolewa ankara ama imepokelewa, lolote litakalotangulia.
- `Cancelled` ikiwa uliweka tiki kwenye `Cancelled`.

Mojawapo linatosha, kwa sababu kuanzia hapo Manager inafuatilia bidhaa kwa msambazaji, si kwa agizo. Bidhaa zilizotolewa ankara lakini bado hazijapokelewa zinaonekana katika `Qty to receive`. Bidhaa zilizopokelewa lakini bado hazijatolewa ankara zinaonekana katika `Qty awaiting invoice`. Zote mbili ni safu kwenye vichupo vya `Suppliers` na `Inventory Items`. Kwa hiyo agizo lenye hali ya `Completed` bado linaweza kuwa na bidhaa au ankara inayosubiriwa, na hapo ndipo pa kuitafuta. Kwa sababu za jambo hili, tazama [Kwa nini inafanya kazi hivi](/inventory/quantities/#why-it-works-this-way).

Agizo lisilo na bidhaa za ghalani linakuwa `Completed` mara ankara zilizounganishwa nalo zinapofikia `Order Amount`. Ikiwa agizo lina bidhaa za ghalani pamoja na mistari mingine, `Status` inafuata bidhaa za ghalani pekee, kwa hiyo angalia `Invoice Status` pia.

Mistari ya agizo la manunuzi inaweza kubeba `Project`. Kichupo cha [Miradi](/accountants/divisions-and-projects/) kinaonyesha maagizo ya manunuzi ambayo hayajatolewa ankara kama gharama zilizokwisha kuahidiwa.

Weka tiki kwenye `Cancelled` kwa agizo ambalo halitatekelezwa.

## Stakabadhi za kupokelea mizigo

Stakabadhi ya kupokelea mizigo inarekodi kwamba bidhaa zimefika kwa hakika. Ina idadi na haina bei.

### Je, ninahitaji stakabadhi za kupokelea mizigo?

| Hali yako | Utumie stakabadhi za kupokelea mizigo? |
|---|---|
| Huweki bidhaa ghalani | Hapana |
| Bidhaa na ankara vinafika pamoja, au karibu pamoja | Hapana. Weka tiki kwenye `Also acts as goods receipt` kwenye ankara za manunuzi |
| Bidhaa zinafika kabla au baada ya ankara, na unahitaji kujua nini hakijafika | Ndiyo |
| Una maghala kadhaa na unahitaji kurekodi bidhaa zilikwenda wapi | Ndiyo |

::: warning Ikiwa unanunua bidhaa za ghalani, chagua mojawapo ya njia hizi mbili
Ankara ya manunuzi ya bidhaa za ghalani inazifanya bidhaa kuwa zako ndani ya Manager, lakini haiziweki kwenye rafu yako. Zinasubiri kwenye `Qty to receive` hadi stakabadhi ya kupokelea mizigo iingizwe, au ankara iwe na tiki kwenye `Also acts as goods receipt`.

Ikiwa hutaki stakabadhi za kupokelea mizigo, weka tiki kwenye `Also acts as goods receipt` ndani ya `Form Defaults` kwa ankara za manunuzi.
:::

### Tengeneza stakabadhi ya kupokelea mizigo

Washa `Goods Receipts`. Nakili kutoka kwenye agizo la manunuzi au ankara, au bofya `New Goods Receipt`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Bidhaa zilifika lini |
| `Reference` | Namba yako, au namba ya uthibitisho wa kufikisha bidhaa wa msambazaji |
| `From` | Msambazaji |
| `To` | Ghala ambalo bidhaa ziliingia |
| Viungo vya agizo na ankara | Agizo la manunuzi na ankara ya manunuzi |
| Mistari | `Item`, `Qty` |

Inaongeza `Qty on hand`. Ikiwa msambazaji tayari ametoa ankara ya bidhaa hizo, inapunguza `Qty to receive`. Ikiwa bado, inaongeza `Qty awaiting invoice`, ambayo inapungua tena unapoingiza ankara ya manunuzi. Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

## Bidhaa zilizofika pungufu

Msambazaji analeta 80 kati ya 100 zilizoagizwa.

1. Stakabadhi ya kupokelea mizigo ya 80. `Qty on hand` inaongezeka kwa 80, na `Qty awaiting invoice` inaonyesha 80 hadi ankara iingizwe.
2. Akitoa ankara ya zote 100, `Qty to receive` inaonyesha 20 hadi zilizobaki zifike.
3. Akitoa ankara ya 80 tu, agizo linaonyesha `Partially Invoiced` na `Qty on order` inaonyesha 20.
