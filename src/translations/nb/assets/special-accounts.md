---
title: "Spesielle kontoer"
description: "Et fleksibelt sted for lån, depositum, tilbakeholdte beløp og alt annet du trenger mange separate saldoer for."
sourceHash: "d98f10bb54f2"
---
Noen ganger trenger du mange kontoer av samme type, hver med sin egen saldo, som verken er kunder, leverandører, ansatte eller bankkontoer. Hvis du opprettet en egen konto i kontoplanen for hver av dem, ville balansen din bli uoversiktlig. Spesielle kontoer løser dette.

En spesiell konto fungerer som en kunde eller en leverandør: den har sin egen saldo, og alle spesielle kontoer av én type summeres til én linje i balansen.

## Hva de er nyttige til

| Bruk | Hver spesiell konto er | Kontrollkonto under |
|---|---|---|
| Lån du har tatt opp | Ett lån | Gjeld |
| Lån du har gitt | Én låntaker | Eiendeler |
| Depositum du holder for kunder eller leietakere | Én kunde eller leietaker | Gjeld |
| Depositum du har betalt | Én utleier eller leverandør | Eiendeler |
| Tilbakeholdte beløp på kontrakter | Én kontrakt | Eiendeler eller gjeld |
| Klientmidler du forvalter | Én klient | Gjeld |
| Lånekontoer for styremedlemmer eller aksjonærer | Én person | Gjeld eller eiendeler |
| Gavekort og tilgodelapper | Ett kort eller én kunde | Gjeld |

Spesielle kontoer er bare balansekontoer. De kan ikke brukes til inntekter eller utgifter.

## Oppsett

1. Slå på `Special Accounts` med `Customize`.
2. Bestem hvor de hører hjemme i balansen. Som standard summeres alle spesielle kontoer til én linje som heter `Special Accounts`, under eiendeler. For gjeld, eller for å skille ulike typer fra hverandre, oppretter du egne kontrollkontoer: `Settings` → `Control Accounts`, for spesielle kontoer, `New Control Account`, med et navn som «Lånegjeld» og riktig gruppe i balansen. Se [Kontrollkontoer](/accountants/control-accounts/).
3. Klikk på `New Special Account`.

| Felt | Hva du legger inn |
|---|---|
| `Name` | For eksempel «Utstyrslån, First Bank» |
| `Code` | Valgfritt |
| `Currency` | Hvis saldoen føres i en utenlandsk valuta |
| `Tax Code` | En standard skattekode for transaksjoner på kontoen, hvis det er aktuelt |
| `Division` | Hvis du bruker avdelinger |
| `Control account` | Kontrollkontoen den summeres opp i |

## Bruk den

På en hvilken som helst linje i en innbetaling (i Manager kalt «Kvittering»), betaling, faktura eller postering velger du kontrollkontoen (for eksempel «Lånegjeld») og deretter den spesielle kontoen.

::: example Et lån
1. Kontrollkontoen «Lånegjeld» under gjeld. Den spesielle kontoen «Utstyrslån, First Bank» i den.
2. Lånet kommer inn: innbetaling på 30,000 mot «Lånegjeld» → «Utstyrslån, First Bank».
3. Hver måned betaler du tilbake 900, hvorav 200 er renter: betaling med to linjer, 700 mot den spesielle kontoen og 200 mot en konto «Rentekostnader».

Fanen `Special Accounts` viser saldoen du fortsatt skylder.
:::

::: example Depositum fra en kunde
1. Kontrollkontoen «Mottatte depositum fra kunder» under gjeld. Én spesiell konto per kunde.
2. Depositum mottatt: innbetaling mot den spesielle kontoen.
3. Depositum tilbakebetalt: betaling mot den spesielle kontoen.
:::

::: example Klientmidler
En eiendomsforvalter krever inn husleie for eierne av bygningene hun forvalter. Hun oppretter en kontrollkonto «Skyldige klientmidler» under gjeld og én spesiell konto for hver eiendom. Mottatt husleie føres mot eiendommens spesielle konto. Penger som betales videre til eieren, eller som brukes på eiendommen, tas ut av den. Balansen viser én linje uansett hvor mange eiendommer hun forvalter, og fanen `Special Accounts` viser hva som holdes for hver av dem.
:::

::: example Tilgodelapper
1. Kontrollkontoen «Tilgodelapper» under gjeld. Én spesiell konto for hvert gavekort eller hver kunde.
2. Et gavekort selges for 400: innbetaling mot den spesielle kontoen.
3. Kunden kjøper noe for 500 og bruker kortet: en innbetaling med to linjer, 500 mot salgskontoen din og −400 mot den spesielle kontoen. Kunden betaler de resterende 100.

Den spesielle kontoen er tilbake på null, så det samme tilgodehavendet kan ikke brukes to ganger. Du kan slå opp saldoen til en kunde i fanen `Special Accounts` selv om kunden har glemt kortet.
:::

Når en spesiell konto ikke lenger er i bruk, for eksempel et lån som er nedbetalt, redigerer du den og krysser av for `Inactive`. Den kan ikke slettes så lenge transaksjoner viser til den.

## Spesiell konto eller noe annet?

| Du trenger | Bruk |
|---|---|
| Ett eller to lån | En vanlig gjeldskonto i kontoplanen er nok |
| Mange saldoer av samme type | Spesielle kontoer |
| En saldo per eier | [Kapitalkontoer](/assets/capital-accounts/) |
| En saldo per kunde for varer og tjenester | [Kunder](/sales/customers/) |
| En forskuddsbetaling fra en kunde på en faktura | Kundens egen konto: se [Få betalt](/sales/getting-paid/) |
