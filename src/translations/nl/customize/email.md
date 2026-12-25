---
title: "E-mail"
description: "Verstuur facturen, rekeningoverzichten en loonstroken rechtstreeks vanuit Manager. De mailserver instellen en sjablonen schrijven."
sourceHash: "ade6c2793dca"
---
Zodra e-mail is ingesteld, verschijnt op documenten en rapporten de knop `Email`. Als je erop klikt, opent een bericht met het document als pdf-bijlage, klaar om te versturen.

## Instellen

Ga naar `Settings` → `Email Settings` → `SMTP server`.

Kies een `Protocol`:

### SMTP

Gebruik de server voor uitgaande mail van je eigen e-mailprovider. De berichten komen van je eigen adres.

| Veld | Wat je invult |
|---|---|
| Server | De server voor uitgaande mail van je provider, bijvoorbeeld `smtp.gmail.com` |
| `Port` | 465, 587 of 25, zoals je provider opgeeft |
| `Username` | Meestal je volledige e-mailadres |
| `Password` | Het wachtwoord van je e-mail, of een app-wachtwoord |
| `Email address` | Alleen als je gebruikersnaam geen e-mailadres is |

Op de helppagina's van je e-mailprovider vind je deze gegevens onder “SMTP-instellingen”.

Opties:

- `Send a copy of every email to this address`: zo heb je een kopie in je eigen mailbox.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: alleen voor je eigen mailserver met een zelfondertekend certificaat. Laat dit uitgevinkt bij Gmail, Outlook en andere providers.

Je provider kan het aantal berichten dat je per dag mag versturen beperken. Verstuur je veel, of wil je facturen gescheiden houden van je persoonlijke mail, gebruik dan voor Manager een aparte mailbox of een relaydienst voor e-mail.

::: warning Gmail, Yahoo, Outlook en inloggen in twee stappen
Providers die verificatie in twee stappen gebruiken, accepteren hier je gewone wachtwoord niet. Maak in de beveiligingsinstellingen van je e-mailaccount een **app-wachtwoord** aan en gebruik dat.
:::

### HTTP

Verstuurt via een relaydienst op het web in plaats van via je eigen mailserver. Vul het adres van de dienst in, en bij `Reply-to` een adres waarop antwoorden jou bereiken. Manager biedt een gratis openbare dienst aan op `email.manager.io`. Handig als je netwerk SMTP blokkeert, of als je geen mailbox wilt instellen.

### Testen

Gebruik `Test email settings` voordat je op `Update` klikt. Als de test mislukt, staat in de melding meestal waarom: verkeerd wachtwoord, verkeerde poort, of de provider weigert de aanmelding.

## Een document versturen

1. Open het document of rapport met `View`.
2. Klik op `Email`.
3. `To` wordt ingevuld vanuit het veld `Email` van de klant, leverancier of werknemer. Wil je naar meerdere personen versturen, scheid de adressen dan met komma's of puntkomma's.
4. Controleer het `Subject` en het bericht. Je kunt beide voor deze ene e-mail aanpassen.
5. Klik op `Send`.

Het document wordt als pdf bijgevoegd. Naast het bericht zie je een voorbeeld van de pdf, zodat je precies ziet wat de ontvanger krijgt.

Het bericht wordt als opgemaakte tekst verstuurd. Regeleinden blijven behouden en eenvoudige Markdown werkt: `**bold**` wordt vet verstuurd.

### Ondersteunende bestanden meesturen

Bestanden die aan het record zijn gekoppeld, kunnen met dezelfde e-mail mee. Voeg ze eerst toe, op het weergavescherm van het document: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/). Het e-mailscherm toont dan naast de pdf elk bestand met een selectievakje. Vink aan wat je wilt meesturen.

::: example
Je mailt een verkoopofferte voor een verlichtingsinstallatie. De tekening en de contractvoorwaarden zijn als bijlage aan de offerte gekoppeld. Je vinkt ze beide aan en de klant krijgt drie bestanden: de offerte, de tekening en de voorwaarden.
:::

## Sjablonen

Om niet elke keer hetzelfde bericht te hoeven typen, stel je voor elke soort document een standaardonderwerp en een standaardbericht in.

Ga naar `Settings` → `Email Settings` → `Email Templates`. Er is een sjabloon voor verkoopoffertes, verkooporders en verkoopfacturen, creditnota's, pakbonnen, rekeningoverzichten van klanten, inkoopoffertes, inkooporders en inkoopfacturen, debetnota's, ontvangsten, betalingen en loonstroken. Elk sjabloon staat in de lijst zodra het bijbehorende tabblad is ingeschakeld.

Elk sjabloon heeft een `Subject` en een `Message body`. Je kunt beide bij elke e-mail nog aanpassen voordat je die verstuurt.

Eén plaatsaanduiding wordt vervangen wanneer de e-mail wordt aangemaakt: `{{reference}}`, het referentienummer van het document. Typ het precies zo, zonder spaties binnen de accolades. Het werkt in het onderwerp en in het bericht.

::: example Een sjabloon voor verkoopfacturen
**Onderwerp:** Factuur {{reference}} van Northwind Traders

**Bericht:**
Beste klant,

In de bijlage vind je je factuur. De betaalgegevens staan onderaan de factuur.

Bedankt voor het vertrouwen.
:::

Er zijn geen plaatsaanduidingen voor de naam van de klant of het bedrag. Houd de tekst algemeen, of voeg de naam met de hand toe voordat je verstuurt.

Alles zonder sjabloon, zoals een financieel rapport, begint met de titel als onderwerp en een leeg bericht.

## Het logboek van verzonden e-mail

Elk verzonden bericht wordt vastgelegd. Open `Emails` rechtsboven in het bedrijf om te zien wat er is verstuurd, aan wie en wanneer. Als meerdere gebruikers e-mail versturen, kun je de lijst met een keuzelijst per gebruiker filteren. `View` toont het bericht zoals het is verstuurd. Verzonden e-mails kun je niet bewerken.

Het logboek laat zien dat Manager het bericht aan de mailserver heeft overgedragen. Het zegt niet of de ontvanger het heeft geopend.

## Veel e-mails tegelijk versturen

Er is geen knop om alle facturen in één keer te mailen. Om rekeningoverzichten naar alle klanten te sturen, open je elk overzicht en verstuur je het. Voor afdrukken in bulk toont `Batch View` veel documenten op één pagina: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

## Als e-mails niet aankomen

| Symptoom | Controleer |
|---|---|
| De test mislukt met een aanmeldfout | Gebruikersnaam, wachtwoord, app-wachtwoord |
| De test mislukt met een verbindingsfout | Servernaam en poort. Je netwerk of internetprovider blokkeert de poort misschien: probeer 587 |
| Verzonden, maar klanten ontvangen het niet | Hun spammap. Versturen vanaf een adres van je eigen domein via je eigen provider geeft de beste aflevering |
| Geen knop `Email` | De e-mailinstellingen zijn nog niet opgeslagen |
