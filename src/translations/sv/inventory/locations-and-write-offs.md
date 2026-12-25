---
title: "Lagerplatser, överföringar och nedskrivningar"
description: "Håll reda på lager på flera ställen, flytta det mellan dem och registrera lager som har försvunnit, skadats eller förbrukats."
sourceHash: "83c1ffe0bb75"
---
## Lagerplatser

Om du har lager på mer än ett ställe, till exempel ett lager och en butik, två lager eller en skåpbil, kan Manager hålla reda på hur mycket som finns på varje ställe.

### Lägga upp lagerplatser

Gå till `Settings` → `Inventory Locations`. Det finns alltid en inbyggd lagerplats, standardplatsen, som du kan byta namn på. Klicka på `New Inventory Location` för att lägga till fler. Varje lagerplats har `Name` och, om du vill, `Code`.

När du lägger upp dina första lagerplatser ligger allt du redan har på standardplatsen. Inventera vad som finns var och flytta det sedan med [lageröverföringar](#inventory-transfers).

När du slutar använda en lagerplats redigerar du den och kryssar i `Inactive`. Den försvinner ur listorna, och historiken finns kvar.

### Använda dem

När du har mer än en lagerplats frågar de dokument som fysiskt flyttar varor efter platsen:

| Dokument | Fält |
|---|---|
| Godsmottagning | `To` |
| Följesedel | `From` |
| Försäljningsfaktura med `Also acts as delivery note` | `Inventory Location` |
| Inköpsfaktura med `Also acts as goods receipt` | `Inventory Location` |
| Inbetalning, betalning eller kostnadsutlägg med en lagerartikel | `Inventory Location` |
| Lagernedskrivning, produktionsorder | `Inventory Location` |

Om du lämnar fältet tomt används standardplatsen.

### Se antal per lagerplats

- Klicka på en artikels `Qty on hand` på fliken `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lagerplatser gäller bara `Qty on hand`. Ägande och kostnad följs för artikeln som helhet: genomsnittskostnaden är densamma var artikeln än finns.

## Lageröverföringar

En överföring flyttar lager från en lagerplats till en annan. Den ändrar inte hur mycket du äger eller vad det är värt, och den påverkar inte din bokföring.

Slå på `Inventory Transfers` med `Customize`. Klicka på `New Inventory Transfer`.

| Fält | Vad du anger |
|---|---|
| `Date` | När varorna flyttades |
| `Reference` | Valfritt |
| `From` | Lagerplatsen de lämnade |
| `To` | Lagerplatsen de kom till |
| Rader | `Item`, `Qty` |

`Qty on hand` minskar på den ena lagerplatsen och ökar på den andra. Totalen är oförändrad.

En överföring flyttar det som fysiskt finns där, oavsett om du fortfarande äger det eller redan har fakturerat det till en kund.

## Lagernedskrivningar

En nedskrivning tar bort lager som har försvunnit av en annan anledning än försäljning:

- skadade, utgångna eller stulna varor,
- en brist som upptäcks vid en inventering,
- varor som företaget självt har förbrukat eller som har delats ut som varuprover.

Slå på `Inventory Write-offs`. Klicka på `New Write-off`.

| Fält | Vad du anger |
|---|---|
| `Date` | När förlusten inträffade eller upptäcktes |
| `Reference` | Valfritt |
| `Inventory Location` | Var lagret fanns |
| `Description` | Varför |
| Rader | `Inventory Item`, `Qty` |
| `Account` | Det kostnadskonto som tar kostnaden. Låt standardkontot stå kvar för vanliga förluster |
| `Tax Code` | Om dina skatteregler kräver moms på varor som tas ut för eget bruk |
| `Project`, `Division` | Om du använder dem |

### Vad den gör

`Qty on hand` och `Qty owned` minskar. Artiklarnas kostnad, till deras styckkostnad det datumet, flyttas ut ur `Inventory on hand`.

Nedskrivning av 3 enheter med styckkostnaden 6.00:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lagernedskrivningar | 18.00 | |
| Lagersaldo | | 18.00 |

### Välja ett annat konto

| Situation | Konto |
|---|---|
| Varuprover som delas ut | Ett kostnadskonto för marknadsföring |
| Varor som används på kontoret | Det kostnadskonto som passar |
| Lager som blir utrustning i verksamheten | `Fixed assets, at cost`, sedan tillgången |
| Varor som ägaren tar ut | `Capital Accounts` → ägaren, som eget uttag |

## Lager du hittar: uppskrivning

Ibland har du mer än bokföringen visar: en inventering hittar extra enheter, en leverantör har levererat mer än den fakturerade, eller varor som du har skrivit ned dyker upp igen. Det finns ingen flik för uppskrivningar. Använd en journalpost.

1. `Journal Entries` → `New Journal Entry`.
2. Kryssa i `Column` → `Item` och `Column` → `Qty`.
3. Välj lagerartikeln på första raden. Kontot blir `Inventory on hand`. Ange det upphittade antalet i `Qty` och enheternas värde i `Debit`.
4. Kreditera på andra raden samma belopp på det konto du använder för lagerjusteringar. Det vanliga valet är kontot som dina nedskrivningar bokförs på, så att vinster och förluster från inventeringar tar ut varandra på ett ställe.

Manager räknar inte ut värdet åt dig. Du väljer det:

| Situation | Värde att använda |
|---|---|
| Extra enheter som hittas vid en inventering | Antal × artikelns aktuella `Average cost`. Genomsnittet är oförändrat |
| Tidigare nedskrivna varor som har dykt upp | Beloppet i den ursprungliga nedskrivningen, så att den återförs exakt |
| En artikel som inte har köpts in på länge | Antal × ett aktuellt leverantörspris, om dina redovisningsregler tillåter det |

Uppskrivning av 2 lampor till genomsnittskostnaden 196.06:

| Konto | Debet | Kredit |
|---|--:|--:|
| Lagersaldo (Bordslampa, Kvantitet 2) | 392.12 | |
| Lagernedskrivningar | | 392.12 |

En journalpost kan skriva upp flera artiklar: lägg till en debetrad för var och en och en kreditrad för summan.

## Inventering

Inventera lagret regelbundet: åtminstone vid årsbokslutet.

1. Lägg till kolumnen `Qty on hand` i listan `Inventory Items` och klicka på `Copy to clipboard` för att klistra in den i ett kalkylblad som inventeringslista.
2. Räkna.
3. För varje artikel där det räknade antalet är **lägre** än Managers siffra registrerar du en nedskrivning på differensen.
4. För varje artikel där det räknade antalet är **högre** tar du först reda på varför. Oftast är det ett inköp eller en godsmottagning som inte har registrerats, eller en försäljning som har registrerats två gånger. Rätta det. Om du inte hittar någon orsak skriver du upp överskottet. Se [Lager du hittar: uppskrivning](#stock-you-find-writing-on).
5. Kör `Inventory Cost Correction`.

Om du vill registrera många nedskrivningsrader på en gång använder du `Batch Create`. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).
