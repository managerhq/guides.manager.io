---
title: "Opsætning af valutaer"
description: "Angiv basisvalutaen, tilføj fremmedvalutaer, og indtast valutakurser."
sourceHash: "679d68fe80f9"
---
Valutaindstillingerne findes under `Settings` → `Currencies`. Der er tre dele: `Base Currency`, `Foreign Currencies` og `Exchange Rates`.

## Basisvaluta

Den valuta, dit bogholderi og dine rapporter er i. Normalt valutaen i det land, hvor du driver virksomhed og betaler skat.

Åbn `Base Currency`, og udfyld:

| Felt | Eksempel |
|---|---|
| `Code` | USD |
| `Name` | Amerikanske dollar |
| Symbol før beløbet | $ |
| Symbol efter beløbet | (tomt) |
| Antal decimaler | 2 |

::: warning Angiv den én gang
Vælg basisvalutaen, før du indtaster transaktioner, og lad være med at ændre den bagefter. Hvis du senere ændrer koden eller antallet af decimaler, bliver ingen beløb omregnet.
:::

## Fremmedvalutaer

Åbn `Foreign Currencies`, og klik på `New Foreign Currency` for hver valuta, du handler i. Felterne er de samme som for basisvalutaen.

Markér en valuta som `Inactive`, når du holder op med at bruge den.

Når du tilføjer den første fremmedvaluta, oprettes kontoen `Foreign exchange gains (losses)`, og der kommer valutafelter på bankkonti, kunder, leverandører, medarbejdere og særlige konti.

## Valutakurser

Åbn `Exchange Rates`, og klik på `New Exchange Rate`.

| Felt | Hvad du skal angive |
|---|---|
| `Date` | Den dato, kursen gælder fra |
| `Currency` | Fremmedvalutaen |
| `Exchange rate` | Hvor mange enheder af basisvalutaen én enhed af fremmedvalutaen er værd |

I formularen står der for eksempel `1 EUR = [ ] USD`. Hvis du har kursen den anden vej rundt, kan du bruge knappen ved siden af feltet til at vende den, så der står `1 USD = [ ] EUR`.

### Sådan bruges kurserne

- En kurs gælder **fra sin dato og indtil den næste kurs**, du indtaster for den valuta. Du behøver ikke en kurs for hver dag.
- Når et dokument har brug for en kurs, tager Manager den seneste på eller før dokumentets dato.
- Når en rapport værdiansætter en saldo i fremmedvaluta, tager den den seneste på eller før rapportdatoen.

### Hvor ofte du skal indtaste kurser

| Din situation | Indtast kurser |
|---|---|
| En håndfuld transaktioner i fremmedvaluta om året | På datoen for hver transaktion og ved årets udgang |
| Regelmæssig handel med udlandet | Mindst en gang om måneden, ved månedens udgang |
| Bankbeholdninger i fremmedvaluta, der har betydning for dit resultat | Hver gang du udarbejder rapporter |

Indtast altid en kurs for din **dato for regnskabsårets afslutning**, så balancen værdiansætter saldi i fremmedvaluta til balancedagens kurs.

::: warning En manglende kurs betyder 1
Hvis Manager slet ikke finder nogen kurs for en valuta, bruger den 1: én euro tælles som én dollar. Du får ingen advarsel. Hvis en saldo i fremmedvaluta ser helt forkert ud, så kontrollér, at valutaen har valutakurser.
:::

### Hent kurser

Gå til `Settings` → `Web Services`, og slå valutakurstjenesten til. Derefter vises der en opdateringsknap ved siden af valutakursfelterne, som henter kursen for den pågældende dato.

### Kontrol af kurserne på dokumenter

Hvert dokument beholder den kurs, det blev gemt med. Listen `Exchange Rates` har en kolonne, `Transactions`, der viser, hvor mange transaktioner der falder i hver kurs' periode. Klik på tallet for at sammenligne hver transaktions egen kurs med kursen i tabellen og for at opdatere dem samlet, hvis du har indtastet kurser for sent.

## Markér, hvem og hvad der er i fremmedvaluta

Vælg valutaen i feltet `Currency` på hver af disse:

- [Bank- og kontantkonti](/banking/bank-accounts/)
- [Kunder](/sales/customers/)
- [Leverandører](/purchases/suppliers/)
- [Medarbejdere](/payroll/employees/)
- [Særlige konti](/assets/special-accounts/)

Lad feltet stå tomt for basisvaluta.

::: warning Vælg valutaen før den første transaktion
Angiv valutaen for en kunde, en leverandør eller en bankkonto, når du opretter den. Hvis du ændrer den senere, bliver alle eksisterende beløb på den pågældende post fortolket som værende i den nye valuta.
:::

En kunde, der faktureres i to valutaer, skal oprettes som to kunder, én pr. valuta.

## Udgangsbalancer

Hvis du begynder med saldi i fremmedvaluta, skal du indtaste kursen for hver valuta under `Settings` → `Starting Balances` → `Exchange Rates`. Den omregner udgangsbalancer i fremmedvaluta og er den kurs, der bruges, indtil du indtaster en dateret kurs. Se [Udgangsbalancer](/accountants/starting-balances/).
