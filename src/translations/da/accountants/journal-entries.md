---
title: "Posteringer"
description: "Hvornår du skal bruge en postering, hvornår du ikke skal, hvordan du udfylder formularen, og almindelige reguleringer med gennemregnede eksempler."
sourceHash: "f523927e0799"
---
En postering er det eneste sted i Manager, hvor du selv indtaster debet og kredit. Den er til reguleringer, som intet andet bilag dækker.

## Hvornår du skal bruge en, og hvornår du ikke skal

Brug den fane, der er lavet til formålet, når der findes en. Den giver dig nummerering, statusser, kontoudtog og rapporter, som en postering ikke giver.

| Brug ikke en postering til | Brug i stedet |
|---|---|
| Penge, der er modtaget eller betalt | `Receipts`, `Payments` |
| Flytning af penge mellem dine konti | `Inter Account Transfers` |
| Salg og køb på kredit | `Sales Invoices`, `Purchase Invoices` |
| Løn | `Payslips` |
| Afskrivninger | `Depreciation Entries` |
| Lagersvind | `Inventory Write-offs` |
| Åbningssaldi | `Settings` → `Starting Balances` |

Brug en postering til:

- Skyldige omkostninger og forudbetalinger ved periodens udgang
- Rettelse af et beløb, der er havnet på den forkerte konto, når du ikke kan redigere det oprindelige bilag
- Fordeling af overskud til interessenternes kapitalkonti
- Vedtagelse af udbytte
- Registrering af renter, der er lagt til et lån
- Afskrivning af et tab på en debitor
- Omklassificering mellem balancekonti

## Udfyld formularen

Åbn `Journal Entries`, og klik på `New Journal Entry`.

| Felt | Hvad du indtaster |
|---|---|
| `Date` | Den dato, reguleringen gælder for |
| `Reference` | Et nummer. Sæt flueben i `Automatic reference`, så Manager nummererer posteringerne for dig |
| `Narration` | Hvorfor posteringen foretages. Skriv det til den, der læser den om to år |
| `Currency` | Kun hvis posteringen er i fremmedvaluta |

Hver linje har:

| Kolonne | Hvad du indtaster |
|---|---|
| `Account` | Kontoen. Samlekonti beder om kunden, leverandøren, medarbejderen, aktivet og så videre |
| `Description` | Valgfri uddybning til linjen |
| `Debit` eller `Credit` | Beløbet, kun i den ene side |
| `Tax Code` | Kun hvis linjen skal med i momsrapporterne. Se [Linjer med en momskode](#lines-with-a-tax-code) |
| `Project`, `Division` | Hvis du bruger dem, og kontoen tillader dem |

Klik på `Add line` for at få flere linjer. En postering skal have mindst to.

**Debet skal være lig med kredit.** Manager viser forskellen som `Out of balance`, mens du arbejder. I listen viser kolonnen `Status` enten `Balanced` eller `Unbalanced`. En eventuel forskel i en postering, der ikke balancerer, bogføres på `Suspense`, så bøgerne som helhed stadig stemmer.

Indstillinger under linjerne:

- `Column` → `Item`, `Description`, `Qty`: ekstra kolonner til posteringer, der flytter lagervarer, såsom [opskrivning af varer, du finder](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: om linjer med en momskode tæller som salg eller køb i momsrapporterne.
- `Cash transaction for cash flow statement purposes`: sæt flueben, hvis posteringen står for en pengebevægelse.

### Linjer med en momskode

På en postering er et beløb med en momskode altid beløbet **inklusive** moms. Manager deler det op: nettodelen går til kontoen på linjen, og momsdelen går til momskontoen, i samme side. Linjer uden momskode bogføres med det fulde beløb.

Når en linje har en momskode, dukker `For tax purposes, this is` op. Vælg `sale or sale adjustment` eller `purchase or purchase adjustment`, så momsen havner i den rigtige side af dine momsrapporter.

::: example Flytning af en udgift med moms til et anlægsaktiv
Et stativ til en ny lastbil kostede 100.00 inklusive 10 % moms og blev registreret som en biludgift med fradrag for momsen. Din revisor afgør, at hele beløbet på 100.00, inklusive moms, hører med til lastbilens anskaffelsessum, og at momsen ikke kan fradrages.

| Konto | Momskode | Debet | Kredit |
|---|---|--:|--:|
| Fast ejendom, anskaffelsessum → lastbilen | | 100.00 | |
| Udgifter til køretøjer | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Lastbilens anskaffelsessum stiger med 100.00. Udgiften falder med 90.91, som er det, der oprindeligt blev bogført på den, og de 9.09 i fratrukket moms tilbageføres.
:::

## Gennemregnede eksempler

Beløbene er eksempler. Kontonavne, der ikke er Managers indbyggede, er konti, du selv opretter.

### Hensæt en skyldig omkostning

El brugt i december, 400, bliver faktureret i januar.

| Konto | Debet | Kredit |
|---|--:|--:|
| Elektricitet | 400.00 | |
| Skyldige omkostninger | | 400.00 |

Dateret 31. december. Når regningen kommer i januar, indtaster du købsfakturaen på »Skyldige omkostninger« i stedet for `Electricity`.

### Registrér en forudbetaling

Den 1. oktober betalte du 1,200 for et års forsikring og registrerede betalingen på »Forudbetalte omkostninger«. Pr. 31. december er tre måneder brugt.

| Konto | Debet | Kredit |
|---|--:|--:|
| Forsikring | 300.00 | |
| Forudbetalte omkostninger | | 300.00 |

### Afskriv et tab på en debitor

En kunde kommer aldrig til at betale faktura 1042 på 950.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tab på debitorer | 950.00 | |
| Tilgodehavender → kunden → faktura 1042 | | 950.00 |

Fakturaen vises derefter som betalt. Indtægten bliver, hvor den først blev registreret, så dine salgstal stadig viser salget, og udgiften på »Tab på debitorer« udligner den.

En afskrivning er til penge, du ikke kan inddrive. Returnerede varer, prisnedslag og tilbagebetalinger under garanti er [kreditnotaer](/sales/credit-notes/), ikke tab på debitorer.

**Hvis fakturaen indeholdt moms**, afhænger posteringen af dine momsregler. Spørg din revisor, hvad der gælder. Tag en faktura på 350.00 plus 10 % moms, i alt 385.00.

*Momsen skal stadig betales, selvom du aldrig fik pengene.* Afskriv de fulde 385.00 uden momskode. De 35.00 i moms bliver en del af dit tab.

| Konto | Debet | Kredit |
|---|--:|--:|
| Tab på debitorer | 385.00 | |
| Tilgodehavender → kunden → fakturaen | | 385.00 |

*Momsen kan kræves tilbage.* Indtast de samme beløb, sæt fakturaens momskode på linjen »Tab på debitorer«, og sæt `For tax purposes, this is` til `sale or sale adjustment`. Manager bogfører 350.00 på »Tab på debitorer« og trækker 35.00 fra `Tax payable`.

| Konto | Momskode | Debet | Kredit |
|---|---|--:|--:|
| Tab på debitorer | 10% | 385.00 | |
| Tilgodehavender → kunden → fakturaen | | | 385.00 |

**Hvis kunden alligevel betaler**, skal du ikke slette afskrivningen. Lav den modsatte postering den dag, du får det at vide: debitér `Accounts receivable` for kunden og fakturaen, kreditér »Tab på debitorer«, med samme momskode, hvis du brugte en. Fakturaen er igen ubetalt, og du registrerer indbetalingen (i Manager: »Kvittering«) på den på sædvanlig vis.

### Modregn det, en kunde skylder dig, i det, du skylder kunden

En virksomhed er både din kunde og din leverandør. Den skylder dig 1,000 på en salgsfaktura, og du skylder den 200 på en købsfaktura. I aftaler at modregne det ene i det andet.

| Konto | Debet | Kredit |
|---|--:|--:|
| Skyldige poster (kreditorer) → leverandøren → købsfakturaen | 200.00 | |
| Tilgodehavender → kunden → salgsfakturaen | | 200.00 |

Beløbet er den mindste af de to saldi. Købsfakturaen vises som betalt, og salgsfakturaen har 800 tilbage at inddrive.

Er flere fakturaer involveret, så lad `Invoice` stå på `Automatic` på begge linjer. Manager fordeler beløbet på fakturaerne med de tidligste forfaldsdatoer først.

En postering er en intern registrering, hvor der ikke er noget at sende til modparten, så aftal modregningen skriftligt med den. Vil du hellere udveksle bilag, så udsted en [kreditnota](/sales/credit-notes/) til den som kunde, og indtast en [debetnota](/purchases/debit-notes/) for den som leverandør, hver på det beløb, der modregnes.

### Læg renter til et lån

Banken har lagt 85 i renter til din lånesaldo.

| Konto | Debet | Kredit |
|---|--:|--:|
| Renteudgifter | 85.00 | |
| Banklån | | 85.00 |

### Fordel overskud mellem interessenter

Årets overskud på 60,000 deles ligeligt mellem to interessenter.

| Konto | Debet | Kredit |
|---|--:|--:|
| Overført resultat | 60,000.00 | |
| Kapital konti → Interessent A → Overskudsfordeling | | 30,000.00 |
| Kapital konti → Interessent B → Overskudsfordeling | | 30,000.00 |

Se [Kapitalkonti](/assets/capital-accounts/).

### Vedtag et udbytte

| Konto | Debet | Kredit |
|---|--:|--:|
| Overført resultat | 10,000.00 | |
| Skyldigt udbytte | | 10,000.00 |

Når det senere udbetales, er det en betaling på »Skyldigt udbytte«.

## Gentagne posteringer

Til en postering, du laver hver måned, såsom at udgiftsføre en del af en forudbetaling, opretter du en gentagen postering under `Settings` → `Recurring Transactions`. Se [Gentagne transaktioner](/customize/recurring-transactions/).

## Tilbageførsel af en postering

Manager har ingen knap til »tilbagefør«. Vil du tilbageføre en skyldig omkostning i næste periode, så åbn posteringen med `View`, klik på `Clone`, ret datoen, og byt om på debet- og kreditbeløbene.
