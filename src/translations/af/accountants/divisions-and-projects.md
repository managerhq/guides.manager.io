---
title: "Afdelings en projekte"
description: "Twee maniere om die wins van 'n deel van die besigheid te sien. Afdelings vir permanente dele soos takke, projekte vir take met 'n begin en 'n einde."
sourceHash: "bb71ad9292a0"
---
Een stel boeke kan steeds antwoord op “hoe vaar die Sydney-tak?” of “het ons geld gemaak op die Smith-opknapping?”. Manager het twee hulpmiddels hiervoor.

| | Afdelings | Projekte |
|---|---|---|
| Vir | Permanente dele van die besigheid: takke, departemente, fondse, produkreekse | Take met 'n begin en 'n einde: 'n boukontrak, 'n geleentheid, 'n opdrag vir 'n kliënt |
| Hou by | Inkomste, uitgawes, en ook bates en laste | Net inkomste en uitgawes |
| Opgestel by | `Settings` → `Divisions` | Die oortjie `Projects` |
| Gee jou | 'n Inkomstestaat en 'n balansstaat per afdeling, langs mekaar | 'n Winssyfer per projek |

Jy kan albei gelyktydig gebruik.

## Afdelings

### Skep hulle

`Settings` → `Divisions` → `New Division`. Voer 'n `Name` in en opsioneel 'n `Code`.

Wanneer 'n afdeling sluit, wysig dit en merk `Inactive`. Dit word nie meer op nuwe transaksies aangebied nie en bly in verslae vir vroeër tydperke.

### Merk transaksies

Sodra 'n afdeling bestaan, verskyn 'n veld `Division` op twee soorte plekke.

**Op die lyne van transaksies**, wanneer die rekening op die lyn 'n inkomste- of uitgawerekening is, 'n balansstaatrekening wat jy geskep het, of `Retained earnings`. Jy kies die afdeling vir daardie lyn.

**Op rekords**, vir dinge wat as geheel aan een afdeling behoort. Jy stel die afdeling een keer op die rekord en elke transaksie daarvoor volg:

- bank- en kontantrekeninge
- kliënte en verskaffers
- werknemers
- vaste en ontasbare bates
- voorraaditems
- kapitaalrekeninge en spesiale rekeninge
- betalers van uitgawe-eise

'n Rekord sonder 'n afdeling behoort aan die besigheid as geheel. Sy saldo verskyn op state vir die hele besigheid en nie in enige afdeling se kolom nie.

Om een koste tussen afdelings te verdeel, voer dit op verskeie lyne in, een per afdeling, elk met sy deel van die bedrag.

::: tip Om afdelings by 'n bestaande besigheid te voeg
Jy hoef nie van voor af te begin nie. Skep die afdelings, wysig dan elke bankrekening, kliënt, verskaffer, bate en ander rekord en kies sy afdeling. Hulle vroeër transaksies volg.
:::

### Wanneer afdelings met mekaar sake doen

As een afdeling se bankrekening 'n ander afdeling se uitgawe betaal, het die eerste afdeling geld aan die tweede geleen. Manager hou elke afdeling in balans deur die verskil na 'n rekening met die naam `Interdivisional loan` te boek. Dit verskyn op 'n afdeling se balansstaat en kom oor die hele besigheid heen op nul uit.

### Doen verslag per afdeling

Op die `Profit and Loss Statement`, `Balance Sheet` en `Trial Balance` kan elke kolom op 'n afdeling gestel word. Voeg 'n kolom per afdeling by om hulle langs mekaar te vergelyk, en laat `Division` in nog een kolom leeg om die hele besigheid te toon. Sien [Finansiële state](/reports/financial-statements/).

'n Afdeling se kolom bevat net wat met daardie afdeling gemerk is. Ongemerkte inkomste en uitgawes verskyn net in die kolom vir die hele besigheid, dus tel die afdelingskolomme dalk nie tot daardie kolom op nie.

`Reports` → `Division Exception Report` vind wat jy vergeet het om te merk. Vir 'n tydperk lys dit die inkomste- en uitgawerekeninge wat bedrae sonder 'n afdeling het. Klik op 'n bedrag om die transaksies te sien, en maak elkeen met `Edit` oop om die afdeling by te voeg. Die verslag kan jou net sê dat 'n afdeling ontbreek, nie dat die een wat gekies is reg is nie.

## Projekte

### Skep hulle

Skakel die oortjie `Projects` met `Customize` aan. Klik op `New Project` en voer 'n `Name` in.

### Merk transaksies

'n Veld `Project` verskyn op die lyne van kwitansies, betalings, verkoops- en aankoopsfakture, krediet- en debietnotas, joernaalinskrywings, uitgawe-eise, betaalstrokies, voorraadafskrywings en aankoopsbestellings. Dit word aangebied wanneer die lyn inkomste of 'n uitgawe is. Lyne wat net geld tussen balansstaatrekeninge skuif, soos die betaling van 'n faktuur, word nie gemerk nie. Die inkomste of uitgawe is reeds op die faktuur gemerk, en as die betaling ook gemerk word, sou dit twee keer getel word.

Moenie rekeninge vir 'n projek by jou tabel van rekeninge voeg nie. Projekte eindig, en rekeninge bly vir altyd op jou state.

### Lees die oortjie Projekte

| Kolom | Betekenis |
|---|---|
| `Income` | Inkomste wat met die projek gemerk is |
| `Expenses` | Uitgawes wat met die projek gemerk is |
| `Profit` | Inkomste minus uitgawes. Klik daarop vir 'n winsstaat vir die projek |
| `Purchase Orders` | Aankoopsbestellings vir die projek wat nog nie gefaktureer is nie: koste waartoe jy jou verbind het |
| `Revised profit` | Wins minus daardie verbintenisse |

Wanneer 'n projek klaar is, merk `Inactive` daarop. Dit verdwyn uit lyste en behou sy geskiedenis.

## Watter een moet ek gebruik?

- As jy ooit 'n **balansstaat** daarvoor sou wou hê, of dit sal bestaan so lank as wat die besigheid bestaan: 'n afdeling.
- As dit eindig, en jy net wil weet of dit geld gemaak het: 'n projek.
- As jy net dinge wil etiketteer, byvoorbeeld watter verkoopspersoon 'n verkoping gemaak het, gebruik eerder 'n [pasgemaakte veld](/customize/custom-fields/).
