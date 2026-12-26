---
title: "Finanzberichte"
description: "Erstellen Sie eine Erfolgsrechnung, eine Bilanz, eine Geldflussrechnung und einen Eigenkapitalsspiegel, mit Vergleichsspalten."
sourceHash: "3a6493047119"
---
Die Finanzberichte sind die Berichte, die Sie Inhabern, Banken und Steuerbehörden abgeben. Sie finden sie im Reiter `Reports` unter `Financial Statements`.

## Wie Berichte in Manager funktionieren

Berichte werden gespeichert, wie Dokumente.

1. Klicken Sie auf den Namen eines Berichts. Sie sehen die Berichte dieser Art, die Sie früher erstellt haben.
2. Klicken Sie auf `New Report`.
3. Füllen Sie das Formular aus und klicken Sie auf `Create`.

Der Bericht wird jedes Mal neu berechnet, wenn Sie ihn öffnen, und zeigt deshalb immer Ihre aktuellen Daten. Für die Version dieses Jahres öffnen Sie den Bericht des Vorjahres, klicken auf `Clone` und ändern die Datumsangaben.

Manager speichert die Definition des Berichts: seine Datumsangaben, seinen Titel, seine Spalten und Optionen. Die Zahlen speichert Manager nicht. Daraus folgen zwei Dinge:

- Wenn Sie einen gespeicherten Bericht löschen, geht nichts verloren. Sie können ihn neu erstellen und erhalten dieselben Zahlen, weil die Transaktionen unberührt bleiben.
- Sie können einen Bericht schon am ersten Tag des Jahres für das ganze Jahr einrichten. Jedes Mal, wenn Sie ihn öffnen, zeigt er das Jahr bis heute.

Jede Zahl in einem Bericht lässt sich anklicken, um die Transaktionen dahinter zu sehen. Aus einem Bericht heraus können Sie mit `Print` drucken, ein `PDF` erstellen, ihn mit `Email` versenden oder ihn mit `Copy to clipboard` in eine Tabellenkalkulation einfügen.

## Optionen, die die meisten Berichte gemeinsam haben

| Option | Funktion |
|---|---|
| `Title`, `Description` | Die Überschrift des Berichts |
| Spalten | Ein oder mehrere Zeiträume. Siehe unten |
| `Accounting method` | `Accrual basis` oder `Cash basis`. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) |
| `Rounding` | Rundet die Zahlen, zum Beispiel auf ganze Einheiten oder auf Tausender |
| `Groups to collapse` | Zeigt eine Kontengruppe als eine einzige Zeile |
| `Show account codes` | Zeigt die Kontonummern neben den Kontonamen |
| `Exclude zero balances` | Lässt leere Konten weg |
| `Footer` | Text am unteren Rand |

## Vergleichsspalten

Ein Bericht kann mehrere Spalten haben. Jede Spalte hat ihre eigenen Datumsangaben und, bei einigen Berichten, ihre eigene Abteilung.

Klicken Sie auf `Add comparative column`, um eine hinzuzufügen. Anwendungen:

| Sie möchten | Spalten |
|---|---|
| Dieses Jahr gegenüber dem Vorjahr | Zwei Spalten mit den Datumsangaben des jeweiligen Jahres |
| Monat für Monat | Zwölf Spalten, eine pro Monat |
| Filiale für Filiale | Eine Spalte pro [Abteilung](/accountants/divisions-and-projects/), gleiche Datumsangaben |
| Aktuell und kumuliert | Eine Spalte für den Monat, eine für das Jahr bis heute |

## Erfolgsrechnung

Ertrag abzüglich Aufwand für einen Zeitraum. Jede Spalte hat die Datumsangaben `From` und `To`, wahlweise einen Namen und wahlweise eine Abteilung.

Ihr Aufbau, einschliesslich Zwischentotalen wie dem Bruttogewinn, ergibt sich aus der Erfolgsrechnungsseite Ihres [Kontenplans](/accountants/chart-of-accounts/).

So lesen Sie sie:

| Zeile | Frage, die sie beantwortet |
|---|---|
| Verkäufe abzüglich Warenaufwand = Bruttogewinn | Verkaufen Sie für mehr, als die Ware Sie kostet? |
| Bruttogewinn abzüglich Betriebsaufwand | Deckt diese Marge die Kosten für den Betrieb des Unternehmens? |
| `Net profit (loss)` | Was übrig bleibt |

`Profit and Loss Statement by Group` zeigt die Einzelheiten einer Gruppe; das ist nützlich, wenn diese Gruppe im Hauptbericht zusammengeklappt ist.

## Bilanz

Aktiven, Fremdkapital und Eigenkapital an einem Stichtag. Jede Spalte hat ein einziges `Date`.

`Layout` bestimmt die Anordnung:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` (der Gewinnvortrag) enthält den gesamten Gewinn bis zum Berichtsdatum. Eine eigene Zeile «Gewinn des laufenden Jahres» gibt es nicht: Für diese Aufteilung verwenden Sie den Eigenkapitalsspiegel.

`Balance Sheet by Group` zeigt die Einzelheiten einer Gruppe.

## Geldflussrechnung

Erklärt in drei Abschnitten, warum sich der Banksaldo in einem Zeitraum verändert hat:

| Abschnitt | Typischer Inhalt |
|---|---|
| Betriebstätigkeiten | Geld von Kunden, Geld an Lieferanten und Personal, Steuern |
| Investitionstätigkeiten | Kauf und Verkauf von Anlagegütern und Investitionen |
| Finanzierungstätigkeiten | Erhaltene und zurückbezahlte Darlehen, Einlagen und Privatbezüge der Inhaber |

Es gibt sie in zwei Formen: `Direct method` führt das erhaltene und das bezahlte Geld auf, `Indirect method` geht vom Gewinn aus und korrigiert ihn um Posten, die kein Geld sind.

In welchen Abschnitt die Bewegungen eines Kontos fallen, wird beim Konto im Feld `Cash Flow Statement` festgelegt. Gruppen für die Geldflussrechnung erstellen Sie unter `Settings` → `Cash Flow Statement Groups`.

## Eigenkapitalsspiegel

Für jedes Eigenkapitalkonto über einen Zeitraum: Saldo am Anfang, Bewegungen, Saldo am Ende. Für `Retained earnings` zeigt er den Gewinn oder Verlust des Zeitraums als eigene Zeile. Hier sehen Sie den Gewinn des Jahres getrennt von dem früherer Jahre.

## Probebilanz und Hauptbuch

Unter `General Ledger`:

| Bericht | Zeigt |
|---|---|
| `Trial Balance` | Jedes Konto mit seinem Soll- oder Habensaldo. Das Total der Sollsaldi ist gleich dem Total der Habensaldi |
| `General Ledger Summary` | Für jedes Konto: Eröffnungssaldo, Sollbuchungen, Habenbuchungen, Schlusssaldo |
| `General Ledger Transactions` | Jede Buchung, für alle Konten oder für eines |

Das sind die Berichte, nach denen ein Treuhänder oder Revisor fragt.

## Berichte aus Zahlen, die Sie bereits haben

Manchmal brauchen Sie einen Bericht für einen Zeitraum, der nie in Manager erfasst wurde: Eine Bank verlangt die Erfolgsrechnung des Vorjahres, oder Sie möchten frühere Jahre als Vergleichsspalten. Wenn Sie die Totale kennen, zum Beispiel aus einer Tabellenkalkulation, müssen Sie nicht jede Transaktion erfassen.

1. Erstellen Sie einen Journaleintrag mit dem letzten Tag des Zeitraums als Datum.
2. Buchen Sie auf jedem Ertragskonto dessen Total für den Zeitraum ins Haben und auf jedem Aufwandkonto dessen Total ins Soll.
3. Gleichen Sie den Eintrag über `Retained earnings` aus: mit einer Sollbuchung, wenn der Zeitraum einen Gewinn ergab.
4. Erstellen Sie den Bericht `Profit and Loss Statement` für diesen Zeitraum. Wiederholen Sie das für jeden früheren Zeitraum und fügen Sie die Zeiträume als Vergleichsspalten hinzu.

Die Bilanz wird davon nicht berührt, weil der Gewinn ohnehin Teil von `Retained earnings` ist. Siehe [Journaleinträge](/accountants/journal-entries/).

## Budgets und Prognosen

Unter `Forecasts` im Reiter `Reports` gibt es zwei Berichte. Sie funktionieren unterschiedlich.

### Budget

Ein Budget ist ein Plan für einen Zeitraum, den Sie mit dem vergleichen, was tatsächlich geschehen ist. Es wird direkt im Bericht eingegeben.

1. Klicken Sie auf `Profit and Loss Statement (Actual vs Budget)`, dann auf `New Report`.
2. Geben Sie `From` und `To` ein, wählen Sie die `Accounting method` und eine `Division`, wenn das Budget für eine einzelne Abteilung gilt.
3. Fügen Sie für jedes Ertrags- und Aufwandkonto, das Sie budgetieren, eine Zeile mit seinem `Amount` für den Zeitraum hinzu. Geben Sie Ertrag als positive Zahl und Aufwand als negative Zahl ein.
4. Kreuzen Sie bei Bedarf `Exclude zero balances` und `Round decimals` an. Klicken Sie auf `Create`.

Der Bericht zeigt die Ist-Zahlen und die budgetierten Zahlen für diesen Zeitraum nebeneinander. Ein Bericht enthält ein Budget. Für ein Budget pro Monat erstellen Sie das erste, duplizieren es dann mit `Clone` für jeden folgenden Monat und ändern die Datumsangaben und Beträge.

Bauen Sie zuerst Ihren [Kontenplan](/accountants/chart-of-accounts/) auf: Budgetieren können Sie nur für Konten, die es gibt.

### Prognose

Eine Prognose rechnet Ertrag und Aufwand aus einem Anfangsbetrag und einer Wachstumsrate in die Zukunft hoch.

1. Gehen Sie zu `Settings` → `Forecasts` und klicken Sie auf `New Forecast`.
2. Geben Sie das `Date` des ersten Prognosebetrags ein und wählen Sie in `Repeat`, wie oft er sich wiederholt, von `Every day` bis `Every year`, oder `Never` für einen einmaligen Betrag.
3. Wenn er sich wiederholt, geben Sie `Growth` ein: den Prozentsatz, um den jeder Betrag grösser ist als der vorherige. Für einen Rückgang verwenden Sie eine negative Zahl.
4. Fügen Sie für jedes Konto eine Zeile mit seinem anfänglichen `Amount` hinzu. Ertrag ist positiv, Aufwand negativ.
5. Gehen Sie zu `Reports` → `Forecast Profit & Loss Statement` → `New Report` und fügen Sie für jeden Zeitraum, den Sie sehen möchten, eine Spalte hinzu. Dieser Bericht erscheint, sobald Sie eine Prognose haben.

::: example
Eine Prognose mit Datum 1. April, `Every month`, `Growth` 5%, mit Verkäufen von 10,000, ergibt 10,000 im April, 10,500 im Mai und 11,025 im Juni.
:::

Gut zu wissen:

- **Jede Prognose zählt in jedem Prognosebericht mit.** Sie können nicht wählen, welche Prognosen ein Bericht verwendet. Kreuzen Sie bei einer Prognose `Inactive` an, um sie wegzulassen.
- Das können Sie zu Ihrem Vorteil nutzen. Erstellen Sie eine Prognose für Ertrag, der um 5% wächst, und eine andere für Aufwand, der um 2% wächst, und der Bericht fasst beide zusammen.
- Stimmen Sie `Repeat` auf die Spalten ab, die Sie im Bericht zeigen wollen. Für Monatsspalten geben Sie Monatsbeträge ein, die sich mit `Every month` wiederholen.

Wenn Sie mit einer Prognose zufrieden sind, übertragen Sie ihre Zahlen in einen Budgetbericht, um die tatsächlichen Ergebnisse daran zu messen.

## Berichte weitergeben

Geben Sie Berichten klare Titel und nennen Sie den Zeitraum. Wenn Sie jeden Monat dasselbe Paket versenden, behalten Sie von jeder Art einen gespeicherten Bericht und duplizieren Sie ihn jeden Monat.
