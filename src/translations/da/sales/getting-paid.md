---
title: "Sådan får du dine penge"
description: "Registrér en kundes betaling på en faktura. Delbetalinger, én betaling for flere fakturaer, depositum, og hvordan Manager selv matcher betalinger."
sourceHash: "1d26f8855b38"
---
Når en kunde betaler en faktura, registrerer du en indbetaling (i Manager: »Kvittering«). Indbetalingen bogføres på `Accounts receivable`, ikke på en salgskonto: salget blev allerede talt med, da du udstedte fakturaen. Hvis du registrerede det som salg igen, ville det blive talt med to gange.

## Den hurtige måde

1. Åbn fakturaen med `View`.
2. Klik på `Copy to` → `New Receipt`.
3. Manager udfylder kunden, kontoen, fakturaen og restbeløbet. Angiv `Date`, vælg kontoen i `Received in`, og ret beløbet, hvis det er en delbetaling.
4. Klik på `Create`.

## Den lange måde

På en ny indbetaling:

1. `Paid by`: `Customer`, og vælg kunden.
2. På linjen, `Account`: `Accounts receivable`.
3. Der kommer to felter mere. `Customer`: vælg kunden. `Invoice`: vælg fakturaen, eller lad feltet stå på `Automatic`.
4. Indtast beløbet.

## Hvad det gør ved dit regnskab

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og lignende (bankkontoen) | 1,100.00 | |
| Tilgodehavender (kunden) | | 1,100.00 |

Overskuddet påvirkes ikke.

## Delbetalinger

Indtast det beløb, du faktisk har modtaget. Fakturaen har fortsat status `Coming due` eller `Overdue` med et mindre beløb i `Balance due`. Registrér den næste betaling på samme måde.

## Én betaling for flere fakturaer

Du kan enten:

- tilføje en linje for hver faktura, hver med `Accounts receivable`, kunden, fakturaen og beløbet for den faktura; eller
- bruge én linje, lade `Invoice` stå på `Automatic` og lade Manager fordele pengene.

Fra en rapport af typen `Customer Statements (Unpaid Invoices)` opretter `Copy to` → `New Receipt` en indbetaling med én linje for hver ubetalt faktura.

## Automatisk matchning

Når penge krediteres en kunde, uden at der er angivet en faktura, fordeler Manager dem for dig:

1. Programmet tager kundens ubetalte fakturaer i rækkefølge efter **forfaldsdato**, den tidligste først. Fakturaer, der forfalder samme dag, tages i rækkefølge efter bilagsnummer.
2. Det betaler den første og fører resten videre til den næste.
3. Det, der er tilovers, når alle fakturaer er betalt, bliver stående til gode på kundens konto og bruges på kundens næste faktura.

Hvis du angiver en faktura på linjen, tilsidesætter det reglen for det beløb.

Prøv det. Kunden nedenfor har tre ubetalte fakturaer. Indtast et modtaget beløb, og se, hvor det havner. Brug derefter knappen »+ Tilføj« øverst til at angive en faktura på indbetalingens linje.

<div data-widget="allocation"></div>

Den samme matchning gælder for kreditnotaer, hvor der ikke er valgt en faktura, og på købssiden for de betalinger, du foretager til leverandører.

::: tip Hvornår skal du angive fakturaen?
Lad den stå på automatisk, når kunden blot betaler det, kunden skylder, den ældste først. Angiv fakturaen, når kunden fortæller dig, hvilken faktura betalingen gælder, især hvis kunden bestrider en ældre faktura.
:::

## Depositum og forudbetalinger

En kunde betaler, før du har faktureret.

1. Registrér indbetalingen på `Accounts receivable` → kunden. Der er ingen faktura at vælge.
2. Kundens `Status` bliver `Overpaid`, og saldoen er negativ: du skylder kunden varer eller pengene tilbage.
3. Når du udsteder fakturaen, bruges depositummet automatisk på den.

Indtil da er pengene ikke en indtægt. De står på din bankkonto, men du skylder kunden for dem.

Det skal du være opmærksom på:

- **Vælg ikke en `Item`** på depositumlinjen, heller ikke selvom depositummet gælder varer. En vare ville registrere et salg. Salget registreres senere, af fakturaen.
- **Moms.** Et depositum har normalt ingen `Tax Code`, fordi der endnu ikke er leveret noget. Nogle skattemyndigheder opkræver dog moms af et depositum, når det modtages. Undersøg, hvilken regel der gælder hos dig.
- **En anden betaler depositummet.** Sæt `Paid by` til `Other`, og skriv betalerens navn. På linjen med `Accounts receivable` kan du så vælge en hvilken som helst kunde.
- **Depositummet bruges kun af en faktura.** Hvis du senere registrerer salget som en almindelig indbetaling på en indtægtskonto, bliver depositummet stående urørt på kundens konto. Udsted en faktura for salget, og registrér en indbetaling på den for den del, depositummet ikke dækkede.
- **Kunden har ældre ubetalte fakturaer.** Et depositum, der registreres på denne måde, bruges først på dem, den ældste forfaldsdato først, og det er måske ikke det, I har aftalt. Vil du undgå det, skal du holde depositummet ude af `Accounts receivable`, som beskrevet nedenfor.

### Hold et depositum adskilt

Hvis et depositum ikke må blive opslugt af andre fakturaer, eller du vil have depositummer vist som et tal for sig i balancen, kan du lade det stå på en [særlig konto](/assets/special-accounts/).

1. Opret en særlig konto til kundens depositum, i en samlekonto under passiver, for eksempel »Modtagne deposita fra kunder«.
2. Registrér indbetalingen på den særlige konto i stedet for `Accounts receivable`. Kundens fakturaer er fortsat ubetalte, og den særlige konto viser, hvad du ligger inde med.
3. Når du fakturerer opgaven, skal du tilføje en linje på fakturaen for den samme særlige konto med depositummet som et negativt beløb. Fakturaens total er det, kunden mangler at betale, og den særlige konto går tilbage til nul.

::: example
En kunde med to ubetalte fakturaer betaler 5,000 i depositum for en ny ordre. Registreret på `Accounts receivable` ville de 5,000 betale de to gamle fakturaer. Registreret på den særlige konto er de gamle fakturaer fortsat skyldige. Ordren faktureres senere til 12,000 med en ekstra linje på −5,000 til den særlige konto, så fakturaen lyder på 7,000.
:::

Det er valgfrit. For de fleste virksomheder er den enkle måde ovenfor nok.

## Overbetalinger

Hvis en kunde betaler mere, end kunden skylder, skal du registrere det, du har modtaget. Det overskydende beløb bliver stående til gode på kundens konto. Lad det enten stå til næste faktura, eller [betal det tilbage](/sales/credit-notes/).

## Når matchningen overrasker dig

### En ny faktura er allerede delvist betalt

Du opretter en faktura, og dens `Balance due` er med det samme lavere end totalen. Kunden havde penge til gode på sin konto, og Manager har brugt dem. Som regel er det rigtigt: du skal ikke bede en kunde om penge, du allerede ligger inde med.

Hvis du ikke havde ventet, at kunden havde noget til gode, så find ud af, hvor beløbet kom fra:

1. Klik på fakturaens `Balance due`. Listen viser, hvilken indbetaling eller kreditnota der er brugt.
2. Vil du se det hele, så klik på kundens beløb i `Accounts receivable` på fanen `Customers`, eller opret en rapport af typen `Customer Statements (Transactions)` for kunden.

De sædvanlige årsager:

| Årsag | Løsning |
|---|---|
| Kunden har faktisk betalt for meget eller betalt forud | Ingenting. Det er korrekt |
| En indbetaling er registreret på den forkerte kunde | Redigér indbetalingen, og vælg den rigtige kunde |
| En indbetaling eller kreditnota, der var tiltænkt én bestemt faktura, blev stående på `Automatic`, og den faktura var ikke den ældste | Redigér den, og vælg fakturaen |

### En faktura viser `Overpaid`

Der er brugt mere på fakturaen end dens total, så dens `Balance due` er negativ. Klik på `Balance due` for at se alt, hvad der er brugt på den, og redigér derefter den transaktion, der er forkert.

| Årsag | Løsning |
|---|---|
| Kunden har betalt mere end fakturaens beløb | Redigér indbetalingen, og del den i to linjer: fakturabeløbet med fakturaen valgt, og resten med `Invoice` stående på `Automatic`. Resten går til kundens andre ubetalte fakturaer eller bliver stående til gode |
| En indbetaling angiver den forkerte faktura | Redigér indbetalingen, og vælg den rigtige |
| En kreditnota angiver en faktura, der allerede var betalt | Der er ikke noget galt med kundens saldo. Hvis krediteringen skal kunne gå videre til andre fakturaer, skal du redigere kreditnotaen og tømme `Sales Invoice` |
| Du angav én faktura på en indbetaling, og kunden mente en anden | Se eksemplet |

::: example Den forkerte faktura er angivet
En kunde har to ubetalte fakturaer: en ældre på 5,000 og en nyere på 150.

1. Kunden betaler 150 uden at sige, hvad det er for. Du registrerer beløbet på den ældre faktura, som nu viser et restbeløb på 4,850.
2. Kunden betaler 5,000 og siger, at det er for den ældre faktura. Du registrerer det sådan.

Den ældre faktura har nu status `Overpaid` med 150, og den nyere viser stadig et restbeløb på 150, selvom kunden ikke skylder noget. Fejlen var den første indbetaling. Redigér den, og tøm feltet `Invoice`. Manager flytter de 150 til den faktura, der stadig mangler dem, og begge viser `Paid in full`.
:::

En faktura med status `Overpaid` betyder ikke, at kundens samlede saldo er forkert. Kundens `Accounts receivable` er den samme i begge tilfælde. Det betyder, at pengene står på det forkerte dokument. Få ryddet op i det, før du sender kontoudtog.

## Betaling med andet end penge

| Situation | Sådan registrerer du det |
|---|---|
| Kunden har returneret varer, eller I har aftalt et nedslag | En [kreditnota](/sales/credit-notes/) |
| Kunden har tilbageholdt skat i betalingen | [Tilbageholdt skat](/tax/withholding-tax/) |
| Du skylder den samme part penge som leverandør, og I aftaler at modregne | En postering: debitér `Accounts payable` → leverandøren, kreditér `Accounts receivable` → kunden |
| Gælden bliver aldrig betalt | Afskriv den: se [Posteringer](/accountants/journal-entries/) |
| Banken har trukket et gebyr fra betalingen | To linjer på indbetalingen: `Accounts receivable` med hele fakturabeløbet og en negativ linje på en udgiftskonto for bankgebyrer med gebyret |

## Betalinger, der kommer ind med en bankimport

Når du importerer et kontoudtog fra banken, kommer en kundes betaling ind som en ikke-kategoriseret indbetaling. Kategorisér den til `Accounts receivable` → kunden. En [bankregel](/banking/bank-rules/) kan gøre det for kunder, der betaler regelmæssigt.

## Kontrollér, hvem der har betalt

- Fanen `Sales Invoices`: sortér efter `Status` eller `Days overdue`.
- Fanen `Customers`: kolonnen `Accounts receivable`.
- `Reports` → `Aged Receivables`.
