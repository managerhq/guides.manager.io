---
title: "Geskiedenis, opdaterings en instandhouding"
navTitle: "Geskiedenis en opdaterings"
description: "Sien wie wat verander het en wanneer, hou Manager op datum, en verstaan weergawenommers."
sourceHash: "0a3f02673854"
---
## Geskiedenis

Manager teken elke verandering aan wat in 'n besigheid gemaak word: elke rekord wat geskep, verander of geskrap is.

Maak die besigheid oop en klik regs bo op `History`. Jy het volle toegang tot die besigheid nodig.

| Kolom | Wys |
|---|---|
| `Timestamp` | Wanneer |
| `User` | Wie. Op die lessenaar-edisie is daar een gebruiker |
| `Description` | Watter rekord |
| `Action` | Geskep, bygewerk of geskrap |

Filtreer volgens gebruiker, volgens tipe rekord of volgens aksie. Klik `View` op 'n ry om die rekord se waardes voor en ná te sien, met die ou waardes deurgehaal.

Om die geskiedenis van net een rekord te sien, maak die rekord met `View` oop en klik die klein knoppie `History` onderaan die skerm. Dit beantwoord “wanneer is hierdie faktuur geskep, en wie het dit sedertdien verander?” sonder dat jy hoef te soek.

Om 'n e-pos te stuur is nie 'n verandering aan jou boeke nie, dus is dit nie in `History` nie. Gestuurde e-pos het sy eie lys: sien hieronder.

Gebruike:

- **Iets het verander en jy weet nie hoekom nie.** Soek die rekord in `History` en sien wie dit verander het en wat dit voorheen was.
- **Iets is geskrap.** `History` wys wat dit bevat het, sodat jy dit weer kan invoer.
- **'n Verandering moet omgekeer word.** Die knoppie `Undo` onderaan 'n geskiedenisblad stel die veranderinge wat daar gewys word, terug na hul vorige waardes (die knoppie se byskrif lui “Herdoen”, maar dit ontdoen). As een aksie verskeie rekords verander het, word hulle saam teruggestel. Wat jy ontdoen het, kan nie self weer ontdoen word nie, dus lees eers wat die blad lys.
- **Nagaan.** 'n Eienaar of rekenmeester kan deurkyk wat ingevoer is sedert hulle laas gekyk het.

::: warning Voordat jy ontdoen
- `Undo` is nie tot die jongste verandering beperk nie. Jy kan enige inskrywing in die lys ontdoen, in enige volgorde.
- Dit werk net as die rekord nog is soos daardie verandering dit gelaat het. As die rekord sedertdien weer verander is, gebeur niks: ontdoen eers die latere verandering, of wysig die rekord met die hand.
- 'n Inskrywing wat jy ontdoen, verdwyn uit `History`.
- Rekords verwys na mekaar. As jy byvoorbeeld die skepping van 'n vaste bate ontdoen, raak dit die aankoopsfaktuur waarmee dit gekoop is. Wanneer ander rekords afhang van die een wat jy terugstel, maak eers 'n [rugsteun](/admin/backup/).
:::

Die geskiedenis is deel van die besigheidslêer, dus gaan dit saam met rugsteune.

## E-posse en aanhangsels

Langs `History`:

- `Emails` lys elke e-pos wat uit die besigheid gestuur is, met sy status.
- `Attachments` lys elke lêer wat by enige rekord aangeheg is, sodra daar ten minste een is.

## Dateer Manager op

Manager word voortdurend verbeter, en nuwe weergawes verskyn dikwels. Jy het nie elkeen nodig nie. Werk by wanneer 'n vrystelling iets bevat wat jy wil hê, of elke maand of twee om op datum te bly.

### Weergawenommers

'n Weergawenommer is 'n datum en 'n bounommer: `26.5.15.3605` is die weergawe wat op 15 Mei 2026 vrygestel is. Die lys van vrystellings, met wat in elkeen verander het, is op [www.manager.io/releases](https://www.manager.io/releases/).

Die weergawe wat jy gebruik, word in grys onderaan elke skerm gewys. In die lessenaar-edisie is dit ook onder `Help` → `About`. Noem dit wanneer jy om hulp vra.

### Lessenaar-edisie

1. Maak 'n [rugsteun](/admin/backup/) van elke besigheid.
2. Laai die huidige weergawe af van [www.manager.io/download](https://www.manager.io/download/).
3. Installeer dit oor die oue. Moenie eers iets deïnstalleer nie. Op macOS sleep jy die nuwe Manager na Applications en laat jy dit die ou kopie vervang.

Die installasie raak nie aan jou data nie. Elke besigheid word outomaties op datum gebring die eerste keer dat jy dit oopmaak.

### Bediener-edisie

Sien [Bediener-edisie](/admin/server-edition/).

### Wolk-edisie

Gebruik altyd die jongste weergawe. Daar is niks om te doen nie.

::: warning Jy kan nie teruggaan nie
Sodra 'n nuwer weergawe 'n besigheid oopgemaak het, sal 'n ouer weergawe dit nie oopmaak nie. Dit maak saak wanneer twee rekenaars betrokke is: as jou rekenmeester opdateer en jou besigheid terugstuur, moet jy ook opdateer voordat jy dit kan invoer. Die wolk-edisie is altyd op die jongste weergawe, dus dateer jou lessenaar-edisie op voordat jy 'n rugsteun invoer wat uit die wolk kom.

As jy ooit na 'n ouer weergawe moet terugkeer, is die enigste manier om 'n rugsteun te herstel wat voor die opdatering gemaak is.
:::

## Taal en voorkoms

- Die taalskakelaar op die boonste balk verander die taal van Manager se skerms vir jou. Dit verander nie jou data of wat in jou eie woorde gedruk word nie. Manager is in sowat sewentig tale beskikbaar.
- Die skakelaar vir die donker modus is langsaan.

### Wat 'n taalverandering vertaal en wat nie

Manager vertaal sy eie woorde: oortjiename, veldetikette, knoppies, verslagtitels en die name van ingeboude rekeninge. Dit vertaal niks wat jy getik het nie: die rekeninge en groepe wat jy geskep het, itemname, beskrywings, name van pasgemaakte velde, voetskrifte.

Die ingeboude etikette op gedrukte dokumente volg die taal waarin jy op daardie oomblik werk. Om 'n faktuur in Frans vir een kliënt te lewer, skakel oor na Frans, maak die faktuur oop en druk of e-pos dit, en skakel dan terug.

As jy in twee tale werk:

- Benoem jou eie rekeninge in albei, byvoorbeeld “Donaciones | Donations”. Ingeboude rekeninge word vir jou vertaal.
- Skryf beskrywings, betalingsvoorwaardes en voetskrifte in die taal van die persoon wat die dokument gaan lees.
- Skakel heen en weer en kyk na jou dokumente in elke taal voordat jy enige daarvan stuur.

Met Arabies, Dhivehi, Hebreeus, Koerdies, Pasjto, Persies of Oerdoe loop die hele skerm, en jou dokumente, van regs na links.

## Herwin skyfspasie

Op die skerm `Businesses` wys elke besigheid die grootte van sy lêer. Klik op die grootte om by `Vacuum` uit te kom, wat die lêer herbou en spasie vrymaak wat deur geskrapte rekords agtergelaat is. Dit is selde nodig.

## Sluitdatum

Om te keer dat afgehandelde tydperke verander word, sien [Sluitdatum](/accountants/lock-date/).
