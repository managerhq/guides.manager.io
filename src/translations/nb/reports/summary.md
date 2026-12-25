---
title: "Fanen Sammendrag"
description: "Hvordan du leser det første skjermbildet i hver bedrift, angir perioden det dekker, og bruker det til å finne problemer."
sourceHash: "8e867a6b164a"
---
`Summary` er den første fanen i hver bedrift. Den viser de to viktigste regnskapsoppstillingene dine side om side, alltid oppdatert:

| Til venstre: `Balance Sheet` | Til høyre: `Profit and Loss Statement` |
|---|---|
| Hva bedriften har og skylder | Hva den tjente og brukte |
| `Assets`, `Liabilities`, `Equity` | Inntekter, kostnader, `Net profit (loss)` |
| En stilling på en dato | En sum over en periode |

Kontoene og rekkefølgen på dem kommer fra [kontoplanen](/accountants/chart-of-accounts/) din.

## Slik leser du den

Begynn med fem tall.

| Se på | Det forteller deg |
|---|---|
| `Net profit (loss)` | Om bedriften tjente eller tapte penger i perioden |
| `Cash & cash equivalents` | Hvor mye penger du har |
| `Accounts receivable` | Hvor mye kundene skylder deg |
| `Accounts payable` | Hvor mye du skylder leverandørene |
| Sum `Equity` | Hva som ville være igjen til eierne hvis alt ble solgt og all gjeld betalt til bokført verdi |

To kontroller av at regnskapet er i orden:

- Eiendeler = gjeld + egenkapital. Det stemmer alltid i Manager.
- Det finnes ingen linje med `Suspense`. Hvis den finnes, er noe uferdig: se [Kontoen Avregning](/accountants/suspense/).

Hvis ordene er nye for deg, kan du lese [Regnskap på ti minutter](/concepts/the-big-picture/).

## Hvert tall er en lenke

Klikk på en hvilken som helst saldo for å se hva den består av.

- `Accounts receivable` → listen over kunder med saldo → én kundes fakturaer og betalinger → dokumentet.
- En utgiftskonto → hver transaksjon som er ført på den.
- `Retained earnings` → inntekts- og kostnadsføringene bak den.

Knappen `Transactions` viser hver føring i bedriften.

## Angi perioden

En ny bedrift viser alt som noen gang er lagt inn. Det går fint det første året. Etter det ville resultatsiden vise alle årene lagt sammen, så du angir en periode.

1. På fanen `Summary` klikker du på `Edit`, ved siden av tittelen.
2. Kryss av for `Show balances for specified period`.
3. Fyll ut `From`: den første dagen i inneværende regnskapsår.
4. La `To` stå på dagens dato, eller velg en dato. Med dagens dato er skjermbildet alltid oppdatert, og transaksjoner datert frem i tid holdes utenfor til dagen kommer.
5. Klikk på `Update`.

Balansen vises da per datoen i `To`, og resultatregnskapet dekker perioden fra `From` til `To`.

Ved starten av hvert regnskapsår går du tilbake og flytter datoen i `From` frem. Mer skal ikke til for å starte et nytt år i Manager: se [Årsavslutning](/accountants/year-end/).

::: tip Flyttet fra et annet system?
Hvis du har lagt inn gamle ubetalte fakturaer datert før startdatoen din, bør du angi perioden med en gang. Ellers blir inntekten på de gamle fakturaene regnet med i overskuddet som vises.
:::

## Andre valg i redigeringsskjemaet

| Valg | Hva det gjør |
|---|---|
| `Show balances on cash basis` | Utelater ubetalte fakturaer, slik at inntekter og kostnader teller når de er betalt. Gjelder bare visningen. Se [Overskudd er ikke penger](/concepts/profit-vs-cash/) |
| `Show account codes` | Viser hver kontos kode ved siden av navnet |
| `Exclude zero balances` | Skjuler kontoer som ikke har noe på seg |
| `Groups to collapse` | Viser de valgte gruppene som én linje hver, for et kortere skjermbilde |

## Overskudd og netto overskudd

`Retained earnings` til venstre inneholder allerede `Net profit (loss)` som vises til høyre. Overskuddet tilhører eierne, så det er en del av egenkapitalen fra det øyeblikket det er opptjent. Manager har ikke noe trinn som «overfører» det ved årsavslutningen.

## Sammendrag er ikke en rapport du sender

Det er et arbeidsskjermbilde. Når du trenger en oppstilling som skal skrives ut, sendes på e-post eller gis til en bank, bruker du fanen `Reports`: se [Regnskapsoppstillinger](/reports/financial-statements/).

## Skjule tall

To små ikoner øverst i arbeidsområdet er til hjelp når noen ser deg over skulderen eller du deler skjermen: Det ene slår sammen fanelisten, det andre skjuler regnskapstallene.
