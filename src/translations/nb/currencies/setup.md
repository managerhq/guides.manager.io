---
title: "Sett opp valutaer"
description: "Angi basisvalutaen, legg til utenlandske valutaer og legg inn valutakurser."
sourceHash: "679d68fe80f9"
---
Valutainnstillingene ligger under `Settings` → `Currencies`. Det er tre deler: `Base Currency`, `Foreign Currencies` og `Exchange Rates`.

## Basisvaluta

Valutaen regnskapet og rapportene dine er i. Vanligvis valutaen i landet der du driver bedriften og betaler skatt.

Åpne `Base Currency` og fyll inn:

| Felt | Eksempel |
|---|---|
| `Code` | USD |
| `Name` | Amerikansk dollar |
| Symbol foran beløpet | $ |
| Symbol etter beløpet | (tomt) |
| Antall desimaler | 2 |

::: warning Angi den én gang
Velg basisvalutaen før du legger inn transaksjoner, og ikke endre den etterpå. Hvis du senere endrer koden eller antall desimaler, blir ingen beløp regnet om.
:::

## Utenlandske valutaer

Åpne `Foreign Currencies` og klikk på `New Foreign Currency` for hver valuta du handler i. Feltene er de samme som for basisvalutaen.

Merk en valuta som `Inactive` når du slutter å bruke den.

Når du legger til den første utenlandske valutaen, opprettes kontoen `Foreign exchange gains (losses)`, og valutafelt dukker opp på bankkontoer, kunder, leverandører, ansatte og spesielle kontoer.

## Valutakurser

Åpne `Exchange Rates` og klikk på `New Exchange Rate`.

| Felt | Hva du fyller inn |
|---|---|
| `Date` | Datoen kursen gjelder fra |
| `Currency` | Den utenlandske valutaen |
| `Exchange rate` | Hvor mange enheter av basisvalutaen én enhet av den utenlandske valutaen er verdt |

Skjemaet lyder for eksempel `1 EUR = [ ] USD`. Hvis du har kursen den andre veien, bruker du knappen ved siden av feltet til å snu den, slik at det står `1 USD = [ ] EUR`.

### Hvordan kursene brukes

- En kurs gjelder **fra datoen sin og frem til den neste kursen** du legger inn for den valutaen. Du trenger ikke en kurs for hver dag.
- Når et dokument trenger en kurs, tar Manager den nyeste på eller før dokumentets dato.
- Når en rapport verdsetter en saldo i utenlandsk valuta, tar den den nyeste på eller før rapportdatoen.

### Hvor ofte du bør legge inn kurser

| Situasjonen din | Legg inn kurser |
|---|---|
| En håndfull utenlandske transaksjoner i året | På datoen for hver transaksjon, og ved årsslutt |
| Jevnlig handel med utlandet | Minst månedlig, ved månedsslutt |
| Saldoer på utenlandske bankkontoer som betyr noe for resultatet ditt | Hver gang du lager rapporter |

Legg alltid inn en kurs for **datoen for årsslutt**, slik at balansen verdsetter saldoer i utenlandsk valuta til sluttkursen.

::: warning En manglende kurs betyr 1
Hvis Manager ikke finner noen kurs i det hele tatt for en valuta, bruker den 1: én euro regnes som én dollar. Du får ingen advarsel. Hvis en saldo i utenlandsk valuta ser helt feil ut, bør du kontrollere at valutaen har valutakurser.
:::

### Hente kurser

Gå til `Settings` → `Web Services` og slå på valutakurstjenesten. Da vises en oppdateringsknapp ved siden av valutakursfeltene, og den henter kursen for den aktuelle datoen.

### Kontrollere kursene på dokumenter

Hvert dokument beholder kursen det ble lagret med. Listen `Exchange Rates` har en kolonne `Transactions` som viser hvor mange transaksjoner som faller innenfor perioden til hver kurs. Klikk på den for å sammenligne hver transaksjons egen kurs med kursen i tabellen, og for å oppdatere dem samlet hvis du la inn kursene sent.

## Merk hvem og hva som er i utenlandsk valuta

På hver av disse velger du valutaen i feltet `Currency`:

- [Bank- og kontantkontoer](/banking/bank-accounts/)
- [Kunder](/sales/customers/)
- [Leverandører](/purchases/suppliers/)
- [Ansatte](/payroll/employees/)
- [Spesielle kontoer](/assets/special-accounts/)

La feltet stå tomt for basisvaluta.

::: warning Velg valutaen før den første transaksjonen
Angi valutaen til en kunde, en leverandør eller en bankkonto når du oppretter den. Endrer du den senere, tolkes alle eksisterende beløp på den posten som om de var i den nye valutaen.
:::

En kunde som faktureres i to valutaer, trenger to kundekort, ett per valuta.

## Startsaldoer

Hvis du starter med saldoer i utenlandsk valuta, legger du inn kursen for hver valuta under `Settings` → `Starting Balances` → `Exchange Rates`. Den regner om startsaldoene i utenlandsk valuta og er kursen som brukes til du legger inn en datert kurs. Se [Startsaldoer](/accountants/starting-balances/).
