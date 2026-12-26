---
title: "Benutzerdefinierte Berichte und erweiterte Abfragen"
navTitle: "Benutzerdefinierte Berichte"
description: "Erstellen Sie Ihren eigenen Bericht aus dem Hauptbuch oder Ihre eigene Ansicht einer beliebigen Liste, indem Sie Spalten, Filter, Sortierung und Gruppierung wählen."
sourceHash: "1ab2f21e90d6"
---
Wenn kein integrierter Bericht Ihre Frage beantwortet, bietet Manager zwei Werkzeuge, mit denen Sie Ihren eigenen gestalten können. Beide verwenden dieselben vier Bausteine:

| Baustein | Legt fest |
|---|---|
| `Select` | Welche Spalten angezeigt werden |
| `Where` | Welche Zeilen aufgenommen werden |
| `Order by` | Wie sortiert wird |
| `Group by` | Wonach Totale gebildet werden |

`Select` ist immer vorhanden. Die anderen drei sind Kontrollkästchen: Kreuzen Sie eines an, um seine Zeilen hinzuzufügen.

| | Benutzerdefinierte Berichte | Erweiterte Abfragen |
|---|---|---|
| Arbeiten mit | Den Transaktionen des Hauptbuchs: jeder Buchung des Unternehmens | Den Zeilen eines Reiters, zum Beispiel Debitorenrechnungen oder Kunden |
| Zu finden unter | `Reports` → `Custom Reports` | Der Auswahlliste neben `Search` in jeder Liste |
| Geeignet für | «Aufwand pro Lieferant», «Verkäufe pro Projekt und Monat» | «Unbezahlte Rechnungen über 1,000», «Kunden in einer Stadt» |

## Erweiterte Abfragen

Eine erweiterte Abfrage ist eine gespeicherte Ansicht einer Liste.

### Eine Abfrage erstellen

1. Öffnen Sie den Reiter, zum Beispiel `Sales Invoices`.
2. Öffnen Sie die Auswahlliste neben dem Feld `Search` und klicken Sie auf `New Advanced Query`.
3. Geben Sie ihr unter `Name` einen Namen.
4. Wählen Sie in `Select` die Spalten.
5. Fügen Sie bei Bedarf Bedingungen, Sortierung und Gruppierung hinzu.
6. Klicken Sie auf `Create`.

Die Abfrage wird für diesen Reiter gespeichert. Wählen Sie sie in derselben Auswahlliste aus, wann immer Sie sie brauchen.

### Bedingungen

Jede Bedingung vergleicht eine Spalte mit einem Wert: ist gleich, enthält, ist grösser als, ist leer und so weiter. Eine Zeile wird nur angezeigt, wenn alle Bedingungen erfüllt sind.

### Gruppierung

Gruppieren Sie nach einer Spalte, um eine Zeile pro Wert zu erhalten. Zahlenspalten werden zusammengezählt.

### Beispiele

| Reiter | Abfrage | Einrichtung |
|---|---|---|
| `Sales Invoices` | Überfällig pro Kunde | Bedingung: `Status` ist `Overdue`. Gruppieren nach `Customer`. Spalten: `Customer`, `Balance due` |
| `Sales Invoices` | Rechnungen dieses Monats | Bedingung: `Issue date` liegt im Monat. Sortieren nach `Issue date` |
| `Payments` | Zahlungen an einen Empfänger | Bedingung: `Payee` enthält den Namen |
| `Inventory Items` | Artikel, die nachzubestellen sind | Bedingung: `Qty to order` ist grösser als 0. Spalten: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kunden über ihrer Limite | Bedingung: `Available credit` ist kleiner als 0 |

Benutzerdefinierte Felder können als Spalten, Bedingungen und Gruppen verwendet werden. Das ist der wichtigste Grund, sie hinzuzufügen: siehe [Benutzerdefinierte Felder](/customize/custom-fields/).

Mit `Copy to clipboard` übernehmen Sie das Ergebnis in eine Tabellenkalkulation.

## Benutzerdefinierte Berichte

Ein benutzerdefinierter Bericht fragt das Hauptbuch ab: jede Soll- und Habenbuchung, die Manager aus Ihren Dokumenten ableitet.

### Einen Bericht erstellen

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Geben Sie unter `Name` einen Namen ein und den Zeitraum in `From` und `To`.
3. Wählen Sie unter `Accounting method` die Methode.
4. Bauen Sie die Abfrage mit `Select` auf, bei Bedarf mit Bedingungen, Sortierung und Gruppierung.
5. Klicken Sie auf `Create`.

Jede Zeile unter `Select` wird zu einer Spalte. Ist der Feldname lang, geben Sie in `Alias` eine kürzere Überschrift dafür ein. Wenn `Group by` angekreuzt ist, können Sie zusätzlich `Groups to collapse` ankreuzen; dann wird jede Gruppe als eine einzige Totalzeile gezeigt.

### Was Sie abfragen können

Jede Buchung im Hauptbuch kennt ihr Datum, ihr Konto, ihren Betrag, das Dokument, aus dem sie stammt, und wo zutreffend den Kunden, den Lieferanten, den Inventarartikel, das Projekt, die Abteilung und das Steuerkennzeichen. Sie können also zum Beispiel fragen:

| Frage | Gruppieren nach | Bedingung |
|---|---|---|
| Aufwand pro Lieferant | Lieferant | Konto liegt in Ihren Aufwandgruppen |
| Verkäufe pro Projekt | Projekt | Konto ist Ihr Verkaufskonto |
| Ausgaben pro Abteilung und Konto | Abteilung, Konto | – |

Beginnen Sie mit einer kleinen Auswahl und einem kurzen Zeitraum, schauen Sie sich das Ergebnis an und verfeinern Sie dann.

Über zwei Dinge stolpert man leicht:

- **Zeilen sind Buchungen, keine Dokumente.** Eine Debitorenrechnung über einen Inventarartikel bucht auf Debitoren, Verkäufe, Steuer, Lagerbestand und Warenaufwand; ohne Bedingung erscheint sie also mehrmals. Fügen Sie unter `Where` eine Bedingung für das Konto hinzu, um nur die gewünschten Buchungen zu behalten.
- **Bedingungen werden mit «und» verknüpft.** Eine Buchung muss jede einzelne erfüllen. Ein «oder» gibt es nicht: Um «dies oder das» zu erhalten, schliessen Sie stattdessen alles andere aus.

Um eine Variante eines Berichts zu erstellen, öffnen Sie ihn mit `View`, klicken Sie auf `Clone` und ändern Sie die Kopie.

## Wann Sie was verwenden

| Sie möchten | Verwenden Sie |
|---|---|
| Andere Spalten in einer Liste | `Edit columns`: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) |
| Eine gefilterte oder mit Totalen versehene Liste von Dokumenten | Eine erweiterte Abfrage |
| Totale von Kontobewegungen nach einer bestimmten Dimension | Einen benutzerdefinierten Bericht |
| Standardberichte | Die [integrierten Berichte](/reports/all-reports/) |
