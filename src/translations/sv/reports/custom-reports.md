---
title: "Anpassade rapporter och avancerade frågor"
navTitle: "Anpassade rapporter"
description: "Bygg din egen rapport från huvudboken, eller din egen vy av vilken lista som helst, genom att välja kolumner, filter, sortering och gruppering."
sourceHash: "1ab2f21e90d6"
---
När ingen inbyggd rapport svarar på din fråga har Manager två verktyg som låter dig utforma en egen. De bygger på samma fyra byggstenar:

| Byggsten | Bestämmer |
|---|---|
| `Select` | Vilka kolumner som visas |
| `Where` | Vilka rader som tas med |
| `Order by` | Hur raderna sorteras |
| `Group by` | Vad summorna grupperas efter |

`Select` finns alltid. De andra tre är kryssrutor: kryssa i en för att lägga till dess rader.

| | Anpassade rapporter | Avancerade frågor |
|---|---|---|
| Arbetar med | Huvudbokstransaktioner: varje bokning i företaget | Raderna på en flik, till exempel fakturor eller kunder |
| Finns under | `Reports` → `Custom Reports` | Rullgardinsmenyn bredvid `Search` i vilken lista som helst |
| Bra för | ”Kostnader per leverantör”, ”försäljning per projekt och månad” | ”Obetalda fakturor över 1,000”, ”kunder i en viss stad” |

## Avancerade frågor

En avancerad fråga är en sparad vy av en lista. I menyerna kallar Manager den också ”avancerad sökning”.

### Skapa en

1. Öppna fliken, till exempel `Sales Invoices`.
2. Öppna rullgardinsmenyn bredvid rutan `Search` och klicka på `New Advanced Query`.
3. Ge den ett namn i `Name`.
4. Välj kolumnerna i `Select`.
5. Lägg till villkor, sortering och gruppering om du vill.
6. Klicka på `Create`.

Frågan sparas för den fliken. Välj den i samma rullgardinsmeny när du behöver den.

### Villkor

Varje villkor jämför en kolumn med ett värde: lika med, innehåller, större än, är tom och så vidare. Alla villkor måste vara uppfyllda för att en rad ska visas.

### Gruppering

Gruppera efter en kolumn för att få en rad per värde. Numeriska kolumner summeras.

### Exempel

| Flik | Fråga | Inställning |
|---|---|---|
| `Sales Invoices` | Förfallet per kund | Villkor: `Status` är `Overdue`. Gruppera efter `Customer`. Välj `Customer`, `Balance due` |
| `Sales Invoices` | Månadens fakturor | Villkor: `Issue date` ligger inom månaden. Sortera efter `Issue date` |
| `Payments` | Betalningar till en viss mottagare | Villkor: `Payee` innehåller namnet |
| `Inventory Items` | Artiklar att beställa | Villkor: `Qty to order` är större än 0. Välj `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kunder över sin kreditgräns | Villkor: `Available credit` är mindre än 0 |

Anpassade fält kan användas som kolumner, villkor och grupper. Det är det främsta skälet att lägga till dem: se [Anpassade fält](/customize/custom-fields/).

Använd `Copy to clipboard` för att ta med resultatet till ett kalkylblad.

## Anpassade rapporter

En anpassad rapport ställer frågor till huvudboken: varje debet- och kreditbokning som Manager härleder från dina dokument.

### Skapa en

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Ange ett namn i `Name` och perioden i `From` och `To`.
3. Välj `Accounting method`.
4. Bygg frågan med `Select`, och om du vill med villkor, sortering och gruppering.
5. Klicka på `Create`.

Varje rad under `Select` blir en kolumn. Skriv en kortare rubrik för den i `Alias` om fältnamnet är långt. När `Group by` är ikryssat kan du också kryssa i `Groups to collapse`, som visar varje grupp som en enda summarad.

### Vad du kan fråga efter

Varje bokning i huvudboken känner till sitt datum, sitt konto, sitt belopp, dokumentet den kommer från och, där det är aktuellt, kunden, leverantören, lagerartikeln, projektet, avdelningen och momskoden. Du kan alltså ställa frågor som:

| Fråga | Gruppera efter | Villkor |
|---|---|---|
| Kostnader per leverantör | Leverantör | Kontot finns i dina kostnadsgrupper |
| Försäljning per projekt | Projekt | Kontot är ditt försäljningskonto |
| Utgifter per avdelning och konto | Avdelning, konto | – |

Börja med ett litet urval och en kort period, titta på resultatet och förfina sedan.

Två saker brukar ställa till det:

- **Raderna är bokningar, inte dokument.** En enda faktura för en lagerartikel bokförs på kundfordringar, försäljning, moms, lager och kostnad för sålda varor, så utan villkor dyker den upp flera gånger. Lägg till ett villkor under `Where` på kontot för att behålla de bokningar du vill ha.
- **Villkoren fogas ihop med ”och”.** En bokning måste uppfylla vart och ett av dem. Det finns inget ”eller”: för att få ”det här eller det där” utesluter du i stället allt annat.

Om du vill göra en variant av en rapport öppnar du den med `View`, klickar på `Clone` och ändrar kopian.

## När du använder vilket

| Du vill ha | Använd |
|---|---|
| En annan uppsättning kolumner i en lista | `Edit columns`: se [Listor och massverktyg](/customize/lists-and-bulk-tools/) |
| En filtrerad eller summerad lista över dokument | En avancerad fråga |
| Summor av kontorörelser efter någon dimension | En anpassad rapport |
| Standardrapporter | De [inbyggda rapporterna](/reports/all-reports/) |
