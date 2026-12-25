---
title: "Lisaväljad"
description: "Lisa vormidele oma väljad: ostutellimuse number arvetele, maksukohustuslase number klientidele, seerianumber arve ridadele."
sourceHash: "5227818c96b7"
---
Manageri vormidel on väljad, mida vajab iga ettevõte. Lisaväljadega saad juurde need, mida vajab ainult sinu ettevõte.

Näited:

- „Ostutellimuse number“ müügiarvetel
- „Maksukohustuslase number“ klientidel ja tarnijatel
- Rippmenüü „Müügiesindaja“ müügiarvetel, et saada müügiaruanne inimeste kaupa
- „Seerianumber“ arve igal real
- Kuupäev „Garantii lõpp“ põhivaradel
- Tootefoto laoartiklitel

## Lisavälja loomine

Ava `Settings` → `Custom Fields`. Väljad on jaotatud liikide kaupa:

| Liik | Mida sisaldab | Näide |
|---|---|---|
| `Text Custom Fields` | Üks rida, lõik või valik rippmenüüst | Ostutellimuse number, märkused, müügiesindaja |
| `Number Custom Fields` | Arv | Kaal, tunnid |
| `Date Custom Fields` | Kuupäev | Garantii lõpp |
| `Checkbox Custom Fields` | Jah või ei | „Allkirjastatud leping käes“ |
| `Multiple Value Custom Fields` | Mitu valikut loendist | Sildid |
| `Image Custom Fields` | Pilt | Tootefoto, allkiri |

Ava sobiv liik ja klõpsa nuppu `New Custom Field`.

| Seade | Mida see teeb |
|---|---|
| `Name` | Välja silt vormil |
| `Placement` | Millistel vormidel väli kuvatakse. Ühe välja võib paigutada mitmele vormile: näiteks väli „Maksukohustuslase number“ nii klientidele kui ka tarnijatele |
| `Position` | Arv. Väiksema arvuga väljad on eespool |
| `Description` | Abitekst, mis kuvatakse välja all |
| `Show custom field on printed documents` | Trükib välja dokumendile |
| `Show at the top of printed documents` | Trükib välja dokumendi alaosa asemel ülaossa |
| `Exclude from copying or cloning` | Väärtust ei võeta kaasa, kui dokument kloonitakse või kopeeritakse teist liiki dokumendiks |
| `Inactive` | Peidab välja, kuid juba sisestatud väärtused jäävad alles |

Tekstiväljal saad valida ka tüübi (üks rida, lõik, rippmenüü) ja rippmenüü puhul valikud, iga valik eraldi real.

## Kuhu saab välju paigutada

Ettevõtte andmetele; pangakontodele, klientidele, tarnijatele, töötajatele, laoartiklitele, teenuste artiklitele, põhivaradele ja immateriaalsetele põhivaradele, kapitalikontodele ja erikontodele, käibemaksu koodidele ja kataloogidele; ning peaaegu igat liiki dokumendile.

Hinnapakkumistel, müügitellimustel, müügiarvetel, müügi-kreeditarvetel, saatelehtedel, ostu-kreeditarvetel, kauba sissetulekutel ja laoartiklite ümberkannetel saad välja paigutada kas dokumendile tervikuna või **igale reale**.

## Mida saab lisaväljaga teha

| Kasutus | Kuidas |
|---|---|
| Kuvada veeruna loendis | `Edit columns` vahekaardil |
| Selle järgi otsida | Kast `Search` otsib ka sellelt väljalt |
| Selle järgi filtreerida ja summeerida | [Detailne päring](/reports/custom-reports/) |
| Trükkida dokumentidele | `Show custom field on printed documents` või lisa see [jalusesse või kujundusse](/customize/themes-and-footers/) |
| Anda sellele vaikeväärtus | `Form Defaults` vahekaardil |
| Saada selle järgi müügiaruanne | `Reports` → `Sales Invoice Totals by Custom Field` |
| Täita see korraga paljudel kirjetel | `Batch Update`: vaata [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/) |

## Kliendi lisaväljad jõuavad tema dokumentidele

Kliendi juures oleva välja, näiteks tema maksukohustuslase numbri, saab jaluse või kujunduse kaudu trükkida tema arvetele, nii et sisestad selle ainult üks kord.

## Arvuväljad ridadel

Ridadele paigutatud arvuline lisaväli näitab trükitud dokumendil veeru all kogusummat. Kui kogusummal pole mõtet, nagu välja „Laius“ puhul, märgi välja juures `Hide total amount`.

## Lisaväli, projekt, osakond või konto?

| Sa tahad | Kasuta |
|---|---|
| Kirja panna lisateavet ja võib-olla selle järgi filtreerida | Lisavälja |
| Näha ühe töö kasumit | [Projekti](/accountants/divisions-and-projects/) |
| Näha filiaali kasumiaruannet ja bilanssi | [Osakonda](/accountants/divisions-and-projects/) |
| Näha kogusummat finantsaruannetes | Kontot |

## Vanemad ettevõtted

Ammu loodud ettevõtete väljad võivad asuda jaotises `Settings` → `Obsolete Features` → `Classic Custom Fields`. Uued väljad loo jaotises `Custom Fields`.
