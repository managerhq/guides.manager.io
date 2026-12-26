---
title: "Pasgemaakte velde"
description: "Voeg jou eie velde by vorms: 'n bestelnommer op fakture, 'n belastingnommer by kliënte, 'n reeksnommer op lynitems."
sourceHash: "5227818c96b7"
---
Manager se vorms bevat die velde wat elke besigheid nodig het. Met pasgemaakte velde voeg jy dié by wat net jou besigheid nodig het.

Voorbeelde:

- 'n “Bestelnommer” op verkoopsfakture
- 'n “Belastingnommer” by kliënte en verskaffers
- 'n Aftreklys “Verkoopspersoon” op verkoopsfakture, om verkope per persoon te rapporteer
- 'n “Reeksnommer” op elke lyn van 'n faktuur
- 'n Datum “Waarborg verval” by vaste bates
- 'n Produkfoto by voorraaditems

## Skep 'n pasgemaakte veld

Gaan na `Settings` → `Custom Fields`. Die velde is volgens soort gegroepeer:

| Soort | Bevat | Voorbeeld |
|---|---|---|
| `Text Custom Fields` | 'n Enkele reël, 'n paragraaf of 'n keuse uit 'n aftreklys | Bestelnommer, notas, verkoopspersoon |
| `Number Custom Fields` | 'n Getal | Gewig, ure |
| `Date Custom Fields` | 'n Datum | Waarborg verval |
| `Checkbox Custom Fields` | Ja of nee | “Getekende kontrak ontvang” |
| `Multiple Value Custom Fields` | Verskeie keuses uit 'n lys | Etikette |
| `Image Custom Fields` | 'n Prent | Produkfoto, handtekening |

Maak die soort oop wat jy wil hê en klik `New Custom Field`.

| Verstelling | Wat dit doen |
|---|---|
| `Name` | Die byskrif op die vorm |
| `Placement` | Op watter vorms die veld verskyn. Een veld kan op verskeie vorms geplaas word: 'n veld “Belastingnommer” by kliënte sowel as verskaffers |
| `Position` | 'n Getal. Velde met laer getalle kom eerste |
| `Description` | Hulpteks wat onder die veld gewys word |
| `Show custom field on printed documents` | Druk die veld op die dokument |
| `Show at the top of printed documents` | Druk dit naby die bokant in plaas van onderaan |
| `Exclude from copying or cloning` | Die waarde word nie oorgedra wanneer 'n dokument gekloon of na 'n ander soort gekopieer word nie |
| `Inactive` | Versteek die veld sonder dat die waardes wat reeds ingevoer is, verlore gaan |

By teksvelde kan jy ook die tipe kies (enkele reël, paragraaf, aftreklys) en, vir 'n aftreklys, die opsies, een per reël.

## Waar velde geplaas kan word

Op die besigheidsbesonderhede; by bankrekeninge, kliënte, verskaffers, werknemers, voorraaditems, nie-voorraaditems, vaste en ontasbare bates, kapitaalrekeninge en spesiale rekeninge, belastingkodes en vouers; en op byna elke soort dokument.

By verkoopskwotasies, bestellings, fakture, kredietnotas, afleweringsnotas, debietnotas, goedere-ontvangste en voorraadoorplasings kan jy 'n veld óf op die dokument as geheel óf op **elke lyn** plaas.

## Wat jy met 'n pasgemaakte veld kan doen

| Gebruik | Hoe |
|---|---|
| Wys dit as 'n kolom in 'n lys | `Edit columns` op die oortjie |
| Soek daarvolgens | Die `Search`-blokkie soek ook daarin |
| Filtreer en tel daarvolgens op | 'n [Gevorderde navraag](/reports/custom-reports/) |
| Druk dit op dokumente | `Show custom field on printed documents`, of sit dit in 'n [voetskrif of tema](/customize/themes-and-footers/) |
| Gee dit 'n verstekwaarde | `Form Defaults` op die oortjie |
| Rapporteer verkope daarvolgens | `Reports` → `Sales Invoice Totals by Custom Field` |
| Vul dit vir baie rekords tegelyk in | `Batch Update`: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/) |

## Pasgemaakte velde by kliënte vloei deur na hul dokumente

'n Veld by die kliënt, soos sy belastingnommer, kan deur 'n voetskrif of tema op sy fakture gedruk word, sodat jy dit net een keer invoer.

## Getalvelde op lyne

'n Pasgemaakte getalveld wat op lyne geplaas is, wys 'n totaal onderaan die kolom op die gedrukte dokument. Merk `Hide total amount` by die veld as 'n totaal geen sin maak nie, soos by 'n veld “Breedte”.

## Pasgemaakte veld, projek, afdeling of rekening?

| Jy wil | Gebruik |
|---|---|
| Ekstra inligting aanteken, en dalk daarvolgens filtreer | 'n Pasgemaakte veld |
| Die wins op 'n werk sien | 'n [Projek](/accountants/divisions-and-projects/) |
| 'n Inkomstestaat en balansstaat vir 'n tak sien | 'n [Afdeling](/accountants/divisions-and-projects/) |
| 'n Totaal op die finansiële state sien | 'n Rekening |

## Ouer besighede

Besighede wat lank gelede geskep is, se velde kan onder `Settings` → `Obsolete Features` → `Classic Custom Fields` wees. Nuwe velde moet onder `Custom Fields` geskep word.
