---
title: "Hitta runt i programmet"
description: "Skärmens delar och de knappar som fungerar likadant på alla flikar."
sourceHash: "026399421cb0"
---
Manager ser likadant ut på alla skärmar. När du vet hur en flik fungerar kan du dem alla.

## Skärmen Företag

Det här är den första skärmen. Den visar dina företag. Klicka på ett namn för att öppna ett av dem.

Längst upp:

| Objekt | Vad det är till för |
|---|---|
| `Businesses` | Tillbaka till listan över företag |
| `Users` | Personer som kan logga in (server- och molnversionen) |
| `Extensions` | Tillägg, bland annat landsspecifika momsuppsättningar |
| `Support` | Var du får hjälp |

I det övre fältet finns också en språkväljare och en omkopplare för mörkt läge. I server- och molnversionen visar det ditt namn och `Logout`.

## Inuti ett företag

| Del av skärmen | Vad den innehåller |
|---|---|
| Uppe till vänster | Företagets namn, med `Rename` |
| Uppe till höger | `Backup`, `History`, `Emails` samt `Attachments` när du har några |
| Vänstra sidan | Flikarna. En siffra bredvid en flik visar hur många poster den innehåller |
| Under flikarna | `Customize`, som slår på och av flikar |
| Högra sidan | Den flik du arbetar i |
| Längst ner på varje skärm | Den version av Manager du kör, i grått |

Två små ikoner finns på raden ovanför den flik du arbetar i:

| Ikon | Vad den gör |
|---|---|
| Tre streck | Krymper flikarna till vänster till ikoner, så att det blir mer plats på en liten skärm. Peka på en ikon för att se flikens namn. Klicka på strecken igen för att få tillbaka namnen |
| Mask | Gör siffrorna på `Summary` och i listor suddiga, för de tillfällen då någon kan se din skärm: en kund vid disken, en besökare vid ditt skrivbord. En banderoll visar texten `Obscure mode is on. Financial figures are concealed.` Peka på en siffra för att läsa just den. Formulär, visningar och rapporter görs inte suddiga |

Båda valen sparas i din webbläsare, inte i företaget.

## En flik är en lista

Klicka på en flik, till exempel `Customers`, så får du en lista. Alla listor fungerar på samma sätt.

| Kontroll | Var | Vad den gör |
|---|---|---|
| `New Customer`, `New Receipt`, … | Uppe till höger, blå | Öppnar ett tomt formulär för att lägga till en post |
| `Search` | Uppe till höger | Döljer rader som inte innehåller det du skriver |
| `Edit` | I början av varje rad | Öppnar formuläret för att ändra posten |
| `View` | I början av varje rad | Visar det färdiga dokumentet, klart att skriva ut eller skicka med e-post |
| Kolumnrubriker | Överst i listan | Klicka för att sortera |
| Siffror i blått | Inne i listan | Klicka för att se vad de består av |
| `Edit columns` | Nere till höger | Välj vilka kolumner listan visar och i vilken ordning |
| `Form Defaults` | Nere till höger | Ange värden som nya poster ska börja med |
| `Batch Operations` | Nere till höger | Skapa, ändra eller radera många poster på en gång |
| `Copy to clipboard` | Nere till höger | Kopiera listan så att du kan klistra in den i ett kalkylblad |

De fyra sista beskrivs i [Listor och massverktyg](/customize/lists-and-bulk-tools/).

## Ett formulär skapar eller ändrar en post

Formulär har fält uppifrån och ner och knappar längst ner.

| Knapp | Vad den gör |
|---|---|
| `Create` | Sparar en ny post |
| `Create & add another` | Sparar den och öppnar ett tomt formulär för nästa |
| `Update` | Sparar ändringar i en befintlig post |
| `Delete` | Tar bort posten. Manager frågar först `Are you sure?` |

Bra att veta om formulär:

- **Kryssrutor visar fler fält.** Många valfria funktioner är en kryssruta. Markera den så visas fälten för den funktionen. Om du inte hittar ett fält som beskrivs i en guide letar du efter en kryssruta med det namnet.
- **Fält visas bara när de kan användas.** `Tax Code` visas först när du har skapat en momskod. `Currency` visas först när du har lagt till en utländsk valuta. `Division` visas först när du har skapat en avdelning.
- **Rader.** Dokument som fakturor har rader. Klicka på `Add line` för att få en till.
- **Du kan inte radera något som används.** Om du försöker radera en kund som har fakturor vägrar Manager och räknar upp fakturorna.

## En visning visar det färdiga dokumentet

Klicka på `View` på en rad för att se dokumentet så som din kund skulle se det. Knapparna längst upp:

| Knapp | Vad den gör |
|---|---|
| `Edit` | Tillbaka till formuläret |
| `Clone` | Påbörjar ett nytt dokument av samma slag med samma innehåll |
| `Copy to` | Påbörjar ett dokument av ett annat slag utifrån det här. Till exempel blir en offert en kundorder och sedan en faktura |
| `Print` | Skriver ut det |
| `PDF` | Laddar ner det som en PDF-fil |
| `Email` | Skickar det med e-post som PDF. Visas när du har ställt in [e-post](/customize/email/) |

Manager håller dokumentet lika enkelt som det du har fyllt i. En kolumn som ingen rad använder utelämnas: en faktura vars rader saknar `Qty` skrivs ut utan kolumner för kvantitet och à-pris.

Du kan bifoga filer, till exempel en inskannad inköpsfaktura, till vilken post som helst från dess visningsskärm. Den lilla knappen `History` längst ner i en visning räknar upp alla ändringar som har gjorts i posten. Se [Historik och uppdateringar](/admin/history-and-updates/).

## Blå siffror är länkar

Nästan varje summa i Manager går att klicka på. Klicka på ett saldo på fliken `Summary` för att se transaktionerna i det. Klicka på en kunds siffra under `Accounts receivable` på fliken `Customers` för att se kundens fakturor och betalningar. Det kallas att borra sig ner, och det är det snabbaste sättet att besvara frågan ”var kommer den här siffran ifrån?”.

## Inställningar

Fliken `Settings` är en samling rutor i bokstavsordning. De du redan använder ligger överst. De du inte har använt ännu är nedtonade och ligger under ett streck. Vissa rutor visas först när du har slagit på den flik de hör till: `Inventory Kits` kräver till exempel fliken `Inventory Items`. Hela listan finns i [Alla inställningar](/reference/settings/).

## Få hjälp

- Sök i de här guiderna med rutan högst upp på den här sidan.
- Fråga i [forumet](https://forum.manager.io).
