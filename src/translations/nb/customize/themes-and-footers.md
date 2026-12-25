---
title: "Temaer og bunntekster"
description: "Endre hvordan fakturaer og andre dokumenter ser ut, og legg til tekst som bankopplysninger og vilkår nederst."
sourceHash: "6bffc3093548"
---
Tre ting styrer hvordan et utskrevet dokument ser ut:

| Hva | Styrer | Innsats |
|---|---|---|
| Opplysninger om bedriften | Navnet, adressen og logoen din øverst | Ett minutt |
| Bunntekster | Tekst nederst: betalingsopplysninger, vilkår, merknader | Noen minutter |
| Temaer | Hele oppsettet | Mer. Krever HTML, eller hjelp |

De fleste bedrifter trenger bare de to første.

## Opplysninger om bedriften

`Settings` → `Business Details`. Skriv inn navn og adresse, og legg til logoen din i `Image`. De vises på alle dokumenter.

## Bunntekster

En bunntekst er en tekstblokk som skrives ut nederst på et dokument. Typiske bunntekster:

- Bankkontoopplysninger for betaling
- Betalingsbetingelser og regler for forsinkelsesgebyr
- En takk til kunden
- Lovpålagt tekst som landet ditt krever på fakturaer

### Opprett en bunntekst

1. Gå til `Settings` → `Footers`.
2. Velg dokumenttype: salgsfakturaer, pristilbud, innkjøpsordrer, lønnsslipper og så videre. Hver type har sin egen liste.
3. Klikk på `New Footer`.
4. Skriv inn et `Name` til eget bruk, og fyll ut `Content`.

`Content` kan være ren tekst eller HTML. Skjemaet viser flettekoder du kan sette inn: plassholdere som erstattes med verdier fra dokumentet når det skrives ut.

Ren tekst beholder linjeskiftene sine. HTML gir deg kontroll over utseendet:

| Du vil ha | Innhold |
|---|---|
| Vilkår med liten, grå skrift | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| En tom rute til signatur | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Bruk en bunntekst til tekst som er lik på alle dokumenter, som bankopplysninger og vilkår. Bruk et [egendefinert felt](/customize/custom-fields/) til noe som endrer seg fra dokument til dokument. Legg formatert tekst i en bunntekst, ikke i en beskrivelse eller et egendefinert tekstfelt: De skrives ut slik de er skrevet inn, så HTML vises der som kode.

### Bruk en bunntekst

Velg den i feltet `Footers` på et dokument. Du kan velge flere: De skrives ut etter hverandre.


For å få en bunntekst på alle nye dokumenter av den typen angir du den i `Form Defaults` i fanen: Åpne `Sales Invoices`, klikk på `Form Defaults`, velg bunnteksten og klikk på `Update`.

### Bilder i bunntekster

Et bilde, for eksempel en signatur eller en QR-kode for betaling, må bygges inn i HTML-koden til bunnteksten som en Base64-kodet `<img>`-tagg.

## Titler

Alle dokumenttyper har avkrysningsboksen `Custom title`. Kryss av for den for å erstatte standardoverskriften: «Avgiftsfaktura» i stedet for «Faktura», «Proforma» for et tilbud.

## Temaer

Et tema erstatter standardoppsettet for dokumenter med ditt eget design.

### Skaff et ferdig tema

Åpne `Extensions` i topplinjen og se etter temautvidelsen. Den tilbyr design du kan installere uten å skrive noe. Se [Utvidelser](/customize/extensions/).

### Lag ditt eget

1. Gå til `Settings` → `Themes` og klikk på `New Theme`.
2. Gi det et `Name`.
3. Designet ligger i `Template`. Et nytt tema starter med et fungerende skjelett.

Et tema er en komplett HTML-side med egne stiler og eget skript. Når et dokument vises, laster siden inn dokumentets data og setter dem opp. Kommentarene i skjelettet beskriver dataene og foreslår at du gir skjelettet til en KI-assistent sammen med en beskrivelse av designet du ønsker. Det er en praktisk måte å få et tema på uten å lære HTML.

Temaer fra eldre versjoner, skrevet i malspråket Liquid (gjenkjennelige på tagger som `{{ business.name }}`), virker fortsatt, men nye temaer bør bruke det gjeldende formatet.

### Ta i bruk et tema

- På ett dokument: Kryss av for `Custom theme` og velg det.
- På alle nye dokumenter av en type: Angi det i `Form Defaults` i den fanen.

Et tema har ingen egen forhåndsvisning. Hold et dokument som bruker temaet, åpent i en annen nettleserfane, og last det inn på nytt etter hver endring.

## Hva som vises på dokumentet

Mye av det som står på et utskrevet dokument, styres av avkrysningsbokser på selve dokumentet, ikke av temaet:

| Avkrysningsboks | Virkning |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Viser disse kolonnene |
| `Show tax amount column` | Viser avgiften per linje |
| `Show item images` | Viser bildet av varen på hver linje |
| `Hide` → `Due date`, `Balance due` | Utelater dem |
| `Total amount in base currency` | Legger til en sum i din egen valuta på fakturaer i utenlandsk valuta |
| `Hide item name on printed documents` (på varen) | Skriver bare ut varekoden |

Angi dem du alltid vil ha, i `Form Defaults`.

Dato- og tallformater kommer fra `Settings` → `Date & Number Format`.
