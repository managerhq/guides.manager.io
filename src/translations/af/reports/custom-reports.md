---
title: "Pasgemaakte verslae en gevorderde navrae"
navTitle: "Pasgemaakte verslae"
description: "Bou jou eie verslag uit die grootboek, of jou eie aansig van enige lys, deur kolomme, filters, sortering en groepering te kies."
sourceHash: "1ab2f21e90d6"
---
Wanneer geen ingeboude verslag jou vraag beantwoord nie, het Manager twee gereedskapstukke waarmee jy jou eie kan ontwerp. Hulle gebruik dieselfde vier boublokke:

| Blok | Bepaal |
|---|---|
| `Select` | Watter kolomme gewys word |
| `Where` | Watter rye ingesluit word |
| `Order by` | Hoe daar gesorteer word |
| `Group by` | Waarvolgens daar opgetel word |

`Select` is altyd daar. Die ander drie is merkblokkies: merk een om die lyne daarvan by te voeg.

| | Pasgemaakte verslae | Gevorderde navrae |
|---|---|---|
| Werk met | Grootboektransaksies: elke boeking in die besigheid | Die rye van een oortjie, soos verkoopsfakture of kliënte |
| Te vinde by | `Reports` → `Custom Reports` | Die aftreklys langs `Search` op enige lys |
| Goed vir | “Uitgawes per verskaffer”, “verkope per projek en maand” | “Onbetaalde fakture bo 1,000”, “kliënte in een stad” |

## Gevorderde navrae

'n Gevorderde navraag is 'n gestoorde aansig van 'n lys.

### Skep een

1. Maak die oortjie oop, byvoorbeeld `Sales Invoices`.
2. Maak die aftreklys langs die blokkie `Search` oop en klik op `New Advanced Query`.
3. Gee dit 'n naam in `Name`.
4. Kies die kolomme in `Select`.
5. Voeg opsioneel voorwaardes, sortering en groepering by.
6. Klik op `Create`.

Die navraag word vir daardie oortjie gestoor. Kies dit uit dieselfde aftreklys wanneer jy dit ook al nodig het.

### Voorwaardes

Elke voorwaarde vergelyk 'n kolom met 'n waarde: gelyk aan, bevat, groter as, is leeg en so meer. Al die voorwaardes moet waar wees voordat 'n ry gewys word.

### Groepering

Groepeer volgens 'n kolom om een ry per waarde te kry. Numeriese kolomme word opgetel.

### Voorbeelde

| Oortjie | Navraag | Opstelling |
|---|---|---|
| `Sales Invoices` | Agterstallig per kliënt | Waar `Status` gelyk is aan `Overdue`. Groepeer volgens `Customer`. Kies `Customer`, `Balance due` |
| `Sales Invoices` | Hierdie maand se fakture | Waar `Issue date` binne die maand val. Sorteer volgens `Issue date` |
| `Payments` | Betalings aan een begunstigde | Waar `Payee` die naam bevat |
| `Inventory Items` | Items om weer te bestel | Waar `Qty to order` groter as 0 is. Kies `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kliënte oor hul limiet | Waar `Available credit` kleiner as 0 is |

Pasgemaakte velde kan as kolomme, voorwaardes en groepe gebruik word. Dit is die vernaamste rede om hulle by te voeg: sien [Pasgemaakte velde](/customize/custom-fields/).

Gebruik `Copy to clipboard` om die uitslag na 'n sigblad oor te dra.

## Pasgemaakte verslae

'n Pasgemaakte verslag doen navraag op die grootboek: elke debiet en krediet wat Manager uit jou dokumente aflei.

### Skep een

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Voer 'n naam in by `Name` en die tydperk by `From` en `To`.
3. Kies die `Accounting method`.
4. Bou die navraag met `Select`, en opsioneel met voorwaardes, volgorde en groepering.
5. Klik op `Create`.

Elke lyn onder `Select` word 'n kolom. Tik 'n korter opskrif daarvoor in `Alias` as die veld se naam lank is. Wanneer `Group by` gemerk is, kan jy ook `Groups to collapse` merk, wat elke groep as 'n enkele totaallyn wys.

### Wat jy kan vra

Elke grootboekboeking ken sy datum, rekening, bedrag, die dokument waaruit dit kom, en waar dit van toepassing is die kliënt, verskaffer, voorraaditem, projek, afdeling en belastingkode. Jy kan dus dinge vra soos:

| Vraag | Groepeer volgens | Waar |
|---|---|---|
| Uitgawes per verskaffer | Verskaffer | Rekening is in jou uitgawegroepe |
| Verkope per projek | Projek | Rekening is jou verkooprekening |
| Besteding per afdeling en rekening | Afdeling, rekening | – |

Begin met 'n klein keuse en 'n kort tydperk, kyk na die uitslag en verfyn dan.

Twee dinge vang mense:

- **Rye is boekings, nie dokumente nie.** Een verkoopsfaktuur vir 'n voorraaditem boek op debiteure, verkope, belasting, voorraad en koste van verkope, dus verskyn dit sonder 'n voorwaarde 'n paar keer. Voeg 'n voorwaarde op die rekening by onder `Where` om net die boekings te hou wat jy wil hê.
- **Voorwaardes word met “en” verbind.** 'n Boeking moet aan elkeen voldoen. Daar is geen “of” nie: om “dit of dat” te kry, sluit eerder alles anders uit.

Om 'n variasie van 'n verslag te maak, maak dit oop met `View`, klik op `Clone` en verander die kopie.

## Wanneer om watter een te gebruik

| Jy wil hê | Gebruik |
|---|---|
| 'n Ander stel kolomme op 'n lys | `Edit columns`: sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/) |
| 'n Gefiltreerde of opgetelde lys dokumente | 'n Gevorderde navraag |
| Totale van rekeningbewegings volgens een of ander dimensie | 'n Pasgemaakte verslag |
| Standaardstate | Die [ingeboude verslae](/reports/all-reports/) |
