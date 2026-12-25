---
title: "Lagerpaket och produktionsordrar"
description: "Sälj flera artiklar som ett paket och gör om material till färdiga varor."
sourceHash: "874ed90b192b"
---
Två funktioner hanterar artiklar som består av andra artiklar. De skiljer sig åt på en punkt: ett **lagerpaket** finns aldrig självt i lager, medan en **produktionsorder** skapar en ny artikel som gör det.

| | Lagerpaket | Produktionsorder |
|---|---|---|
| Vad det är | Ett paket som säljs på en enda rad | En registrering av att något har tillverkats |
| Har eget lagerantal | Nej | Ja: den färdiga artikeln |
| När komponenterna lämnar lagret | Vid försäljningen | Vid produktionen |
| Passar för | Presentförpackningar, startpaket, paket som sätts ihop vid försäljningen | Tillverkning, montering till lager, ompaketering |

## Lagerpaket

### Skapa ett paket

Gå till `Settings` → `Inventory Kits` och klicka på `New Inventory Kit`.

| Fält | Vad du anger |
|---|---|
| `Item code`, `Item name` | Hur paketet visas på dokument |
| `Unit Name` | Valfritt |
| `Bill of materials` | Lagerartiklarna i ett paket och antalet av varje |
| Fälten under `Autofill` | Förvald beskrivning, försäljningspris och momskod |
| `Custom income account` | Om försäljningen av paket ska bokföras någon annanstans än på `Inventory - sales` |

### Sälja ett paket

Välj paketet i `Item` på en försäljningsfaktura, order eller offert. Kunden ser en rad med ett pris.

Bakom kulisserna minskar antalet av varje komponent med dess antal per paket gånger antalet sålda paket, och kostnaden för varje komponent går till kostnad för sålda varor.

::: example
Ett ”Startpaket kaffe” innehåller 1 kvarn och 2 påsar bönor och säljs för 90. Du säljer 3 paket.

- Intäkt: 270.
- Lager: kvarnar minskar med 3, påsar bönor minskar med 6.
- Kostnad för sålda varor: 3 × kvarnens styckkostnad + 6 × bönornas styckkostnad.
:::

Det finns inget monteringssteg, och själva paketet finns inte att inventera.

## Produktionsordrar

En produktionsorder säger: ”det här datumet förbrukade vi de här materialen och tillverkade så här många av den där artikeln”.

### Förbereda

1. Skapa lagerartiklar för materialen och för den färdiga produkten.
2. Slå på `Production Orders` med `Customize`.

### Registrera produktion

Klicka på `New Production Order`.

| Fält | Vad du anger |
|---|---|
| `Date` | När produktionen blev klar |
| `Reference` | Valfritt |
| `Inventory Location` | Var det skedde. Materialen tas från den här lagerplatsen, och de färdiga varorna läggs in där |
| `Description` | Valfritt |
| `Finished item`, `Qty` | Vad du tillverkade och hur många |
| `Bill of materials` | Varje material och den **totala** kvantitet som gick åt för hela partiet, inte per enhet |
| `Add non-inventory cost into production` | Kryssa i för att lägga till kostnader som inte är material. Varje rad har `Account` och `Amount` |

### Vad den gör

- Antalet av varje material minskar.
- Antalet av den färdiga artikeln ökar.
- Kostnaden för materialen, till deras styckkostnader det datumet, plus eventuella kostnader du har lagt till, blir kostnaden för de färdiga varorna.

::: example
Du tillverkar 100 burkar sylt av 40 kg frukt (styckkostnad 2.00), 30 kg socker (styckkostnad 1.00) och 100 burkar (styckkostnad 0.50). Du lägger till 60 i arbetskostnad.

| | Kvantitet | Styckkostnad | Kostnad |
|---|--:|--:|--:|
| Frukt | 40 | 2.00 | 80.00 |
| Socker | 30 | 1.00 | 30.00 |
| Burkar | 100 | 0.50 | 50.00 |
| Arbete (tillagd kostnad) | | | 60.00 |
| **100 burkar sylt** | | | **220.00** |

Varje burk sylt kostar 2.20.
:::

### Lägga till arbete och omkostnader

`Add non-inventory cost into production` flyttar ett belopp från ett annat konto till kostnaden för de färdiga varorna. I exemplet krediteras 60 på det konto du väljer, vanligtvis ditt kostnadskonto för löner, och blir en del av `Inventory on hand`. Den lönekostnaden når sedan resultaträkningen som kostnad för sålda varor när sylten säljs, inte som lön när den betalades ut.

### Kör korrigeringen av lagerkostnader efteråt

Kostnaden för en färdig artikel beror på materialens styckkostnader, och den färdiga artikelns egen styckkostnad sätts av `Inventory Cost Correction`. Kör den när du har registrerat produktionsordrar. Den klarar kedjor, där det som en produktionsorder tillverkar är material i en annan. Se [Lagervärdering](/inventory/costing/).

### Reparationer och förbättringar av en artikel i lager

En produktionsorder kan också lägga kostnad på en artikel som du redan har, utan att tillverka fler av den. Ange artikeln som `Finished item` med 0 i `Qty`. Lista de delar som har använts i `Bill of materials` och lägg till arbete med `Add non-inventory cost into production`.

Delarna lämnar lagret. Deras kostnad och arbetet läggs till den färdiga artikelns värde. Antalet är oförändrat, så genomsnittskostnaden stiger.

::: example
En bilhandlare har varje bil som är till salu som en lagerartikel, och även reservdelar som lagerartiklar. Innan en begagnad bil säljs monterar verkstaden två nya däck från lagret och lägger ned arbete för 80. Produktionsordern har bilen som färdig artikel med antalet 0, två däck i materiallistan och 80 i tillagd kostnad. Däcken lämnar lagret, och bilens kostnad ökar med däckens kostnad plus 80. När bilen säljs blir hela den kostnaden kostnad för sålda varor.
:::

### Bra att veta

- Produktionen registreras i ett enda steg. Det finns inget separat stadium för ”produkter i arbete”: registrera produktionsordern när varorna är färdiga.
- Om de material som faktiskt gick åt avviker från receptet anger du det som faktiskt gick åt.
- För att paketera om, till exempel dela en säck på 25 kg i påsar på 1 kg, använder du en produktionsorder: materialet är 1 säck och den färdiga artikeln är 25 påsar.

## Vilken ska jag använda?

- Du har färdiga varor på hyllan och vill veta hur många: produktionsorder.
- Du sätter ihop paketet först när det beställs: lagerpaket.
