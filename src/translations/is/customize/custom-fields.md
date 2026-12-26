---
title: "Sérreitir"
description: "Bættu þínum eigin reitum við spjöldin: pöntunarnúmeri á reikninga, skattnúmeri á viðskiptamenn, raðnúmeri á línur."
sourceHash: "5227818c96b7"
---
Spjöldin í Manager innihalda þá reiti sem öll fyrirtæki þurfa. Með sérreitum bætir þú við þeim sem aðeins þitt fyrirtæki þarf.

Dæmi:

- „Pöntunarnúmer“ á sölureikningum
- „Skattnúmer“ á viðskiptamönnum og birgjum
- Fellilistinn „Sölumaður“ á sölureikningum, til að sjá sölu eftir sölumönnum í skýrslum
- „Raðnúmer“ á hverri línu reiknings
- Dagsetningin „Ábyrgð rennur út“ á rekstrarfjármunum
- Vörumynd á birgðavörum

## Stofna sérreit

Farðu í `Settings` → `Custom Fields`. Reitirnir eru flokkaðir eftir tegund:

| Tegund | Geymir | Dæmi |
|---|---|---|
| `Text Custom Fields` | Eina línu, málsgrein eða val úr fellilista | Pöntunarnúmer, athugasemdir, sölumaður |
| `Number Custom Fields` | Tölu | Þyngd, klukkustundir |
| `Date Custom Fields` | Dagsetningu | Ábyrgð rennur út |
| `Checkbox Custom Fields` | Já eða nei | „Undirritaður samningur móttekinn“ |
| `Multiple Value Custom Fields` | Nokkra valkosti úr lista | Merki |
| `Image Custom Fields` | Mynd | Vörumynd, undirskrift |

Opnaðu þá tegund sem þú vilt og smelltu á `New Custom Field`.

| Stilling | Hvað hún gerir |
|---|---|
| `Name` | Heiti reitsins á spjaldinu |
| `Placement` | Á hvaða spjöldum reiturinn birtist. Einn reitur getur verið á nokkrum: reiturinn „Skattnúmer“ bæði á viðskiptamönnum og birgjum |
| `Position` | Tala. Reitir með lægri tölu koma fyrst |
| `Description` | Hjálpartexti sem birtist undir reitnum |
| `Show custom field on printed documents` | Prentar reitinn á skjalið |
| `Show at the top of printed documents` | Prentar hann efst á skjalinu í stað þess að hafa hann neðst |
| `Exclude from copying or cloning` | Gildið fylgir ekki með þegar skjal er klónað eða afritað í aðra tegund skjals |
| `Inactive` | Felur reitinn án þess að gildin sem þegar hafa verið skráð glatist |

Í textareitum velur þú líka gerðina (ein lína, málsgrein, fellilisti) og, ef um fellilista er að ræða, valkostina, einn í hverri línu.

## Hvar hægt er að setja reiti

Á upplýsingarnar um fyrirtækið; á bankareikninga, viðskiptamenn, birgja, starfsmenn, birgðavörur, utanbirgðavörur, rekstrarfjármuni og óefnislegar eignir, eigendareikninga og sérreikninga, skattkóða (á skjánum „VSK%“) og möppur; og á nær allar tegundir skjala.

Á tilboðum, sölupöntunum, reikningum, kreditreikningum, afhendingarseðlum, debetreikningum, móttökuseðlum og birgðafærslum getur þú sett reit annaðhvort á skjalið í heild eða á **hverja línu**.

## Hvað þú getur gert við sérreit

| Notkun | Hvernig |
|---|---|
| Sýnt hann sem dálk í lista | `Edit columns` á flipanum |
| Leitað eftir honum | Leitarreiturinn `Search` leitar í honum |
| Síað og lagt saman eftir honum | [Ítarleg fyrirspurn](/reports/custom-reports/) |
| Prentað hann á skjöl | `Show custom field on printed documents`, eða sett hann í [síðufót eða útlitsþema](/customize/themes-and-footers/) |
| Gefið honum sjálfgefið gildi | `Form Defaults` á flipanum |
| Séð sölu eftir honum í skýrslu | `Reports` → `Sales Invoice Totals by Custom Field` |
| Fyllt hann út í mörgum færslum í einu | `Batch Update`: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/) |

## Sérreitir á viðskiptamönnum fylgja skjölum þeirra

Reit á viðskiptamanninum, til dæmis skattnúmer hans, má prenta á reikninga hans með síðufæti eða útlitsþema, þannig að þú skráir hann aðeins einu sinni.

## Talnareitir á línum

Talnareitur sem settur er á línur sýnir samtölu neðst í dálkinum á prentaða skjalinu. Hakaðu við `Hide total amount` á reitnum ef samtala á ekki við, eins og í reitnum „Breidd“.

## Sérreitur, verkefni, vídd eða lykill?

| Þú vilt | Notaðu |
|---|---|
| Skrá viðbótarupplýsingar og ef til vill sía eftir þeim | Sérreit |
| Sjá afkomu af tilteknu verki | [Verkefni](/accountants/divisions-and-projects/) |
| Sjá rekstrarreikning og efnahagsreikning fyrir útibú | [Vídd](/accountants/divisions-and-projects/) |
| Sjá samtölu í ársreikningnum | Lykil |

## Eldri fyrirtæki

Í fyrirtækjum sem voru stofnuð fyrir löngu geta reitirnir verið undir `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nýja reiti á að stofna undir `Custom Fields`.
