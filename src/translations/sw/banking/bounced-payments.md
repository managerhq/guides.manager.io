---
title: "Malipo yaliyorudishwa na yaliyobatilishwa"
navTitle: "Malipo yaliyorudishwa"
description: "Cha kufanya hundi ya mteja inaporudishwa bila kulipwa, au benki inapochukua tena fedha ulizokwisha kuzirekodi kuwa zimeingia."
sourceHash: "15e4fd83a520"
---
Ulirekodi stakabadhi kutoka kwa mteja. Kisha hundi inarudishwa bila kulipwa, au benki inabatilisha fedha zilizowekwa. Mteja bado anadaiwa, na vitabu vyako lazima vionyeshe hivyo.

Kuna njia tatu za kurekebisha, na ipi utumie inategemea swali moja: **je, fedha hizo ziliwahi kuonekana kwenye taarifa yako ya benki?**

| Kilichotokea benki | Cha kufanya katika Manager |
|---|---|
| Bado hakuna kilichotokea. Hundi itawasilishwa tena | Iache stakabadhi ikisubiri |
| Hakuna kilichotokea. Hundi haina thamani na haikuwahi kufika kwenye taarifa yako | Futa stakabadhi |
| Fedha zilionekana kwenye taarifa kisha zikachukuliwa tena | Rekodi ubatilisho kama malipo |

## Iache ikisubiri

Tumia njia hii tatizo likiwa la muda na benki itaikubali hundi tena.

Hariri stakabadhi, weka `Cleared` kuwa `On a later date` na uache tarehe tupu. Sasa stakabadhi iko `Pending`. Hundi itakapopita hatimaye, andika tarehe.

Hii hufanya kazi tu kwa akaunti ya benki ambayo `Can have pending transactions` imewekewa tiki. Tazama [Akaunti za benki na fedha taslimu](/banking/bank-accounts/).

## Futa stakabadhi

Hundi ambayo haikuwahi kulipwa ni sawa na kutolipwa kabisa. Ikiwa haikuwahi kuonekana kwenye taarifa yako ya benki, futa stakabadhi. Ankara inarudi kuwa haijalipwa.

::: warning Si kwa mauzo ya taslimu
Ikiwa stakabadhi ilikuwa ya mauzo ya taslimu, bila ankara ya mauzo nyuma yake, stakabadhi hiyo ndiyo kumbukumbu pekee ya mauzo hayo na ya bidhaa zozote zilizotoka ghalani. Kuifuta ni kuyafuta mauzo. Badala yake yabatilishe, kama inavyoelezwa hapa chini.
:::

## Rekodi ubatilisho

Ikiwa benki ilirekodi fedha zilizowekwa kisha ikazichukua tena, taarifa yako inaonyesha mistari miwili: fedha zilizoingia na fedha zilizotoka. Vitabu vyako vinahitaji yote miwili, la sivyo akaunti [haitalingana](/banking/reconciliation/).

Ibakize stakabadhi ya awali. Rekodi malipo kwa fedha zilizotoka:

| Sehemu | Cha kuandika |
|---|---|
| `Date` | Tarehe ambayo benki ilibatilisha fedha zilizowekwa |
| `Paid from` | Akaunti ya benki |
| `Payee` | `Customer`, kisha chagua mteja |
| `Account` | `Accounts receivable`, kisha mteja, kisha ankara ile ile ambayo stakabadhi ilielekezwa kwake |
| Kiasi | Kiasi cha hundi |
| `Description` | Kwa mfano “Hundi 1234 imerudishwa bila kulipwa” |

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa (mteja) | 550.00 | |
| Fedha taslimu na usawa (akaunti ya benki) | | 550.00 |

Ankara inakuwa haijalipwa tena, na huonekana kuwa imepitiliza muda ikiwa tarehe yake ya kulipwa imeshapita.

Ikiwa unaingiza taarifa za benki, ubatilisho hufika wenyewe kama malipo yasiyoainishwa. Uainishe kwa namna ile ile.

### Ikiwa hapakuwa na ankara

Kwa mauzo ya taslimu, hakuna ankara ya kufungua tena, na huenda hakuna hata kumbukumbu ya mteja. Tengeneza mteja, kisha rekodi malipo kwenye `Accounts receivable` na mteja huyo, bila ankara. Mauzo na mwenendo wa bidhaa ghalani hubaki kama yalivyokuwa, na sasa mteja anadaiwa fedha hizo.

Atakapolipa ipasavyo, rekodi stakabadhi kwenye `Accounts receivable` na mteja huyo. Asipolipa kamwe, futa salio hilo kama deni lisilolipika: tazama [Maingizo ya jono](/accountants/journal-entries/#write-off-a-bad-debt).

## Ada ya benki

Ada ambayo benki inakutoza kwa hundi iliyorudishwa ni malipo tofauti: `Payee` ni benki, na akaunti ni akaunti yako ya matumizi ya gharama za kibenki.

Ukimtoza mteja ada hiyo, mtolee ankara ya mauzo tofauti kwa ajili yake. Usiiongeze kwenye ubatilisho.
