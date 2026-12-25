---
title: "Avdelningar och projekt"
description: "Två sätt att se vinsten för en del av verksamheten. Avdelningar för bestående delar som filialer, projekt för uppdrag med en början och ett slut."
sourceHash: "bb71ad9292a0"
---
En och samma bokföring kan ändå svara på ”hur går det för filialen i Sydney?” eller ”tjänade vi pengar på renoveringen hos Smith?”. Manager har två verktyg för det.

| | Avdelningar | Projekt |
|---|---|---|
| För | Bestående delar av verksamheten: filialer, enheter, fonder, produktlinjer | Uppdrag med en början och ett slut: ett byggkontrakt, ett evenemang, ett kunduppdrag |
| Följer | Intäkter, kostnader och även tillgångar och skulder | Bara intäkter och kostnader |
| Läggs upp under | `Settings` → `Divisions` | Fliken `Projects` |
| Ger dig | En resultaträkning och en balansräkning per avdelning, sida vid sida | En vinstsiffra per projekt |

Du kan använda båda samtidigt.

## Avdelningar

### Skapa dem

`Settings` → `Divisions` → `New Division`. Fyll i `Name` och, om du vill, `Code`.

När en avdelning läggs ned redigerar du den och kryssar i `Inactive`. Den erbjuds inte längre på nya transaktioner och finns kvar i rapporter för tidigare perioder.

### Märk transaktioner

När det finns en avdelning dyker ett fält `Division` upp på två slags ställen.

**På rader i transaktioner**, när kontot på raden är ett intäkts- eller kostnadskonto, ett balanskonto som du har skapat eller `Retained earnings`. Du väljer avdelningen för den raden.

**På poster**, för sådant som i sin helhet tillhör en avdelning. Du anger avdelningen en gång på posten, och varje transaktion för den följer med:

- bank- och kontantkonton
- kunder och leverantörer
- medarbetare
- materiella och immateriella anläggningstillgångar
- lagerartiklar
- kapitalkonton och specialkonton
- betalare av kostnadsutlägg

En post utan avdelning tillhör företaget som helhet. Dess saldo visas i rapporter för hela företaget och inte i någon avdelnings kolumn.

Om du vill fördela en kostnad mellan avdelningar registrerar du den på flera rader, en per avdelning, var och en med sin del av beloppet.

::: tip Lägga till avdelningar i ett befintligt företag
Du behöver inte börja om. Skapa avdelningarna, redigera sedan varje bankkonto, kund, leverantör, tillgång och annan post och välj dess avdelning. De tidigare transaktionerna följer med.
:::

### När avdelningar gör affärer med varandra

Om en avdelnings bankkonto betalar en annan avdelnings kostnad har den första avdelningen lånat ut pengar till den andra. Manager håller varje avdelning i balans genom att bokföra skillnaden på ett konto som heter `Interdivisional loan`. Det visas i en avdelnings balansräkning och blir netto noll för företaget som helhet.

### Rapportera per avdelning

I `Profit and Loss Statement`, `Balance Sheet` och `Trial Balance` kan varje kolumn ställas in på en avdelning. Lägg till en kolumn per avdelning för att jämföra dem sida vid sida, och lämna `Division` tomt i ytterligare en kolumn för att visa hela företaget. Se [Finansiella rapporter](/reports/financial-statements/).

En avdelnings kolumn innehåller bara det som är märkt med den avdelningen. Omärkta intäkter och kostnader visas bara i kolumnen för hela företaget, så avdelningskolumnerna behöver inte summera till den.

`Reports` → `Division Exception Report` hittar det du glömde att märka. För en period listar rapporten de intäkts- och kostnadskonton som har belopp utan avdelning. Klicka på ett belopp för att se transaktionerna, och öppna var och en med `Edit` för att lägga till avdelningen. Rapporten kan bara tala om att en avdelning saknas, inte att den valda är rätt.

## Projekt

### Skapa dem

Slå på fliken `Projects` med `Customize`. Klicka på `New Project` och fyll i `Name`.

### Märk transaktioner

Ett fält `Project` dyker upp på rader i inbetalningar, betalningar, försäljnings- och inköpsfakturor, kredit- och debetnotor, journalposter, kostnadsutlägg, lönespecifikationer, lagernedskrivningar och inköpsorder. Det erbjuds när raden är en intäkt eller en kostnad. Rader som bara flyttar pengar mellan balanskonton, till exempel betalningen av en faktura, märks inte. Intäkten eller kostnaden märktes redan på fakturan, och om betalningen också märktes skulle den räknas två gånger.

Lägg inte till konton i kontoplanen för ett projekt. Projekt tar slut, och konton står kvar i dina rapporter för gott.

### Läs fliken Projekt

| Kolumn | Betydelse |
|---|---|
| `Income` | Intäkter som är märkta med projektet |
| `Expenses` | Kostnader som är märkta med projektet |
| `Profit` | Intäkter minus kostnader. Klicka på beloppet för att få en resultatrapport för projektet |
| `Purchase Orders` | Inköpsorder för projektet som ännu inte har fakturerats: kostnader som du har åtagit dig |
| `Revised profit` | Vinsten minus de åtagandena |

När ett projekt är avslutat kryssar du i `Inactive` på det. Det försvinner ur listor och behåller sin historik.

## Vilket ska jag använda?

- Om du någon gång skulle vilja ha en **balansräkning** för det, eller om det kommer att finnas lika länge som företaget: en avdelning.
- Om det tar slut och du bara vill veta om det gick med vinst: ett projekt.
- Om du bara vill sätta en etikett på saker, till exempel vilken säljare som gjorde en försäljning, använder du i stället ett [anpassat fält](/customize/custom-fields/).
