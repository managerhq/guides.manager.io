---
title: "Finansiële state"
description: "Skep 'n inkomstestaat, balansstaat, kontantvloeistaat en staat van verandering in eienaarsbelang, met vergelykende kolomme."
sourceHash: "3a6493047119"
---
Die finansiële state is die verslae wat jy aan eienaars, banke en belastingowerhede gee. Hulle is op die oortjie `Reports` onder `Financial Statements`.

## Hoe verslae in Manager werk

Verslae word gestoor, nes dokumente.

1. Klik op 'n verslag se naam. Jy sien die verslae van daardie soort wat jy al voorheen geskep het.
2. Klik op `New Report`.
3. Vul die vorm in en klik op `Create`.

Die verslag word van voor af bereken elke keer wanneer jy dit oopmaak, dus weerspieël dit altyd jou huidige data. Om vanjaar se weergawe te maak, maak verlede jaar s'n oop, klik op `Clone` en verander die datums.

Wat Manager stoor, is die verslag se definisie: die datums, titel, kolomme en opsies daarvan. Die syfers word nie gestoor nie. Twee dinge volg daaruit:

- As jy 'n gestoorde verslag skrap, gaan niks verlore nie. Jy kan dit weer skep en dieselfde syfers kry, want die transaksies is onaangeraak.
- Jy kan 'n verslag op die eerste dag van die jaar vir die hele jaar opstel. Elke keer wanneer jy dit oopmaak, wys dit die jaar tot op datum.

Jy kan op elke syfer in 'n verslag klik om die transaksies daaragter te sien. Vanuit 'n verslag kan jy dit met `Print` druk, 'n `PDF` maak, dit met `Email` stuur, of `Copy to clipboard` gebruik om dit in 'n sigblad te plak.

## Opsies wat die meeste verslae deel

| Opsie | Wat dit doen |
|---|---|
| `Title`, `Description` | Die opskrif op die verslag |
| Kolomme | Een of meer tydperke. Sien hieronder |
| `Accounting method` | `Accrual basis` of `Cash basis`. Sien [Wins is nie kontant nie](/concepts/profit-vs-cash/) |
| `Rounding` | Rond syfers af, byvoorbeeld tot heelgetalle of duisende |
| `Groups to collapse` | Wys 'n groep rekeninge as 'n enkele lyn |
| `Show account codes` | Wys kodes langs die rekeningname |
| `Exclude zero balances` | Laat leë rekeninge weg |
| `Footer` | Teks onderaan |

## Vergelykende kolomme

'n Verslag kan verskeie kolomme hê. Elke kolom het sy eie datums en, op party verslae, sy eie afdeling.

Klik op `Add comparative column` om een by te voeg. Gebruike:

| Jy wil hê | Kolomme |
|---|---|
| Vanjaar teenoor verlede jaar | Twee kolomme, elk met sy jaar se datums |
| Maand vir maand | Twaalf kolomme, een per maand |
| Tak vir tak | Een kolom per [afdeling](/accountants/divisions-and-projects/), dieselfde datums |
| Werklik en kumulatief | Een kolom vir die maand, een vir die jaar tot op datum |

## Inkomste staat

Inkomste min uitgawes vir 'n tydperk. Elke kolom het die datums `From` en `To`, 'n opsionele naam en 'n opsionele afdeling.

Die uitleg, met subtotale soos bruto wins, kom uit die inkomstestaatkant van jou [tabel van rekeninge](/accountants/chart-of-accounts/).

Hoe om dit te lees:

| Lyn | Vraag wat dit beantwoord |
|---|---|
| Verkope min koste van verkope = bruto wins | Verkoop jy vir meer as wat die goedere jou kos? |
| Bruto wins min bedryfsuitgawes | Dek daardie marge die koste om die besigheid te bedryf? |
| `Net profit (loss)` | Wat oorbly |

`Profit and Loss Statement by Group` wys die besonderhede van een groep, wat handig is wanneer daardie groep in die hoofverslag ingevou is.

## Balansstaat

Bates, laste en eienaarsbelang op 'n datum. Elke kolom het 'n enkele `Date`.

`Layout` bepaal die rangskikking:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` sluit alle wins tot op die verslagdatum in. Daar is geen afsonderlike lyn vir “huidige jaar se verdienste” nie: gebruik die Staat van Verandering in Eienaarsbelang vir daardie uiteensetting.

`Balance Sheet by Group` wys die besonderhede van een groep.

## Kontantvloeistaat

Verduidelik waarom die banksaldo oor 'n tydperk verander het, in drie afdelings:

| Afdeling | Tipiese inhoud |
|---|---|
| Bedryfsaktiwiteite | Geld van kliënte, geld aan verskaffers en personeel, belasting |
| Beleggingsaktiwiteite | Koop en verkoop van toerusting en beleggings |
| Finansieringsaktiwiteite | Lenings ontvang en terugbetaal, die eienaars se bydraes en onttrekkings |

Dit kom in twee vorme: `Direct method`, wat kontant ontvang en betaal lys, en `Indirect method`, wat by die wins begin en aansuiwer vir items wat nie kontant is nie.

In watter afdeling 'n rekening se bewegings val, word op die rekening gestel, in die veld `Cash Flow Statement`. Groepe vir die staat word gemaak by `Settings` → `Cash Flow Statement Groups`.

## Staat van Verandering in Eienaarsbelang

Vir elke eienaarsbelangrekening oor 'n tydperk: saldo aan die begin, bewegings, saldo aan die einde. Vir `Retained earnings` wys dit die wins of verlies vir die tydperk as 'n eie lyn. Dit is waar jy die jaar se wins afsonderlik van vroeër jare s'n sien.

## Proefbalans en die grootboek

Onder `General Ledger`:

| Verslag | Wys |
|---|---|
| `Trial Balance` | Elke rekening met sy debiet- of kredietsaldo. Totale debiete is gelyk aan totale krediete |
| `General Ledger Summary` | Vir elke rekening: openingsaldo, debiete, krediete, sluitingsaldo |
| `General Ledger Transactions` | Elke boeking, vir alle rekeninge of net een |

Dit is waarvoor 'n rekenmeester of ouditeur sal vra.

## State uit syfers wat jy reeds het

Soms het jy 'n staat nodig vir 'n tydperk wat nooit in Manager ingevoer is nie: 'n bank vra verlede jaar se wins en verlies, of jy wil vroeër jare as vergelykende kolomme hê. As jy die totale ken, byvoorbeeld uit 'n sigblad, hoef jy nie elke transaksie in te voer nie.

1. Skep een joernaalinskrywing met die laaste dag van die tydperk as datum.
2. Krediteer elke inkomsterekening met sy totaal vir die tydperk en debiteer elke uitgawerekening met sy totaal.
3. Balanseer die inskrywing teen `Retained earnings`: 'n debiet as die tydperk 'n wins gemaak het.
4. Skep die `Profit and Loss Statement` vir daardie tydperk. Herhaal dit vir elke vroeër tydperk en voeg hulle as vergelykende kolomme by.

Die balansstaat word nie geraak nie, want wins is in elk geval deel van `Retained earnings`. Sien [Joernaalinskrywings](/accountants/journal-entries/).

## Begrotings en voorspellings

Onder `Forecasts` op die oortjie `Reports` is daar twee verslae. Hulle werk verskillend.

### Begroting

'n Begroting is 'n plan vir een tydperk wat jy vergelyk met wat werklik gebeur het. Dit word in die verslag self ingetik.

1. Klik op `Profit and Loss Statement (Actual vs Budget)` en dan op `New Report`.
2. Voer `From` en `To` in, kies die `Accounting method`, en 'n `Division` as die begroting vir een afdeling is.
3. Voeg 'n lyn by vir elke inkomste- en uitgawerekening waarvoor jy begroot, met sy `Amount` vir die tydperk. Voer inkomste as 'n positiewe getal en uitgawes as negatiewe getalle in.
4. Merk opsioneel `Exclude zero balances` en `Round decimals`. Klik op `Create`.

Die verslag wys die werklike en die begrote syfers langs mekaar vir daardie tydperk. Een verslag bevat een begroting. Vir 'n begroting per maand skep jy die eerste een, gebruik dan `Clone` vir elke volgende maand en verander die datums en bedrae.

Bou eers jou [tabel van rekeninge](/accountants/chart-of-accounts/): jy kan net begroot vir rekeninge wat bestaan.

### Voorspelling

'n Voorspelling projekteer inkomste en uitgawes die toekoms in, uit 'n beginbedrag en 'n groeikoers.

1. Gaan na `Settings` → `Forecasts` en klik op `New Forecast`.
2. Voer die `Date` van die eerste voorspelde bedrag in en kies in `Repeat` hoe dikwels dit herhaal, van `Every day` tot `Every year`, of `Never` vir 'n enkele bedrag.
3. As dit herhaal, voer `Growth` in: die persentasie waarmee elke bedrag groter is as die vorige een. Gebruik 'n negatiewe syfer vir 'n afname.
4. Voeg 'n lyn by vir elke rekening, met sy aanvanklike `Amount`. Inkomste is positief, uitgawes is negatief.
5. Gaan na `Reports` → `Forecast Profit & Loss Statement` → `New Report` en voeg 'n kolom by vir elke tydperk wat jy wil sien. Hierdie verslag verskyn sodra jy 'n voorspelling het.

::: example
'n Voorspelling met die datum 1 April, `Every month`, `Growth` 5%, met verkope van 10,000, gee 10,000 in April, 10,500 in Mei en 11,025 in Junie.
:::

Dinge om te weet:

- **Elke voorspelling tel in elke voorspellingsverslag.** Jy kan nie kies watter voorspellings 'n verslag gebruik nie. Merk `Inactive` op 'n voorspelling om dit uit te laat.
- Jy kan dit tot jou voordeel gebruik. Maak een voorspelling vir inkomste wat teen 5% groei en nog een vir uitgawes wat teen 2% groei, en die verslag kombineer hulle.
- Pas `Repeat` aan by die kolomme waaroor jy verslag wil doen. Vir maandelikse kolomme voer jy maandelikse bedrae in wat `Every month` herhaal.

Wanneer jy met 'n voorspelling tevrede is, tik die syfers daarvan in 'n begrotingsverslag in om die werklike resultate daarteen te volg.

## Om state te deel

Gee verslae duidelike titels en sluit die tydperk in. As jy elke maand dieselfde pakket stuur, hou een gestoorde verslag van elke soort en kloon dit elke maand.
