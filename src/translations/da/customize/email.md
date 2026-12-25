---
title: "E-mail"
description: "Send fakturaer, kontoudtog og lønsedler direkte fra Manager. Opsætning af mailserveren og skrivning af skabeloner."
sourceHash: "ade6c2793dca"
---
Når e-mail er sat op, vises knappen `Email` på dokumenter og rapporter. Et klik på den åbner en besked med dokumentet vedhæftet som PDF, klar til at blive sendt.

## Opsætning

Gå til `Settings` → `Email Settings` → `SMTP server`.

Vælg en `Protocol`:

### SMTP

Brug den udgående mailserver hos din egen e-mailudbyder. Beskederne sendes fra din egen adresse.

| Felt | Hvad du skal indtaste |
|---|---|
| Server | Din udbyders udgående mailserver, for eksempel `smtp.gmail.com` |
| `Port` | 465, 587 eller 25, alt efter hvad din udbyder angiver |
| `Username` | Som regel din fulde e-mailadresse |
| `Password` | Din adgangskode til e-mail eller en app-adgangskode |
| `Email address` | Kun hvis dit brugernavn ikke er en e-mailadresse |

På din e-mailudbyders hjælpesider står disse oplysninger under »SMTP-indstillinger«.

Valgmuligheder:

- `Send a copy of every email to this address`: så har du en kopi i din egen postkasse.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: kun til din egen mailserver med et selvsigneret certifikat. Lad feltet stå umarkeret for Gmail, Outlook og andre udbydere.

Din udbyder kan begrænse, hvor mange beskeder du kan sende om dagen. Hvis du sender mange, eller hvis du vil holde fakturaer adskilt fra din private post, så brug en særskilt postkasse eller en mail-relaytjeneste til Manager.

::: warning Gmail, Yahoo, Outlook og totrinslogin
Udbydere, der bruger totrinsbekræftelse, accepterer ikke din normale adgangskode her. Opret en **app-adgangskode** i sikkerhedsindstillingerne for din e-mailkonto, og brug den.
:::

### HTTP

Sender via en relaytjeneste over nettet i stedet for din egen mailserver. Indtast tjenestens adresse og en `Reply-to`-adresse, så svarene når frem til dig. Manager driver en gratis offentlig tjeneste på `email.manager.io`. Det er nyttigt, når dit netværk blokerer SMTP, eller når du ikke vil sætte en postkasse op.

### Afprøv opsætningen

Brug `Test email settings`, før du klikker på `Update`. Hvis testen mislykkes, fortæller meddelelsen som regel hvorfor: forkert adgangskode, forkert port, eller at udbyderen afviser login.

## Send et dokument

1. Åbn dokumentet eller rapporten med `View`.
2. Klik på `Email`.
3. `To` udfyldes fra feltet `Email` på kunden, leverandøren eller medarbejderen. Hvis du vil sende til flere personer, skal du adskille adresserne med komma eller semikolon.
4. Kontrollér `Subject` og beskeden. Du kan ændre begge dele for netop denne e-mail.
5. Klik på `Send`.

Dokumentet vedhæftes som PDF. En forhåndsvisning af PDF-filen vises ved siden af beskeden, så du ser præcis, hvad modtageren får.

Beskeden sendes som formateret tekst. Linjeskift bevares, og simpel Markdown virker: `**bold**` sendes som fed skrift.

### Send supplerende filer med

Filer, der er vedhæftet posten, kan sendes med i samme e-mail. Vedhæft dem først på dokumentets visningsskærm: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/). E-mailskærmen viser derefter hver fil med et afkrydsningsfelt ved siden af PDF-filen. Sæt flueben ved dem, der skal med.

::: example
Du sender et salgstilbud på en belysningsinstallation med e-mail. Tegningen og kontraktvilkårene er vedhæftet tilbuddet, så du sætter flueben ved begge, og kunden får tre filer: tilbuddet, tegningen og vilkårene.
:::

## Skabeloner

For at du ikke skal skrive den samme besked hver gang, kan du angive et standardemne og en standardbesked for hver type dokument.

Gå til `Settings` → `Email Settings` → `Email Templates`. Der er en skabelon til salgstilbud, salgsordrer og salgsfakturaer, kreditnotaer, følgesedler, kontoudtog til kunder, indkøbstilbud, indkøbsordrer og købsfakturaer, debetnotaer (i Manager: »Bogføring - notater«), indbetalinger (i Manager: »Kvitteringer«), betalinger og lønsedler. Hver skabelon vises på listen, når dens fane er slået til.

Hver skabelon har et `Subject` og en `Message body`. Du kan stadig ændre begge dele i den enkelte e-mail, før du sender den.

Én pladsholder erstattes, når e-mailen oprettes: `{{reference}}`, dokumentets referencenummer. Skriv den præcis sådan, uden mellemrum inden for klammerne. Den virker både i emnet og i beskeden.

::: example En skabelon til salgsfakturaer
**Emne:** Faktura {{reference}} fra Northwind Traders

**Besked:**
Kære kunde

Vedhæftet finder du din faktura. Betalingsoplysningerne står nederst på fakturaen.

Tak for handlen.
:::

Der findes ingen pladsholdere for kundens navn eller beløbet. Hold formuleringen generel, eller tilføj navnet i hånden, før du sender.

Alt, hvad der ikke har en skabelon, for eksempel en regnskabsrapport, starter med sin titel som emne og en tom besked.

## Loggen over sendte e-mails

Hver sendt besked registreres. Åbn `Emails` øverst til højre i virksomheden for at se, hvad der blev sendt, til hvem og hvornår. Hvis flere brugere sender e-mail, kan du filtrere listen efter bruger med en rulleliste. `View` viser beskeden, som den blev sendt. Sendte e-mails kan ikke redigeres.

Loggen viser, at Manager har afleveret beskeden til mailserveren. Den fortæller ikke, om modtageren har åbnet den.

## Send mange på én gang

Der er ingen knap til at sende alle fakturaer med e-mail på én gang. Hvis du vil sende kontoudtog til alle kunder, skal du åbne hvert kontoudtog og sende det. Til udskrivning af mange dokumenter viser `Batch View` mange dokumenter på én side: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

## Hvis e-mails ikke kommer frem

| Symptom | Kontrollér |
|---|---|
| Testen mislykkes med en loginfejl | Brugernavn, adgangskode, app-adgangskode |
| Testen mislykkes med en forbindelsesfejl | Servernavn og port. Dit netværk eller din internetudbyder blokerer måske porten: prøv 587 |
| Sendt, men kunderne modtager den ikke | Deres spammappe. Den bedste levering får du ved at sende fra en adresse på dit eget domæne via din egen udbyder |
| Ingen `Email`-knap | E-mailindstillingerne er ikke gemt endnu |
