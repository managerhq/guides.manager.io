---
title: "E-post"
description: "Skicka fakturor, kontoutdrag och lönespecifikationer direkt från Manager. Så ställer du in e-postservern och skriver mallar."
sourceHash: "ade6c2793dca"
---
När e-posten är inställd visas knappen `Email` på dokument och rapporter. När du klickar på den öppnas ett meddelande med dokumentet bifogat som PDF, klart att skicka.

## Ställa in

Gå till `Settings` → `Email Settings` → `SMTP server`.

Välj ett `Protocol`:

### SMTP

Använd din egen e-postleverantörs server för utgående e-post. Meddelandena skickas från din egen adress.

| Fält | Vad du anger |
|---|---|
| Server | Leverantörens server för utgående e-post, till exempel `smtp.gmail.com` |
| `Port` | 465, 587 eller 25, enligt leverantörens anvisningar |
| `Username` | Oftast din fullständiga e-postadress |
| `Password` | Ditt e-postlösenord eller ett applösenord |
| `Email address` | Bara om ditt användarnamn inte är en e-postadress |

På e-postleverantörens hjälpsidor står uppgifterna under ”SMTP-inställningar”.

Alternativ:

- `Send a copy of every email to this address`: ger dig en kopia i din egen inkorg.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: bara för en egen e-postserver med självsignerat certifikat. Lämna rutan tom för Gmail, Outlook och andra leverantörer.

Leverantören kan begränsa hur många meddelanden du får skicka per dag. Om du skickar mycket, eller vill hålla fakturorna åtskilda från din privata e-post, använder du en separat brevlåda eller en relätjänst för e-post till Manager.

::: warning Gmail, Yahoo, Outlook och tvåstegsinloggning
Leverantörer som använder tvåstegsverifiering godtar inte ditt vanliga lösenord här. Skapa ett **applösenord** i e-postkontots säkerhetsinställningar och använd det.
:::

### HTTP

Skickar via en relätjänst över webben i stället för via din egen e-postserver. Ange tjänstens adress och en adress i `Reply-to`, så att svaren når dig. Manager driver en kostnadsfri offentlig tjänst på `email.manager.io`. Det är användbart när ditt nätverk blockerar SMTP eller när du inte vill sätta upp en brevlåda.

### Testa

Använd `Test email settings` innan du klickar på `Update`. Om testet misslyckas framgår orsaken oftast av meddelandet: fel lösenord, fel port eller att leverantören avvisar inloggningen.

## Skicka ett dokument

1. Öppna dokumentet eller rapporten med `View`.
2. Klicka på `Email`.
3. `To` fylls i från fältet `Email` på kunden, leverantören eller medarbetaren. Om du vill skicka till flera personer skiljer du adresserna åt med kommatecken eller semikolon.
4. Kontrollera `Subject` och meddelandet. Du kan ändra båda för just det här e-postmeddelandet.
5. Klicka på `Send`.

Dokumentet bifogas som PDF. En förhandsvisning av PDF-filen visas bredvid meddelandet, så att du ser exakt vad mottagaren får.

Meddelandet skickas som formaterad text. Radbrytningar behålls och enkel Markdown fungerar: `**bold**` skickas som fetstil.

### Skicka med underlag

Filer som är bifogade till posten kan skickas i samma e-postmeddelande. Bifoga dem först, på dokumentets visningsskärm: se [Listor och massverktyg](/customize/lists-and-bulk-tools/). På e-postskärmen visas sedan varje fil med en kryssruta bredvid PDF-filen. Kryssa i dem som ska följa med.

::: example
Du skickar en offert på en belysningsinstallation med e-post. Ritningen och avtalsvillkoren är bifogade till offerten, så du kryssar i båda, och kunden får tre filer: offerten, ritningen och villkoren.
:::

## Mallar

För att slippa skriva samma meddelande varje gång anger du ett standardämne och ett standardmeddelande för varje slags dokument.

Gå till `Settings` → `Email Settings` → `Email Templates`. Det finns en mall för offerter, kundorder och försäljningsfakturor, kreditnotor, följesedlar, kontoutdrag till kunder, inköpsofferter, inköpsorder och inköpsfakturor, debetnotor, inbetalningar, betalningar och lönespecifikationer. Varje mall visas när dess flik är aktiverad.

Varje mall har ett `Subject` och en `Message body`. Du kan fortfarande ändra båda i varje e-postmeddelande innan du skickar det.

En platshållare ersätts när e-postmeddelandet skapas: `{{reference}}`, dokumentets referensnummer. Skriv den exakt så, utan mellanslag innanför klamrarna. Den fungerar både i ämnet och i meddelandet.

::: example En mall för försäljningsfakturor
**Ämne:** Faktura {{reference}} från Northwind Traders

**Meddelande:**
Hej!

Här kommer din faktura som bilaga. Betalningsuppgifterna finns längst ned på fakturan.

Tack för att du handlar hos oss.
:::

Det finns inga platshållare för kundens namn eller beloppet. Håll texten allmän, eller lägg till namnet för hand innan du skickar.

Det som saknar mall, till exempel en finansiell rapport, får sin titel som ämne och ett tomt meddelande.

## Loggen över skickad e-post

Varje skickat meddelande registreras. Öppna `Emails` uppe till höger i företaget för att se vad som har skickats, till vem och när. Om flera användare skickar e-post kan du filtrera listan per användare med en rullista. `View` visar meddelandet så som det skickades. Skickade e-postmeddelanden kan inte redigeras.

Loggen visar att Manager har lämnat över meddelandet till e-postservern. Den säger inte om mottagaren har öppnat det.

## Skicka många på en gång

Det finns ingen knapp för att skicka alla fakturor med e-post på en gång. Om du vill skicka kontoutdrag till alla kunder öppnar du varje kontoutdrag och skickar det. För utskrift i större mängd visar `Batch View` många dokument på en sida: se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

## Om e-posten inte kommer fram

| Symtom | Kontrollera |
|---|---|
| Testet misslyckas med ett inloggningsfel | Användarnamn, lösenord, applösenord |
| Testet misslyckas med ett anslutningsfel | Servernamn och port. Ditt nätverk eller din internetleverantör kan blockera porten: prova 587 |
| Skickat, men kunderna får det inte | Deras skräppostmapp. Bäst leverans får du om du skickar från en adress på din egen domän via din egen leverantör |
| Ingen knapp `Email` | E-postinställningarna har inte sparats ännu |
