---
title: "Sæt og produktionsordrer"
description: "Sælg flere varer som én samlet pakke, og lav materialer om til færdigvarer."
sourceHash: "874ed90b192b"
---
To funktioner håndterer varer, der består af andre varer. De adskiller sig på ét punkt: et **sæt** (på skærmen »Samle liste«) er aldrig selv på lager, mens en **produktionsordre** fremstiller en ny vare, som er det.

| | Varesæt | Produktionsordre |
|---|---|---|
| Hvad det er | En pakke, der sælges som én linje | En registrering af, at noget er fremstillet |
| Har sit eget lagerantal | Nej | Ja: den færdige vare |
| Hvornår komponenterne går fra lager | I det øjeblik, der sælges | I det øjeblik, der produceres |
| Egnet til | Gavesæt, startpakker, pakker, der samles ved salget | Fremstilling, samling til lager, ompakning |

## Varesæt

### Opret et sæt

Gå til `Settings` → `Inventory Kits`, og klik på `New Inventory Kit`.

| Felt | Hvad du indtaster |
|---|---|
| `Item code`, `Item name` | Hvordan sættet vises på dokumenter |
| `Unit Name` | Valgfrit |
| `Bill of materials` | Lagervarerne i ét sæt og antallet af hver |
| Felterne under `Autofill` | Standardbeskrivelse, salgspris og momskode |
| `Custom income account` | Hvis salg af sættet skal bogføres et andet sted end på `Inventory - sales` |

### Sælg et sæt

Vælg sættet i `Item` på en salgsfaktura, en ordre eller et tilbud. Kunden ser én linje med én pris.

Bag kulisserne falder antallet af hver komponent med dens antal pr. sæt gange antallet af solgte sæt, og hver komponents kostpris bogføres som vareforbrug.

::: example
Et »Kaffe-startsæt« indeholder 1 kværn og 2 poser bønner og sælges for 90. Du sælger 3 sæt.

- Indtægt: 270.
- Lager: 3 kværne færre, 6 poser bønner færre.
- Vareforbrug: 3 × kværnens enhedsomkostning + 6 × bønnernes enhedsomkostning.
:::

Der er intet samletrin, og der er intet at tælle for selve sættet.

## Produktionsordrer

En produktionsordre siger: »på denne dato brugte vi disse materialer og fremstillede så mange af den vare«.

### Opsætning

1. Opret lagervarer for materialerne og for det færdige produkt.
2. Slå `Production Orders` til med `Customize`.

### Registrér produktion

Klik på `New Production Order`.

| Felt | Hvad du indtaster |
|---|---|
| `Date` | Hvornår produktionen blev afsluttet |
| `Reference` | Valgfrit |
| `Inventory Location` | Hvor det skete. Materialerne tages fra denne lokation, og færdigvarerne lægges ind på den |
| `Description` | Valgfrit |
| `Finished item`, `Qty` | Hvad du har fremstillet, og hvor mange |
| `Bill of materials` | Hvert materiale og det **samlede** antal, der er brugt til hele partiet, ikke pr. enhed |
| `Add non-inventory cost into production` | Sæt flueben for at tilføje omkostninger, der ikke er materialer. Hver linje har en `Account` og et `Amount` |

### Hvad den gør

- Antallet af hvert materiale falder.
- Antallet af den færdige vare stiger.
- Materialernes kostpris, til deres enhedsomkostninger på den dato, plus eventuelle omkostninger, du har tilføjet, bliver færdigvarernes kostpris.

::: example
Du fremstiller 100 glas marmelade af 40 kg frugt (enhedsomkostning 2.00), 30 kg sukker (enhedsomkostning 1.00) og 100 glas (enhedsomkostning 0.50). Du tilføjer 60 i arbejdsløn.

| | Antal | Enhedsomkostning | Kostpris |
|---|--:|--:|--:|
| Frugt | 40 | 2.00 | 80.00 |
| Sukker | 30 | 1.00 | 30.00 |
| Glas | 100 | 0.50 | 50.00 |
| Arbejdsløn (tilføjet omkostning) | | | 60.00 |
| **100 glas marmelade** | | | **220.00** |

Hvert glas marmelade koster 2.20.
:::

### Tilføj arbejdsløn og indirekte omkostninger

`Add non-inventory cost into production` flytter et beløb ud af en anden konto og ind i færdigvarernes kostpris. I eksemplet krediteres 60 på den konto, du vælger, typisk din udgiftskonto for løn, og beløbet bliver en del af `Inventory on hand`. Denne lønomkostning når så resultatopgørelsen som vareforbrug, når marmeladen sælges, ikke som løn, da den blev betalt.

### Kør Korrigering af lageromkostninger bagefter

En færdig vares kostpris afhænger af materialernes enhedsomkostninger, og selve den færdige vares enhedsomkostning fastsættes af `Inventory Cost Correction`. Kør den, når du har indtastet produktionsordrer. Den håndterer kæder, hvor det, én produktionsordre fremstiller, er materiale i en anden. Se [Kostprisberegning for lager](/inventory/costing/).

### Reparationer og forbedringer af en vare på lager

En produktionsordre kan også lægge omkostninger til en vare, du allerede har, uden at der fremstilles flere af den. Indtast varen som `Finished item` med et `Qty` på 0. Anfør de brugte dele i `Bill of materials`, og tilføj arbejdsløn med `Add non-inventory cost into production`.

Delene går fra lager. Deres kostpris og arbejdslønnen lægges til den færdige vares værdi. Dens antal er uændret, så dens gennemsnitlige kostpris stiger.

::: example
En bilforhandler har hver bil til salg som en lagervare og også reservedele som lagervarer. Før en brugt bil sælges, monterer værkstedet to nye dæk fra lageret og bruger 80 i arbejdsløn. Produktionsordren har bilen som den færdige vare med et antal på 0, to dæk på styklisten og 80 i tilføjet omkostning. Dækkene går fra lager, og bilens kostpris stiger med dækkenes kostpris plus 80. Når bilen sælges, bliver hele denne kostpris til vareforbrug.
:::

### Godt at vide

- Produktion registreres i ét trin. Der er ikke noget særskilt trin for »varer under fremstilling«: indtast produktionsordren, når varerne er færdige.
- Hvis de materialer, der faktisk blev brugt, afviger fra opskriften, så indtast det, der faktisk blev brugt.
- Til ompakning, for eksempel når en sæk på 25 kg skal deles i poser på 1 kg, bruger du en produktionsordre: materialet er 1 sæk, og den færdige vare er 25 poser.

## Hvad skal jeg bruge?

- Du har færdigvarer på hylden og vil vide, hvor mange: produktionsordre.
- Du samler pakken, først når den bliver bestilt: sæt.
