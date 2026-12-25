---
title: "Avdelinger og prosjekter"
description: "To måter å se overskuddet for en del av bedriften på. Avdelinger for faste deler som filialer, prosjekter for jobber med en begynnelse og en slutt."
sourceHash: "bb71ad9292a0"
---
Ett regnskap kan likevel svare på «hvordan går det med filialen i Sydney?» eller «tjente vi penger på oppussingen hos Smith?». Manager har to verktøy til dette.

| | Avdelinger | Prosjekter |
|---|---|---|
| For | Faste deler av bedriften: filialer, avdelinger, fond, produktlinjer | Jobber med en start og en slutt: en byggekontrakt, et arrangement, et kundeoppdrag |
| Følger | Inntekter, kostnader og dessuten eiendeler og gjeld | Bare inntekter og kostnader |
| Settes opp under | `Settings` → `Divisions` | Fanen `Projects` |
| Gir deg | Et resultatregnskap og en balanse per avdeling, side om side | Et overskuddstall per prosjekt |

Du kan bruke begge samtidig.

## Avdelinger

### Opprett dem

`Settings` → `Divisions` → `New Division`. Skriv inn `Name` og eventuelt `Code`.

Når en avdeling legges ned, redigerer du den og krysser av for `Inactive`. Den tilbys ikke lenger på nye transaksjoner, og den blir stående i rapporter for tidligere perioder.

### Merk transaksjoner

Så snart det finnes en avdeling, dukker det opp et felt `Division` på to slags steder.

**På linjer i transaksjoner**, når kontoen på linjen er en inntekts- eller utgiftskonto, en balansekonto du har opprettet selv, eller `Retained earnings`. Du velger avdelingen for den linjen.

**På poster**, for det som i sin helhet tilhører én avdeling. Du setter avdelingen én gang på posten, og alle transaksjoner for den følger etter:

- bank- og kontantkontoer
- kunder og leverandører
- ansatte
- anleggsmidler og immaterielle eiendeler
- lagervarer
- kapitalkontoer og spesielle kontoer
- betalere av utlegg

En post uten avdeling tilhører bedriften som helhet. Saldoen vises i oppstillinger for hele bedriften og ikke i kolonnen til noen avdeling.

Vil du fordele én kostnad på flere avdelinger, legger du den inn på flere linjer, én per avdeling, hver med sin del av beløpet.

::: tip Innføre avdelinger i en eksisterende bedrift
Du trenger ikke begynne på nytt. Opprett avdelingene, og rediger deretter hver bankkonto, kunde, leverandør, eiendel og annen post og velg avdelingen. De tidligere transaksjonene deres følger etter.
:::

### Når avdelinger handler med hverandre

Hvis bankkontoen til én avdeling betaler en kostnad for en annen avdeling, har den første avdelingen lånt den andre penger. Manager holder hver avdeling i balanse ved å føre differansen på en konto som heter `Interdivisional loan`. Den vises i balansen til en avdeling og går i null for bedriften samlet.

### Rapporter per avdeling

I `Profit and Loss Statement`, `Balance Sheet` og `Trial Balance` kan hver kolonne settes til en avdeling. Legg til en kolonne per avdeling for å sammenligne dem side om side, og la `Division` stå tomt i enda en kolonne for å vise hele bedriften. Se [Regnskapsoppstillinger](/reports/financial-statements/).

Kolonnen til en avdeling inneholder bare det som er merket med den avdelingen. Inntekter og kostnader uten merking vises bare i kolonnen for hele bedriften, så avdelingskolonnene blir ikke nødvendigvis lik den når de legges sammen.

`Reports` → `Division Exception Report` finner det du har glemt å merke. For en periode lister den opp inntekts- og utgiftskontoene som har beløp uten avdeling. Klikk på et beløp for å se transaksjonene, og åpne hver av dem med `Edit` for å legge til avdelingen. Rapporten kan bare fortelle deg at en avdeling mangler, ikke at den som er valgt, er riktig.

## Prosjekter

### Opprett dem

Slå på fanen `Projects` med `Customize`. Klikk på `New Project` og skriv inn `Name`.

### Merk transaksjoner

Et felt `Project` dukker opp på linjer i innbetalinger (i Manager kalt «Kvitteringer»), betalinger, salgs- og kjøpsfakturaer, kredit- og debetnotaer, posteringer, utlegg, lønnsslipper, lageravskrivninger og innkjøpsordrer. Det tilbys når linjen er en inntekt eller en kostnad. Linjer som bare flytter penger mellom balansekontoer, for eksempel betaling av en faktura, merkes ikke. Inntekten eller kostnaden ble allerede merket på fakturaen, og hvis betalingen også ble merket, ville den blitt talt to ganger.

Ikke legg til kontoer i kontoplanen for et prosjekt. Prosjekter tar slutt, og kontoer blir stående i oppstillingene dine for alltid.

### Les fanen Prosjekter

| Kolonne | Betydning |
|---|---|
| `Income` | Inntekter som er merket med prosjektet |
| `Expenses` | Kostnader som er merket med prosjektet |
| `Profit` | Inntekter minus kostnader. Klikk på tallet for å få et resultatregnskap for prosjektet |
| `Purchase Orders` | Innkjøpsordrer for prosjektet som ennå ikke er fakturert: kostnader du har forpliktet deg til |
| `Revised profit` | Overskudd minus disse forpliktelsene |

Når et prosjekt er ferdig, krysser du av for `Inactive` på det. Det forsvinner fra lister og beholder historikken sin.

## Hvilken bør jeg bruke?

- Hvis du noen gang kunne ønske deg en **balanse** for det, eller det kommer til å finnes like lenge som bedriften: en avdeling.
- Hvis det tar slutt, og du bare vil vite om det ga overskudd: et prosjekt.
- Hvis du bare vil sette en merkelapp på ting, for eksempel hvilken selger som gjorde et salg, bruker du et [egendefinert felt](/customize/custom-fields/) i stedet.
