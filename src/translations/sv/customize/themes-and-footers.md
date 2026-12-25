---
title: "Teman och sidfötter"
description: "Ändra utseendet på fakturor och andra dokument, och lägg till text som bankuppgifter och villkor längst ned."
sourceHash: "6bffc3093548"
---
Tre saker styr hur ett utskrivet dokument ser ut:

| Vad | Styr | Arbetsinsats |
|---|---|---|
| Företagsuppgifter | Ditt namn, din adress och din logotyp högst upp | En minut |
| Sidfötter | Text längst ned: betalningsuppgifter, villkor, anteckningar | Några minuter |
| Teman | Hela layouten | Mer. Kräver HTML, eller hjälp |

De flesta företag behöver bara de två första.

## Företagsuppgifter

`Settings` → `Business Details`. Ange namn och adress och lägg till din logotyp i `Image`. De visas på alla dokument.

## Sidfötter

En sidfot är ett textblock som skrivs ut längst ned på ett dokument. På skärmen heter sidfötterna ”Fotnoter”. Vanliga sidfötter:

- Bankkontouppgifter för betalning
- Betalningsvillkor och regler för förseningsavgifter
- Ett tack till kunden
- Juridisk text som ditt land kräver på fakturor

### Skapa en sidfot

1. Gå till `Settings` → `Footers`.
2. Välj typ av dokument: försäljningsfakturor, offerter, inköpsorder, lönespecifikationer och så vidare. Varje typ har sin egen lista.
3. Klicka på `New Footer`.
4. Ange ett `Name`, som bara är till för dig själv, och fyll i `Content`.

`Content` kan vara vanlig text eller HTML. Formuläret visar kopplingstaggar som du kan infoga: platshållare som ersätts med värden från dokumentet när det skrivs ut.

Vanlig text behåller sina radbrytningar. Med HTML styr du utseendet:

| Du vill ha | Innehåll |
|---|---|
| Villkor i liten grå stil | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| En tom ruta för en underskrift | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Använd en sidfot för text som är densamma på alla dokument, till exempel bankuppgifter och villkor. Använd ett [anpassat fält](/customize/custom-fields/) för sådant som ändras från ett dokument till nästa. Lägg formaterad text i en sidfot, inte i en beskrivning eller i ett anpassat textfält: de skrivs ut så som de är skrivna, så HTML visas där som kod.

### Använda en sidfot

På ett dokument väljer du den i fältet `Footers`. Du kan välja fler än en: de skrivs ut efter varandra.


Om du vill ha en sidfot på alla nya dokument av den typen anger du den i `Form Defaults` på fliken: öppna `Sales Invoices`, klicka på `Form Defaults`, välj sidfoten och klicka på `Update`.

### Bilder i sidfötter

Om du vill ta med en bild, till exempel en namnteckning eller en QR-kod för betalning, måste den bäddas in i sidfotens HTML som en `<img>`-tagg i Base64.

## Titlar

Varje dokumenttyp har kryssrutan `Custom title`. Kryssa i den för att ersätta standardrubriken: ”Skattefaktura” i stället för ”Faktura”, ”Pro forma” för en offert.

## Teman

Ett tema ersätter dokumentens standardlayout med din egen design.

### Skaffa ett färdigt tema

Öppna `Extensions` i det övre fältet och leta upp tillägget för teman. Det erbjuder designer som du kan installera utan att skriva något. Se [Tillägg](/customize/extensions/).

### Skapa ett eget

1. Gå till `Settings` → `Themes` och klicka på `New Theme`.
2. Ge det ett `Name`.
3. `Template` innehåller designen. Ett nytt tema börjar med ett fungerande skelett.

Ett tema är en komplett HTML-sida med egna stilar och eget skript. När ett dokument visas läser sidan in dokumentets data och ställer upp dem. Kommentarerna i skelettet beskriver datan och föreslår att du lämnar skelettet till en AI-assistent tillsammans med en beskrivning av den design du vill ha, vilket är ett praktiskt sätt att få ett tema utan att lära sig HTML.

Teman från äldre versioner, skrivna i mallspråket Liquid (de känns igen på taggar som `{{ business.name }}`), fungerar fortfarande, men nya teman bör använda det nuvarande formatet.

### Använda ett tema

- På ett enskilt dokument: kryssa i `Custom theme` och välj det.
- På alla nya dokument av en typ: ange det i `Form Defaults` på den fliken.

Ett tema har ingen egen förhandsvisning. Ha ett dokument som använder temat öppet i en andra webbläsarflik och läs in det på nytt efter varje ändring.

## Vad som visas på dokumentet

Mycket av det som visas på ett utskrivet dokument styrs av kryssrutor på själva dokumentet, inte av temat:

| Kryssruta | Effekt |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Visar de kolumnerna |
| `Show tax amount column` | Visar moms per rad |
| `Show item images` | Visar artikelns bild på varje rad |
| `Hide` → `Due date`, `Balance due` | Utelämnar dem |
| `Total amount in base currency` | Lägger till en summa i din egen valuta på fakturor i utländsk valuta |
| `Hide item name on printed documents` (på artikeln) | Skriver bara ut artikelnumret |

Ställ in dem du alltid vill ha i `Form Defaults`.

Datum- och talformat hämtas från `Settings` → `Date & Number Format`.
