---
title: "Varesett og produksjonsordrer"
description: "Selg flere varer som én pakke, og gjør materialer om til ferdigvarer."
sourceHash: "874ed90b192b"
---
To funksjoner håndterer varer som består av andre varer. De skiller seg fra hverandre på ett punkt: et **varesett** er aldri selv på lager, mens en **produksjonsordre** lager en ny vare som er det. På skjermen kaller Manager varesett «Inventarsett» og produksjonsordrer «Lagerpåfyll».

| | Varesett | Produksjonsordre |
|---|---|---|
| Hva det er | En pakke som selges som én linje | En registrering av at noe er laget |
| Har eget antall på lager | Nei | Ja: den ferdige varen |
| Når komponentene går ut av lageret | I det øyeblikket settet selges | I det øyeblikket produksjonen skjer |
| Passer for | Gavesett, startpakker, pakker som settes sammen når de selges | Produksjon, montering til lager, ompakking |

## Varesett

### Opprett et sett

Gå til `Settings` → `Inventory Kits` og klikk på `New Inventory Kit`.

| Felt | Hva du legger inn |
|---|---|
| `Item code`, `Item name` | Hvordan settet vises på dokumenter |
| `Unit Name` | Valgfritt |
| `Bill of materials` | Lagervarene i ett sett og antallet av hver |
| Feltene under `Autofill` | Standard beskrivelse, salgspris og skattekode |
| `Custom income account` | Hvis salg av sett skal føres et annet sted enn på `Inventory - sales` |

### Selg et sett

Velg settet i feltet `Item` på en salgsfaktura, en ordre eller et tilbud. Kunden ser én linje med én pris.

Bak kulissene går antallet av hver komponent ned med antallet per sett ganger antall solgte sett, og kostnaden for hver komponent føres som solgte varers kostnad.

::: example
Et «Startsett for kaffe» inneholder 1 kvern og 2 poser bønner og selges for 90. Du selger 3 sett.

- Inntekt: 270.
- Lager: 3 kverner færre, 6 poser bønner færre.
- Solgte varers kostnad: 3 × kvernens enhetskostnad + 6 × bønnenes enhetskostnad.
:::

Det finnes ikke noe monteringstrinn, og det er ingenting å telle for selve settet.

## Produksjonsordrer

En produksjonsordre sier: «på denne datoen brukte vi disse materialene og laget så mange av den varen».

### Oppsett

1. Opprett lagervarer for materialene og for det ferdige produktet.
2. Slå på `Production Orders` med `Customize`.

### Registrer produksjon

Klikk på `New Production Order`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Når produksjonen ble fullført |
| `Reference` | Valgfritt |
| `Inventory Location` | Hvor det skjedde. Materialene tas fra dette lagerstedet, og ferdigvarene legges inn der |
| `Description` | Valgfritt |
| `Finished item`, `Qty` | Hva du laget, og hvor mange |
| `Bill of materials` | Hvert materiale og den **totale** mengden som ble brukt for hele partiet, ikke per enhet |
| `Add non-inventory cost into production` | Kryss av for å legge til kostnader som ikke er materialer. Hver linje har en `Account` og et `Amount` |

### Hva den gjør

- Antallet av hvert materiale går ned.
- Antallet av den ferdige varen går opp.
- Kostnaden for materialene, til enhetskostnadene deres på den datoen, pluss eventuelle kostnader du har lagt til, blir kostnaden for ferdigvarene.

::: example
Du lager 100 glass syltetøy av 40 kg frukt (enhetskostnad 2.00), 30 kg sukker (enhetskostnad 1.00) og 100 glass (enhetskostnad 0.50). Du legger til 60 i arbeid.

| | Ant. | Enhetskostnad | Kostnad |
|---|--:|--:|--:|
| Frukt | 40 | 2.00 | 80.00 |
| Sukker | 30 | 1.00 | 30.00 |
| Glass | 100 | 0.50 | 50.00 |
| Arbeid (tilleggskostnad) | | | 60.00 |
| **100 glass syltetøy** | | | **220.00** |

Hvert glass syltetøy koster 2.20.
:::

### Legge til arbeid og indirekte kostnader

`Add non-inventory cost into production` flytter et beløp ut av en annen konto og inn i kostnaden for ferdigvarene. I eksempelet krediteres 60 på kontoen du velger, vanligvis utgiftskontoen din for lønn, og blir en del av `Inventory on hand`. Den lønnskostnaden kommer da i resultatregnskapet som solgte varers kostnad når syltetøyet selges, ikke som lønn da den ble betalt.

### Kjør «Korreksjon av varekostnader» etterpå

Kostnaden for en ferdig vare avhenger av enhetskostnadene for materialene, og enhetskostnaden for selve den ferdige varen settes av `Inventory Cost Correction`. Kjør den etter at du har lagt inn produksjonsordrer. Den håndterer kjeder, der det én produksjonsordre lager, er materiale i en annen. Se [Kostnadsberegning av lager](/inventory/costing/).

### Reparasjoner og forbedringer av en vare på lager

En produksjonsordre kan også legge kostnad til en vare du allerede har, uten å lage flere av den. Legg inn varen som `Finished item` med `Qty` lik 0. Før opp delene som er brukt, under `Bill of materials`, og legg til arbeid med `Add non-inventory cost into production`.

Delene går ut av lageret. Kostnaden for dem, og arbeidet, legges til verdien av den ferdige varen. Antallet er det samme, så gjennomsnittskostnaden stiger.

::: example
En bilforhandler fører hver bil som er til salgs, som en lagervare, og reservedeler som lagervarer også. Før en bruktbil selges, monterer verkstedet to nye dekk fra lageret og bruker 80 i arbeid. Produksjonsordren har bilen som ferdig vare med antall 0, to dekk under materialene og 80 i tilleggskostnad. Dekkene går ut av lageret, og bilens kostnad øker med kostnaden for dekkene pluss 80. Når bilen selges, blir hele denne kostnaden solgte varers kostnad.
:::

### Verdt å vite

- Produksjonen registreres i ett trinn. Det finnes ikke noe eget trinn for «varer under tilvirkning»: legg inn produksjonsordren når varene er ferdige.
- Hvis materialene som faktisk ble brukt, avviker fra oppskriften, legger du inn det som faktisk ble brukt.
- For å pakke om, for eksempel dele en sekk på 25 kg i poser på 1 kg, bruker du en produksjonsordre: materialet er 1 sekk, og den ferdige varen er 25 poser.

## Hva bør jeg bruke?

- Du har ferdigvarer på hyllen og vil vite hvor mange: produksjonsordre.
- Du setter sammen pakken først når den blir bestilt: varesett.
