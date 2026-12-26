---
title: "Kanuni za benki"
description: "Ifundishe Manager kukuainishia miamala ya benki iliyoingizwa, kwa kulinganisha maneno yaliyo kwenye maelezo yake."
sourceHash: "aab639849be3"
---
Kanuni ya benki husema: “muamala ulioingizwa ukionekana hivi, uainishe vile”. Baada ya miezi michache ya kujenga kanuni, sehemu kubwa ya kila taarifa unayoingiza hujiainisha yenyewe.

Kanuni hutumika tu kwa miamala iliyoingizwa ambayo bado haijaainishwa. Kamwe hazibadilishi miamala uliyoiandika kwa mkono au ambayo tayari umeiainisha.

## Tengeneza kanuni

Njia rahisi zaidi ni kuanzia kwenye orodha ya miamala isiyoainishwa: kando ya muamala usio na kanuni inayolingana nao, tumia kitufe cha kutengeneza kanuni. Manager hukujazia maelezo.

Unaweza pia kwenda `Settings` → `Bank Rules`. Kuna orodha mbili: `Receipt Rules` kwa fedha zinazoingia na `Payment Rules` kwa fedha zinazotoka. Bofya `New Receipt Rule` au `New Payment Rule`.

### Masharti

Ni lazima masharti yote yatimie ili kanuni ilingane na muamala.

| Sharti | Maana |
|---|---|
| `If bank account is:` | Kanuni hutumika kwa akaunti hii tu. Iache tupu kwa akaunti yoyote |
| `... and amount is` | `Any amount`, `Exactly`, `More than` au `Less than` kiasi fulani |
| `... and description contains` | Neno moja au zaidi, au vifungu vya maneno. Maelezo ya muamala lazima yawe na kila kimoja chao. Herufi kubwa na ndogo hazileti tofauti |

Kanuni inahitaji angalau neno moja la maelezo. Kanuni isiyo na neno lolote hailingani na muamala wowote kamwe.

### Matokeo

| Sehemu | Maana |
|---|---|
| `Paid by` au `Payee` | Mteja, msambazaji au jina jingine la kuwekwa kwenye muamala |
| Mistari | Mstari mmoja au zaidi, kila mmoja ukiwa na `Account` au `Item`, na ukipenda `Description`, `Tax Code` na `Division` |

Ili kugawanya muamala, ongeza mistari zaidi ya mmoja. Kila mstari huchukua ama `Exact amount` ama `Percentage`. Asilimia hukokotolewa kwenye kinachobaki baada ya viasi kamili kutolewa.

## Mifano

**Kodi ya pango kwa mwenye nyumba**

- Maelezo yana: `ACME PROPERTY`
- Mstari: akaunti `Rent`

**Ada za benki, ambazo siku zote ni ndogo**

- Maelezo yana: `FEE`
- Kiasi ni: `Less than` 50
- Mstari: akaunti `Bank charges`

**Bili ya simu ambayo 30% yake ni ya matumizi binafsi**

- Maelezo yana: `TELCO MOBILE`
- Mstari wa 1: akaunti `Telephone`, `Percentage` 70
- Mstari wa 2: akaunti `Capital Accounts` → mmiliki → fedha zilizochukuliwa na mmiliki, `Percentage` 30

**Mteja wa kawaida anayelipa kwa uhamisho wa benki**

- Maelezo yana: `BLUE HARBOUR CAFE`
- Aliyelipa: mteja Blue Harbour Café
- Mstari: akaunti `Accounts receivable` → Blue Harbour Café

Kisha Manager huzielekeza fedha hizo kwenye ankara ya zamani zaidi ya mteja huyo ambayo haijalipwa. Tazama [Kulipwa](/sales/getting-paid/).

## Kanuni zaidi ya moja zinapolingana

Manager hutumia ile iliyo mahususi zaidi: kanuni ambayo maneno yake ya maelezo ni marefu zaidi kwa jumla. Kwa hiyo kanuni ya `FUEL STATION MAIN ST` huishinda kanuni ya `FUEL`.

## Tumia kanuni

1. Kwenye `Bank and Cash Accounts`, bofya namba iliyo chini ya `Uncategorized Receipts` au `Uncategorized Payments`.
2. Mistari yenye kanuni inayolingana huonyesha akaunti inayopendekezwa.
3. Ikiwa pendekezo si sahihi kwa sababu kanuni yenyewe ina kosa, bofya `Edit Bank Rule` kwenye mstari huo na urekebishe kanuni.
4. Weka tiki kwenye mistari unayokubaliana nayo, au kwenye yote.
5. Bofya `Batch Update`.

Miamala unayoiainisha kwa mkono kwa kutumia `Edit` huondoka kwenye orodha papo hapo, kwa hiyo kwa kawaida unachowekea alama ni kile tu ambacho kanuni zimelingana nacho.

## Vidokezo vya kanuni nzuri

- **Tumia maandishi mafupi zaidi ambayo ni ya kipekee.** Maelezo ya benki mara nyingi huwa na tarehe na namba za rejea zinazobadilika. Tumia `NETFLIX`, si `NETFLIX.COM 0412 REF 88213`.
- **Tumia sharti la kiasi kutofautisha** vitu viwili vya mlipwaji mmoja, kama vile usajili wa kila mwezi na wa kila mwaka.
- **Weka jina kwenye kanuni.** Miamala iliyoingizwa hufika bila mteja wala msambazaji. Kanuni ndiyo njia rahisi zaidi ya kujaza `Paid by` au `Payee`.
- **Usitengeneze kanuni kwa miamala ya mara moja.** Muamala ambao hautatokea tena ni wa haraka zaidi kuuainisha kwa `Edit` kuliko kwa kanuni ambayo hutaitumia mara ya pili.
- **Kagua mapendekezo kabla ya kuyatumia.** Kanuni inayolingana na `SHELL` italingana pia na “SHELLEY CONSULTING”.
- **Safisha.** Kanuni za wasambazaji ambao huwatumii tena, ziwekee alama kuwa hazitumiki.
