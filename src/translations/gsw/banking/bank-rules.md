---
title: "Bankregeln"
description: "Bringen Sie Manager bei, importierte Banktransaktionen für Sie zu kategorisieren, indem es nach Wörtern in ihren Beschreibungen sucht."
sourceHash: "aab639849be3"
---
Eine Bankregel besagt: «Wenn eine importierte Transaktion so aussieht, kategorisiere sie so.» Wenn Sie einige Monate lang Regeln aufgebaut haben, kategorisiert sich der grösste Teil jedes Imports von selbst.

Regeln gelten nur für importierte, nicht kategorisierte Transaktionen. Sie ändern nie Transaktionen, die Sie von Hand erfasst oder bereits kategorisiert haben.

## Eine Regel erstellen

Am einfachsten geht es aus der Liste der nicht kategorisierten Transaktionen: Verwenden Sie neben einer Transaktion, zu der keine Regel passt, die Schaltfläche zum Erstellen einer Regel. Manager füllt die Beschreibung für Sie aus.

Sie können auch zu `Settings` → `Bank Rules` gehen. Dort gibt es zwei Listen: `Receipt Rules` für eingehendes Geld und `Payment Rules` für ausgehendes Geld. Klicken Sie auf `New Receipt Rule` oder `New Payment Rule`.

### Die Bedingungen

Damit die Regel greift, müssen alle Bedingungen erfüllt sein.

| Bedingung | Bedeutung |
|---|---|
| `If bank account is:` | Die Regel gilt nur für dieses Konto. Leer lassen, damit sie für jedes Konto gilt |
| `... and amount is` | `Any amount`, `Exactly`, `More than` oder `Less than`, jeweils mit einer Zahl |
| `... and description contains` | Ein oder mehrere Wörter oder Wortfolgen. Die Beschreibung der Transaktion muss jedes davon enthalten. Gross- und Kleinschreibung spielt keine Rolle |

Eine Regel braucht mindestens ein Beschreibungswort. Eine Regel ohne Beschreibungswort greift nie.

### Das Ergebnis

| Feld | Bedeutung |
|---|---|
| `Paid by` oder `Payee` | Der Kunde, der Lieferant oder ein anderer Name, der auf der Transaktion eingetragen wird |
| Zeilen | Eine oder mehrere Zeilen, jede mit `Account` oder `Item` und auf Wunsch mit `Description`, `Tax Code` und `Division` |

Um eine Transaktion aufzuteilen, fügen Sie mehr als eine Zeile hinzu. Jede Zeile erhält entweder die Angabe `Exact amount` oder die Angabe `Percentage`. Prozentanteile beziehen sich auf das, was nach Abzug der genauen Beträge übrig bleibt.

## Beispiele

**Miete an einen Vermieter**

- Beschreibung enthält: `ACME PROPERTY`
- Zeile: Konto `Rent`

**Bankspesen, die immer klein sind**

- Beschreibung enthält: `FEE`
- Betrag ist: `Less than` 50
- Zeile: Konto `Bank charges`

**Eine Telefonrechnung, die zu 30% privat ist**

- Beschreibung enthält: `TELCO MOBILE`
- Zeile 1: Konto `Telephone`, `Percentage` 70
- Zeile 2: Konto `Capital Accounts` → Inhaber → Privatbezüge, `Percentage` 30

**Ein Stammkunde, der per Überweisung zahlt**

- Beschreibung enthält: `BLUE HARBOUR CAFE`
- Bezahlt von: Kunde Blue Harbour Café
- Zeile: Konto `Accounts receivable` → Blue Harbour Café

Manager verrechnet das Geld dann mit der ältesten unbezahlten Rechnung dieses Kunden. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

## Wenn mehr als eine Regel passt

Manager verwendet die genaueste: die Regel, deren Beschreibungswörter zusammen am längsten sind. Eine Regel für `FUEL STATION MAIN ST` hat also Vorrang vor einer Regel für `FUEL`.

## Regeln anwenden

1. Klicken Sie unter `Bank and Cash Accounts` auf die Zahl unter `Uncategorized Receipts` oder `Uncategorized Payments`.
2. Zeilen, zu denen eine Regel passt, zeigen das vorgeschlagene Konto.
3. Wenn ein Vorschlag falsch ist, weil die Regel falsch ist, klicken Sie in der Zeile auf `Edit Bank Rule` und korrigieren Sie die Regel.
4. Markieren Sie die Zeilen, mit denen Sie einverstanden sind, oder markieren Sie alle.
5. Klicken Sie auf `Batch Update`.

Transaktionen, die Sie über `Edit` von Hand kategorisieren, verschwinden sofort aus der Liste. Was Sie markieren, ist also normalerweise nur das, was die Regeln erkannt haben.

## Tipps für gute Regeln

- **Verwenden Sie den kürzesten Text, der eindeutig ist.** Bankbeschreibungen enthalten oft Daten und Referenznummern, die sich ändern. Suchen Sie nach `NETFLIX`, nicht nach `NETFLIX.COM 0412 REF 88213`.
- **Unterscheiden Sie mit der Betragsbedingung** zwei Dinge vom selben Zahlungsempfänger, etwa ein Monatsabonnement und ein Jahresabonnement.
- **Tragen Sie den Namen in der Regel ein.** Importierte Transaktionen kommen ohne Kunden oder Lieferanten an. Mit einer Regel lässt sich `Paid by` oder `Payee` am einfachsten ausfüllen.
- **Lassen Sie Einmaliges weg.** Eine Transaktion, die nicht wiederkommt, ist über `Edit` schneller kategorisiert als mit einer Regel, die Sie nie ein zweites Mal brauchen.
- **Prüfen Sie Vorschläge, bevor Sie sie übernehmen.** Eine Regel, die auf `SHELL` anspricht, spricht auch auf «SHELLEY CONSULTING» an.
- **Räumen Sie auf.** Kennzeichnen Sie Regeln für Lieferanten, mit denen Sie nicht mehr arbeiten, als inaktiv.
