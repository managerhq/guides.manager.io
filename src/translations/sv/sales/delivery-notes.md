---
title: "Följesedlar"
description: "Registrera att varor lämnar dina lokaler separat från faktureringen av dem."
sourceHash: "e7ca13e9f2eb"
---
En följesedel förtecknar varor som har lämnats över till en kund. Den har kvantiteter men inga priser. Den följer med varorna, och kunden kvitterar den.

I Manager ändrar en följesedel bara lagerkvantiteter. Den påverkar aldrig din bokföring.

## Behöver jag följesedlar?

| Din situation | Använda följesedlar? |
|---|---|
| Du säljer tjänster | Nej |
| Varorna lämnar dig när du fakturerar, eller i stort sett då | Nej. Markera `Also acts as delivery note` på dina fakturor i stället |
| Du skickar varor före eller efter faktureringen och behöver veta vad som återstår att leverera | Ja |
| Du har flera lager och behöver registrera vilket lager varorna lämnade | Ja |

::: warning Om du säljer lagerartiklar, välj ett av de två sätten
En faktura för lagerartiklar tar inte i sig varor från hyllan i Manager. Den registrerar att du är skyldig kunden varor (`Qty to deliver`). Varorna lämnar `Qty on hand` när du lägger in en följesedel, eller när `Also acts as delivery note` är markerat på fakturan.

Om du inte gör något av det minskar `Qty on hand` aldrig. Vill du inte använda följesedlar markerar du `Also acts as delivery note` i `Form Defaults` för fakturor, så att det är påslaget på varje ny faktura.
:::

## Skapa en följesedel

Slå på `Delivery Notes`. Det vanliga är att utgå från fakturan eller kundordern: öppna den och välj `Copy to` → `New Delivery Note`.

| Fält | Vad du anger |
|---|---|
| `Delivery date` | När varorna lämnade dig |
| `Reference` | Följesedelns nummer |
| `From` | Lagerplatsen som varorna lämnade |
| `To` | Kunden |
| `Order number`, `Invoice number` | Kopplingar till kundordern och fakturan |
| `Delivery address` | Från kundens uppgifter |
| Rader | `Item`, `Description`, `Qty` |

Bra att veta om formuläret:

- `Delivery address` fylls bara i om kunden har något i fältet `Delivery address` i sina uppgifter. Manager använder inte faktureringsadressen i stället, så skriv in adressen om fältet är tomt.
- En följesedel tar varor från en enda lagerplats. Varor som lämnar två lagerplatser kräver två följesedlar.
- Det är kopplingen till kundordern som gör att Manager kan släppa orderns `Qty reserved` och räkna ut dess `Status`. `Copy to` fyller i kopplingarna åt dig. Om du skriver en följesedel från grunden väljer du order och faktura själv.
- `Custom title` ger dokumentet ett annat namn, till exempel ”Packsedel”.
- Varor som kommer tillbaka från kunden: lägg in en följesedel med negativt värde i `Qty` som hör ihop med [kreditnotan](/sales/credit-notes/), om inte `Also acts as delivery note` är markerat på kreditnotan.

## Vad den gör

För varje lagerartikel på följesedeln:

- `Qty on hand` minskar.
- `Qty to deliver` minskar, om kunden redan har fakturerats för varorna.
- `Qty to invoice` ökar, om kunden inte har det. Den minskar igen när du fakturerar kunden.

`Qty owned` ändras inte: äganderätten går över till kunden med fakturan, inte med leveransen. Det förklaras med ett exempel som du kan experimentera med i [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Se vad som återstår att leverera

- Fliken `Customers`, kolumnen `Qty to deliver`: klicka på en siffra för att se artiklarna.
- Fliken `Inventory Items`, kolumnen `Qty to deliver`: klicka på en siffra för att se kunderna.
- Fliken `Sales Orders`, kolumnen `Qty reserved`: varor på order som varken har fakturerats eller levererats.

## Se vad som återstår att fakturera

Varor som du har levererat innan du har fakturerat är lätta att glömma. Manager håller dem synliga:

- Fliken `Customers`, kolumnen `Qty to invoice`: klicka på en siffra för att se artiklarna.
- Fliken `Inventory Items`, kolumnen `Qty to invoice`: klicka på en siffra för att se kunderna.
