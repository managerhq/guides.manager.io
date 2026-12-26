---
title: "Bókunarreglur banka"
description: "Kenndu Manager að flokka innlesnar bankafærslur fyrir þig með því að þekkja orð í lýsingum þeirra."
sourceHash: "aab639849be3"
---
Bókunarregla banka segir: „þegar innlesin færsla lítur svona út á að flokka hana svona“. Eftir að þú hefur byggt upp reglur í nokkra mánuði flokkast mestur hluti hvers innlesturs af sjálfu sér.

Reglur gilda aðeins um innlesnar, óflokkaðar færslur. Þær breyta aldrei færslum sem þú skráðir í höndunum eða hefur þegar flokkað.

## Stofna reglu

Auðveldast er að gera það úr listanum yfir óflokkaðar færslur: við færslu sem engin regla á við er hnappur til að stofna reglu. Manager fyllir lýsinguna út fyrir þig.

Þú getur líka farið í `Settings` → `Bank Rules`. Þar eru tveir listar: `Receipt Rules` fyrir peninga inn og `Payment Rules` fyrir peninga út. Smelltu á `New Receipt Rule` eða `New Payment Rule`.

### Skilyrðin

Öll skilyrðin verða að vera uppfyllt til að reglan eigi við.

| Skilyrði | Merking |
|---|---|
| `If bank account is:` | Reglan gildir aðeins um þennan reikning. Hafðu reitinn auðan ef hún á að gilda um alla reikninga |
| `... and amount is` | `Any amount`, `Exactly`, `More than` eða `Less than` tiltekin tala |
| `... and description contains` | Eitt eða fleiri orð eða orðasambönd. Lýsing færslunnar verður að innihalda þau öll. Há- og lágstafir skipta ekki máli |

Regla þarf að minnsta kosti eitt orð úr lýsingu. Regla án slíks orðs á aldrei við neina færslu.

### Niðurstaðan

| Reitur | Merking |
|---|---|
| `Paid by` eða `Payee` | Viðskiptamaðurinn, birgirinn eða annað nafn sem á að setja á færsluna |
| Línur | Ein eða fleiri línur, hver með `Account` eða `Item`, og ef vill `Description`, `Tax Code` og `Division` |

Til að skipta færslu upp bætirðu við fleiri en einni línu. Hver lína fær annaðhvort `Exact amount` eða `Percentage`. Prósentur reiknast af því sem eftir stendur þegar nákvæmar fjárhæðir hafa verið dregnar frá.

## Dæmi

**Leiga til leigusala**

- Lýsing inniheldur: `ACME PROPERTY`
- Lína: lykill `Rent`

**Bankagjöld, sem eru alltaf lág**

- Lýsing inniheldur: `FEE`
- Upphæð er: `Less than` 50
- Lína: lykill `Bank charges`

**Símareikningur sem er 30% til einkanota**

- Lýsing inniheldur: `TELCO MOBILE`
- Lína 1: lykill `Telephone`, `Percentage` 70
- Lína 2: lykill `Capital Accounts` → eigandi → úttektir eiganda, `Percentage` 30

**Fastur viðskiptamaður sem greiðir með millifærslu**

- Lýsing inniheldur: `BLUE HARBOUR CAFE`
- Greitt af: viðskiptamaðurinn Blue Harbour Café
- Lína: lykill `Accounts receivable` → Blue Harbour Café

Manager ráðstafar þá peningunum á elsta ógreidda reikning þess viðskiptamanns. Sjá [Að fá greitt](/sales/getting-paid/).

## Þegar fleiri en ein regla á við

Manager notar þá sértækustu: regluna þar sem lýsingarorðin eru lengst samanlagt. Regla fyrir `FUEL STATION MAIN ST` hefur því betur en regla fyrir `FUEL`.

## Beita reglum

1. Á `Bank and Cash Accounts` smellirðu á töluna undir `Uncategorized Receipts` eða `Uncategorized Payments`.
2. Raðir sem regla á við sýna lykilinn sem lagður er til.
3. Ef tillaga er röng vegna þess að reglan er röng smellirðu á `Edit Bank Rule` í röðinni og leiðréttir regluna.
4. Hakaðu við þær raðir sem þú ert sammála, eða hakaðu við allar.
5. Smelltu á `Batch Update`.

Færslur sem þú flokkar í höndunum með `Edit` hverfa strax af listanum, svo það sem þú hakar við er yfirleitt aðeins það sem reglurnar náðu til.

## Ráð um góðar reglur

- **Notaðu stysta textann sem er einkvæmur.** Lýsingar frá banka innihalda oft dagsetningar og tilvísunarnúmer sem breytast. Láttu regluna leita að `NETFLIX`, ekki `NETFLIX.COM 0412 REF 88213`.
- **Notaðu upphæðarskilyrðið til að greina á milli** tveggja hluta frá sama viðtakanda, til dæmis mánaðaráskriftar og ársáskriftar.
- **Settu nafnið í regluna.** Innlesnar færslur koma án viðskiptamanns eða birgis. Regla er auðveldasta leiðin til að fylla út `Paid by` eða `Payee`.
- **Haltu stökum tilvikum utan við.** Færslu sem kemur ekki aftur er fljótlegra að flokka með `Edit` en með reglu sem þú notar aldrei tvisvar.
- **Farðu yfir tillögurnar áður en þú beitir þeim.** Regla sem leitar að `SHELL` á líka við „SHELLEY CONSULTING“.
- **Taktu til.** Merktu reglur fyrir birgja sem þú skiptir ekki lengur við sem óvirkar.
