---
title: "Idadi ambazo Manager hufuatilia"
navTitle: "Aina za idadi"
description: "Idadi iliyopo, Idadi ya bidhaa zitakazokuwepo, Idadi ya bidhaa za kupelekwa, Idadi ya kuandaliwa ankara, Idadi ya bidhaa za kupokea, Kiasi kilichohifadhiwa na nyinginezo. Kila moja inamaanisha nini, nini huibadilisha, na kiigizo cha kuijaribu."
sourceHash: "41f0388ef16c"
---
Mifumo mingi ya bidhaa hutunza namba moja kwa kila bidhaa: zipo ngapi. Manager hutunza kadhaa, kwa sababu swali “tuna ngapi?” lina zaidi ya jibu moja la kweli.

Tuseme jana ulimtoza mteja ankara ya viti 10 na viti hivyo bado vipo ghalani kwako vikisubiri msafirishaji. Una viti vingapi? Kumi vimesimama pale. Hakuna hata kimoja kilicho chako. Manager huonyesha mambo yote mawili.

## Maswali mawili

**Nani anakimiliki?** Umiliki hubadilika kwa **ankara**. Ankara ya manunuzi hufanya bidhaa ziwe zako. Ankara ya mauzo hufanya ziwe za mteja. Umiliki ndio unaojalisha kwa akaunti zako: thamani ya bidhaa kwenye taarifa yako ya hali ya kifedha ni thamani ya kile unachokimiliki.

**Kipo wapi?** Mahali hubadilika kwa **stakabadhi za kupokelea mizigo na uthibitisho wa kufikisha bidhaa**. Stakabadhi ya kupokelea mizigo huweka bidhaa kwenye rafu yako. Uthibitisho wa kufikisha bidhaa huziondoa. Nyaraka hizi hazibebi fedha na hazigusi akaunti zako kamwe.

Pengo kati ya maswali hayo mawili hutoa namba mbili zaidi: bidhaa unazozimiliki ambazo hazijafika, na bidhaa zilizo kwenye rafu yako ambazo si zako tena.

Pengo hilo linaweza pia kwenda upande mwingine, pale bidhaa zinapohama kabla ya ankara: bidhaa zilizo kwenye rafu yako ambazo bado si zako, na bidhaa zilizoondoka lakini bado ni zako. Hilo hutoa namba mbili zaidi.

## Safu za idadi

Kwenye kichupo cha `Inventory Items`, bofya `Edit columns` ili kuzionyesha.

| Safu | Maana | Jinsi inavyokokotolewa |
|---|---|---|
| `Qty on hand` | Zilizo mikononi mwako kihalisi | Bidhaa zilizopokelewa kutoa bidhaa zilizopelekwa |
| `Qty to receive` | Umetozwa ankara, lakini bidhaa hazijafika | Ankara za manunuzi kutoa stakabadhi za kupokelea mizigo |
| `Qty awaiting invoice` | Bidhaa zimefika, lakini msambazaji hajakutoza ankara | Stakabadhi za kupokelea mizigo kutoa ankara za manunuzi |
| `Qty to deliver` | Umetoza ankara, lakini hujakabidhi bidhaa | Ankara za mauzo kutoa uthibitisho wa kufikisha bidhaa |
| `Qty to invoice` | Umekabidhi bidhaa, lakini hujatoza ankara | Uthibitisho wa kufikisha bidhaa kutoa ankara za mauzo |
| `Qty owned` | Kilicho mali yako | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Zilizoahidiwa kwenye maombi ya kuuza bidhaa ambayo bado hayajatozwa ankara wala kupelekwa | Kutoka kwenye maombi ya kuuza bidhaa |
| `Qty available` | Unazoweza bado kumwahidi mteja mpya | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Zilizo kwenye maagizo ya manunuzi ambayo bado hayajatozwa ankara wala kupokelewa | Kutoka kwenye maagizo ya manunuzi |
| `Qty to be available` | Utakazoweza kuuza mara kila kilicho njiani kitakapofika | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Kiwango cha bidhaa unachotaka kukidumisha | Kiwango cha kuagiza upya kilichowekwa kwenye bidhaa |
| `Qty to order` | Ngapi za kununua ili kurudi kwenye kiwango unachokitaka | `Qty desired` − `Qty to be available`, pale inapozidi sifuri |

`Qty to deliver` na `Qty to invoice` ni pande mbili za salio moja, linalotunzwa kwa kila mteja: ankara za mauzo kutoa uthibitisho wa kufikisha bidhaa. Mteja anapokuwa ametozwa ankara ya zaidi ya ulichopeleka, tofauti ni `Qty to deliver`. Unapokuwa umepeleka zaidi ya ulichotoza ankara, tofauti ni `Qty to invoice`. Mteja hawi na zote mbili kamwe kwa bidhaa ileile.

`Qty to receive` na `Qty awaiting invoice` hufanya kazi vivyo hivyo kwa kila msambazaji.

Kwa kuwa salio hutunzwa kwa kila mteja na kila msambazaji, moja halifuti jingine. Ikiwa unamdai mteja mmoja viti 10 vya kumpelekea na umempelekea mwingine viti 4 bila kutoza ankara, bidhaa huonyesha `Qty to deliver` 10 na `Qty to invoice` 4.

La kukumbuka, pale ankara inapotangulia kila mara:

**Idadi ya bidhaa zitakazokuwepo = Idadi iliyopo + Idadi ya bidhaa za kupokea − Idadi ya bidhaa za kupelekwa**

Toleo kamili, kwa pale bidhaa zinapohama pia kabla ya ankara:

**Idadi ya bidhaa zitakazokuwepo = Idadi iliyopo + Idadi ya bidhaa za kupokea − Idadi ya bidhaa zinazosubiri ankara − Idadi ya bidhaa za kupelekwa + Idadi ya kuandaliwa ankara**

## Jaribu

Rekodi nyaraka za bidhaa moja na uangalie namba.

Mfano huanza na nyaraka nne na idadi nne zilizo muhimu zaidi. Bofya ankara ya manunuzi, stakabadhi ya kupokelea mizigo, ankara ya mauzo na uthibitisho wa kufikisha bidhaa, kisha zijaribu bila kufuata mpangilio: peleka bidhaa kabla ya kutoza ankara, au pokea bidhaa kabla msambazaji hajakutoza ankara. `Qty to invoice` na `Qty awaiting invoice` hujitokeza kwenye mfano mara ya kwanza unapozihitaji.

Hilo likishaeleweka, tumia kitufe cha “+ Ongeza” kilicho juu ya mfano ili kuleta ankara zinazohamisha bidhaa kwa hatua moja, kisha maagizo, kisha uagizaji upya.

<div data-widget="inventory-qty"></div>

## Kila hati inabadilisha nini

`q` ni idadi iliyo kwenye mstari. Kistari kinamaanisha hakuna badiliko.

| Hati | Zinazomilikiwa | Zilizopo | Za kupokea | Za kupelekwa | Zilizohifadhiwa | Kwenye oda |
|---|---|---|---|---|---|---|
| Agizo la manunuzi | – | – | – | – | – | +q |
| Ankara ya manunuzi | +q | – | +q | – | – | −q ikiwa imeunganishwa na agizo |
| Ankara ya manunuzi yenye `Also acts as goods receipt` | +q | +q | – | – | – | −q ikiwa imeunganishwa |
| Stakabadhi ya kupokelea mizigo | – | +q | −q | – | – | −q ikiwa imeunganishwa na bado haijatozwa ankara |
| Hati ya debiti (kumrudishia msambazaji) | −q | – | −q | – | – | – |
| Hati ya debiti yenye `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Ombi la kuuza bidhaa | – | – | – | – | +q | – |
| Ankara ya mauzo | −q | – | – | +q | −q ikiwa imeunganishwa na ombi | – |
| Ankara ya mauzo yenye `Also acts as delivery note` | −q | −q | – | – | −q ikiwa imeunganishwa | – |
| Uthibitisho wa kufikisha bidhaa | – | −q | – | −q | −q ikiwa umeunganishwa na bado haijatozwa ankara | – |
| Hati ya krediti (marejesho kutoka kwa mteja) | +q | – | – | −q | – | – |
| Hati ya krediti yenye `Also acts as delivery note` | +q | +q | – | – | – | – |
| Stakabadhi yenye bidhaa kwenye mstari (mauzo ya taslimu) | −q | −q | – | – | – | – |
| Malipo au madai ya matumizi yenye bidhaa (ununuzi wa taslimu) | +q | +q | – | – | – | – |
| Ufutaji wa bidhaa | −q | −q | – | – | – | – |
| Uhamishaji wa bidhaa | – | −q katika eneo moja, +q katika jingine | – | – | – | – |
| Agizo la uzalishaji | Bidhaa iliyokamilika +, malighafi − | Vivyo hivyo | – | – | – | – |

Mauzo ya taslimu na manunuzi ya taslimu huhamisha bidhaa papo hapo: hakuna hatua ya “za kupelekwa” pale mteja anapoondoka na bidhaa.

### Bidhaa zinapohama kabla ya ankara

Jedwali la hapo juu linachukulia kwamba ankara hutangulia. Bidhaa zinapohama kwanza, idadi nyingine ya jozi ndiyo inayobadilika:

| Hati | Kinachobadilika |
|---|---|
| Uthibitisho wa kufikisha bidhaa ambazo bado hazijatozwa ankara | `Qty to invoice` +q, na `Qty to deliver` haibadiliki |
| Ankara ya mauzo ya bidhaa zilizokwisha kupelekwa | `Qty to invoice` −q, na `Qty to deliver` haibadiliki |
| Stakabadhi ya kupokelea mizigo ya bidhaa ambazo bado hazijatozwa ankara | `Qty awaiting invoice` +q, na `Qty to receive` haibadiliki |
| Ankara ya manunuzi ya bidhaa zilizokwisha kupokelewa | `Qty awaiting invoice` −q, na `Qty to receive` haibadiliki |

Zinazomilikiwa na zilizopo hubadilika kama ilivyo kwenye jedwali la hapo juu.

Manager hulinganisha ankara na mienendo ya bidhaa kwa mteja na bidhaa, au msambazaji na bidhaa, si hati kwa hati. Ankara ya mauzo hailazimiki kutaja uthibitisho wa kufikisha bidhaa, na hakuna kati ya hizo mbili inayolazimika kuunganishwa na ombi la kuuza bidhaa.

Hati moja inaweza kufanya kiasi cha yote mawili. Ikiwa mteja ametozwa ankara ya viti 6 ambavyo bado viko kwako na ukapeleka 10, `Qty to deliver` hushuka kwa 6 na `Qty to invoice` hupanda kwa 4.

### Jinsi maagizo yanavyoachiliwa

Mstari wa agizo huacha kuhesabiwa kama uliohifadhiwa, au ulio kwenye oda, mara tu **ama** unapotozwa ankara **ama** unapopelekwa, lolote litakalotangulia. Kuanzia hapo idadi hufuatiliwa kwa mteja au msambazaji, si kwa agizo, au imekwisha kuondoka tu:

| Kilichotangulia | Idadi inakokwenda |
|---|---|
| Ankara ya mauzo | `Qty to deliver`, hadi utakapopeleka |
| Uthibitisho wa kufikisha bidhaa | `Qty to invoice`, hadi utakapotoza ankara |
| Ankara ya manunuzi | `Qty to receive`, hadi bidhaa zitakapofika |
| Stakabadhi ya kupokelea mizigo | `Qty awaiting invoice`, hadi msambazaji atakapokutoza ankara |

Ndiyo sababu mojawapo linatosha kumaliza na agizo. Nusu yoyote ambayo bado inasubiriwa, ipo idadi inayoendelea kukukumbusha.

Ili hili lifanye kazi, ankara au uthibitisho wa kufikisha bidhaa lazima uunganishwe na agizo. Huunganishwa pale unapouunda kwa `Copy to` kutoka kwenye agizo, au unapochagua agizo kwenye fomu yake.

## Kisanduku cha tiki kinachoamua kila kitu

Kwenye ankara ya mauzo: `Also acts as delivery note`.
Kwenye ankara ya manunuzi: `Also acts as goods receipt`.

| | Kisanduku kimewekwa tiki | Kisanduku hakijawekwa tiki |
|---|---|---|
| Ankara ya mauzo | Bidhaa hutoka kwenye `Qty on hand` sasa hivi | Bidhaa hubaki zilipo na huonekana katika `Qty to deliver` hadi uingize uthibitisho wa kufikisha bidhaa |
| Ankara ya manunuzi | Bidhaa huongezwa kwenye `Qty on hand` sasa hivi | Bidhaa huonekana katika `Qty to receive` hadi uingize stakabadhi ya kupokelea mizigo |

Huu ni uchaguzi kwenye kila hati, si mpangilio wa biashara wala wa bidhaa. Manager haiangalii kama vichupo vya `Delivery Notes` au `Goods Receipts` vimewashwa.

::: warning Kosa la bidhaa ghalani linalotokea zaidi
Usipoweka tiki kwenye kisanduku kamwe na usipoingiza uthibitisho wa kufikisha bidhaa wala stakabadhi za kupokelea mizigo, `Qty on hand` hubaki pale ilipoanzia, huku `Qty to deliver` na `Qty to receive` zikiongezeka bila kikomo. `Qty owned` bado huwa sahihi.

Amua unafanya kazi kwa njia ipi, kisha iweke katika `Form Defaults`:

- **Bidhaa huhama pamoja na ankara:** weka tiki kwenye visanduku vyote viwili katika `Form Defaults` za ankara za mauzo na ankara za manunuzi.
- **Bidhaa huhama kando:** acha visanduku bila tiki na utumie vichupo vya `Delivery Notes` na `Goods Receipts`.
:::

## Mfano kamili

Unauza viti. Hakuna chochote ghalani.

| Hatua | Hati | Zilizopo | Za kupokea | Za kupelekwa | Zinazomilikiwa | Zilizohifadhiwa | Kwenye oda |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Agizo la manunuzi la 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Ankara ya manunuzi ya 20, iliyounganishwa na agizo | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Stakabadhi ya kupokelea mizigo ya 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Ombi la kuuza bidhaa la 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Ankara ya mauzo ya 8, iliyounganishwa na ombi | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Uthibitisho wa kufikisha bidhaa wa 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Baada ya hatua ya 4, `Qty available` ni 12: ishirini kwenye rafu, nane zimeahidiwa. Baada ya hatua ya 5 bado ni 12: ishirini kwenye rafu, nane ni mali ya mteja.

Mauzo yaleyale bidhaa zikitoka kwanza. Hatua ya 1 hadi ya 4 ni kama hapo juu.

| Hatua | Hati | Zilizopo | Za kupelekwa | Za kuandaliwa ankara | Zinazomilikiwa | Zilizohifadhiwa |
|---|---|--:|--:|--:|--:|--:|
| 4 | Ombi la kuuza bidhaa la 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Uthibitisho wa kufikisha bidhaa wa 8, uliounganishwa na ombi | 12 | 0 | 8 | 20 | 0 |
| 6 | Ankara ya mauzo ya 8 | 12 | 0 | 0 | 12 | 0 |

Baada ya hatua ya 5 viti vimeondoka, ombi halihifadhi tena chochote, na bado unamiliki 20: vile vinane vilivyo katika `Qty to invoice` ni vyako hadi utakapovitoza ankara.

## Chimba kwa undani

Kila idadi ni kiungo.

| Bofya | Ili kuona |
|---|---|
| `Qty on hand` | Idadi katika kila eneo la bidhaa, kisha miamala |
| `Qty owned` | Kila muamala wa bidhaa, pamoja na jumla inayoendelea |
| `Qty to deliver` | Wateja gani wanasubiri |
| `Qty to invoice` | Wateja gani wana bidhaa ambazo hujazitoza ankara |
| `Qty to receive` | Wasambazaji gani bado hawajaleta |
| `Qty awaiting invoice` | Wasambazaji gani bado hawajakutoza ankara |
| `Qty reserved` | Maombi ya kuuza bidhaa |
| `Qty on order` | Maagizo ya manunuzi |

## Kuagiza upya

Weka tiki kwenye `Reorder point` ya bidhaa na uingize `Qty desired`. Ongeza safu ya `Qty to order` kwenye orodha. Ipange kwa safu hiyo, na utakuwa na orodha ya manunuzi ambayo tayari imezingatia bidhaa zilizo njiani na zile zilizokwisha kuahidiwa.

## Kwa nini inafanya kazi hivi

Kuna maamuzi matatu katika jinsi Manager inavyohesabu ambayo inafaa kujua sababu zake.

### Agizo linahitaji moja tu kati ya mawili

Inaweza kuonekana kwamba agizo linapaswa kubaki wazi hadi liwe limetozwa ankara na pia kupelekwa. Manager huliachilia baada ya la kwanza kati ya hayo mawili, kwa sababu hizi:

- **Si kila mtu hutumia hati zote mbili.** Ukiweka tiki kwenye `Also acts as delivery note`, au usipofuatilia ufikishaji kabisa, kanuni inayosubiri yote mawili ingeacha kila agizo wazi milele.
- **Ni hati moja tu inayolazimika kuunganishwa na agizo.** Nusu ya pili hupatikana kwa mteja na bidhaa, kwa hiyo huhesabiwa hata kama hakuna aliyechagua agizo kwenye hati hiyo.
- **Hakuna kinachopotea.** Nusu ambayo bado inasubiriwa haisahauliki, huhamishwa: kwenda `Qty to deliver` au `Qty to invoice` kwa mauzo, kwenda `Qty to receive` au `Qty awaiting invoice` kwa manunuzi. Namba hizo hubaki hadi hati ya pili iingizwe.

Kwa hiyo agizo hujibu swali moja: je, kuna chochote ndani yake ambacho bado hakuna aliyekishughulikia? Unachomdai mteja bado, au mteja anachokudai bado, ni swali kuhusu mteja, na hapo ndipo Manager inapolijibu.

### Ankara na ufikishaji hulinganishwa kwa bidhaa, si moja kwa moja

Viti kumi vya aina moja vinaweza kubadilishana. Ikiwa ulimpelekea mteja viti 10 kwa safari tatu na ukamtoza ankara mara moja mwishoni mwa mwezi, haijalishi ni mstari upi wa ankara unaohusu safari ipi: 10 vilivyopelekwa na 10 vilivyotozwa ankara haviachi chochote kinachosubiri.

Ndiyo sababu ankara ya mauzo hailazimiki kutaja uthibitisho wake wa kufikisha bidhaa, na ndiyo sababu kutoza ankara kwa jumla kwa ufikishaji mwingi mdogomdogo hufanya kazi bila hatua za ziada.

### Kila mteja na kila msambazaji huhesabiwa kando

Bidhaa unazomdai mteja mmoja kumpelekea hazifidiwi na bidhaa ulizompelekea mtu mwingine. Kama hizo mbili zingejumlishwa pamoja, viti 10 ambavyo bado mteja mmoja anavisubiri na viti 10 vilivyopelekwa kwa mwingine bila ankara vingeonekana kama hakuna la kufanya, ilhali kuna mambo mawili ya kufanya. Ndivyo ilivyo pia kwa wasambazaji.

## Idadi iliyopo iliyo hasi

Manager huruhusu `Qty on hand` kushuka chini ya sifuri na huionyesha kwa rangi nyekundu. Inamaanisha zimeondoka nyingi kuliko zilizofika, kulingana na ulichoingiza. Sababu za kawaida: stakabadhi ya kupokelea mizigo ambayo haikuingizwa, ununuzi ulioingizwa baada ya mauzo, au ankara ya manunuzi isiyo na `Also acts as goods receipt`. Tazama [Matatizo ya bidhaa ghalani](/inventory/troubleshooting/).
