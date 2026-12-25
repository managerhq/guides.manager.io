---
title: "Lagervärdering"
description: "Hur Manager räknar ut vad de varor du har sålt kostade dig. Genomsnittskostnad, styckkostnader och den korrigering av lagerkostnader som du behöver köra."
sourceHash: "88594c6d35e8"
---
När du säljer en artikel behöver Manager veta vad den kostade dig för att kunna visa vinsten. Om du har köpt samma artikel till olika priser över tid, vilket pris gäller då?

## Genomsnittskostnad

Manager använder ett **glidande vägt genomsnitt**. Alla enheter av en artikel behandlas som en gemensam pott. Varje inköp lägger sitt antal och sin kostnad till potten. Kostnaden för en enhet är pottens totala kostnad delad med dess antal. Varje försäljning tar ut enheter till det genomsnittet.

::: example
Du köper 10 à 5.00 och sedan 10 à 7.00. Du har 20 enheter som har kostat 120.00, så genomsnittet är 6.00. Du säljer 8: de kostade 48.00. Du har fortfarande 12 enheter à 6.00, värda 72.00.
:::

Prova själv. Köp till olika priser och sälj, och se vad som händer med genomsnittet.

<div data-widget="average-cost"></div>

Lägg märke till följande:

- Ett inköp till ett nytt pris flyttar genomsnittet för allt som finns i lager.
- En försäljning flyttar inte genomsnittet.
- Försäljningspriset har ingenting med kostnaden att göra.

## Var Manager sparar kostnaden: styckkostnader

Manager sparar kostnaden per enhet för varje artikel som en daterad lista under `Settings` → `Inventory Unit Costs`. Varje post har `Date`, `Inventory Item` och `Unit cost` i din basvaluta.

När du säljer en artikel, skriver ned den eller använder den i produktion letar Manager upp artikelns styckkostnad **på eller före transaktionens datum** och använder den senaste. En post gäller tills en post med senare datum ersätter den.

| Om | Då |
|---|---|
| Artikeln har en styckkostnad på eller före försäljningsdatumet | Kostnad för försäljningen = antal × den styckkostnaden |
| Artikeln har ingen styckkostnad alls | Kostnad för försäljningen = noll. Kvantiteterna ändras ändå. Din vinst visas för hög tills du rättar till det |

## Korrigering av lagerkostnader

Styckkostnaderna uppdateras **inte** automatiskt varje gång du köper in. Du uppdaterar dem genom att köra `Inventory Cost Correction`.

Funktionen går igenom varje inköp, försäljning, nedskrivning och produktionsorder för varje artikel i datumordning, räknar ut det glidande genomsnittet vid varje tidpunkt och jämför resultatet med de styckkostnader du har. Sedan visar den vilka ändringar den föreslår.

### Köra den

1. Gå till `Settings` → `Inventory Unit Costs` och klicka på `Inventory Cost Correction`. Eller klicka på `Recalculate` ovanför kolumnen `Total cost` på fliken `Inventory Items`.
2. Manager listar de styckkostnader som skulle skapas, uppdateras eller tas bort, artikel för artikel.
3. Låt de ändringar du godkänner vara ikryssade och klicka på `Apply Changes`.

Rapporterna ändras direkt: kostnad för sålda varor, vinst och lagervärde använder alla de nya styckkostnaderna.

### När du ska köra den

- Innan du tittar på resultatet för en period: minst en gång i månaden.
- När du har registrerat eller rättat inköp med datum bakåt i tiden.
- När du har registrerat produktionsordrar.
- Vid årsbokslutet, innan du låser perioden.

### Varför det inte sker automatiskt

En ändring av ett enda inköp kan ändra kostnaden för varje senare försäljning av artikeln och för allt som har tillverkats av den. Om det skedde i det tysta varje gång du sparar ett dokument skulle gamla siffror ändras utan förvarning. När du kör korrigeringen själv bestämmer du när siffrorna ändras.

Den tar hänsyn till [låsdatumet](/accountants/lock-date/): styckkostnader i en låst period lämnas orörda.

### Du kan också ange styckkostnader för hand

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Användbart för standardkostnadskalkylering, eller för att ge en artikel dess första kostnad den dag du börjar.

## Samma exempel med datum

| Datum | Dokument | Kvantitet | Värde | Antal ägda | Totalkostnad | Genomsnitt |
|---|---|--:|--:|--:|--:|--:|
| 1 mars | Inköpsfaktura, 10 à 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mars | Inköpsfaktura, 10 à 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mars | Försäljningsfaktura, 8 à 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` skapar en styckkostnad för artikeln: 15 mars, 6.00. Försäljningen den 15 mars bokförs då så här:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 96.00 | |
| Lager - försäljning | | 96.00 |
| Lager - kostnad | 48.00 | |
| Lagersaldo | | 48.00 |

Tills du har kört korrigeringen har artikeln ingen styckkostnad, och de två sista raderna är noll.

## Vad som ingår i kostnaden

| Dokument | Effekt på kostnaden |
|---|---|
| Inköpsfaktura, betalning eller kostnadsutlägg med artikeln | Lägger radbeloppet, omräknat till basvalutan med dokumentets valutakurs, till `Inventory on hand` |
| `Freight-in` på en inköpsfaktura | Lägger frakt, tull och liknande kostnader på lagerartiklarna på den fakturan, fördelat i proportion till varje rads värde |
| En inköpsrad med artikeln och tomt fält `Qty` | Lägger beloppet till artikelns värde utan att ändra antalet. Se [Frakt som faktureras av någon annan](#freight-billed-by-someone-else) |
| Debetnota | Tar bort det returnerade beloppet |
| Produktionsorder | Den färdiga artikelns kostnad är det förbrukade materialet plus eventuella andra kostnader som du lägger till. Se [Lagerpaket och produktionsordrar](/inventory/kits-and-production/) |
| Ingångssaldo | Antal ägda × den genomsnittskostnad du anger |

Moms som du får dra av ingår inte i kostnaden.

### Exempel på frakt vid inköp

En inköpsfaktura har två rader: artikel A för 600 och artikel B för 400. Frakten är 100. Kryssa i `Freight-in` och lägg till en rad på 100.

- Kostnaden för artikel A blir 600 + 60 = 660.
- Kostnaden för artikel B blir 400 + 40 = 440.

### Frakt som faktureras av någon annan

`Freight-in` fungerar bara när frakten står på samma inköpsfaktura som varorna. Ofta gör den inte det: ett fraktbolag, ett tullombud eller tullen fakturerar dig separat, eller så betalar du dem direkt.

Lägg själv de kostnaderna på artiklarna. På inköpsfakturan eller betalningen för frakten:

1. Lägg till en rad och välj den lagerartikel som kostnaden hör till.
2. Töm fältet `Qty`, så att det är tomt.
3. Ange kostnaden som belopp och skriv i beskrivningen vad den avser.

Beloppet läggs till artikelns värde i `Inventory on hand`. Antalet ändras inte, så artikelns genomsnittskostnad stiger. Lägg till en rad för varje artikel som ska bära en del av kostnaden.

::: example
Du köper 100 enheter à 4.00 från en leverantör. Ett budföretag fakturerar dig 20.00 för att leverera dem. Lägg till en rad med artikeln, utan antal och med 20.00, på budföretagets faktura. Artikeln består nu av 100 enheter som har kostat 420.00: ett genomsnitt på 4.20.
:::

Samma slags rad fungerar på leverantörens egen faktura, i stället för `Freight-in`, när kostnaden inte ska fördelas i proportion till värdet. En tung, billig artikel kan behöva bära mer av frakten än en lätt, dyr. Du bestämmer fördelningen.

De två dokumenten kan ha olika datum. Den extra kostnaden räknas från fraktdokumentets datum. Kör `Inventory Cost Correction` efteråt.

## När kostnaden redovisas

Kostnaden för sålda varor bokförs på **fakturadatumet** (eller inbetalningens datum, vid kontantförsäljning), inte på leveransdatumet. Intäkten och dess kostnad hamnar i samma period.

## Även ett ingångssaldo behöver en styckkostnad

Ett ingångssaldo anger det antal och det värde du börjar med. Det skapar ingen styckkostnad. När du har registrerat ingångssaldon kör du antingen `Inventory Cost Correction` så snart du har några transaktioner, eller lägger till en styckkostnad för varje artikel, daterad på ditt startdatum och lika med artikelns ingående genomsnittskostnad.

## Fältet Värderingsmetod

Varje artikel har fältet `Valuation method` med alternativen `First in, first out`, `Weighted average cost` och `Manual`. Det anger vilken metod du använder för artikeln och kan visas som en kolumn. `Inventory Cost Correction` räknar fram ett glidande vägt genomsnitt.

Rapporten `Inventory Costing Calculation Worksheet` kan värdera ditt utgående lager per ett visst datum enligt antingen först in, först ut eller vägt genomsnitt. Den är ett beräkningsstöd och ändrar inte din bokföring.

## För redovisningskonsulter

::: accountant
- Systemet bygger på löpande lagerredovisning. Inköp aktiveras på kontrollkontot för lager; kostnaden för sålda varor redovisas på försäljningsdagen till den daterade styckkostnaden.
- Styckkostnaden är en tidsserie i grunddata, inte ett skikt på transaktionsnivå. Om en styckkostnadspost ändras eller tas bort räknas kostnaden om för varje uttag inom dess giltighetstid.
- Korrigeringen går igenom varje artikel kronologiskt, håller löpande antal och värde, sätter styckkostnaden för varje dag med uttag till värde ÷ antal och slår ihop på varandra följande lika kostnader. Den itererar så att kedjor av produktionsordrar konvergerar.
- Uttag som skulle föra antalet under noll kostnadsberäknas när senare inleveranser har återställt ett icke-negativt antal.
- När en rapport tas fram flyttas värdet för varje artikel som har noll eller negativt ägt antal och ett kvarstående värde till `Negative inventory clearing`. Se [Lagerproblem](/inventory/troubleshooting/).
- `Inventory Value Summary` ska stämma med kontrollkontona för lager i balansräkningen.
:::
