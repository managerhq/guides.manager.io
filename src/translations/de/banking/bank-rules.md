---
title: "Bankregeln"
description: "Bringen Sie Manager bei, importierte Banktransaktionen für Sie zu kategorisieren, indem es nach Wörtern in ihren Beschreibungen sucht."
sourceHash: "aab639849be3"
---
Eine Bankregel besagt: „Wenn eine importierte Transaktion so aussieht, kategorisiere sie so.“ Wenn Sie einige Monate lang Regeln angelegt haben, kategorisiert sich der größte Teil jedes Imports von selbst.

Regeln gelten nur für importierte, nicht kategorisierte Transaktionen. Sie ändern niemals Transaktionen, die Sie von Hand eingegeben oder bereits kategorisiert haben.

## Eine Regel anlegen

Am einfachsten geht es aus der Liste der nicht kategorisierten Transaktionen: Neben einer Transaktion, zu der keine Regel passt, finden Sie die Schaltfläche zum Anlegen einer Regel. Manager trägt die Beschreibung für Sie ein.

Sie können auch zu `Settings` → `Bank Rules` gehen. Dort gibt es zwei Listen: `Receipt Rules` für eingehendes Geld und `Payment Rules` für ausgehendes Geld. Klicken Sie auf `New Receipt Rule` oder `New Payment Rule`.

### Die Bedingungen

Damit die Regel greift, müssen alle Bedingungen erfüllt sein.

| Bedingung | Bedeutung |
|---|---|
| `If bank account is:` | Die Regel gilt nur für dieses Konto. Leer lassen, wenn sie für jedes Konto gelten soll |
| `... and amount is` | `Any amount`, `Exactly`, `More than` oder `Less than` mit einem Betrag |
| `... and description contains` | Ein oder mehrere Wörter oder Wortgruppen. Die Beschreibung der Transaktion muss jedes davon enthalten. Groß- und Kleinschreibung spielen keine Rolle |

Eine Regel braucht mindestens ein Wort für die Beschreibung. Eine Regel ohne ein solches Wort greift nie.

### Das Ergebnis

| Feld | Bedeutung |
|---|---|
| `Paid by` oder `Payee` | Der Kunde, Lieferant oder sonstige Name, der in die Transaktion eingetragen wird |
| Positionen | Eine oder mehrere Positionen, jeweils mit `Account` oder `Item` und wahlweise mit `Description`, `Tax Code` und `Division` |

Um eine Transaktion aufzuteilen, fügen Sie mehr als eine Position hinzu. Jede Position erhält entweder die Angabe `Exact amount` oder die Angabe `Percentage`. Prozentsätze beziehen sich auf das, was nach Abzug der genauen Beträge übrig bleibt.

## Beispiele

**Miete an einen Vermieter**

- Beschreibung enthält: `ACME PROPERTY`
- Position: Konto `Rent`

**Bankgebühren, die immer niedrig sind**

- Beschreibung enthält: `FEE`
- Betrag ist: `Less than` 50
- Position: Konto `Bank charges`

**Eine Telefonrechnung, die zu 30 % privat ist**

- Beschreibung enthält: `TELCO MOBILE`
- Position 1: Konto `Telephone`, `Percentage` 70
- Position 2: Konto `Capital Accounts` → Inhaber → Entnahmen, `Percentage` 30

**Ein Stammkunde, der per Überweisung zahlt**

- Beschreibung enthält: `BLUE HARBOUR CAFE`
- Bezahlt von: Kunde Blue Harbour Café
- Position: Konto `Accounts receivable` → Blue Harbour Café

Manager verrechnet das Geld dann mit der ältesten unbezahlten Rechnung dieses Kunden. Siehe [Zahlungen erhalten](/sales/getting-paid/).

## Wenn mehr als eine Regel passt

Manager verwendet die genaueste Regel: diejenige, deren Beschreibungswörter zusammen am längsten sind. Eine Regel für `FUEL STATION MAIN ST` hat also Vorrang vor einer Regel für `FUEL`.

## Regeln anwenden

1. Klicken Sie unter `Bank and Cash Accounts` auf die Zahl unter `Uncategorized Receipts` oder `Uncategorized Payments`.
2. Zeilen, zu denen eine Regel passt, zeigen das vorgeschlagene Konto.
3. Ist ein Vorschlag falsch, weil die Regel falsch ist, klicken Sie in der Zeile auf `Edit Bank Rule` und berichtigen Sie die Regel.
4. Haken Sie die Zeilen an, mit denen Sie einverstanden sind, oder haken Sie alle an.
5. Klicken Sie auf `Batch Update`.

Transaktionen, die Sie mit `Edit` von Hand kategorisieren, verschwinden sofort aus der Liste. Was Sie anhaken, ist deshalb normalerweise nur das, wofür eine Regel gegriffen hat.

## Tipps für gute Regeln

- **Verwenden Sie den kürzesten Text, der eindeutig ist.** Bankbeschreibungen enthalten oft Datumsangaben und Referenznummern, die sich ändern. Suchen Sie nach `NETFLIX`, nicht nach `NETFLIX.COM 0412 REF 88213`.
- **Nutzen Sie die Betragsbedingung zur Unterscheidung** von zwei Dingen desselben Zahlungsempfängers, etwa einem Monatsabonnement und einem Jahresabonnement.
- **Tragen Sie den Namen in die Regel ein.** Importierte Transaktionen kommen ohne Kunden oder Lieferanten an. Eine Regel ist der einfachste Weg, `Paid by` oder `Payee` auszufüllen.
- **Lassen Sie Einmaliges weg.** Eine Transaktion, die nicht wiederkommt, ist mit `Edit` schneller kategorisiert als mit einer Regel, die Sie kein zweites Mal brauchen.
- **Prüfen Sie Vorschläge, bevor Sie sie anwenden.** Eine Regel, die auf `SHELL` anspricht, greift auch bei „SHELLEY CONSULTING“.
- **Räumen Sie auf.** Markieren Sie Regeln für Lieferanten, die Sie nicht mehr nutzen, als inaktiv.
