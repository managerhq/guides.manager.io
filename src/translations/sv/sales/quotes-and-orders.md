---
title: "Offerter och kundorder"
navTitle: "Offerter och order"
description: "Skicka en offert, gör om den till en order och sedan till en faktura. Vad varje dokument är till för och vad dess status betyder."
sourceHash: "543675053929"
---
Offerter och order kommer före fakturan. Ingen av dem påverkar din bokföring: de registrerar avsikter, inte försäljning.

| Dokument | Säger | Påverkar bokföringen | Påverkar lagerkvantiteter |
|---|---|---|---|
| Offert | ”Så här mycket skulle det kosta” | Nej | Nej |
| Kundorder | ”Kunden har gått med på att köpa” | Nej | Reserverar lager |
| Faktura | ”Kunden är skyldig oss pengar” | Ja | Ja |
| Följesedel | ”Varorna har lämnats över” | Nej | Ja |

Använd bara dem du behöver. Många företag går direkt till fakturan.

## Kedjan

Varje dokument kan göras om till nästa med `Copy to` på dokumentets visningssida. Manager kopierar kunden och raderna och kopplar det nya dokumentet till det gamla.

1. Skapa en offert. Skicka den.
2. Kunden accepterar: öppna offerten och välj `Copy to` → `New Sales Order`.
3. Du är redo att fakturera: öppna ordern och välj `Copy to` → `New Sales Invoice`.
4. Du levererar: öppna fakturan eller ordern och välj `Copy to` → `New Delivery Note`.

Datum och referensnummer kopieras inte, så varje dokument får sina egna. Du kan också hoppa över steg: en offert kan kopieras direkt till en faktura.

## Offerter

Slå på `Sales Quotes`. Klicka på `New Sales Quote`.

Formuläret liknar en faktura, med dessa skillnader:

| Fält | Betydelse |
|---|---|
| `Valid for` … `Days` | Hur länge erbjudandet gäller. Därefter visas offerten som utgången |
| `Cancelled` | Markera för en offert som kunden tackade nej till eller som du drog tillbaka |
| `Hide total amount` | För offerter som anger priser per enhet utan någon slutsumma |

Användningar utöver ett vanligt prisförslag:

- **En offert till någon som ännu inte är kund.** Lämna `Customer` tomt och skriv namn och adress i `Billing address`. De skrivs ut på den vanliga platsen. Om offerten leder till affär lägger du upp kunden då. Tills du gör det följer namnet inte med när du kopierar offerten till en order eller faktura.
- **Ett val mellan alternativ.** Ange varje alternativ på en egen rad och markera `Hide total amount`, så att offerten inte summerar alternativ som kunden bara ska välja ett av.
- **En proformafaktura, ett anbud eller en prislista.** Markera `Custom title` och skriv det namn som dokumentet ska ha.
- **Uppdaterade priser för en återkommande beställning.** Öppna den tidigare fakturan och välj `Copy to` → `New Sales Quote`.

### Offertens status

Manager räknar ut statusen. Du anger den inte själv.

| Status | När |
|---|---|
| `Active` | Offerten är öppen och inom giltighetstiden |
| `Accepted` | En kundorder eller faktura har skapats från den |
| `Expired` | Giltighetstiden har gått ut utan order eller faktura |
| `Cancelled` | Du markerade `Cancelled` |

En offert får statusen `Accepted` bara genom sin koppling till en order eller faktura. `Copy to` skapar kopplingen. Om du skriver ordern eller fakturan själv väljer du offerten i dess fält `Sales Quote`.

Offerter med statusen `Active` eller `Expired` är de som väntar på besked. Håll listan rättvisande: när en kund säger nej markerar du `Cancelled` i stället för att radera offerten, så att du har kvar uppgiften om vad du erbjöd.

## Kundorder

Slå på `Sales Orders`. Klicka på `New Sales Order`, eller kopiera från en offert.

En kundorder registrerar att kunden har bundit sig. Den är mest användbar när det går tid mellan ordern och fakturan: varor som ska tillverkas eller köpas in, eller leverans i etapper.

### Orderkolumner

| Kolumn | Betydelse |
|---|---|
| `Order Amount` | Orderns värde |
| `Invoice Amount` | Summan av de fakturor som är kopplade till ordern |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` eller `Invoiced` |
| `Qty reserved` | För lagerartiklar: det som ännu varken har fakturerats eller levererats |
| `Status` | `Pending`, `Completed` eller `Cancelled` |

`Status` talar om ifall ordern fortfarande behöver din uppmärksamhet:

- `Pending` så länge någon lagerartikel på ordern varken har fakturerats eller levererats.
- `Completed` när varje lagerartikel på ordern antingen har fakturerats eller levererats, beroende på vilket som sker först.
- `Cancelled` om du har markerat `Cancelled`.

Det räcker med det ena, eftersom Manager därefter följer varorna för kunden, inte för ordern. Varor som har fakturerats men ännu inte levererats visas i `Qty to deliver`. Varor som har levererats men ännu inte fakturerats visas i `Qty to invoice`. Båda är kolumner på flikarna `Customers` och `Inventory Items`. En order med statusen `Completed` kan alltså fortfarande ha en leverans eller en faktura som ska komma, och det är där du ska leta efter den. Skälen till detta finns i [Varför det fungerar så här](/inventory/quantities/#why-it-works-this-way).

En order utan lagerartiklar får statusen `Completed` när de kopplade fakturorna tillsammans uppgår till `Order Amount`. Om en order har både lagerartiklar och andra rader följer `Status` bara lagerartiklarna, så kontrollera `Invoice Status` också.

Orderstatusar säger ingenting om betalning: den följs upp på fakturan.

Markera `Cancelled` på en order som inte blir av.

### Order och lager

En kundorder för lagerartiklar reserverar dem. Artikelns `Qty reserved` ökar och `Qty available` minskar, så att du ser att lager på hyllan redan är utlovat. När du fakturerar eller levererar mot ordern släpps reservationen, och varorna flyttas till `Qty to deliver` eller `Qty to invoice`. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

### Fakturera en del av en order

Kopiera ordern till en faktura och ta bort eller minska de rader som du inte fakturerar än. Ordern visar `Partially Invoiced`. Upprepa för resten senare. Varje faktura måste behålla sin koppling till ordern: fältet `Sales Order` på fakturan.

`Invoice Status` jämför belopp, inte rader. Ordern får statusen `Invoiced` när de kopplade fakturorna tillsammans uppgår till minst `Order Amount`. Om du till slut fakturerar mindre än vad ordern angav, till exempel efter en prisändring, står ordern kvar som `Partially Invoiced` tills du redigerar den så att den stämmer. En faktura som skrivs från grunden och inte kopplas till ordern räknas inte alls.

### Leverera i etapper

Kopiera ordern till en följesedel för det du skickar nu. Kopiera senare varje följesedel till en faktura, eller fakturera hela ordern på slutet. Fram till dess visas det du har levererat i kundens `Qty to invoice`.

## Tips

- Ge offerter, order och fakturor egna nummerserier. Slå på `Automatic reference` i `Form Defaults` på varje flik.
- En offert som du vill revidera: välj `Clone`, ändra kopian och markera `Cancelled` på originalet.
- Offerter och order kan vara återkommande. Se [Återkommande transaktioner](/customize/recurring-transactions/).
