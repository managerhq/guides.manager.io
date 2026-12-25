---
title: "Lagerproblem och hur du löser dem"
navTitle: "Lagerproblem"
description: "Negativa antal, kostnad för sålda varor som är noll, ett saldo på Negativ lageravveckling och antal som aldrig minskar."
sourceHash: "2d39c5898243"
---
De flesta lagerproblem har en av tre orsaker: dokument som har registrerats i fel ordning, kryssrutan ”fungerar även som” eller styckkostnader som inte är aktuella. Den här sidan går igenom symtomen och lösningen för vart och ett.

## ”Antal på lager” minskar aldrig (eller ökar aldrig)

**Symtom.** Du har sålt i månader och `Qty on hand` är oförändrat. `Qty to deliver` är stort.

**Orsak.** `Also acts as delivery note` är inte ikryssat på dina försäljningsfakturor, och du registrerar inga följesedlar. Motsvarigheten på inköpssidan: `Qty to receive` är stort eftersom `Also acts as goods receipt` inte är ikryssat på inköpsfakturorna.

**Lösning.**

1. För framtiden kryssar du i rutan i `Form Defaults` på flikarna `Sales Invoices` och `Purchase Invoices`.
2. För befintliga fakturor använder du `Batch Update` på de flikarna för att kryssa i rutan på alla på en gång. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Kostnaden för sålda varor är noll, eller vinsten ser för hög ut

**Symtom.** `Inventory - cost` är noll eller alldeles för lågt. `Inventory Profit Margin` visar en marginal nära 100 %.

**Orsak.** Artiklarna har ingen styckkostnad, eller så är styckkostnaderna inte aktuella.

**Lösning.** Kör `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, sedan `Apply Changes`. Se [Lagervärdering](/inventory/costing/).

## ”Antal ägda” eller ”Antal på lager” är negativt

**Symtom.** Ett antal är under noll och visas i rött.

**Orsak.** Enligt bokföringen har du sålt eller levererat mer än du någonsin har köpt eller tagit emot. Manager tillåter det, eftersom försäljningen i verkligheten ofta registreras före inköpet. Vanliga anledningar:

| Anledning | Lösning |
|---|---|
| Inköpet har inte registrerats än | Registrera det |
| Inköpet är daterat efter försäljningen | Rätta datumet |
| Inköpet registrerades på en annan artikel | Redigera inköpet och välj rätt artikel |
| En försäljning registrerades två gånger | Ta bort dubbletten |
| Det fanns lager innan du började använda Manager | Ange ett ingångssaldo för artikeln |
| Enheterna stämmer inte: köpt i kartong, sålt styckvis | Använd en och samma enhet genomgående, eller räkna om med en produktionsorder |

Klicka på antalet för att se transaktionerna i datumordning och hitta var det först blev negativt.

::: note Kontantförsäljning av varor du inte har än
En inbetalning tar alltid varorna från hyllan direkt. Om du tar betalt för något som är slut i lager blir artikeln negativ, och ingenting visas i `Qty to deliver` som påminner dig om att kunden fortfarande väntar. För egna anteckningar om vad du är skyldig att leverera. Eller registrera försäljningen som en försäljningsfaktura utan `Also acts as delivery note` och en inbetalning mot den fakturan: varorna visas då i `Qty to deliver` tills du lämnar över dem.
:::

## Ett saldo på Negativ lageravveckling

**Symtom.** Ett konto som heter `Negative inventory clearing` visar ett saldo på fliken `Summary`.

**Vad det är.** När det ägda antalet av en artikel är noll eller negativt finns det ingenting på hyllan som `Inventory on hand` kan värdera. Ett kostnadsbelopp som fortfarande är knutet till artikeln visas i stället på `Negative inventory clearing`, så att `Inventory on hand` alltid bara visar värdet av lager som du faktiskt äger.

Ett saldo där betyder: de här artiklarna har ett antal på noll eller mindre, och deras kostnader har inte jämnats ut.

**Lösning.**

1. Klicka på saldot. Manager listar de artiklar det gäller.
2. Åtgärda orsaken: oftast ett inköp som saknas eller är för sent daterat, som i tabellen ovan.
3. Klicka på `Recalculate` för att köra `Inventory Cost Correction`.

När artikeln har lager igen och dess kostnader har räknats om försvinner saldot av sig självt.

Om ett litet belopp finns kvar för en artikel som du inte längre lagerför finns knappen `New Journal Entry` på samma skärm. Den förbereder en journalpost som flyttar de valda saldona till `Inventory - cost`.

## Totalkostnad på fliken Lagerartiklar stämmer inte med balansräkningen

**Kontrollera.**

- `Negative inventory clearing`: belopp där ingår inte i `Inventory on hand`.
- Egna kontrollkonton: artiklar som är knutna till ett annat kontrollkonto står på en annan rad i balansräkningen.
- Datum: fliken visar läget i dag; din balansräkning kan avse ett annat datum.

`Reports` → `Inventory Value Summary` stämmer av ingående värde, förändringar och utgående värde för varje artikel.

## En artikels genomsnittskostnad ser fel ut

Klicka på artikelns `Total cost` eller `Qty owned` för att lista alla transaktioner med belopp.

| Vad du ser | Betydelse |
|---|---|
| Ett inköp med antal men utan belopp, eller med belopp men utan antal | En rad som har registrerats fel. Redigera dokumentet |
| Ett inköp i utländsk valuta med ett konstigt värde | Valutakursen på den fakturan är fel |
| En inköpsfaktura med priser inklusive moms och utan momskod | Momsen har räknats in i kostnaden |
| Försäljningar som har kostnadsberäknats med mycket olika styckkostnader på närliggande datum | Styckkostnaderna har angetts för hand, eller så är det hög tid för en korrigering. Kör `Inventory Cost Correction` |

## Jag ändrade ett gammalt inköp och ingenting hände med kostnaden för sålda varor

Styckkostnaderna uppdateras bara när du kör `Inventory Cost Correction`. Kör den.

Om perioden är låst ändras inte styckkostnaderna i den. Se [Låsdatum](/accountants/lock-date/).

## Jag kan inte ta bort en lagerartikel

Den används i minst ett dokument. Manager listar dem. Kryssa i `Inactive` på artikeln i stället: den försvinner ur listorna, och historiken finns kvar.
