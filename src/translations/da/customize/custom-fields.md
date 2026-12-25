---
title: "Brugerdefinerede felter"
description: "Tilføj dine egne felter til formularerne: et indkøbsordrenummer på fakturaer, et CVR- eller momsnummer på kunder, et serienummer på varelinjer."
sourceHash: "5227818c96b7"
---
Managers formularer indeholder de felter, som alle virksomheder har brug for. Med brugerdefinerede felter kan du tilføje dem, som kun din virksomhed har brug for.

Eksempler:

- Et »Ordrenummer« på salgsfakturaer
- Et »Momsnummer« på kunder og leverandører
- En rulleliste »Sælger« på salgsfakturaer, så du kan opgøre salget pr. sælger
- Et »Serienummer« på hver linje i en faktura
- En dato for »Garantiudløb« på anlægsaktiver
- Et produktbillede på lagervarer

## Opret et brugerdefineret felt

Gå til `Settings` → `Custom Fields`. Felterne er ordnet efter type:

| Type | Indeholder | Eksempel |
|---|---|---|
| `Text Custom Fields` | En enkelt linje, et afsnit eller et valg fra en rulleliste | Ordrenummer, noter, sælger |
| `Number Custom Fields` | Et tal | Vægt, timer |
| `Date Custom Fields` | En dato | Garantiudløb |
| `Checkbox Custom Fields` | Ja eller nej | »Underskrevet kontrakt modtaget« |
| `Multiple Value Custom Fields` | Flere valg fra en liste | Mærkater |
| `Image Custom Fields` | Et billede | Produktbillede, underskrift |

Åbn den type, du vil bruge, og klik på `New Custom Field`.

| Indstilling | Hvad den gør |
|---|---|
| `Name` | Feltets ledetekst i formularen |
| `Placement` | Hvilke formularer feltet vises i. Ét felt kan placeres i flere: et felt »Momsnummer« på både kunder og leverandører |
| `Position` | Et tal. Felter med lavere tal kommer først |
| `Description` | Hjælpetekst, der vises under feltet |
| `Show custom field on printed documents` | Udskriver feltet på dokumentet |
| `Show at the top of printed documents` | Udskriver det nær toppen i stedet for i bunden |
| `Exclude from copying or cloning` | Værdien følger ikke med, når et dokument kopieres eller kopieres til en anden type |
| `Inactive` | Skjuler feltet, uden at de værdier, der allerede er indtastet, går tabt |

For tekstfelter kan du desuden vælge typen (enkelt linje, afsnit, rulleliste) og, for en rulleliste, valgmulighederne, én pr. linje.

## Hvor felter kan placeres

På virksomhedsoplysningerne; på bankkonti, kunder, leverandører, medarbejdere, lagervarer, ikke lagerførte varer, anlægsaktiver og immaterielle aktiver, kapitalkonti og særlige konti, momskoder og mapper; og på næsten alle typer dokumenter.

På salgstilbud, ordrer, fakturaer, kreditnotaer, følgesedler (i Manager: »Leveringsbemærkninger«), debetnotaer (i Manager: »Bogføring - notater«), varemodtagelser (i Manager: »Modtagelses kvitteringer«) og lageroverførsler kan du placere et felt enten på dokumentet som helhed eller på **hver linje**.

## Hvad du kan bruge et brugerdefineret felt til

| Anvendelse | Hvordan |
|---|---|
| Vise det som en kolonne i en liste | `Edit columns` på fanen |
| Søge efter det | Feltet `Search` søger også i det |
| Filtrere og summere efter det | En [avanceret forespørgsel](/reports/custom-reports/) |
| Udskrive det på dokumenter | `Show custom field on printed documents`, eller indsæt det i en [sidefod eller et tema](/customize/themes-and-footers/) |
| Give det en standardværdi | `Form Defaults` på fanen |
| Opgøre salget efter det | `Reports` → `Sales Invoice Totals by Custom Field` |
| Udfylde det for mange poster på én gang | `Batch Update`: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/) |

## Brugerdefinerede felter på kunder følger med til deres dokumenter

Et felt på kunden, for eksempel kundens momsnummer, kan udskrives på kundens fakturaer via en sidefod eller et tema, så du kun skal indtaste det én gang.

## Talfelter på linjer

Et brugerdefineret talfelt, der er placeret på linjer, viser en sum nederst i kolonnen på det udskrevne dokument. Sæt flueben i `Hide total amount` på feltet, hvis en sum ikke giver mening, som for et felt »Bredde«.

## Brugerdefineret felt, projekt, afdeling eller konto?

| Du vil | Brug |
|---|---|
| Registrere ekstra oplysninger og måske filtrere efter dem | Et brugerdefineret felt |
| Se overskuddet på en opgave | Et [projekt](/accountants/divisions-and-projects/) |
| Se en resultatopgørelse og en balance for en filial | En [afdeling](/accountants/divisions-and-projects/) |
| Se en sum i regnskabet | En konto |

## Ældre virksomheder

Virksomheder, der blev oprettet for længe siden, kan have deres felter under `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nye felter bør oprettes under `Custom Fields`.
