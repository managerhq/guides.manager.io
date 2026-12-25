---
title: "Kapitalkonton"
description: "Håll reda på vad varje ägare har satt in i företaget, tagit ut och tjänat."
sourceHash: "7187821dab87"
---
Ett kapitalkonto visar en ägares andel i företaget. Använd det för enskilda näringsidkare, delägare i handelsbolag och medlemmar i liknande ägarledda verksamheter.

::: owner
Företaget och dess ägare hålls isär i bokföringen, även om lagen behandlar dem som en och samma. När du flyttar egna pengar till företagets bankkonto har företaget inte tjänat dem: det är skyldigt dig dem. När du tar ut pengar för egen del har företaget inte förbrukat dem: det har lämnat tillbaka en del av din andel. Båda sakerna registreras på ett kapitalkonto.
:::

## Kom igång

1. Aktivera `Capital Accounts` med `Customize`.
2. Klicka på `New Capital Account` och ange ägarens namn. Lägg till ett konto för varje ägare.

Alla kapitalkonton summeras till raden `Capital Accounts` under eget kapital i balansräkningen. Saldot på vart och ett visas på fliken `Capital Accounts`.

Hur många du behöver beror på verksamheten: ett för en enskild näringsidkare, ett för varje delägare i ett handelsbolag, ett för varje förmånstagare i en trust, ett för varje andelsägare i en fond.

Du kan byta namn på raden i balansräkningen, till exempel till ”Eget kapital” för en enskild näringsidkare. Redigera kontot under `Settings` → `Chart of Accounts`.

När en ägare lämnar företaget kan ägarens kapitalkonto inte raderas, eftersom transaktioner hänvisar till det. Redigera det och markera `Inactive`.

## Registrera ägarens transaktioner

| Vad som hände | Registrera | Rad |
|---|---|---|
| Ägaren sätter in pengar i företaget | Inbetalning (Manager kallar den ”Kvitto”) | `Capital Accounts` → ägaren |
| Ägaren tar ut pengar | Betalning | `Capital Accounts` → ägaren |
| Företaget betalar en privat räkning åt ägaren | Betalning | `Capital Accounts` → ägaren |
| Ägaren betalar en kostnad i verksamheten ur egen ficka | [Kostnadsutlägg](/purchases/expense-claims/) med ägaren som `Paid by` | Kostnadskontot |
| Ägaren tar varor ur lagret för egen del | [Lagernedskrivning](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → ägaren |
| En betalning är delvis privat, till exempel en telefonräkning | Betalning med två rader | Kostnadskontot för företagets del, `Capital Accounts` → ägaren för resten |

Inget av detta är en intäkt eller en kostnad, så inget av det ändrar resultatet.

## Underkonton: se vad saldot består av

Saldot på ett kapitalkonto är en enda siffra. Vill du se hur det är sammansatt använder du underkonton. Gå till `Settings` → `Capital subaccounts` och skapa till exempel:

- Egna insättningar
- Uttag
- Resultatandelar

Samma underkonton gäller för alla kapitalkonton. När du bokför på `Capital Accounts` väljer du då ägaren och underkontot.

`Reports` → `Capital Accounts Summary` visar varje ägares ingående saldo, rörelser per underkonto och utgående saldo.

## Resultat

Vinsten läggs inte till kapitalkontona automatiskt. Den samlas i `Retained earnings`.

- **Enskild näringsidkare:** du kan låta den ligga kvar där. Det egna kapitalet är `Capital Accounts` plus `Retained earnings`, och båda tillhör dig.
- **Handelsbolag:** fördela vinsten mellan delägarna vid årets slut med en journalpost. Då hopar sig inte vinsten i `Retained earnings` år efter år, och du ser hur mycket av den som nu tillhör varje delägare.

| Konto | Debet | Kredit |
|---|--:|--:|
| Balanserade vinstmedel | 60,000.00 | |
| Kapitalkonto → Delägare A → Resultatandelar | | 36,000.00 |
| Kapitalkonto → Delägare B → Resultatandelar | | 24,000.00 |

Se [Årsskiftet](/accountants/year-end/).

## Ägarens lön

I många länder kan en enskild näringsidkare eller delägare inte vara anställd i sin egen verksamhet, och de pengar ägaren tar ut är egna uttag, inte lön. Bokför dem på ägarens kapitalkonto. En styrelseledamot i ett aktiebolag som får lön via lönelistan är en [medarbetare](/payroll/employees/). Fråga din redovisningskonsult vad som gäller för dig.

## Aktiebolag

Ett aktiebolags eget kapital består oftast av aktiekapital och balanserade vinstmedel, inte av kapitalkonton. Skapa ett konto, ”Aktiekapital”, under `Equity` i kontoplanen. För ett avräkningskonto för en styrelseledamot eller aktieägare använder du ett [specialkonto](/assets/special-accounts/) eller ett skuldkonto.
