---
title: "Ripoti maalum na maswali ya kina"
navTitle: "Ripoti maalum"
description: "Jenga ripoti yako mwenyewe kutoka kwenye leja, au mwonekano wako mwenyewe wa orodha yoyote, kwa kuchagua safu, vichujio, upangaji na makundi."
sourceHash: "1ab2f21e90d6"
---
Pale ambapo hakuna ripoti iliyojengwa ndani inayojibu swali lako, Manager ina zana mbili zinazokuwezesha kubuni yako mwenyewe: ripoti maalum na maswali ya kina, ambayo Manager huyaita “Maswali ya Juu”. Zote mbili hutumia vijenzi vinne vilevile:

| Kijenzi | Huamua |
|---|---|
| `Select` | Safu zipi zionyeshwe |
| `Where` | Mistari ipi ijumuishwe |
| `Order by` | Jinsi ya kupanga |
| `Group by` | Jumla zifanywe kwa kigezo kipi |

`Select` ipo wakati wote. Vile vingine vitatu ni visanduku vya tiki: tia tiki kimoja ili kuongeza mistari yake.

| | Ripoti maalum | Maswali ya kina |
|---|---|---|
| Hufanyia kazi | Miamala ya leja kuu: kila ingizo la leja katika biashara | Mistari ya kichupo kimoja, kama ankara za mauzo au wateja |
| Hupatikana | `Reports` → `Custom Reports` | Orodha kunjuzi iliyo kando ya `Search` kwenye orodha yoyote |
| Hufaa kwa | “Matumizi kwa kila msambazaji”, “mauzo kwa mradi na mwezi” | “Ankara ambazo hazijalipwa zinazozidi 1,000”, “wateja walio katika mji mmoja” |

## Maswali ya kina

Swali la kina ni mwonekano wa orodha uliohifadhiwa.

### Kuunda swali

1. Fungua kichupo, kwa mfano `Sales Invoices`.
2. Fungua orodha kunjuzi iliyo kando ya kisanduku cha `Search` na ubofye `New Advanced Query`.
3. Lipe jina katika sehemu ya `Name`.
4. Katika `Select`, chagua safu.
5. Ukipenda, ongeza masharti, upangaji na makundi.
6. Bofya `Create`.

Swali huhifadhiwa kwa ajili ya kichupo hicho. Lichague kwenye orodha kunjuzi ileile wakati wowote unapolihitaji.

### Masharti

Kila sharti hulinganisha safu na thamani fulani: ni sawa na, ina, ni kubwa kuliko, ni tupu na kadhalika. Masharti yote lazima yatimie ili mstari uonyeshwe.

### Makundi

Panga kwa makundi kulingana na safu fulani ili upate mstari mmoja kwa kila thamani. Safu za namba hujumlishwa.

### Mifano

| Kichupo | Swali | Maandalizi |
|---|---|---|
| `Sales Invoices` | Ankara zilizopitiliza muda kwa kila mteja | Wapi: `Status` ni `Overdue`. Kundi kwa: `Customer`. Chagua: `Customer`, `Balance due` |
| `Sales Invoices` | Ankara za mwezi huu | Wapi: `Issue date` iko ndani ya mwezi huu. Agiza kwa: `Issue date` |
| `Payments` | Malipo kwa mlipwaji mmoja | Wapi: `Payee` ina jina hilo |
| `Inventory Items` | Bidhaa za kuagiza tena | Wapi: `Qty to order` ni kubwa kuliko 0. Chagua: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Wateja waliovuka kikomo chao | Wapi: `Available credit` ni chini ya 0 |

Sehemu maalum zinaweza kutumika kama safu, masharti na makundi. Hiyo ndiyo sababu kuu ya kuziongeza: tazama [Sehemu maalum](/customize/custom-fields/).

Tumia `Copy to clipboard` kupeleka matokeo kwenye lahajedwali.

## Ripoti maalum

Ripoti maalum huuliza leja kuu: kila debiti na krediti ambayo Manager huitoa kutoka kwenye hati zako.

### Kuunda ripoti

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Ingiza jina katika `Name` na kipindi katika `From` na `To`.
3. Chagua `Accounting method`.
4. Jenga swali kwa `Select`, na ukipenda kwa masharti, upangaji na makundi.
5. Bofya `Create`.

Kila mstari wa `Select` huwa safu moja. Iandikie kichwa kifupi zaidi katika `Alias` ikiwa jina la sehemu ni refu. `Group by` ikiwa imetiwa tiki, unaweza pia kutia tiki `Groups to collapse`, ambayo huonyesha kila kundi kama mstari mmoja wa jumla.

### Unachoweza kuuliza

Kila ingizo la leja linajua tarehe yake, akaunti, kiasi, hati ambayo lilitokana nayo, na pale inapohusika mteja, msambazaji, bidhaa, mradi, idara na kasma ya kodi. Kwa hiyo unaweza kuuliza mambo kama haya:

| Swali | Kundi kwa | Wapi |
|---|---|---|
| Matumizi kwa kila msambazaji | Msambazaji | Akaunti iko ndani ya makundi yako ya matumizi |
| Mauzo kwa kila mradi | Mradi | Akaunti ni akaunti yako ya mauzo |
| Matumizi kwa idara na akaunti | Idara, akaunti | – |

Anza na safu chache na kipindi kifupi, angalia matokeo, kisha uboreshe.

Mambo mawili huwatatiza watu:

- **Mistari ni maingizo ya leja, si hati.** Ankara moja ya mauzo ya bidhaa huingiza kwenye wadaiwa, mauzo, kodi, bidhaa ghalani na gharama ya mauzo, kwa hiyo bila sharti hutokea mara kadhaa. Ongeza sharti la `Where` kwenye akaunti ili ubaki na maingizo unayoyataka.
- **Masharti huunganishwa kwa “na”.** Ingizo lazima litimize kila moja. Hakuna “au”: ili kupata “hiki au kile”, ondoa badala yake kila kitu kingine.

Ili kutengeneza toleo jingine la ripoti, ifungue kwa `View`, bofya `Clone` na ubadilishe nakala hiyo.

## Wakati wa kutumia kipi

| Unataka | Tumia |
|---|---|
| Seti tofauti ya safu kwenye orodha | `Edit columns`: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/) |
| Orodha ya hati iliyochujwa au kujumlishwa | Swali la kina |
| Jumla za mienendo ya akaunti kwa kigezo fulani | Ripoti maalum |
| Taarifa za kawaida | [Ripoti zilizojengwa ndani](/reports/all-reports/) |
