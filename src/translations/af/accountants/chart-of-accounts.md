---
title: "Tabel van rekeninge"
description: "Hoe om jou lys van rekeninge op te bou. Groepe, subtotale, die rekeninge wat Manager self byvoeg, en hoe die uitleg jou verslae bepaal."
sourceHash: "ec0c81c82ef0"
---
Die tabel van rekeninge is die lys van rekeninge waarin jou transaksies gesorteer word. In Manager is dit ook die uitleg van jou oortjie `Summary`, jou balansstaat en jou inkomstestaat: die volgorde wat jy hier stel, is die volgorde waarin hulle getoon word.

Maak dit oop by `Settings` → `Chart of Accounts`.

## Twee kante

Die skerm het twee panele.

| Paneel | Bevat | Knoppies |
|---|---|---|
| `Balance Sheet` | Drie vaste opskrifte: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Jou inkomste- en uitgawegroepe en -rekeninge | `New Group`, `New Account`, `New Total` |

Elke ry het 'n `Edit`-knoppie en pyltjies om dit op of af te skuif.

Daar is geen “rekeningtipe” om te kies nie. 'n Rekening is 'n bate omdat jy dit onder `Assets` geplaas het. Dit is 'n uitgawe omdat jy dit in 'n uitgawegroep geplaas het.

`Assets` en `Liabilities` kan nie herbenoem word nie. `Equity` kan wel: klik op `Edit` langsaan om dit byvoorbeeld “Ledefondse” vir 'n klub of “Opgehoopte fondse” vir 'n liefdadigheidsorganisasie te noem.

## Beplan voordat jy bou

Die tabel van rekeninge bepaal wat jou verslae vir jou kan sê, dus bestee 'n paar minute daaraan voordat jy transaksies invoer.

- **Begin by die vorms wat jy moet indien.** As jou belastingopgawe motoruitgawes en reiskoste afsonderlik vra, maak hulle afsonderlike rekeninge. Dit is baie makliker om na rekeninge te boek wat by die vorm pas as om een rekening teen die sperdatum te verdeel.
- **Dink aan wat jy sal wil vergelyk.** Maak een rekening vir elke syfer wat jy maand teen maand of jaar teen jaar wil sien. Moenie besonderhede versamel wat jy nooit sal gebruik nie.
- **Maak rekeninge wat hou.** 'n Rekening wat transaksies het, kan nie geskrap word nie. “Geleenthede” is 'n goeie rekening. “Liefdadigheidsdinee 2026” is nie: dit sal jare later nog op jou state wees. Gebruik 'n [projek](/accountants/divisions-and-projects/) vir eenmalige take, en moet nooit 'n rekening per kliënt maak nie.
- **Skryf neer wat waar hoort.** Een reël per rekening, wat sê watter transaksies daarin hoort, help wie ook al die boeke ná jou doen.

::: tip Probeer dit in 'n toetsbesigheid
Skep 'n tweede besigheid, bou die tabel van rekeninge daar en voer 'n handvol tipiese transaksies in. Kyk na `Summary` en die verslae. Dit is makliker om 'n toetsbesigheid weg te gooi as om regte boeke te herorganiseer.
:::

## Voeg 'n inkomste- of uitgawerekening by

1. Klik aan die `Profit and Loss Statement`-kant op `New Account`.
2. Vul die vorm in en klik op `Create`.

| Veld | Wat dit doen |
|---|---|
| `Name` | Wat die rekening op die skerm en in verslae genoem word |
| `Code` | Opsioneel. As jy kodes gebruik, word die rekening in lyste as “Kode - Naam” getoon |
| `Group` | In watter groep dit sit. 'n Rekening sonder 'n groep word onder `Uncategorized` getoon |
| `Cash Flow Statement` | Of bewegings as bedryfs-, beleggings- of finansieringsaktiwiteite tel |
| `Autofill` → `Line description` | Teks wat op 'n lyn geplaas word wanneer hierdie rekening gekies word |
| `Autofill` → `Tax Code` | Belastingkode wat op 'n lyn geplaas word wanneer hierdie rekening gekies word. Word getoon sodra jy 'n belastingkode het |
| `Inactive` | Versteek die rekening uit lyste sonder om aan sy geskiedenis te raak |

::: tip Begin met min rekeninge
Skep 'n rekening wanneer jy die totaal daarvan op 'n verslag sou wou sien. “Motorvoertuig uitgawes” is nuttig. 'n Afsonderlike rekening vir elke voertuig is selde nuttig: gebruik [projekte of afdelings](/accountants/divisions-and-projects/) of 'n pasgemaakte veld daarvoor.
:::

## Groepe en totale aan die inkomstestaatkant

Groepe versamel rekeninge onder 'n opskrif met 'n subtotaal. Wanneer jy 'n groep skep, sê jy of dit 'n `Income group`, 'n `Expense group` of 'n `Subgroup of` 'n ander groep is.

`New Total` voeg 'n lopende totaal as 'n lyn tussen groepe in. So kry jy 'n meerstapstaat:

| Lyn | Soort |
|---|---|
| Verkope | Inkomstegroep |
| Koste van verkope | Uitgawegroep |
| **Bruto wins** | Totaal |
| Bedryfsuitgawes | Uitgawegroep |
| **Bedryfswins** | Totaal |
| Ander inkomste | Inkomstegroep |
| Finansieringskoste | Uitgawegroep |
| **Netto Wins (Verlies)** | Die finale totaal, wat altyd daar is. Jy kan dit herbenoem |

## Voeg 'n balansstaatrekening by

Klik op `New Account` aan die `Balance Sheet`-kant. Die velde is dieselfde. Gebruik jou eie balansstaatrekeninge vir dinge waarvoor Manager geen toegewyde funksie het nie, soos 'n lening, vooruitbetaalde uitgawes, opgeloopte uitgawes of 'n deposito wat jy betaal het.

Gebruik `New Group` om opskrifte soos “Bedryfsbates” en “Niebedryfsbates” te maak. Groepe kan binne groepe sit.

Voordat jy 'n balansstaatrekening skep, kyk eers of Manager nie reeds 'n funksie daarvoor het nie:

| Vir | Gebruik dít in plaas van 'n gewone rekening |
|---|---|
| Bankrekeninge, kontant, kredietkaarte | Die oortjie `Bank and Cash Accounts` |
| Geld wat kliënte skuld | `Customers` en `Sales Invoices` |
| Geld wat jy aan verskaffers skuld | `Suppliers` en `Purchase Invoices` |
| Toerusting en voertuie | `Fixed Assets` |
| Voorraad | `Inventory Items` |
| Eienaars se bydraes en onttrekkings | `Capital Accounts` |
| Baie lenings of deposito's van dieselfde soort | `Special Accounts` |
| Lone wat aan personeel verskuldig is | `Employees` en `Payslips` |

Elkeen van hulle hou 'n saldo per bankrekening, kliënt, bate of persoon, wat 'n gewone rekening nie kan doen nie.

::: warning Moenie jou eie “Rekeninge ontvangbaar” maak nie
As jy 'n gewone rekening met daardie naam skep, kan Manager nie verkoopsfakture aan kliënte koppel, 'n ouderdomsontleding van die skuld doen, of 'n deposito of oorbetaling op 'n faktuur toepas nie. Dieselfde geld vir 'n tuisgemaakte “Rekeninge betaalbaar”. Voeg 'n kliënt of 'n verskaffer by en die regte rekening verskyn.
:::

## Rekeninge wat Manager vir jou byvoeg

Wanneer jy 'n funksie begin gebruik, verskyn die rekeninge wat dit nodig het in die tabel van rekeninge. Jy kan hulle herbenoem, 'n kode gee en na 'n ander groep skuif. Jy kan hulle nie skrap terwyl die funksie in gebruik is nie. 'n Ingeboude rekening wat herbenoem is, toon steeds sy oorspronklike naam, deurgehaal, langs die nuwe een op hierdie skerm, sodat jy altyd kan sien wat dit is. Voorbeelde:

| Rekening | Verskyn wanneer |
|---|---|
| `Retained earnings` | Altyd |
| `Cash & cash equivalents` | Jy 'n bank- of kontantrekening byvoeg |
| `Accounts receivable` | Jy 'n kliënt byvoeg |
| `Accounts payable` | Jy 'n verskaffer byvoeg |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Jy 'n voorraaditem byvoeg |
| `Tax payable` | Jy 'n belastingkode met 'n koers byvoeg |
| `Employee clearing account` | Jy 'n werknemer byvoeg |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Jy 'n vaste bate byvoeg |
| `Capital Accounts` | Jy 'n kapitaalrekening byvoeg |
| `Foreign exchange gains (losses)` | Jy 'n buitelandse geldeenheid byvoeg |

Die volledige lys is in [Ingeboude rekeninge](/reference/built-in-accounts/).

::: tip Rangskik ingeboude rekeninge vooraf
'n Ingeboude rekening verskyn eers wanneer sy funksie 'n rekord het. Om dit te plaas, te herbenoem en 'n kode te gee voordat jy begin, voeg nou een rekord by: 'n bankrekening, 'n kliënt, 'n vaste bate. Die rekening verskyn en jy kan dit rangskik.
:::

## Sit dinge in volgorde

Gebruik die pyltjies op elke ry om rekeninge en groepe te skuif. Die volgorde hier is die volgorde op `Summary` en op die finansiële state. Die algemene praktyk is bates van die mees likiede na die mins likiede (bank, debiteure, voorraad, vaste bates) en laste van dié wat eerste betaalbaar is na dié wat laaste betaalbaar is.

## Om die tabel van rekeninge later te verander

- **Om 'n rekening te herbenoem of te skuif** is te eniger tyd veilig. Verslae vir vroeër tydperke gebruik die nuwe naam en plek, want die grootboek word elke keer van voor af uitgewerk.
- **Om twee rekeninge saam te voeg**: daar is geen saamvoegknoppie nie. Gebruik `Batch Recode` op die oortjies wat transaksies bevat, of soek-en-herkodeer, om transaksies van die een rekening na die ander te skuif, en skrap dan die leë een. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).
- **Om 'n rekening te skrap** werk net wanneer niks dit gebruik nie. Andersins merk dit as `Inactive`.

## Klaargemaakte tabelle van rekeninge

As jy liewer nie van niks af wil begin nie, kyk onder `Extensions` op die boonste balk. Daar is 'n bouer vir die tabel van rekeninge, en sommige landpakkette sluit 'n tabel van rekeninge in. Sien [Uitbreidings](/customize/extensions/).
