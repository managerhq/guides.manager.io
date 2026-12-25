---
title: "Årsavslutning og opptjent egenkapital"
description: "Manager har ingen avslutningspostering. Slik fungerer opptjent egenkapital, dette gjør du ved slutten av et regnskapsår, og en sjekkliste."
navTitle: "Årsavslutning"
sourceHash: "44fa56712d7b"
---
I mange regnskapssystemer «avslutter du året»: en prosess flytter årets overskudd til opptjent egenkapital og nullstiller inntekts- og utgiftskontoene. Manager har ingen slik prosess, fordi programmet ikke trenger den.

## Slik fungerer det

Hvert beløp som føres på en inntekts- eller utgiftskonto, regnes i samme øyeblikk også med i opptjent egenkapital i balansen. I Manager heter den linjen `Retained earnings`.

Altså:

- **Balansen inneholder alltid resultatet hittil.** På en hvilken som helst dato er `Retained earnings` alt overskudd og underskudd som noen gang er ført frem til den datoen, pluss alt som er ført direkte på `Retained earnings`.
- **Resultatregnskapet summerer bare et datointervall.** For 1. januar til 31. desember viser det det året. Et nytt år starter på null fordi du ber om andre datoer.

::: owner
Tenk på en bil. Kilometertelleren viser hver kilometer som noen gang er kjørt: det er opptjent egenkapital. Tripptelleren viser kilometerne siden du sist valgte å begynne å telle: det er resultatregnskapet. Å starte et nytt år er å trykke på knappen til tripptelleren. Det skjer ingenting med kilometertelleren.
:::

På fanen `Summary` ligger `Net profit (loss)` til høyre allerede inne i `Retained earnings` til venstre.

## Hva «å gå over til nytt år» betyr i Manager

Én ting: endre datoene du ser på.

1. Klikk på `Edit` på fanen `Summary`.
2. Kryss av for `Show balances for specified period`.
3. Sett `From` til den første dagen i det nye regnskapsåret.
4. Klikk på `Update`.

For rapporter oppretter du en ny rapport, eller du kloner fjorårets og endrer datoene.

## Se årets overskudd atskilt fra tidligere år

Balansen viser ett tall for `Retained earnings`. Vil du se hvordan det er sammensatt, bruker du `Reports` → `Statement of Changes in Equity`. For opptjent egenkapital viser den saldoen ved begynnelsen av perioden, periodens overskudd eller underskudd, andre bevegelser og saldoen ved slutten.

## Overføre overskudd til eierne

Hva som skjer med overskuddet, avhenger av hva slags bedrift det er. Ingenting av dette skjer automatisk.

| Bedrift | Hva som vanligvis skjer | Hvordan |
|---|---|---|
| Enkeltpersonforetak | Overskuddet tilhører eieren. Mange lar det stå på `Retained earnings`; noen flytter det til eierens kapitalkonto | Postering: debet `Retained earnings`, kredit `Capital Accounts` → eieren |
| Ansvarlig selskap | Overskuddet fordeles mellom deltakerne etter selskapsavtalen | Postering: debet `Retained earnings`, kredit kapitalkontoen til hver deltaker |
| Aksjeselskap | Overskuddet blir stående på `Retained earnings` til det vedtas utbytte | Postering: debet `Retained earnings`, kredit en konto «Avsatt utbytte» |

Gjennomgåtte eksempler finner du i [Posteringer](/accountants/journal-entries/).

## Et enklere oppsett for enkeltpersonforetak

Er du eneste eier, er hele overskuddet ditt, og det samme er alt som står på `Retained earnings`. Da kan du klare deg helt uten kapitalkontoer og overføringer ved årsslutt.

1. Gå til `Settings` → `Chart of Accounts`, klikk på `Edit` ved siden av `Retained earnings` og gi den nytt navn, for eksempel «Eierens egenkapital».
2. Når du setter penger inn i bedriften, registrerer du innbetalingen (i Manager kalt «Kvittering») mot den kontoen. Når du tar penger ut, registrerer du betalingen mot den.
3. Gi disse linjene en fast beskrivelse, for eksempel «Privatuttak» og «Innskudd».

Balansen har da én enkelt egenkapitallinje. Vil du se hvor mye du har tatt ut i år, oppretter du en `Statement of Changes in Equity` for året: bevegelsene på kontoen summeres per beskrivelse, så alle linjer med beskrivelsen «Privatuttak» vises som ett tall ved siden av årets overskudd.

Dette passer bare for en bedrift med én eier. Med deltakere eller aksjonærer må du vite hver persons andel, og det er det [kapitalkontoer](/assets/capital-accounts/) er til for.

## Sjekkliste for årsavslutningen

| Trinn | Veiledning |
|---|---|
| Avstem hver bankkonto mot kontoutskriften per datoen for årsslutt | [Bankavstemming](/banking/reconciliation/) |
| Tøm `Suspense` og ukategoriserte banktransaksjoner | [Kontoen Avregning](/accountants/suspense/) |
| Gå gjennom `Aged Receivables`. Avskriv fordringer som ikke kommer til å bli betalt | [Kunder](/sales/customers/) |
| Gå gjennom `Aged Payables`. Se etter kjøpsfakturaer som ennå ikke er lagt inn | [Leverandører](/purchases/suppliers/) |
| Tell varelageret. Avskriv svinn. Kjør `Inventory Cost Correction` | [Kostnadsberegning av lager](/inventory/costing/) |
| Før årets avskrivninger | [Anleggsmidler og avskrivning](/assets/fixed-assets/) |
| Før påløpte og forskuddsbetalte kostnader | [Posteringer](/accountants/journal-entries/) |
| Legg inn valutakurser for datoen for årsslutt, hvis du har utenlandsk valuta | [Sett opp valutaer](/currencies/setup/) |
| Kontroller `Tax payable` mot avgiftsoppgavene dine | [Avgiftsrapporter](/tax/tax-reports/) |
| Lag resultatregnskapet, balansen og saldobalansen | [Regnskapsoppstillinger](/reports/financial-statements/) |
| Ta en sikkerhetskopi og ta vare på den | [Sikkerhetskopiering og gjenoppretting](/admin/backup/) |
| Sett låsedatoen til datoen for årsslutt | [Låsedato](/accountants/lock-date/) |
| Flytt perioden for `Summary` til det nye året | Ovenfor |
