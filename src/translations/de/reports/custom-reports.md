---
title: "Benutzerdefinierte Berichte und erweiterte Abfragen"
navTitle: "Benutzerdefinierte Berichte"
description: "Erstellen Sie Ihren eigenen Bericht aus dem Hauptbuch oder Ihre eigene Ansicht einer beliebigen Liste, indem Sie Spalten, Filter, Sortierung und Gruppierung wählen."
sourceHash: "1ab2f21e90d6"
---
Wenn kein integrierter Bericht Ihre Frage beantwortet, bietet Manager zwei Werkzeuge, mit denen Sie Ihren eigenen entwerfen. Beide verwenden dieselben vier Bausteine:

| Baustein | Legt fest |
|---|---|
| `Select` | Welche Spalten angezeigt werden |
| `Where` | Welche Zeilen aufgenommen werden |
| `Order by` | Wie sortiert wird |
| `Group by` | Wonach summiert wird |

`Select` ist immer vorhanden. Die anderen drei sind Kontrollkästchen: Aktivieren Sie eines, um seine Zeilen hinzuzufügen.

| | Benutzerdefinierte Berichte | Erweiterte Abfragen |
|---|---|---|
| Arbeiten mit | Den Buchungen des Hauptbuchs: jeder Buchung der Firma | Den Zeilen eines Tabs, zum Beispiel Ausgangsrechnungen oder Kunden |
| Zu finden unter | `Reports` → `Custom Reports` | Der Auswahlliste neben `Search` in jeder Liste |
| Geeignet für | „Aufwendungen je Lieferant“, „Umsätze je Projekt und Monat“ | „Unbezahlte Rechnungen über 1,000“, „Kunden in einer Stadt“ |

## Erweiterte Abfragen

Eine erweiterte Abfrage ist eine gespeicherte Ansicht einer Liste.

### Eine Abfrage erstellen

1. Öffnen Sie den Tab, zum Beispiel `Sales Invoices`.
2. Öffnen Sie die Auswahlliste neben dem Feld `Search` und klicken Sie auf `New Advanced Query`.
3. Geben Sie ihr unter `Name` einen Namen.
4. Wählen Sie in `Select` die Spalten.
5. Fügen Sie bei Bedarf Bedingungen, Sortierung und Gruppierung hinzu.
6. Klicken Sie auf `Create`.

Die Abfrage wird für diesen Tab gespeichert. Wählen Sie sie in derselben Auswahlliste aus, wann immer Sie sie brauchen.

### Bedingungen

Jede Bedingung vergleicht eine Spalte mit einem Wert: ist gleich, enthält, ist größer als, ist leer und so weiter. Eine Zeile wird nur angezeigt, wenn alle Bedingungen erfüllt sind.

### Gruppierung

Gruppieren Sie nach einer Spalte, um eine Zeile je Wert zu erhalten. Zahlenspalten werden summiert.

### Beispiele

| Tab | Abfrage | Einrichtung |
|---|---|---|
| `Sales Invoices` | Überfällig je Kunde | Bedingung: `Status` ist `Overdue`. Gruppieren nach `Customer`. Spalten: `Customer`, `Balance due` |
| `Sales Invoices` | Rechnungen dieses Monats | Bedingung: `Issue date` liegt im Monat. Sortieren nach `Issue date` |
| `Payments` | Zahlungen an einen Empfänger | Bedingung: `Payee` enthält den Namen |
| `Inventory Items` | Nachzubestellende Artikel | Bedingung: `Qty to order` ist größer als 0. Spalten: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kunden über ihrem Limit | Bedingung: `Available credit` ist kleiner als 0 |

Benutzerdefinierte Felder können als Spalten, Bedingungen und Gruppen verwendet werden. Das ist der wichtigste Grund, sie anzulegen: siehe [Benutzerdefinierte Felder](/customize/custom-fields/).

Mit `Copy to clipboard` übernehmen Sie das Ergebnis in eine Tabellenkalkulation.

## Benutzerdefinierte Berichte

Ein benutzerdefinierter Bericht fragt das Hauptbuch ab: jede Soll- und Habenbuchung, die Manager aus Ihren Belegen ableitet.

### Einen Bericht erstellen

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Geben Sie unter `Name` einen Namen ein und den Zeitraum in `From` und `To`.
3. Wählen Sie unter `Accounting method` die Methode.
4. Bauen Sie die Abfrage mit `Select` auf, bei Bedarf mit Bedingungen, Sortierung und Gruppierung.
5. Klicken Sie auf `Create`.

Jede Zeile unter `Select` wird zu einer Spalte. Ist der Feldname lang, geben Sie in `Alias` eine kürzere Überschrift dafür ein. Wenn `Group by` aktiviert ist, können Sie zusätzlich `Groups to collapse` aktivieren; dann wird jede Gruppe als eine einzige Summenzeile gezeigt.

### Was Sie abfragen können

Jede Buchung im Hauptbuch kennt ihr Datum, ihr Konto, ihren Betrag, den Beleg, aus dem sie stammt, und gegebenenfalls den Kunden, den Lieferanten, den Lagerartikel, das Projekt, die Abteilung und den Steuersatz. Sie können also zum Beispiel fragen:

| Frage | Gruppieren nach | Bedingung |
|---|---|---|
| Aufwendungen je Lieferant | Lieferant | Konto liegt in Ihren Aufwandsgruppen |
| Umsätze je Projekt | Projekt | Konto ist Ihr Erlöskonto |
| Ausgaben je Abteilung und Konto | Abteilung, Konto | – |

Beginnen Sie mit einer kleinen Auswahl und einem kurzen Zeitraum, sehen Sie sich das Ergebnis an und verfeinern Sie dann.

Zwei Dinge führen oft zu Überraschungen:

- **Zeilen sind Buchungen, keine Belege.** Eine Ausgangsrechnung über einen Lagerartikel bucht auf Forderungen, Erlöse, Steuer, Lagerbestand und Wareneinsatz, ohne Bedingung erscheint sie also mehrfach. Fügen Sie unter `Where` eine Bedingung für das Konto hinzu, um nur die gewünschten Buchungen zu behalten.
- **Bedingungen werden mit „und“ verknüpft.** Eine Buchung muss jede einzelne erfüllen. Ein „oder“ gibt es nicht: Um „dies oder das“ zu erhalten, schließen Sie stattdessen alles andere aus.

Um eine Variante eines Berichts zu erstellen, öffnen Sie ihn mit `View`, klicken Sie auf `Clone` und ändern Sie die Kopie.

## Wann Sie was verwenden

| Sie möchten | Verwenden Sie |
|---|---|
| Andere Spalten in einer Liste | `Edit columns`: siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/) |
| Eine gefilterte oder summierte Liste von Belegen | Eine erweiterte Abfrage |
| Summen von Kontobewegungen nach einer bestimmten Dimension | Einen benutzerdefinierten Bericht |
| Standardberichte | Die [integrierten Berichte](/reports/all-reports/) |
