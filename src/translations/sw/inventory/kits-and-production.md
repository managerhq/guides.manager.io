---
title: "Vifungashio na maagizo ya uzalishaji"
description: "Uza bidhaa kadhaa kama kifurushi kimoja, na ugeuze malighafi kuwa bidhaa zilizokamilika."
sourceHash: "874ed90b192b"
---
Vipengele viwili hushughulikia bidhaa zinazoundwa na bidhaa nyingine. Vinatofautiana kwa jambo moja: **kifungashio** chenyewe hakiwi ghalani kamwe, na **agizo la uzalishaji** hutengeneza bidhaa mpya ambayo huwa ghalani.

| | Kifungashio cha bidhaa | Agizo la uzalishaji |
|---|---|---|
| Ni nini | Kifurushi kinachouzwa kama mstari mmoja | Rekodi ya kutengeneza kitu |
| Kina idadi yake ghalani | Hapana | Ndiyo: bidhaa iliyokamilika |
| Vijenzi hutoka ghalani lini | Wakati wa mauzo | Wakati wa uzalishaji |
| Kinafaa kwa | Seti za zawadi, vifurushi vya kuanzia, vifurushi vinavyounganishwa wakati wa kuuzwa | Utengenezaji, kuunganisha bidhaa za kuweka ghalani, kufungasha upya |

## Vifungashio vya bidhaa

### Unda kifungashio

Nenda `Settings` → `Inventory Kits`, bofya `New Inventory Kit`.

| Sehemu | Cha kuingiza |
|---|---|
| `Item code`, `Item name` | Jinsi kifungashio kinavyoonekana kwenye nyaraka |
| `Unit Name` | Si lazima |
| `Bill of materials` | Bidhaa za ghalani zilizomo katika kifungashio kimoja na idadi ya kila moja |
| Sehemu za `Autofill` | Maelezo, bei ya kuuzia na kasma ya kodi za chaguo-msingi |
| `Custom income account` | Ikiwa mauzo ya kifungashio yanapaswa kwenda mahali pengine badala ya `Inventory - sales` |

### Uza kifungashio

Chagua kifungashio katika `Item` kwenye ankara ya mauzo, ombi la kuuza bidhaa au kadirio. Mteja huona mstari mmoja wenye bei moja.

Nyuma ya pazia, idadi ya kila kijenzi hupungua kwa idadi yake katika kifungashio kimoja mara idadi ya vifungashio vilivyouzwa, na gharama ya kila kijenzi huenda kwenye gharama ya mauzo.

::: example
“Kifurushi cha kuanzia cha kahawa” kina mashine 1 ya kusagia na mifuko 2 ya kahawa, na huuzwa kwa 90. Unauza vifungashio 3.

- Mapato: 270.
- Ghalani: mashine za kusagia zinapungua 3, mifuko ya kahawa inapungua 6.
- Gharama ya mauzo: 3 × gharama ya kizio ya mashine ya kusagia + 6 × gharama ya kizio ya kahawa.
:::

Hakuna hatua ya kuunganisha, na hakuna cha kuhesabu kwa kifungashio chenyewe.

## Maagizo ya uzalishaji

Agizo la uzalishaji husema: “katika tarehe hii tulitumia malighafi hizi na tukatengeneza idadi hii ya bidhaa ile”.

### Maandalizi

1. Unda bidhaa za ghalani kwa ajili ya malighafi na kwa ajili ya bidhaa iliyokamilika.
2. Washa `Production Orders` kwa kutumia `Customize`.

### Rekodi uzalishaji

Bofya `New Production Order`.

| Sehemu | Cha kuingiza |
|---|---|
| `Date` | Lini uzalishaji ulikamilika |
| `Reference` | Si lazima |
| `Inventory Location` | Ulifanyika wapi. Malighafi hutolewa katika eneo hili, na bidhaa zilizokamilika huwekwa humo |
| `Description` | Si lazima |
| `Finished item`, `Qty` | Ulitengeneza nini na ngapi |
| `Bill of materials` | Kila malighafi na idadi **yote** iliyotumika kwa fungu zima, si kwa kizio kimoja |
| `Add non-inventory cost into production` | Weka tiki ili kuongeza gharama zisizo malighafi. Kila mstari una `Account` na `Amount` |

### Linafanya nini

- Idadi ya kila malighafi hupungua.
- Idadi ya bidhaa iliyokamilika huongezeka.
- Gharama ya malighafi, kwa gharama zake za kizio katika tarehe hiyo, pamoja na gharama zozote ulizoongeza, huwa gharama ya bidhaa zilizokamilika.

::: example
Unatengeneza chupa 100 za jamu kutokana na kg 40 za matunda (gharama ya kizio 2.00), kg 30 za sukari (gharama ya kizio 1.00) na chupa 100 (gharama ya kizio 0.50). Unaongeza 60 za kazi.

| | Idadi | Gharama ya kizio | Gharama |
|---|--:|--:|--:|
| Matunda | 40 | 2.00 | 80.00 |
| Sukari | 30 | 1.00 | 30.00 |
| Chupa | 100 | 0.50 | 50.00 |
| Kazi (gharama iliyoongezwa) | | | 60.00 |
| **Chupa 100 za jamu** | | | **220.00** |

Kila chupa ya jamu inagharimu 2.20.
:::

### Kuongeza gharama za kazi na za uendeshaji

`Add non-inventory cost into production` huhamisha kiasi kutoka akaunti nyingine kwenda kwenye gharama ya bidhaa zilizokamilika. Katika mfano, 60 huwekwa upande wa krediti wa akaunti unayoichagua, ambayo kwa kawaida ni akaunti yako ya matumizi ya mishahara, na huwa sehemu ya `Inventory on hand`. Gharama hiyo ya mishahara hufika kwenye taarifa ya mapato na matumizi kama gharama ya mauzo pale jamu inapouzwa, si kama mishahara pale ilipolipwa.

### Endesha Marekebisho ya Gharama za Hisa baadaye

Gharama ya bidhaa iliyokamilika hutegemea gharama za kizio za malighafi zake, na gharama ya kizio ya bidhaa iliyokamilika yenyewe huwekwa na `Inventory Cost Correction`. Yaendeshe baada ya kuingiza maagizo ya uzalishaji. Hushughulikia minyororo, ambapo zao la agizo moja la uzalishaji ni malighafi ya jingine. Tazama [Ukokotoaji wa gharama za bidhaa](/inventory/costing/).

### Matengenezo na maboresho ya bidhaa iliyo ghalani

Agizo la uzalishaji linaweza pia kuongeza gharama kwenye bidhaa ambayo tayari unayo, bila kutengeneza nyingine zaidi. Ingiza bidhaa hiyo kama `Finished item` na `Qty` ya 0. Orodhesha vipuri vilivyotumika katika `Bill of materials` na uongeze gharama ya kazi kwa `Add non-inventory cost into production`.

Vipuri hutoka ghalani. Gharama yake, pamoja na ya kazi, huongezwa kwenye thamani ya bidhaa iliyokamilika. Idadi yake hubaki ileile, kwa hiyo wastani wake wa gharama hupanda.

::: example
Muuzaji wa magari huweka kila gari la kuuza kama bidhaa ya ghalani, na vipuri navyo kama bidhaa za ghalani. Kabla ya kuuza gari lililotumika, karakana inafunga matairi mawili mapya kutoka ghalani na inatumia 80 za kazi. Agizo la uzalishaji lina gari kama bidhaa iliyokamilika yenye idadi ya 0, matairi mawili kwenye orodha ya malighafi na 80 za gharama iliyoongezwa. Matairi yanatoka ghalani, na gharama ya gari inapanda kwa gharama ya matairi pamoja na 80. Gari linapouzwa, gharama hiyo yote huwa gharama ya mauzo.
:::

### Mambo ya kujua

- Uzalishaji hurekodiwa kwa hatua moja. Hakuna hatua tofauti ya “kazi inayoendelea”: ingiza agizo la uzalishaji bidhaa zinapokamilika.
- Ikiwa malighafi zilizotumika kihalisi zinatofautiana na mchanganyo wa kawaida, ingiza kile kilichotumika kihalisi.
- Ili kufungasha upya, kwa mfano kugawa gunia la kg 25 kuwa mifuko ya kg 1, tumia agizo la uzalishaji: malighafi ni gunia 1 na bidhaa iliyokamilika ni mifuko 25.

## Nitumie kipi?

- Unaweka bidhaa zilizokamilika kwenye rafu na unataka kujua ni ngapi: agizo la uzalishaji.
- Unaunganisha kifurushi pale tu kinapoagizwa: kifungashio.
