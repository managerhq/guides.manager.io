---
title: "Lister og masseværktøjer"
description: "Vælg kolonner, angiv standardværdier for nye poster, eksportér til et regneark, og opret, ret eller slet mange poster på én gang."
sourceHash: "38eaa623057d"
---
Fire små knapper nederst til højre på hver liste udfører et stort arbejde: `Edit columns`, `Form Defaults`, `Batch Operations` og `Copy to clipboard`.

## Redigér kolonner

Hver liste kan vise mange flere kolonner, end den gør fra starten.

1. Klik på `Edit columns`.
2. Sæt flueben ved de kolonner, der skal vises. Træk i dem for at ændre rækkefølgen.
3. Klik på `Update`.

Brugerdefinerede felter tilbydes som kolonner. Det samme gælder kolonnen `Timestamp`, der viser, hvornår hver post sidst blev ændret.

Valget gemmes for den pågældende fane.

## Søgning

Feltet `Search` skjuler de rækker, der ikke indeholder det, du skriver. Det søger i teksten i alle viste kolonner: navne, referencer, beskrivelser, beløb. En linje under listen fortæller, hvor mange rækker der er skjult, med et link til at rydde søgningen.

Sådan matcher søgningen:

- Skriv flere ord for at indsnævre resultatet. En række skal indeholde dem alle, i vilkårlig rækkefølge: både »bob ware« og »ware bob« finder »Bob's Hardware«.
- Dele af ord matcher, og store og små bogstaver gør ingen forskel.
- Tal og datoer matches som tekst. »55« finder faktura 55, men også en saldo på 1,550.00.
- Anførselstegn har ingen særlig betydning. Udelad dem.
- Der søges i hele listen, ikke kun på den side, du står på.
- Der søges kun i de kolonner, der vises. Hvis du vil søge efter noget andet, skal du først tilføje kolonnen med `Edit columns`.
- Kolonnesummerne nederst ændres til summen af de fundne rækker.

::: example
En kunde spørger til noget, som kunden købte i begyndelsen af 2015. Søg under `Sales Invoices` efter kundens navn og »2015« på én gang for kun at se de fakturaer.
:::

## Sortering

Klik på en kolonneoverskrift for at sortere listen efter den kolonne. Klik igen for at vende rækkefølgen om.

Sortering og søgning virker sammen: sortér først og søg bagefter, eller omvendt, og begge dele forbliver i kraft. `Copy to clipboard` og batchoperationerne bruger listen, sådan som du har indsnævret den.

## Blad gennem posterne

Når du åbner en post med `View` fra en liste, fører pilene øverst til højre på visningsskærmen dig til den første, forrige, næste og sidste post på listen, uden at du skal tilbage til den. Mellem pilene kan du se, hvor du er, for eksempel 5 / 51.

Pilene følger listen, som den så ud, da du forlod den, med din søgning og sortering. Søg efter en kunde under `Sales Invoices`, åbn den første faktura, og blad kun gennem den kundes fakturaer.

Brug en [avanceret forespørgsel](/reports/custom-reports/), hvis du har brug for mere præcise filtre.

## Formular standarder

`Form Defaults` bestemmer, hvad en ny post på fanen starter med. Klik på knappen, udfyld formularen, sådan som en ny post skal se ud, og klik på `Update`. `Reset` fjerner standardværdierne.

De mest nyttige standardværdier:

| Fane | Standardværdi |
|---|---|
| `Sales Invoices` | Flueben i `Automatic reference`; dine sædvanlige betalingsbetingelser i `Due date`; en sidefod med betalingsoplysninger; `Also acts as delivery note`, hvis du ikke bruger følgesedler |
| `Purchase Invoices` | `Also acts as goods receipt`, hvis du ikke bruger varemodtagelser |
| `Sales Quotes` | `Automatic reference`; antal dage i `Valid for` |
| `Receipts`, `Payments` | Din primære bankkonto |
| Alle dokumenter | Et `Custom theme`; værdier for brugerdefinerede felter |

Standardværdier påvirker kun nye poster. Brug `Batch Update` til at ændre eksisterende poster.

Værd at vide:

- `Form Defaults` findes også på lister over poster og ikke kun på dokumenter: `Customers`, `Suppliers`, `Inventory Items` og så videre.
- En dato kan ikke være en standardværdi. Nye poster starter med dags dato.
- `Clone` og `Copy to` overfører indholdet af det oprindelige dokument, som så træder i stedet for standardværdierne.

### Referencenumre

Feltet `Reference` på et dokument kan indeholde en hvilken som helst tekst: dit eget nummer, et checknummer, leverandørens fakturanummer. Sæt i stedet flueben i `Automatic reference`, så udfylder Manager nummeret, når du klikker på `Create`.

Det automatiske nummer er én højere end det højeste nummer, der allerede er brugt på den type dokument. For at finde det højeste nummer ser Manager kun på cifrene i hver eksisterende reference og ignorerer bogstaver og tegnsætning.

::: warning Præfikser og automatiske numre passer ikke sammen
Hvis din seneste faktura blev indtastet som »INV2018-45«, læser Manager den som 201845, og det næste automatiske nummer bliver 201846. Brug rene tal på alle typer dokumenter, som du nummererer automatisk.
:::

Hver type dokument har sin egen nummerserie. Du kan nummerere salgsfakturaer automatisk og stadig indtaste leverandørernes egne numre på købsfakturaer.

Hvis en serie skal starte ved et bestemt nummer, skal du indtaste det nummer på det første dokument og sætte flueben i `Automatic reference` fra og med det andet.

## Kopier til udklipsholder

`Copy to clipboard` kopierer listen, som den vises, med dine kolonner, din søgning og din sortering, så du kan indsætte den i et regneark. Det er sådan, du eksporterer fra Manager. Det virker på alle lister og alle rapporter.

## Batchoperationer

Rullelisten `Batch Operations` tilbyder:

| Operation | Hvad den gør |
|---|---|
| `Batch Create` | Opretter mange poster ud fra rækker i et regneark |
| `Batch Update` | Ændrer mange eksisterende poster ud fra rækker i et regneark |
| `Batch Recode` | Ændrer ét felt til den samme værdi på mange poster. Hvis du vil flytte linjer i indbetalinger (i Manager: »Kvitteringer«) og betalinger til en anden konto, så se `Find & recode` i [Indbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Batch Delete` | Sletter de poster, du sætter flueben ved |
| `Batch View` | Viser mange dokumenter på én side, til udskrivning |

::: warning Tag en backup først
Batchoperationer ændrer meget på én gang, og der er ingen samlet fortryd-funktion. Lav en [backup](/admin/backup/) før en stor batch.
:::

### Batch oprettelse

Brug den til at importere kunder, leverandører, lagervarer, åbningsfakturaer eller hvad du ellers har i et regneark.

1. Vælg `Batch Operations` → `Batch Create` på fanen.
2. Klik på `Copy to clipboard`. Det kopierer de **kolonneoverskrifter**, som Manager forventer.
3. Indsæt dem i et regneark. Du får én overskrift pr. felt.
4. Udfyld en række pr. post. Lad de kolonner, du ikke har brug for, stå tomme.
5. Markér overskrifterne og dine rækker, kopiér dem, og indsæt dem i boksen i Manager.
6. Klik på `Next`. Manager viser, hvad programmet har forstået.
7. Kontrollér det, og klik derefter på `Batch Create`.

Tips:

- Hvor en kolonne henviser til en anden post, for eksempel kunden på en faktura, kan du skrive postens **navn eller kode**.
- Er du i tvivl om, hvad en kolonne forventer? Opret én post i hånden med alt udfyldt, åbn derefter `Batch Update`, og kopiér den ud. Den række er din model.
- Behold overskriftsrækken præcis, som Manager gav dig den.
- Prøv først med tre rækker.
- Datoer og tal skal være i det format, der er valgt under `Settings` → `Date & Number Format`.

### Batch opdatering

Den samme rundtur, men med udgangspunkt i eksisterende data.

1. Vælg `Batch Update`. Indsnævr først listen med `Search` eller en avanceret forespørgsel, hvis du kun vil ændre nogle af posterne.
2. `Copy to clipboard` kopierer posterne med alle deres felter, herunder en nøglekolonne, der identificerer hver post.
3. Indsæt dem i et regneark, og ret det, du har brug for. **Du må ikke ændre eller slette nøglekolonnen**, og du skal beholde alle de andre kolonner, også dem, du ikke ændrer. Du må gerne slette de rækker, du ikke vil ændre.
4. Kopiér det hele tilbage, klik på `Next`, gennemgå resultatet, og klik på `Batch Update`.

Typiske anvendelser: nye salgspriser på alle varer; en samlekonto for mange kunder; flueben i `Also acts as delivery note` på alle tidligere fakturaer.

`Batch Update` kan ikke tilføje poster, fordi en ny række ikke har nogen nøgle. Brug `Batch Create` til dem.

### Batch-omkodning

Sætter ét felt til én værdi på alle de poster, du vælger. Typisk anvendelse: at flytte transaktioner fra én konto til en anden, når du lægger to konti sammen.

### Batch sletning

Sæt flueben ved posterne, og bekræft. Poster, der er beskyttet af [låsedatoen](/accountants/lock-date/), og poster, som andre poster afhænger af, kan ikke slettes.

Typiske anvendelser: at fjerne et kontoudtog fra banken, der er importeret to gange eller til den forkerte konto, og at rydde ud i eksempelposter. Brug `Search` først, så listen kun viser de rækker, du vil slette.

### Batch visning

Viser de valgte dokumenter efter hinanden på en enkelt side. Udskriv siden for at udskrive dem alle: en måneds fakturaer, lønsedlerne fra en lønkørsel, dagens følgesedler. Hvis du vil have det hele samlet i én PDF, skal du udskrive og vælge computerens printer »Gem som PDF«.

::: example
En kunde er holdt op med at betale. Søg under `Sales Invoices` efter kundens navn, vælg `Batch View`, sæt flueben ved de forfaldne fakturaer, og udskriv et sæt kopier, som du sender sammen med din rykker.
:::

## Kopier og Kopier til

På et dokuments visningsskærm:

- `Clone` starter et nyt dokument af samme type med det samme indhold.
- `Copy to` starter et dokument af en anden type ud fra det: tilbud til ordre, ordre til faktura, faktura til kreditnota, faktura til indbetaling, et hvilket som helst dokument til en gentaget transaktion.

Ingen af dem gemmer noget, før du klikker på `Create`, så du kan rette det nye dokument først.

En kopi får alt med undtagen referencen. Referencen starter tom, eller som `Automatic reference`, hvis det er din standardværdi for formularen, så en kopi gentager aldrig originalens nummer. Kontrollér datoen, før du gemmer.

`Copy to` viser kun de dokumenttyper, hvis fane er slået til. Når varer kopieres fra et salgsdokument til et købsdokument eller omvendt, skal du kontrollere priserne og kontiene på det nye dokument.

Rapporter har også `Clone`. Den kopierer rapportens indstillinger, ikke dens tal: kopiér rapporten for sidste periode, og ret datoerne.

## Regnestykker i talfelter

Talfelter i formularer, såsom `Qty`, `Unit price` og `Amount`, accepterer et regnestykke i stedet for et tal. Skriv `3*12.5`, `1200/12` eller `(40+25)*2`, så bruger Manager resultatet. Brug `+`, `-`, `*`, `/` og parenteser, og intet lighedstegn.

Summerne i formularen opdateres, mens du skriver. Hvis regnestykket ikke er færdigt eller ikke er gyldigt, markeres feltet som en fejl, indtil du retter det. Kun resultatet gemmes: når du senere redigerer posten, ser du tallet, ikke regnestykket.

## Vedhæftninger

På visningsskærmen for et dokument, og for poster som kunder, leverandører og lagervarer, kan du vedhæfte filer: en indscannet regning, en underskrevet kontrakt, et foto af en kvittering.

- Hvis du vil tilføje en fil, skal du klikke på `New Attachment` nederst på visningsskærmen og vælge filen, eller trække filen hen på det område.
- Klik på navnet på en vedhæftet fil for at åbne den. Når du fjerner den fra posten, berører det ikke den oprindelige fil på din computer.
- `Attachments` øverst til højre i virksomheden viser alle vedhæftede filer sammen med den post, de hører til. Brug `Edit` dér til at omdøbe en fil.
- Når du sender et dokument med [e-mail](/customize/email/), kan du sende dets vedhæftede filer med.

Vedhæftede filer gemmes adskilt fra resten af din virksomheds data. Sæt flueben i `Attachments`, når du laver en [backup](/admin/backup/), ellers kommer de ikke med.

## Mapper

Nogle filer hører ikke til en bestemt transaktion: årets selvangivelse, en lejekontrakt, en forsikringspolice. En mappe er et sted, hvor du kan vedhæfte dem.

Slå fanen `Folders` til med `Customize`, klik på `New Folder`, og giv mappen en `Description`, for eksempel »Skattepapirer 2025«. Åbn derefter mappen med `View`, og vedhæft filer som på enhver anden post.

En mappe har ingen indvirkning på dit regnskab. Hvis du vil registrere mere om hver mappe, kan du tilføje et [brugerdefineret felt](/customize/custom-fields/), der er placeret på mapper, og vise det som en kolonne.
