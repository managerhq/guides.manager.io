---
title: "Mandhari na vijachini"
description: "Badilisha mwonekano wa ankara na hati nyingine, na ongeza maandishi kama vile maelezo ya benki na masharti chini ya hati."
sourceHash: "6bffc3093548"
---
Mambo matatu hudhibiti jinsi hati iliyochapishwa inavyoonekana:

| Nini | Hudhibiti | Juhudi |
|---|---|---|
| Taarifa za biashara | Jina lako, anuani na nembo juu ya hati | Dakika moja |
| Vijachini | Maandishi ya chini: maelezo ya malipo, masharti, maelezo mengine | Dakika chache |
| Mandhari | Mpangilio mzima | Zaidi. Inahitaji HTML, au msaada |

Biashara nyingi zinahitaji mawili ya kwanza tu.

## Taarifa za biashara

`Settings` → `Business Details`. Ingiza jina lako na anuani, na uongeze nembo yako kwenye `Image`. Huonekana kwenye kila hati.

## Vijachini

Kijachini ni fungu la maandishi linalochapishwa chini ya hati. Kwenye skrini Manager huviita “Vijisicho”. Vijachini vya kawaida:

- Maelezo ya akaunti ya benki kwa ajili ya malipo
- Masharti ya malipo na sera ya ada ya kuchelewa kulipa
- Ujumbe wa shukrani
- Maandishi ya kisheria ambayo nchi yako inayataka kwenye ankara

### Unda kijachini

1. Nenda `Settings` → `Footers`.
2. Chagua aina ya hati: ankara za mauzo, makadirio ya ankara za mauzo, maagizo ya manunuzi, hati za mishahara na kadhalika. Kila aina ina orodha yake.
3. Bofya `New Footer`.
4. Ingiza `Name` kwa ajili ya kumbukumbu yako mwenyewe na `Content`.

`Content` inaweza kuwa maandishi matupu au HTML. Fomu huorodhesha lebo za kuunganisha unazoweza kuziingiza: vishika nafasi vinavyobadilishwa na thamani kutoka kwenye hati inapochapishwa.

Maandishi matupu hubakiza mikato yake ya mistari. HTML hukupa udhibiti wa mwonekano:

| Unataka | Maudhui |
|---|---|
| Masharti kwa herufi ndogo za kijivu | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Kisanduku kitupu cha sahihi | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Tumia kijachini kwa maandishi yanayofanana kwenye kila hati, kama vile maelezo ya benki na masharti. Tumia [sehemu maalum](/customize/custom-fields/) kwa jambo linalobadilika kutoka hati moja hadi nyingine. Weka maandishi yaliyopangwa kwenye kijachini, si kwenye maelezo wala kwenye sehemu maalum ya maandishi: hizo huchapishwa kama zilivyoandikwa, hivyo HTML iliyomo huonekana kama msimbo.

### Tumia kijachini

Kwenye hati, kichague katika sehemu ya `Footers`. Unaweza kuchagua zaidi ya kimoja: huchapishwa kimoja baada ya kingine.


Ili kuwa na kijachini kwenye kila hati mpya ya aina hiyo, kiweke katika `Form Defaults` kwenye kichupo: fungua `Sales Invoices`, bofya `Form Defaults`, chagua kijachini, bofya `Update`.

### Picha kwenye vijachini

Ili kujumuisha picha, kama vile sahihi au msimbo wa QR wa malipo, ni lazima ipachikwe ndani ya HTML ya kijachini kama lebo ya `<img>` ya Base64.

## Vichwa

Kila aina ya hati ina kisanduku cha kuteua cha `Custom title`. Kiwekee tiki ili kubadilisha kichwa cha kawaida: “Ankara ya Kodi” badala ya “Ankara”, “Pro forma” kwa kadirio.

## Mandhari

Mandhari hubadilisha mpangilio wa kawaida wa hati kwa muundo wako mwenyewe.

### Pata mandhari iliyo tayari

Fungua `Extensions` kwenye upau wa juu na utafute kiendelezi cha mandhari. Hutoa miundo unayoweza kuisakinisha bila kuandika chochote. Tazama [Viendelezi](/customize/extensions/).

### Unda yako mwenyewe

1. Nenda `Settings` → `Themes` kisha bofya `New Theme`.
2. Ipe `Name`.
3. `Template` ndiyo inayobeba muundo. Mandhari mpya huanza na kiunzi kinachofanya kazi.

Mandhari ni ukurasa kamili wa HTML wenye mitindo yake na hati-programu yake. Hati inapoonyeshwa, ukurasa hupakia data ya hati hiyo na kuipanga. Maoni yaliyo ndani ya kiunzi hueleza data hiyo na hupendekeza kumpa msaidizi wa akili bandia kiunzi hicho pamoja na maelezo ya muundo unaoutaka, ambayo ni njia inayofaa ya kupata mandhari bila kujifunza HTML.

Mandhari za matoleo ya zamani, zilizoandikwa kwa lugha ya violezo ya Liquid (zinazotambulika kwa lebo kama `{{ business.name }}`), bado hufanya kazi, lakini mandhari mpya zinapaswa kutumia muundo wa sasa.

### Tumia mandhari

- Kwenye hati moja: weka tiki kwenye `Custom theme` na uichague.
- Kwenye kila hati mpya ya aina fulani: iweke katika `Form Defaults` kwenye kichupo hicho.

Mandhari haina onyesho lake la awali. Acha hati inayotumia mandhari hiyo ikiwa wazi kwenye kichupo cha pili cha kivinjari na uionyeshe upya baada ya kila badiliko.

## Kinachoonekana kwenye hati

Mambo mengi kwenye hati iliyochapishwa hudhibitiwa na visanduku vya kuteua vilivyo kwenye hati yenyewe, si na mandhari:

| Kisanduku cha kuteua | Athari |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Huonyesha safu hizo |
| `Show tax amount column` | Huonyesha kodi kwa kila mstari |
| `Show item images` | Huonyesha picha ya bidhaa kwenye kila mstari |
| `Hide` → `Due date`, `Balance due` | Huziacha hizo nje |
| `Total amount in base currency` | Huongeza jumla kwa sarafu yako mwenyewe kwenye ankara za sarafu ya kigeni |
| `Hide item name on printed documents` (kwenye bidhaa) | Huchapisha kasma ya bidhaa tu |

Zile unazozitaka kila mara, ziweke katika `Form Defaults`.

Miundo ya tarehe na namba hutoka `Settings` → `Date & Number Format`.
