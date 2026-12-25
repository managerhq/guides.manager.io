---
title: "Moms på transaktioner"
description: "Att sätta en momskod på en rad, belopp inklusive och exklusive moms, och hur kryssrutan skiljer sig mellan olika dokument."
sourceHash: "faf4d62d41a2"
---
När du har minst en [momskod](/tax/tax-codes/) visas kolumnen `Tax Code` på raderna i dina transaktioner. Välj en kod på en rad, så räknar Manager ut momsen för den raden.

## Inklusive eller exklusive

Ett pris kan anges **före** moms (”100 plus moms”) eller **inklusive** moms (”110 inklusive moms”). Du talar om för Manager vilken sorts tal du skriver in.

<div data-widget="tax"></div>

Beräkningen, för ett belopp på 110 med 10 %:

| Du skriver | Betydelse | Moms | Netto | Totalt |
|---|---|--:|--:|--:|
| 110, exklusive moms | 110 före moms | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, inklusive moms | 110 inklusive moms | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Momsen beräknas och avrundas på varje rad.

## Kryssrutan är olika på olika dokument

Det här är lätt att gå vilse i.

| Dokument | Beloppen behandlas som | Kryssa i för att ändra |
|---|---|---|
| Offerter, kundorder och försäljningsfakturor; kreditnotor | **Exklusive** moms | `Amounts are tax inclusive` |
| Inköpsofferter, inköpsorder och inköpsfakturor; debetnotor | **Exklusive** moms | `Amounts are tax inclusive` |
| Kostnadsutlägg | **Exklusive** moms | `Amounts are tax inclusive` |
| Inbetalningar och betalningar | **Inklusive** moms | `Amounts are tax exclusive` |
| Journalposter | **Inklusive** moms, alltid | – |

Tanken bakom: en faktura byggs oftast upp av priser före moms. En inbetalning eller en betalning utgår från det belopp som faktiskt rörde sig på banken, och det innehåller moms.

Om du alltid arbetar på ett och samma sätt ställer du in kryssrutan i `Form Defaults` för den fliken.

::: warning Artikelpriser räknas inte om
Ett försäljningspris eller inköpspris som är sparat på en lagerartikel eller icke-lagerartikel fylls i som det är. Det räknas inte om när du kryssar i eller ur kryssrutan. Bestäm om dina artikelpriser ska innehålla moms och ställ in kryssrutan efter det.
:::

## Vad som bokförs

Nettobeloppet går till kontot på raden. Momsen går till momskodens konto, normalt `Tax payable`.

En försäljning på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar | 110.00 | |
| Försäljning | | 100.00 |
| Moms ing/utg | | 10.00 |

Ett inköp på 100 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reparationer | 100.00 | |
| Moms ing/utg | 10.00 | |
| Leverantörsskulder | | 110.00 |

Efter båda är `Tax payable` noll: du tog in 10 och betalade 10.

## Rader där du inte ska använda en momskod

- **Betalning av en faktura.** En rad i en inbetalning eller en betalning som går till `Accounts receivable` eller `Accounts payable` har ingen momskod. Momsen hanterades på fakturan.
- **Pengar som varken är försäljning eller inköp:** överföringar, lån, ägarens pengar, löner.
- **Betalning till skattemyndigheten.** Det är en betalning till `Tax payable` utan momskod.
- **Inköp där du inte får dra av momsen.** Ange hela beloppet utan momskod, så blir momsen en del av kostnaden.

## Delvis privata utgifter

När en del av ett inköp är för ägarens privata bruk får momsen på den delen oftast inte dras av. Dela upp inköpet på två rader: företagets andel med momskoden, och den privata andelen, inklusive dess moms, utan momskod och bokförd på ägaren.

::: example Drivmedel för 110 inklusive 10 % moms, varav hälften privat
Registrerat på en betalning, där beloppen är inklusive moms:

| Rad | Konto | Belopp | Momskod |
|---|---|--:|---|
| Företagets andel | Personbilskostnader | 55.00 | GST 10% |
| Privat andel | Ägarens kapitalkonto, som uttag | 55.00 | Ingen |

| Konto | Debet | Kredit |
|---|--:|--:|
| Personbilskostnader | 50.00 | |
| Moms ing/utg | 5.00 | |
| Kapitalkonto (ägare) | 55.00 | |
| Kontantkonto och motsvarande | | 110.00 |

Bara 5 av momsen på 10 dras av, och momsrapporterna visar ett inköp på 50.
:::

Samma uppdelning fungerar på en inköpsfaktura eller ett kostnadsutlägg. Fråga din redovisningskonsult vilken andel som är tillåten.

## Moms på journalposter

Om en rad i en journalpost ska visas i momsrapporterna ger du den en momskod. Beloppet behandlas som inklusive moms, och Manager bryter ut momsen. Använd `For tax purposes, this is` för att ange om raden räknas som försäljning eller inköp.

## Blandade skattesatser på ett dokument

Varje rad har sin egen momskod, så en och samma faktura kan innehålla rader med normalskattesats, reducerad skattesats och nollskattesats.

## Momskolumnen på utskrivna dokument

Kryssa i `Show tax amount column` på ett dokument för att skriva ut momsen för varje rad. Summor för varje momskod skrivs ut längst ned.

## Moms enligt kontantmetoden

Om du redovisar moms när du får betalt, inte när du fakturerar, registrerar du ändå allt på samma sätt. Välj `Cash basis` som `Accounting method` i momsrapporterna. Se [Momsrapporter](/tax/tax-reports/).
