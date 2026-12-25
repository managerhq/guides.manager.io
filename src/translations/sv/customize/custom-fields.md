---
title: "Anpassade fält"
description: "Lägg till egna fält i formulären: ett inköpsordernummer på fakturor, ett momsregistreringsnummer på kunder, ett serienummer på rader."
sourceHash: "5227818c96b7"
---
Managers formulär innehåller de fält som alla företag behöver. Med anpassade fält lägger du till dem som bara ditt företag behöver.

Exempel:

- Ett ”Inköpsordernummer” på försäljningsfakturor
- Ett ”Momsregistreringsnummer” på kunder och leverantörer
- En rullista ”Säljare” på försäljningsfakturor, så att du kan redovisa försäljningen per person
- Ett ”Serienummer” på varje rad i en faktura
- Ett datum för ”Garantin upphör” på anläggningstillgångar
- Ett produktfoto på lagerartiklar

## Skapa ett anpassat fält

Gå till `Settings` → `Custom Fields`. Fälten är ordnade efter typ:

| Typ | Innehåller | Exempel |
|---|---|---|
| `Text Custom Fields` | En enda rad, ett textstycke eller ett val ur en rullista | Inköpsordernummer, anteckningar, säljare |
| `Number Custom Fields` | Ett tal | Vikt, timmar |
| `Date Custom Fields` | Ett datum | Garantin upphör |
| `Checkbox Custom Fields` | Ja eller nej | ”Undertecknat avtal mottaget” |
| `Multiple Value Custom Fields` | Flera val ur en lista | Taggar |
| `Image Custom Fields` | En bild | Produktfoto, namnteckning |

Öppna den typ du vill ha och klicka på `New Custom Field`.

| Inställning | Vad den gör |
|---|---|
| `Name` | Fältets rubrik i formuläret |
| `Placement` | Vilka formulär fältet visas i. Ett fält kan placeras i flera: ett fält ”Momsregistreringsnummer” på både kunder och leverantörer |
| `Position` | Ett tal. Fält med lägre tal kommer först |
| `Description` | Hjälptext som visas under fältet |
| `Show custom field on printed documents` | Skriver ut fältet på dokumentet |
| `Show at the top of printed documents` | Skriver ut det högt upp på dokumentet i stället för längst ned |
| `Exclude from copying or cloning` | Värdet följer inte med när ett dokument klonas eller kopieras till en annan typ |
| `Inactive` | Döljer fältet utan att de värden som redan har angetts går förlorade |

För textfält väljer du dessutom typ (en textrad, textstycke, rullista) och, för en rullista, alternativen, ett per rad.

## Var fält kan placeras

På företagsuppgifterna; på bankkonton, kunder, leverantörer, medarbetare, lagerartiklar, icke-lagerartiklar, anläggningstillgångar och immateriella tillgångar, kapitalkonton och specialkonton, momskoder och mappar; och på nästan alla slags dokument.

På offerter, order, fakturor, kreditnotor, följesedlar, debetnotor, godsmottagningar och lageröverföringar kan du placera ett fält antingen på dokumentet som helhet eller på **varje rad**.

## Vad du kan göra med ett anpassat fält

| Användning | Hur |
|---|---|
| Visa det som en kolumn i en lista | `Edit columns` på fliken |
| Söka på det | Rutan `Search` söker i det |
| Filtrera och summera på det | En [avancerad fråga](/reports/custom-reports/) |
| Skriva ut det på dokument | `Show custom field on printed documents`, eller lägg in det i en [sidfot eller ett tema](/customize/themes-and-footers/) |
| Ge det ett standardvärde | `Form Defaults` på fliken |
| Redovisa försäljningen efter det | `Reports` → `Sales Invoice Totals by Custom Field` |
| Fylla i det för många poster på en gång | `Batch Update`: se [Listor och massverktyg](/customize/lists-and-bulk-tools/) |

## Anpassade fält på kunder följer med till deras dokument

Ett fält på kunden, till exempel momsregistreringsnumret, kan skrivas ut på kundens fakturor via en sidfot eller ett tema. Då behöver du bara ange det en gång.

## Talfält på rader

Ett anpassat talfält som placeras på rader får en summa längst ned i kolumnen på det utskrivna dokumentet. Kryssa i `Hide total amount` på fältet om en summa inte säger något, som för ett fält ”Bredd”.

## Anpassat fält, projekt, avdelning eller konto?

| Du vill | Använd |
|---|---|
| Registrera extra information och kanske filtrera på den | Ett anpassat fält |
| Se vinsten för ett uppdrag | Ett [projekt](/accountants/divisions-and-projects/) |
| Se en resultaträkning och balansräkning för en filial | En [avdelning](/accountants/divisions-and-projects/) |
| Se en summa i de finansiella rapporterna | Ett konto |

## Äldre företag

Företag som skapades för länge sedan kan ha sina fält under `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nya fält ska skapas under `Custom Fields`.
