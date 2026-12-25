---
title: "E-post"
description: "Send fakturaer, kontoutdrag og lønnsslipper rett fra Manager. Slik setter du opp e-postserveren og skriver maler."
sourceHash: "ade6c2793dca"
---
Når e-post er satt opp, vises knappen `Email` på dokumenter og rapporter. Et klikk på den åpner en melding med dokumentet vedlagt som PDF, klar til å sendes.

## Oppsett

Gå til `Settings` → `Email Settings` → `SMTP server`.

Velg en `Protocol`:

### SMTP

Bruk serveren for utgående e-post hos din egen e-postleverandør. Meldingene kommer fra din egen adresse.

| Felt | Hva du skriver inn |
|---|---|
| Server | Leverandørens server for utgående e-post, for eksempel `smtp.gmail.com` |
| `Port` | 465, 587 eller 25, slik leverandøren din oppgir |
| `Username` | Vanligvis hele e-postadressen din |
| `Password` | E-postpassordet ditt, eller et app-passord |
| `Email address` | Bare hvis brukernavnet ditt ikke er en e-postadresse |

Hjelpesidene til e-postleverandøren din viser disse under «SMTP-innstillinger».

Alternativer:

- `Send a copy of every email to this address`: gir deg en kopi i din egen postkasse.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: bare for din egen e-postserver med et selvsignert sertifikat. La den stå uten avkrysning for Gmail, Outlook og andre leverandører.

Leverandøren din kan begrense hvor mange meldinger du kan sende per dag. Hvis du sender mye, eller vil holde fakturaer atskilt fra den private e-posten din, bør du bruke en egen postkasse eller en videresendingstjeneste for e-post til Manager.

::: warning Gmail, Yahoo, Outlook og totrinnspålogging
Leverandører som bruker totrinnsbekreftelse, godtar ikke det vanlige passordet ditt her. Opprett et **app-passord** i sikkerhetsinnstillingene for e-postkontoen din, og bruk det.
:::

### HTTP

Sender gjennom en videresendingstjeneste over nettet i stedet for din egen e-postserver. Skriv inn adressen til tjenesten og en `Reply-to`-adresse, slik at svarene når deg. Manager driver en gratis, offentlig tjeneste på `email.manager.io`. Nyttig når nettverket ditt blokkerer SMTP, eller når du ikke vil sette opp en postkasse.

### Test oppsettet

Bruk `Test email settings` før du klikker på `Update`. Hvis testen mislykkes, sier meldingen som regel hvorfor: feil passord, feil port, eller at leverandøren avviser påloggingen.

## Send et dokument

1. Åpne dokumentet eller rapporten med `View`.
2. Klikk på `Email`.
3. `To` fylles ut fra feltet `Email` hos kunden, leverandøren eller den ansatte. Skal du sende til flere, skiller du adressene med komma eller semikolon.
4. Kontroller `Subject` og meldingen. Du kan endre begge for akkurat denne e-posten.
5. Klikk på `Send`.

Dokumentet legges ved som PDF. En forhåndsvisning av PDF-en vises ved siden av meldingen, slik at du ser nøyaktig hva mottakeren får.

Meldingen sendes som formatert tekst. Linjeskift beholdes, og enkel Markdown virker: `**bold**` sendes som fet skrift.

### Send med underlagsfiler

Filer som er lagt ved posten, kan sendes i samme e-post. Legg dem ved først, på visningsskjermen til dokumentet: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/). E-postskjermen viser da hver fil med en avkrysningsboks, ved siden av PDF-en. Kryss av for dem som skal med.

::: example
Du sender et pristilbud på en lysinstallasjon på e-post. Tegningen og kontraktsvilkårene er lagt ved tilbudet, så du krysser av for begge, og kunden får tre filer: tilbudet, tegningen og vilkårene.
:::

## Maler

For at du skal slippe å skrive den samme meldingen hver gang, kan du angi et standardemne og en standardmelding for hver dokumenttype.

Gå til `Settings` → `Email Settings` → `Email Templates`. Det finnes en mal for pristilbud, salgsordrer og salgsfakturaer, kreditnotaer, pakksedler, kontoutdrag for kunder, innkjøpstilbud, innkjøpsordrer og kjøpsfakturaer, debetnotaer, innbetalinger (i Manager kalt «Kvitteringer»), betalinger og lønnsslipper. Hver av dem vises når fanen er slått på.

Hver mal har et `Subject` og en `Message body`. Du kan fortsatt endre begge på hver e-post før du sender den.

Én plassholder erstattes når e-posten opprettes: `{{reference}}`, dokumentets referansenummer. Skriv den nøyaktig slik, uten mellomrom innenfor klammeparentesene. Den virker i emnet og i meldingen.

::: example En mal for salgsfakturaer
**Emne:** Faktura {{reference}} fra Northwind Traders

**Melding:**
Kjære kunde

Fakturaen din ligger vedlagt. Betalingsopplysningene står nederst på fakturaen.

Takk for handelen.
:::

Det finnes ingen plassholdere for kundens navn eller beløpet. Hold ordlyden generell, eller legg til navnet for hånd før du sender.

Alt som ikke har en mal, for eksempel en regnskapsrapport, starter med tittelen som emne og en tom melding.

## Loggen over sendt e-post

Hver melding som sendes, blir registrert. Åpne `Emails` øverst til høyre i bedriften for å se hva som ble sendt, til hvem og når. Hvis flere brukere sender e-post, kan du filtrere listen etter bruker med en nedtrekksliste. `View` viser meldingen slik den ble sendt. Sendte e-poster kan ikke redigeres.

Loggen viser at Manager leverte meldingen til e-postserveren. Den forteller ikke om mottakeren har åpnet den.

## Sende mange på én gang

Det finnes ingen knapp for å sende alle fakturaer på e-post samtidig. For å sende kontoutdrag til alle kunder åpner du hvert kontoutdrag og sender det. Skal du skrive ut mange, viser `Batch View` mange dokumenter på én side: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

## Hvis e-postene ikke kommer fram

| Symptom | Kontroller |
|---|---|
| Testen mislykkes med en påloggingsfeil | Brukernavn, passord, app-passord |
| Testen mislykkes med en tilkoblingsfeil | Servernavn og port. Nettverket eller internettleverandøren din kan blokkere porten: prøv 587 |
| Sendt, men kundene mottar den ikke | Søppelpostmappen deres. Du får best levering ved å sende fra en adresse på ditt eget domene gjennom din egen leverandør |
| Ingen `Email`-knapp | E-postinnstillingene er ikke lagret ennå |
