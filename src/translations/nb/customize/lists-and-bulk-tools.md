---
title: "Lister og masseverktøy"
description: "Velg kolonner, angi standardverdier for nye poster, eksporter til et regneark, og opprett, endre eller slett mange poster på én gang."
sourceHash: "38eaa623057d"
---
Fire små knapper nederst til høyre i hver liste gjør mye arbeid: `Edit columns`, `Form Defaults`, `Batch Operations` og `Copy to clipboard`.

## Rediger kolonner

Hver liste kan vise mange flere kolonner enn den gjør til å begynne med.

1. Klikk på `Edit columns`.
2. Kryss av for kolonnene som skal vises. Dra for å endre rekkefølgen.
3. Klikk på `Update`.

Egendefinerte felt tilbys som kolonner. Det gjør også kolonnen `Timestamp`, som viser når hver post sist ble endret.

Valget lagres for den fanen.

## Søk

Boksen `Search` skjuler rader som ikke inneholder det du skriver. Den leter i teksten i alle kolonner som vises: navn, referanser, beskrivelser, beløp. En linje under listen forteller hvor mange rader som er skjult, med en lenke for å nullstille søket.

Slik treffer søket:

- Skriv flere ord for å snevre inn resultatet. En rad må inneholde alle ordene, i vilkårlig rekkefølge: Både «bob ware» og «ware bob» finner «Bob's Hardware».
- Deler av ord gir treff, og store og små bokstaver spiller ingen rolle.
- Tall og datoer sammenlignes som tekst. «55» finner faktura 55, og også en saldo på 1,550.00.
- Anførselstegn har ingen spesiell betydning. Utelat dem.
- Det søkes i hele listen, ikke bare på siden du står på.
- Det søkes bare i kolonner som vises. Vil du søke etter noe annet, legger du først til kolonnen med `Edit columns`.
- Kolonnesummene nederst endres til summen av radene som ble funnet.

::: example
En kunde spør om noe de kjøpte tidlig i 2015. Søk etter navnet deres og «2015» sammen i `Sales Invoices` for å se bare de fakturaene.
:::

## Sortering

Klikk på en kolonneoverskrift for å sortere listen etter den kolonnen. Klikk på den en gang til for å snu rekkefølgen.

Sortering og søk virker sammen: Sorter først og søk etterpå, eller omvendt, og begge deler gjelder fortsatt. `Copy to clipboard` og masseoperasjonene bruker listen slik du har snevret den inn.

## Bla gjennom poster

Når du åpner en post med `View` fra en liste, tar pilene øverst til høyre på visningsskjermen deg til den første, forrige, neste og siste posten i listen, uten at du må gå tilbake til den. Mellom pilene ser du hvor du er, for eksempel 5 / 51.

Pilene følger listen slik den var da du forlot den, medregnet søket og sorteringen din. Søk etter en kunde i `Sales Invoices`, åpne den første fakturaen, og bla gjennom bare denne kundens fakturaer.

For mer presise filtre kan du bruke en [avansert spørring](/reports/custom-reports/).

## Skjema Standarder

`Form Defaults` bestemmer hva en ny post i den fanen starter med. Klikk på knappen, fyll ut skjemaet slik en ny post skal se ut, og klikk på `Update`. `Reset` fjerner standardverdiene.

De nyttigste standardverdiene:

| Fane | Standardverdi |
|---|---|
| `Sales Invoices` | Kryss av for `Automatic reference`; den vanlige betalingsfristen din i `Due date`; en bunntekst med betalingsopplysninger; `Also acts as delivery note` hvis du ikke bruker pakksedler |
| `Purchase Invoices` | `Also acts as goods receipt` hvis du ikke bruker varemottak |
| `Sales Quotes` | `Automatic reference`; antall dager i `Valid for` |
| `Receipts`, `Payments` | Hovedbankkontoen din |
| Alle dokumenter | Et `Custom theme`; verdier for egendefinerte felt |

Standardverdier påvirker bare nye poster. Vil du endre eksisterende poster, bruker du `Batch Update`.

Verdt å vite:

- `Form Defaults` finnes på lister over poster så vel som på dokumenter: `Customers`, `Suppliers`, `Inventory Items` og så videre.
- En dato kan ikke være en standardverdi. Nye poster starter med dagens dato.
- `Clone` og `Copy to` tar med seg innholdet i det opprinnelige dokumentet, og det kommer da i stedet for standardverdiene.

### Referansenumre

Feltet `Reference` på et dokument tar imot hvilken som helst tekst: ditt eget nummer, et sjekknummer, leverandørens fakturanummer. Kryss i stedet av for `Automatic reference`, så fyller Manager inn nummeret når du klikker på `Create`.

Det automatiske nummeret er én høyere enn det høyeste nummeret som allerede er brukt på den typen dokument. For å finne det høyeste ser Manager bare på sifrene i hver eksisterende referanse og overser bokstaver og skilletegn.

::: warning Prefikser og automatiske numre passer ikke sammen
Hvis den siste fakturaen din ble skrevet inn som «INV2018-45», leser Manager den som 201845, og det neste automatiske nummeret blir 201846. Bruk rene tall på alle typer dokumenter som du nummererer automatisk.
:::

Hver type dokument har sin egen nummerserie. Du kan nummerere salgsfakturaer automatisk og likevel skrive inn leverandørenes egne numre på kjøpsfakturaer (i Manager kalt «Transport fakturaer»).

Vil du starte en nummerserie på et bestemt nummer, skriver du det nummeret på det første dokumentet og krysser av for `Automatic reference` fra og med det andre.

## Kopier til utklippstavle

`Copy to clipboard` kopierer listen slik den vises, med kolonnene, søket og sorteringen din, slik at du kan lime den inn i et regneark. Det er slik du eksporterer fra Manager. Det virker på alle lister og alle rapporter.

## Batchoperasjoner

Nedtrekkslisten `Batch Operations` tilbyr:

| Operasjon | Gjør |
|---|---|
| `Batch Create` | Oppretter mange poster fra rader i et regneark |
| `Batch Update` | Endrer mange eksisterende poster fra rader i et regneark |
| `Batch Recode` | Endrer ett felt til samme verdi på mange poster. Skal du flytte linjer i innbetalinger (i Manager kalt «Kvitteringer») og betalinger til en annen konto, se `Find & recode` i [Innbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Batch Delete` | Sletter postene du krysser av for |
| `Batch View` | Viser mange dokumenter på én side, for utskrift |

::: warning Ta sikkerhetskopi først
Masseoperasjoner endrer mye på én gang, og de kan ikke angres med ett grep. Ta en [sikkerhetskopi](/admin/backup/) før en stor masseoperasjon.
:::

### Masseopprettelse

Bruk den til å importere kunder, leverandører, lagervarer, åpningsfakturaer eller hva som helst annet du har i et regneark.

1. Velg `Batch Operations` → `Batch Create` i fanen.
2. Klikk på `Copy to clipboard`. Da kopieres **kolonneoverskriftene** Manager forventer.
3. Lim inn i et regneark. Du får én overskrift per felt.
4. Fyll ut én rad per post. La kolonner du ikke trenger, stå tomme.
5. Merk overskriftene og radene dine, kopier dem, og lim dem inn i boksen i Manager.
6. Klikk på `Next`. Manager viser hva det har forstått.
7. Kontroller det, og klikk deretter på `Batch Create`.

Tips:

- Der en kolonne viser til en annen post, for eksempel kunden på en faktura, kan du skrive **navnet eller koden** til posten.
- Usikker på hva en kolonne forventer? Opprett én post for hånd med alt fylt ut, åpne deretter `Batch Update` og kopier den ut. Den raden er mønsteret ditt.
- Behold overskriftsraden nøyaktig slik Manager ga deg den.
- Prøv med tre rader først.
- Datoer og tall skal ha formatet som er angitt under `Settings` → `Date & Number Format`.

### Oppdatering av batch

Den samme rundturen, men med utgangspunkt i eksisterende data.

1. Velg `Batch Update`. Snevre først inn listen med `Search` eller en avansert spørring hvis du bare vil ha med noen poster.
2. `Copy to clipboard` kopierer postene med alle feltene sine, medregnet en nøkkelkolonne som identifiserer hver post.
3. Lim inn i et regneark og endre det du trenger. **Ikke endre eller slett nøkkelkolonnen**, og behold alle de andre kolonnene, også dem du ikke endrer. Du kan slette radene du ikke vil endre.
4. Kopier alt tilbake, `Next`, se over, `Batch Update`.

Typiske bruksområder: nye salgspriser for alle varer; en kontrollkonto for mange kunder; å krysse av for `Also acts as delivery note` på alle tidligere fakturaer.

`Batch Update` kan ikke legge til poster, fordi en ny rad ikke har noen nøkkel. Bruk `Batch Create` til det.

### Masse-omkoding

Setter ett felt til én verdi på alle postene du velger. Typisk bruk: å flytte transaksjoner fra én konto til en annen når du slår sammen to kontoer.

### Slett i batch

Kryss av for postene og bekreft. Poster som er beskyttet av [låsedatoen](/accountants/lock-date/), og poster som andre poster er avhengige av, kan ikke slettes.

Typiske bruksområder: å fjerne en kontoutskrift fra banken som ble importert to ganger eller til feil konto, og å rydde bort eksempelposter. Bruk `Search` først, slik at bare radene du har tenkt å slette, står i listen.

### Batchvisning

Viser de valgte dokumentene etter hverandre på én enkelt side. Skriv ut siden for å skrive ut alle sammen: en måneds fakturaer, lønnsslippene fra en lønnskjøring, dagens pakksedler. Vil du ha alt i én PDF, skriver du ut og velger skriveren «Lagre som PDF» på datamaskinen din.

::: example
En kunde har sluttet å betale. Søk etter navnet deres i `Sales Invoices`, velg `Batch View`, kryss av for de forfalte fakturaene, og skriv ut ett sett kopier som du sender sammen med purringen.
:::

## Klone og Kopier til

På visningsskjermen til et dokument:

- `Clone` starter et nytt dokument av samme type med samme innhold.
- `Copy to` starter et dokument av en annen type ut fra det: tilbud til ordre, ordre til faktura, faktura til kreditnota, faktura til innbetaling, et hvilket som helst dokument til en gjentakende transaksjon.

Ingen av dem lagrer noe før du klikker på `Create`, så du kan endre det nye dokumentet først.

En klone kopierer alt unntatt referansen. Referansen starter tom, eller som `Automatic reference` hvis det er standardverdien i skjemaet ditt, så en klone gjentar aldri nummeret til originalen. Kontroller datoen før du lagrer.

`Copy to` viser bare dokumenttyper der fanen er slått på. Når varer kopieres fra et salgsdokument til et kjøpsdokument, eller omvendt, bør du kontrollere prisene og kontoene på det nye dokumentet.

Rapporter har også `Clone`. Den kopierer innstillingene til rapporten, ikke tallene: Klon rapporten for forrige periode og endre datoene.

## Regnestykker i tallfelt

Tallfelt i skjemaer, som `Qty`, `Unit price` og `Amount`, godtar et regnestykke i stedet for et tall. Skriv `3*12.5`, `1200/12` eller `(40+25)*2`, så bruker Manager resultatet. Bruk `+`, `-`, `*`, `/` og parenteser, og ikke noe likhetstegn.

Summene i skjemaet oppdateres mens du skriver. Hvis regnestykket ikke er fullstendig eller ikke er gyldig, markeres feltet som feil til du retter det. Bare resultatet lagres: Når du redigerer posten senere, ser du tallet, ikke regnestykket.

## Vedlegg

På visningsskjermen til et dokument, og til poster som kunder, leverandører og lagervarer, kan du legge ved filer: en skannet regning, en signert kontrakt, et bilde av en kvittering.

- Vil du legge til et vedlegg, klikker du på `New Attachment` nederst på visningsskjermen og velger filen, eller du drar filen til det området.
- Klikk på navnet til et vedlegg for å åpne det. Om du fjerner det fra posten, berøres ikke originalfilen på datamaskinen din.
- `Attachments` øverst til høyre i bedriften viser alle vedlagte filer sammen med posten de hører til. Bruk `Edit` der for å gi en fil nytt navn.
- Når du sender et dokument på [e-post](/customize/email/), kan du sende vedleggene sammen med det.

Vedlagte filer lagres atskilt fra resten av dataene i bedriften. Kryss av for `Attachments` når du tar en [sikkerhetskopi](/admin/backup/), ellers blir de ikke med.

## Mapper

Noen filer hører ikke til én bestemt transaksjon: årets skattemelding, en leiekontrakt, en forsikringspolise. En mappe er et sted å legge dem ved.

Slå på fanen `Folders` med `Customize`, klikk på `New Folder` og gi den en `Description`, for eksempel «Skattedokumenter 2025». Åpne deretter mappen med `View` og legg ved filer som på enhver annen post.

En mappe har ingen virkning på regnskapet ditt. Vil du registrere mer om hver mappe, legger du til et [egendefinert felt](/customize/custom-fields/) som er plassert på mapper, og viser det som en kolonne.
