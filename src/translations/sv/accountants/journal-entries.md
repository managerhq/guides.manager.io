---
title: "Journalposter"
description: "När du ska använda en journalpost, när du inte ska det, hur du fyller i formuläret och vanliga justeringar med genomräknade exempel."
sourceHash: "f523927e0799"
---
En journalpost, det som i svensk bokföring brukar kallas en bokföringsorder, är det enda stället i Manager där du själv skriver in debet och kredit. Den är till för justeringar som inget annat dokument täcker.

## När du ska använda en, och när du inte ska det

Använd den flik som är gjord för ändamålet när det finns en sådan. Den ger dig numrering, statusar, kontoutdrag och rapporter som en journalpost inte ger.

| Använd inte en journalpost till | Använd i stället |
|---|---|
| Pengar som tas emot eller betalas ut | `Receipts`, `Payments` |
| Flytt av pengar mellan dina konton | `Inter Account Transfers` |
| Försäljning och inköp på kredit | `Sales Invoices`, `Purchase Invoices` |
| Löner | `Payslips` |
| Avskrivningar | `Depreciation Entries` |
| Lagersvinn | `Inventory Write-offs` |
| Ingångssaldon | `Settings` → `Starting Balances` |

Använd en journalpost till att:

- Bokföra upplupna och förutbetalda poster vid periodens slut
- Rätta ett belopp som har hamnat på fel konto, när du inte kan redigera originalet
- Fördela vinsten på delägarnas kapitalkonton
- Besluta om utdelning
- Bokföra ränta som har lagts till ett lån
- Skriva av en kundförlust
- Omklassificera mellan balanskonton

## Fyll i formuläret

Öppna `Journal Entries` och klicka på `New Journal Entry`.

| Fält | Vad du anger |
|---|---|
| `Date` | Det datum som justeringen gäller |
| `Reference` | Ett nummer. Kryssa i `Automatic reference` om du vill att Manager numrerar posterna åt dig |
| `Narration` | Varför posten görs. Skriv för den som läser den om två år |
| `Currency` | Bara om posten är i utländsk valuta |

Varje rad har:

| Kolumn | Vad du anger |
|---|---|
| `Account` | Kontot. Kontrollkonton frågar efter kunden, leverantören, medarbetaren, tillgången och så vidare |
| `Description` | Valfri detalj för raden |
| `Debit` eller `Credit` | Beloppet, bara på den ena sidan |
| `Tax Code` | Bara om raden ska komma med i momsrapporterna. Se [Rader med momskod](#lines-with-a-tax-code) |
| `Project`, `Division` | Om du använder dem och kontot tillåter dem |

Klicka på `Add line` för fler rader. En post behöver minst två.

**Debet måste vara lika med kredit.** Manager visar skillnaden som `Out of balance` medan du arbetar. I listan visar en kolumn `Status` antingen `Balanced` eller `Unbalanced`. En skillnad i en obalanserad post bokförs på `Suspense` så att bokföringen som helhet ändå balanserar.

Alternativ under raderna:

- `Column` → `Item`, `Description`, `Qty`: extra kolumner, för poster som flyttar lagerartiklar, till exempel när du [skriver upp lager som du hittar](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: om rader med momskod räknas som försäljning eller inköp i momsrapporterna.
- `Cash transaction for cash flow statement purposes`: kryssa i om posten står för en likvid rörelse.

### Rader med momskod

På en journalpost är ett belopp med momskod alltid beloppet **inklusive** moms. Manager delar upp det: nettodelen hamnar på radens konto och momsdelen hamnar på momskontot, på samma sida. Rader utan momskod bokförs i sin helhet.

När någon rad har en momskod visas `For tax purposes, this is`. Välj `sale or sale adjustment` eller `purchase or purchase adjustment` så att momsen hamnar på rätt sida i dina momsrapporter.

::: example Flytta en kostnad med moms till en anläggningstillgång
Ett ställ till en ny lastbil kostade 100.00 inklusive 10 % moms och bokfördes som en personbilskostnad med avdrag för momsen. Din redovisningskonsult bedömer att hela beloppet 100.00, inklusive moms, hör till lastbilens anskaffningsvärde och att momsen inte får dras av.

| Konto | Momskod | Debet | Kredit |
|---|---|--:|--:|
| Anläggningstillgångar, till kostpris → lastbilen | | 100.00 | |
| Personbilskostnader | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Lastbilens anskaffningsvärde ökar med 100.00. Kostnaden minskar med 90.91, vilket är det som bokfördes på den från början, och den avdragna momsen på 9.09 återförs.
:::

## Genomräknade exempel

Beloppen är exempel. Andra kontonamn än Managers inbyggda är konton som du själv skulle skapa.

### Bokföra en upplupen kostnad

El som förbrukades i december, 400, faktureras i januari.

| Konto | Debet | Kredit |
|---|--:|--:|
| Elektricitet | 400.00 | |
| Upplupna kostnader | | 400.00 |

Daterad 31 december. När fakturan kommer i januari registrerar du inköpsfakturan mot ”Upplupna kostnader” i stället för `Electricity`.

### Bokföra en förutbetald kostnad

Den 1 oktober betalade du 1,200 för ett års försäkring och bokförde betalningen mot ”Förutbetalda kostnader”. Den 31 december är tre månader förbrukade.

| Konto | Debet | Kredit |
|---|--:|--:|
| Försäkringar | 300.00 | |
| Förutbetalda kostnader | | 300.00 |

### Skriva av en kundförlust

En kund kommer aldrig att betala faktura 1042 på 950.

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundförluster | 950.00 | |
| Kundfordringar → kunden → faktura 1042 | | 950.00 |

Fakturan visas sedan som betald. Intäkten står kvar där den först bokfördes, så dina försäljningssiffror visar fortfarande försäljningen, och kostnaden på ”Kundförluster” tar ut den.

En avskrivning är till för pengar som du inte kan driva in. Returnerade varor, prisnedsättningar och återbetalningar på garanti är [kreditnotor](/sales/credit-notes/), inte kundförluster.

**Om fakturan innehöll moms** beror posten på dina momsregler. Fråga din redovisningskonsult vad som gäller. Ta en faktura på 350.00 plus 10 % moms, sammanlagt 385.00.

*Momsen ska betalas fast du aldrig fick betalt.* Skriv av hela beloppet 385.00 utan momskod. Momsen på 35.00 blir en del av din förlust.

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundförluster | 385.00 | |
| Kundfordringar → kunden → fakturan | | 385.00 |

*Momsen kan återfås.* Ange samma belopp, sätt fakturans momskod på raden ”Kundförluster” och ställ in `For tax purposes, this is` på `sale or sale adjustment`. Manager bokför 350.00 på ”Kundförluster” och minskar `Tax payable` med 35.00.

| Konto | Momskod | Debet | Kredit |
|---|---|--:|--:|
| Kundförluster | 10% | 385.00 | |
| Kundfordringar → kunden → fakturan | | | 385.00 |

**Om kunden trots allt betalar** ska du inte radera avskrivningen. Gör den motsatta posten den dag du får veta det: debitera `Accounts receivable` för kunden och fakturan och kreditera ”Kundförluster”, med samma momskod om du använde en. Fakturan är obetald igen, och du registrerar inbetalningen mot den på vanligt sätt.

### Kvitta det en kund är skyldig dig mot det du är skyldig kunden

Ett företag är både din kund och din leverantör. Det är skyldigt dig 1,000 på en försäljningsfaktura och du är skyldig det 200 på en inköpsfaktura. Ni kommer överens om att kvitta det ena mot det andra.

| Konto | Debet | Kredit |
|---|--:|--:|
| Leverantörsskulder → leverantören → inköpsfakturan | 200.00 | |
| Kundfordringar → kunden → försäljningsfakturan | | 200.00 |

Beloppet är det mindre av de två saldona. Inköpsfakturan visas som betald, och på försäljningsfakturan återstår 800 att få in.

Om flera fakturor berörs lämnar du `Invoice` på `Automatic` på båda raderna. Manager avräknar beloppet mot de fakturor som förfaller tidigast först.

En journalpost är en intern notering som inte ger något att skicka till motparten, så kom överens om kvittningen skriftligt. Om ni hellre vill utbyta dokument utfärdar du en [kreditnota](/sales/credit-notes/) till företaget i dess egenskap av kund och registrerar en [debetnota](/purchases/debit-notes/) för det i dess egenskap av leverantör, var och en på det belopp som kvittas.

### Lägga ränta till ett lån

Banken har lagt 85 i ränta till ditt lånesaldo.

| Konto | Debet | Kredit |
|---|--:|--:|
| Räntekostnader | 85.00 | |
| Banklån | | 85.00 |

### Fördela vinsten mellan delägare

Årets vinst på 60,000 delas lika mellan två delägare.

| Konto | Debet | Kredit |
|---|--:|--:|
| Balanserade vinstmedel | 60,000.00 | |
| Kapitalkonto → Delägare A → Resultatandelar | | 30,000.00 |
| Kapitalkonto → Delägare B → Resultatandelar | | 30,000.00 |

Se [Kapitalkonton](/assets/capital-accounts/).

### Besluta om utdelning

| Konto | Debet | Kredit |
|---|--:|--:|
| Balanserade vinstmedel | 10,000.00 | |
| Beslutad utdelning | | 10,000.00 |

När den senare betalas ut är det en betalning mot ”Beslutad utdelning”.

## Återkommande journalposter

För en post som du gör varje månad, till exempel upplösningen av en förutbetald kostnad, lägger du upp en återkommande journalpost under `Settings` → `Recurring Transactions`. Se [Återkommande transaktioner](/customize/recurring-transactions/).

## Vända en post

Manager har ingen knapp för att ”vända” en post. För att vända en upplupen post i nästa period öppnar du posten med `View`, klickar på `Clone`, ändrar datumet och byter plats på debet- och kreditbeloppen.
