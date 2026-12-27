---
title: "Makadirio ya ankara za mauzo na maombi ya kuuza bidhaa"
navTitle: "Makadirio na maombi"
description: "Tuma kadirio, ligeuze kuwa ombi la kuuza bidhaa kisha ankara. Kila hati ni ya nini na hali yake inamaanisha nini."
sourceHash: "543675053929"
---
Makadirio na maombi hutangulia ankara. Hakuna kati ya hayo linalogusa akaunti zako: hurekodi nia, si mauzo.

| Hati | Inasema | Inagusa akaunti | Inagusa idadi ya bidhaa ghalani |
|---|---|---|---|
| Kadirio la ankara ya mauzo | “Hivi ndivyo itakavyogharimu” | Hapana | Hapana |
| Ombi la kuuza bidhaa | “Mteja amekubali kununua” | Hapana | Hutenga bidhaa |
| Ankara ya mauzo | “Mteja anadaiwa na sisi” | Ndiyo | Ndiyo |
| Uthibitisho wa kufikisha bidhaa | “Bidhaa zimekabidhiwa” | Hapana | Ndiyo |

Tumia zile unazozihitaji tu. Biashara nyingi huenda moja kwa moja kwenye ankara.

## Mnyororo

Kila hati inaweza kugeuzwa kuwa inayofuata kwa `Copy to` kwenye skrini yake ya kutazama. Manager hunakili mteja na mistari, na huiunganisha hati mpya na ile ya zamani.

1. Tengeneza kadirio. Litume.
2. Mteja anakubali: fungua kadirio, `Copy to` → `New Sales Order`.
3. Uko tayari kutoza: fungua ombi, `Copy to` → `New Sales Invoice`.
4. Unasafirisha bidhaa: fungua ankara au ombi, `Copy to` → `New Delivery Note`.

Tarehe na namba za rejea hazinakiliwi, kwa hiyo kila hati hupata zake. Unaweza pia kuruka hatua: kadirio linaweza kunakiliwa moja kwa moja kuwa ankara.

## Makadirio ya ankara za mauzo

Washa `Sales Quotes`. Bofya `New Sales Quote`.

Fomu inafanana na ya ankara, isipokuwa kwa tofauti hizi:

| Sehemu | Maana |
|---|---|
| `Valid for` … `Days` | Ofa inadumu kwa muda gani. Baada ya hapo kadirio huonekana kuwa limekwisha muda |
| `Cancelled` | Weka tiki ili kuweka alama kwenye kadirio ambalo mteja alilikataa au wewe uliliondoa |
| `Hide total amount` | Kwa makadirio yanayoorodhesha bei kwa kimoja bila jumla kuu |

Matumizi mengine zaidi ya ofa ya bei ya kawaida:

- **Kadirio kwa mtu ambaye bado si mteja.** Acha `Customer` tupu na uandike jina na anuani kwenye `Billing address`. Huchapishwa mahali pa kawaida. Kadirio likizaa biashara, mtengeneze mteja wakati huo. Hadi utakapofanya hivyo, jina halibebwi unaponakili kadirio kwenda kwenye ombi au ankara.
- **Machaguo kadhaa.** Orodhesha kila chaguo kwenye mstari wake na uweke tiki kwenye `Hide total amount`, ili kadirio lisijumlishe njia mbadala ambazo mteja atachagua moja tu kati yake.
- **Ankara ya awali (pro forma), pendekezo au orodha ya bei.** Weka tiki kwenye `Custom title` na uandike jina ambalo hati inapaswa kubeba.
- **Bei zilizosasishwa kwa ombi la marudio.** Fungua ankara ya awali kisha `Copy to` → `New Sales Quote`.

### Hali ya kadirio

Manager ndiyo hubaini hali. Wewe huiweki.

| Hali | Lini |
|---|---|
| `Active` | Kadirio liko wazi na bado liko ndani ya muda wake |
| `Accepted` | Ombi la kuuza bidhaa au ankara ya mauzo imetengenezwa kutokana nalo |
| `Expired` | Muda wake umepita bila ombi wala ankara |
| `Cancelled` | Uliweka tiki kwenye `Cancelled` |

Kadirio huwa `Accepted` kupitia tu kiungo chake na ombi au ankara. `Copy to` hutengeneza kiungo hicho. Ukiandika ombi au ankara wewe mwenyewe, chagua kadirio kwenye sehemu yake ya `Sales Quote`.

Makadirio yenye hali ya `Active` na `Expired` ndiyo yanayosubiri uamuzi. Hakikisha orodha inasema ukweli: mteja akikataa, weka tiki kwenye `Cancelled` badala ya kufuta kadirio, ili ubaki na rekodi ya ulichotoa.

## Maombi ya kuuza bidhaa

Washa `Sales Orders`. Bofya `New Sales Order`, au nakili kutoka kwenye kadirio.

Ombi la kuuza bidhaa hurekodi kwamba mteja amejifunga kununua. Lina manufaa zaidi pale ambapo kuna muda kati ya ombi na ankara: bidhaa zinazopaswa kutengenezwa au kununuliwa kwanza, au ufikishaji kwa awamu.

### Safu za maombi

| Safu | Maana |
|---|---|
| `Order Amount` | Thamani ya ombi |
| `Invoice Amount` | Jumla ya ankara zilizounganishwa nalo |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` au `Invoiced` |
| `Qty reserved` | Kwa bidhaa za ghalani: kile ambacho bado hakijatolewa ankara wala kufikishwa |
| `Status` | `Pending`, `Completed` au `Cancelled` |

`Status` hukuambia kama ombi bado linahitaji kushughulikiwa:

- `Pending` wakati bidhaa yoyote ya ghalani iliyomo haijatolewa ankara wala kufikishwa.
- `Completed` mara kila bidhaa ya ghalani iliyomo inapokuwa ama imetolewa ankara ama imefikishwa, lolote litakalotangulia.
- `Cancelled` ikiwa uliweka tiki kwenye `Cancelled`.

Mojawapo linatosha, kwa sababu kuanzia hapo Manager hufuatilia bidhaa kwa mteja, si kwa ombi. Bidhaa zilizotolewa ankara lakini bado hazijafikishwa huonekana katika `Qty to deliver`. Bidhaa zilizofikishwa lakini bado hazijatolewa ankara huonekana katika `Qty to invoice`. Zote mbili ni safu kwenye vichupo vya `Customers` na `Inventory Items`. Kwa hiyo ombi lenye hali ya `Completed` bado linaweza kuwa na ufikishaji au ankara inayosubiriwa, na hapo ndipo pa kuitafuta. Kwa sababu za jambo hili, tazama [Kwa nini inafanya kazi hivi](/inventory/quantities/#why-it-works-this-way).

Ombi lisilo na bidhaa za ghalani huwa `Completed` mara ankara zilizounganishwa nalo zinapofikia `Order Amount`. Ikiwa ombi lina bidhaa za ghalani pamoja na mistari mingine, `Status` hufuata bidhaa za ghalani pekee, kwa hiyo angalia `Invoice Status` pia.

Hali za ombi hazisemi chochote kuhusu malipo: hayo hufuatiliwa kwenye ankara.

Weka tiki kwenye `Cancelled` kwenye ombi ambalo halitaendelea.

### Maombi na akiba ya bidhaa

Ombi la kuuza bidhaa lenye bidhaa za ghalani huzitenga. `Qty reserved` ya bidhaa huongezeka na `Qty available` hupungua, ili uone kwamba bidhaa zilizo kwenye rafu tayari zimeahidiwa. Unapotoa ankara au kufikisha bidhaa dhidi ya ombi, bidhaa zilizotengwa huachiliwa, na bidhaa huhamia kwenye `Qty to deliver` au `Qty to invoice`. Tazama [Idadi ambazo Manager hufuatilia](/inventory/quantities/).

### Kutoa ankara ya sehemu ya ombi

Nakili ombi kwenda kwenye ankara, kisha uondoe au upunguze mistari ambayo bado huitozi. Ombi huonyesha `Partially Invoiced`. Rudia kwa sehemu iliyobaki baadaye. Kila ankara lazima ibaki na kiungo chake cha ombi: sehemu ya `Sales Order` kwenye ankara.

`Invoice Status` hulinganisha kiasi, si mistari. Ombi huwa `Invoiced` pale ankara zilizounganishwa nalo zinapofikia angalau `Order Amount`. Ukiishia kutoa ankara za kiasi kidogo kuliko kilichosemwa na ombi, kwa mfano baada ya bei kubadilika, ombi hubaki `Partially Invoiced` hadi utakapolihariri ili lilingane. Ankara iliyoandikwa kuanzia mwanzo na isiyounganishwa na ombi haihesabiwi kabisa.

### Kufikisha bidhaa kwa awamu

Nakili ombi kwenda kwenye uthibitisho wa kufikisha bidhaa kwa kile unachosafirisha sasa. Baadaye nakili kila uthibitisho wa kufikisha bidhaa kwenda kwenye ankara, au litolee ombi zima ankara mwishoni. Hadi hapo, ulichofikisha huonekana katika `Qty to invoice` ya mteja.

## Vidokezo

- Yape makadirio, maombi na ankara mfuatano wa namba ulio wao wenyewe. Washa `Automatic reference` ndani ya `Form Defaults` kwenye kila kichupo.
- Kadirio unalotaka kulirekebisha: bofya `Clone`, badilisha nakala, na uweke tiki kwenye `Cancelled` kwenye lile la awali.
- Makadirio na maombi yanaweza kujirudia. Tazama [Miamala inayojirudia](/customize/recurring-transactions/).
