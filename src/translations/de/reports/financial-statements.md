---
title: "Geschäftsberichte"
description: "Erstellen Sie eine Gewinn- und Verlustrechnung, eine Bilanz, eine Kapitalflussrechnung und einen Eigenkapitalspiegel, mit Vergleichsspalten."
sourceHash: "3a6493047119"
---
Die Geschäftsberichte sind die Berichte, die Sie Eigentümern, Banken und Finanzbehörden vorlegen. Sie finden sie im Tab `Reports` unter `Financial Statements`.

## So funktionieren Berichte in Manager

Berichte werden gespeichert, wie Belege.

1. Klicken Sie auf den Namen eines Berichts. Sie sehen die Berichte dieser Art, die Sie bereits erstellt haben.
2. Klicken Sie auf `New Report`.
3. Füllen Sie das Formular aus und klicken Sie auf `Create`.

Der Bericht wird bei jedem Öffnen neu berechnet, er gibt also immer Ihre aktuellen Daten wieder. Für die Fassung dieses Jahres öffnen Sie die des Vorjahres, klicken auf `Clone` und ändern die Daten.

Manager speichert die Definition des Berichts: seine Daten, seine Überschrift, seine Spalten und Optionen. Die Zahlen speichert Manager nicht. Daraus folgt zweierlei:

- Wenn Sie einen gespeicherten Bericht löschen, geht nichts verloren. Sie können ihn erneut erstellen und erhalten dieselben Zahlen, weil die Geschäftsfälle unberührt bleiben.
- Sie können einen Bericht schon am ersten Tag des Jahres für das ganze Jahr einrichten. Bei jedem Öffnen zeigt er das Jahr bis zum aktuellen Stand.

Jede Zahl in einem Bericht lässt sich anklicken, um die Geschäftsfälle dahinter zu sehen. Aus einem Bericht heraus können Sie `Print` wählen, ein `PDF` erzeugen, ihn mit `Email` versenden oder ihn mit `Copy to clipboard` in eine Tabellenkalkulation einfügen.

## Optionen, die die meisten Berichte gemeinsam haben

| Option | Funktion |
|---|---|
| `Title`, `Description` | Die Überschrift des Berichts |
| Spalten | Ein oder mehrere Zeiträume. Siehe unten |
| `Accounting method` | `Accrual basis` oder `Cash basis`. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) |
| `Rounding` | Rundet Zahlen, zum Beispiel auf ganze Einheiten oder Tausender |
| `Groups to collapse` | Zeigt eine Kontengruppe als eine einzige Zeile |
| `Show account codes` | Zeigt Kontonummern neben den Kontonamen |
| `Exclude zero balances` | Lässt leere Konten weg |
| `Footer` | Text am unteren Rand |

## Vergleichsspalten

Ein Bericht kann mehrere Spalten haben. Jede Spalte hat ihre eigenen Daten und, in manchen Berichten, ihre eigene Abteilung.

Klicken Sie auf `Add comparative column`, um eine hinzuzufügen. Anwendungen:

| Sie möchten | Spalten |
|---|---|
| Dieses Jahr gegenüber dem Vorjahr | Zwei Spalten mit den Daten des jeweiligen Jahres |
| Monat für Monat | Zwölf Spalten, eine je Monat |
| Niederlassung für Niederlassung | Eine Spalte je [Abteilung](/accountants/divisions-and-projects/), gleiche Daten |
| Aktuell und kumuliert | Eine Spalte für den Monat, eine für das Jahr bis heute |

## Gewinn- und Verlustrechnung

Erträge abzüglich Aufwendungen eines Zeitraums. Jede Spalte hat die Daten `From` und `To`, wahlweise einen Namen und wahlweise eine Abteilung.

Ihr Aufbau, einschließlich Zwischensummen wie dem Rohgewinn, ergibt sich aus der Seite der Gewinn- und Verlustrechnung in Ihrem [Kontenplan](/accountants/chart-of-accounts/).

So lesen Sie sie:

| Zeile | Welche Frage sie beantwortet |
|---|---|
| Umsatz abzüglich Wareneinsatz = Rohgewinn | Verkaufen Sie zu einem höheren Preis, als die Ware Sie kostet? |
| Rohgewinn abzüglich Betriebsaufwendungen | Deckt diese Marge die Kosten des Geschäftsbetriebs? |
| `Net profit (loss)` | Was übrig bleibt |

Der Bericht `Profit and Loss Statement by Group` zeigt die Einzelheiten einer Gruppe. Das ist nützlich, wenn diese Gruppe im Hauptbericht zusammengefasst ist.

## Bilanz

Vermögen, Verbindlichkeiten und Eigenkapital zu einem Stichtag. Jede Spalte hat ein einzelnes Datum im Feld `Date`.

`Layout` bestimmt die Anordnung:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` enthält den gesamten Gewinn bis zum Berichtsdatum. Eine eigene Zeile „Ergebnis des laufenden Jahres“ gibt es nicht: Für diese Aufgliederung verwenden Sie den Eigenkapitalspiegel.

Der Bericht `Balance Sheet by Group` zeigt die Einzelheiten einer Gruppe.

## Kapitalflussrechnung

Erklärt in drei Abschnitten, warum sich der Banksaldo in einem Zeitraum verändert hat:

| Abschnitt | Typischer Inhalt |
|---|---|
| Betriebliche Tätigkeit | Geld von Kunden, Geld an Lieferanten und Personal, Steuer |
| Investitionstätigkeit | Kauf und Verkauf von Ausstattung und Investments |
| Finanzierungstätigkeit | Aufgenommene und getilgte Darlehen, Einlagen und Entnahmen der Eigentümer |

Es gibt sie in zwei Formen: `Direct method` führt das erhaltene und gezahlte Geld auf, `Indirect method` geht vom Gewinn aus und bereinigt ihn um Posten, die nicht zahlungswirksam sind.

In welchen Abschnitt die Bewegungen eines Kontos fallen, wird beim Konto im Feld `Cash Flow Statement` festgelegt. Gruppen für die Kapitalflussrechnung legen Sie unter `Settings` → `Cash Flow Statement Groups` an.

## Eigenkapitalspiegel

Für jedes Eigenkapitalkonto in einem Zeitraum: Saldo am Anfang, Bewegungen, Saldo am Ende. Für `Retained earnings` zeigt er den Gewinn oder Verlust des Zeitraums als eigene Zeile. Hier sehen Sie den Gewinn des Jahres getrennt von dem früherer Jahre.

## Saldenbilanz und Hauptbuch

Unter `General Ledger`:

| Bericht | Zeigt |
|---|---|
| `Trial Balance` | Jedes Konto mit seinem Soll- oder Habensaldo. Die Summe im Soll entspricht der Summe im Haben |
| `General Ledger Summary` | Für jedes Konto: Anfangsbestand, Sollbuchungen, Habenbuchungen, Schlussbestand |
| `General Ledger Transactions` | Jede Buchung, für alle Konten oder für eines |

Nach diesen Berichten fragt ein Steuerberater oder Wirtschaftsprüfer.

## Berichte aus Zahlen, die Sie bereits haben

Manchmal brauchen Sie einen Bericht für einen Zeitraum, der nie in Manager erfasst wurde: Eine Bank verlangt die Gewinn- und Verlustrechnung des Vorjahres, oder Sie möchten frühere Jahre als Vergleichsspalten. Wenn Sie die Summen kennen, zum Beispiel aus einer Tabellenkalkulation, müssen Sie nicht jeden Geschäftsfall erfassen.

1. Erstellen Sie eine Buchung mit dem Datum des letzten Tags des Zeitraums.
2. Buchen Sie bei jedem Ertragskonto dessen Summe für den Zeitraum ins Haben und bei jedem Aufwandskonto dessen Summe ins Soll.
3. Gleichen Sie die Buchung über `Retained earnings` aus: im Soll, wenn der Zeitraum mit einem Gewinn abschloss.
4. Erstellen Sie den Bericht `Profit and Loss Statement` für diesen Zeitraum. Wiederholen Sie das für jeden früheren Zeitraum und fügen Sie die Zeiträume als Vergleichsspalten hinzu.

Die Bilanz ändert sich dadurch nicht, weil der Gewinn ohnehin Teil von `Retained earnings` ist. Siehe [Buchungen](/accountants/journal-entries/).

## Budgets und Prognosen

Unter `Forecasts` im Tab `Reports` gibt es zwei Berichte. Sie funktionieren unterschiedlich.

### Budget

Ein Budget ist ein Plan für einen Zeitraum, den Sie mit dem vergleichen, was tatsächlich geschehen ist. Es wird direkt im Bericht eingegeben.

1. Klicken Sie auf `Profit and Loss Statement (Actual vs Budget)` und dann auf `New Report`.
2. Füllen Sie `From` und `To` aus, wählen Sie unter `Accounting method` die Methode und unter `Division` eine Abteilung, wenn das Budget für eine einzelne Abteilung gilt.
3. Fügen Sie für jedes Ertrags- und Aufwandskonto, das Sie budgetieren, eine Zeile hinzu und tragen Sie unter `Amount` den Betrag für den Zeitraum ein. Geben Sie Erträge als positive und Aufwendungen als negative Zahlen ein.
4. Aktivieren Sie bei Bedarf `Exclude zero balances` und `Round decimals`. Klicken Sie auf `Create`.

Der Bericht zeigt Ist- und Budgetzahlen für diesen Zeitraum nebeneinander. Ein Bericht enthält ein Budget. Für ein Budget je Monat erstellen Sie das erste, kopieren es dann mit `Clone` für jeden folgenden Monat und ändern Daten und Beträge.

Legen Sie zuerst Ihren [Kontenplan](/accountants/chart-of-accounts/) an: Budgetieren können Sie nur für Konten, die es gibt.

### Prognose

Eine Prognose rechnet Erträge und Aufwendungen aus einem Anfangsbetrag und einer Wachstumsrate in die Zukunft hoch.

1. Gehen Sie zu `Settings` → `Forecasts` und klicken Sie auf `New Forecast`.
2. Geben Sie unter `Date` das Datum des ersten Prognosebetrags ein und wählen Sie unter `Repeat`, wie oft er sich wiederholt, von `Every day` bis `Every year`, oder `Never` für einen einmaligen Betrag.
3. Wenn er sich wiederholt, füllen Sie `Growth` aus: den Prozentsatz, um den jeder Betrag größer ist als der vorherige. Für einen Rückgang verwenden Sie eine negative Zahl.
4. Fügen Sie für jedes Konto eine Zeile hinzu und tragen Sie unter `Amount` den Anfangsbetrag ein. Erträge sind positiv, Aufwendungen negativ.
5. Gehen Sie zu `Reports` → `Forecast Profit & Loss Statement` → `New Report` und fügen Sie für jeden Zeitraum, den Sie sehen möchten, eine Spalte hinzu. Dieser Bericht erscheint, sobald Sie eine Prognose haben.

::: example
Eine Prognose mit dem Datum 1. April, `Every month`, `Growth` 5% und einem Umsatz von 10,000 ergibt 10,000 im April, 10,500 im Mai und 11,025 im Juni.
:::

Gut zu wissen:

- **Jede Prognose zählt in jedem Prognosebericht mit.** Sie können nicht auswählen, welche ein Bericht verwendet. Aktivieren Sie bei einer Prognose `Inactive`, um sie auszuschließen.
- Das können Sie zu Ihrem Vorteil nutzen. Legen Sie eine Prognose für Erträge an, die um 5% wachsen, und eine weitere für Aufwendungen, die um 2% wachsen, und der Bericht fasst beide zusammen.
- Stimmen Sie `Repeat` auf die Spalten ab, die Sie im Bericht zeigen wollen. Für Monatsspalten geben Sie Monatsbeträge ein, die sich mit `Every month` wiederholen.

Wenn Sie mit einer Prognose zufrieden sind, übertragen Sie ihre Zahlen in einen Budgetbericht, um die tatsächlichen Ergebnisse daran zu messen.

## Berichte weitergeben

Geben Sie Berichten klare Überschriften und nennen Sie darin den Zeitraum. Wenn Sie jeden Monat dasselbe Paket versenden, behalten Sie von jeder Art einen gespeicherten Bericht und kopieren Sie ihn jeden Monat.
