---
title: "Egendefinerte felt"
description: "Legg til dine egne felt i skjemaene: et bestillingsnummer på fakturaer, en skatte-ID på kunder, et serienummer på linjer."
sourceHash: "5227818c96b7"
---
Skjemaene i Manager har de feltene alle bedrifter trenger. Med egendefinerte felt kan du legge til dem som bare din bedrift trenger.

Eksempler:

- Et «Bestillingsnummer» på salgsfakturaer
- En «Skatte-ID» på kunder og leverandører
- En nedtrekksliste «Selger» på salgsfakturaer, slik at du kan rapportere salg per person
- Et «Serienummer» på hver linje i en faktura
- En dato for «Garantiutløp» på anleggsmidler
- Et produktbilde på lagervarer

## Opprett et egendefinert felt

Gå til `Settings` → `Custom Fields`. Feltene er ordnet etter type:

| Type | Inneholder | Eksempel |
|---|---|---|
| `Text Custom Fields` | Én linje, et avsnitt eller et valg fra en nedtrekksliste | Bestillingsnummer, notater, selger |
| `Number Custom Fields` | Et tall | Vekt, timer |
| `Date Custom Fields` | En dato | Garantiutløp |
| `Checkbox Custom Fields` | Ja eller nei | «Signert kontrakt mottatt» |
| `Multiple Value Custom Fields` | Flere valg fra en liste | Etiketter |
| `Image Custom Fields` | Et bilde | Produktbilde, signatur |

Åpne typen du vil ha, og klikk på `New Custom Field`.

| Innstilling | Hva den gjør |
|---|---|
| `Name` | Ledeteksten i skjemaet |
| `Placement` | Hvilke skjemaer feltet vises i. Ett felt kan plasseres i flere: et felt «Skatte-ID» på både kunder og leverandører |
| `Position` | Et tall. Felt med lavere tall kommer først |
| `Description` | Hjelpetekst som vises under feltet |
| `Show custom field on printed documents` | Skriver ut feltet på dokumentet |
| `Show at the top of printed documents` | Skriver det ut nær toppen i stedet for nederst |
| `Exclude from copying or cloning` | Verdien følger ikke med når et dokument klones eller kopieres til en annen type |
| `Inactive` | Skjuler feltet uten at verdiene som allerede er lagt inn, går tapt |

For tekstfelt kan du også velge type (én linje, avsnitt, nedtrekksliste) og, for en nedtrekksliste, alternativene, ett per linje.

## Hvor felt kan plasseres

På opplysningene om bedriften; på bankkontoer, kunder, leverandører, ansatte, lagervarer, ikke-lagerførte varer, anleggsmidler og immaterielle eiendeler, kapitalkontoer og spesielle kontoer, skattekoder og mapper; og på nesten alle typer dokumenter.

For pristilbud, ordrer, fakturaer, kreditnotaer, pakksedler, debetnotaer, varemottak og lageroverføringer kan du plassere et felt enten på dokumentet som helhet eller på **hver linje**.

## Hva du kan gjøre med et egendefinert felt

| Bruk | Hvordan |
|---|---|
| Vise det som en kolonne i en liste | `Edit columns` i fanen |
| Søke etter det | Boksen `Search` leter i det |
| Filtrere og summere etter det | En [avansert spørring](/reports/custom-reports/) |
| Skrive det ut på dokumenter | `Show custom field on printed documents`, eller sett det inn i en [bunntekst eller et tema](/customize/themes-and-footers/) |
| Gi det en standardverdi | `Form Defaults` i fanen |
| Rapportere salg etter det | `Reports` → `Sales Invoice Totals by Custom Field` |
| Fylle det ut for mange poster på én gang | `Batch Update`: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/) |

## Egendefinerte felt på kunder følger med til dokumentene deres

Et felt på kunden, for eksempel skatte-ID-en, kan skrives ut på kundens fakturaer gjennom en bunntekst eller et tema, slik at du bare legger det inn én gang.

## Tallfelt på linjer

Et egendefinert tallfelt som er plassert på linjer, viser en sum nederst i kolonnen på det utskrevne dokumentet. Kryss av for `Hide total amount` på feltet hvis en sum ikke gir mening, som for et felt «Bredde».

## Egendefinert felt, prosjekt, avdeling eller konto?

| Du vil | Bruk |
|---|---|
| Registrere ekstra opplysninger, og kanskje filtrere etter dem | Et egendefinert felt |
| Se fortjenesten på et oppdrag | Et [prosjekt](/accountants/divisions-and-projects/) |
| Se resultatregnskap og balanse for en filial | En [avdeling](/accountants/divisions-and-projects/) |
| Se en sum i regnskapsoppstillingene | En konto |

## Eldre bedrifter

Bedrifter som ble opprettet for lenge siden, kan ha feltene sine under `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nye felt bør opprettes under `Custom Fields`.
