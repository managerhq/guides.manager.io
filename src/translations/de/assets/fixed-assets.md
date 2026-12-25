---
title: "Sachanlagen und Abschreibung"
description: "Erfassen Sie Geräte, Fahrzeuge und Gebäude, verteilen Sie deren Kosten auf die Jahre der Nutzung und buchen Sie Verkauf oder Verschrottung."
sourceHash: "60f9b8881bfa"
---
Eine Sachanlage ist etwas, das das Unternehmen kauft, um es mehrere Jahre lang zu nutzen: ein Fahrzeug, eine Maschine, ein Computer, Möbel, ein Gebäude. Ihre Anschaffungskosten sind kein Aufwand des Jahres, in dem Sie sie kaufen. Sie werden über die Nutzungsdauer verteilt. Der Teil, der jedes Jahr als Aufwand gebucht wird, heißt **Abschreibung**.

::: owner
Sie kaufen einen Lieferwagen für 20,000 und rechnen damit, ihn fünf Jahre lang zu nutzen. Würden die gesamten 20,000 den Gewinn dieses Jahres belasten, sähe dieses Jahr furchtbar aus und die nächsten vier zu gut, obwohl der Lieferwagen in jedem Jahr gleich viel geleistet hat. Die Abschreibung weist jedem Jahr seinen Anteil zu.
:::

## Die drei Konten

| Konto | Art | Enthält |
|---|---|---|
| `Fixed assets, at cost` | Vermögen | Was Sie für die Sachanlagen bezahlt haben |
| `Fixed assets, accumulated depreciation` | Vermögen (negativ) | Alle bisher gebuchten Abschreibungen |
| `Fixed assets - depreciation` | Aufwand | Die im Zeitraum gebuchte Abschreibung |

**Buchwert** = Anschaffungskosten − kumulierte Abschreibung. Mit diesem Wert steht die Sachanlage in der Bilanz.

## 1. Die Sachanlage anlegen

Schalten Sie `Fixed Assets` über `Customize` ein. Klicken Sie auf `New Fixed Asset`.

| Feld | Was Sie eintragen |
|---|---|
| `Item code` | Optional: eine Anlagennummer |
| `Item name` | Zum Beispiel „Lieferwagen, ABC-123“ |
| `Description` | Optional: Seriennummer, Standort |
| `Depreciation rate` | Prozent pro Jahr. Wird von der Abschreibungsberechnung verwendet |
| `Division` | Falls Sie Abteilungen verwenden |
| Bestandskonten | Falls Sie eigene angelegt haben, für die Anschaffungskosten und für die kumulierte Abschreibung |
| `Custom depreciation expense account` | Um die Abschreibung dieser Sachanlage auf einem anderen Aufwandskonto zu buchen |

Ein Feld für die Anschaffungskosten gibt es nicht. Die Anschaffungskosten ergeben sich aus dem Geschäftsfall, mit dem Sie die Sachanlage gekauft haben.

## 2. Den Kauf erfassen

Im Zahlungsausgang oder in der Eingangsrechnung für die Sachanlage:

1. Wählen Sie in der Zeile das Konto `Fixed assets, at cost`.
2. Wählen Sie die Sachanlage im Feld `Fixed asset`, das daraufhin erscheint.
3. Geben Sie den Betrag ein.

| Konto | Soll | Haben |
|---|--:|--:|
| Sachanlagen - Anschaffungskosten (Lieferwagen) | 20,000.00 | |
| Bargeld & Bargeldnahes Vermögen | | 20,000.00 |

Im Tab `Fixed Assets` erscheint bei der Sachanlage nun der Wert unter `Acquisition cost`.

Das Anlegen der Sachanlage bucht nichts auf Ihren Konten. Bis Sie den Kauf erfassen, steht sie ohne Anschaffungskosten im Tab `Fixed Assets`. Welchen Beleg Sie verwenden, hängt davon ab, wie Sie bezahlt haben:

| Wie Sie gekauft haben | Erfassen Sie |
|---|---|
| Sofort von einem Bank- oder Kassenkonto bezahlt | Zahlungsausgang |
| Auf Rechnung bei einem Lieferanten | [Eingangsrechnung](/purchases/purchase-invoices/) |
| Jemand hat aus eigener Tasche bezahlt | [Spesenabrechnung](/purchases/expense-claims/) |
| Mit einem Darlehen, das direkt an den Verkäufer ausgezahlt wurde | [Buchung](/accountants/journal-entries/): Soll `Fixed assets, at cost` → Sachanlage, Haben das Darlehenskonto |

::: note Tilgungen gehören nicht zur Sachanlage
Wenn ein Darlehen eine Sachanlage finanziert, legen Sie zuerst ein Verbindlichkeitenkonto für das Darlehen an. Tilgungen gehen auf dieses Darlehenskonto, die Zinsen auf ein Aufwandskonto. Sie ändern weder die Anschaffungskosten noch die Abschreibung noch den Buchwert der Sachanlage.
:::

Spätere Kosten, die die Sachanlage verbessern, etwa ein neuer Motor, werden auf dieselbe Weise hinzugefügt. Reparaturen und Wartung sind gewöhnlicher Aufwand.

Wenn Ihnen die Sachanlage schon gehörte, bevor Sie mit Manager begonnen haben, geben Sie ihre Anschaffungskosten und die bisherige Abschreibung unter `Settings` → `Starting Balances` → `Fixed Assets` ein.

## 3. Die Abschreibung erfassen

Manager schreibt nicht automatisch ab. Sie erfassen die Abschreibung selbst, üblicherweise einmal im Jahr oder einmal im Monat.

Schalten Sie `Depreciation Entries` ein. Klicken Sie auf `New Depreciation Entry`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Der letzte Tag des Zeitraums |
| `Reference`, `Description` | Optional |
| Zeilen | `Fixed asset` und `Amount` für jede Sachanlage |

| Konto | Soll | Haben |
|---|--:|--:|
| Sachanlagen - Abschreibung | 4,000.00 | |
| Sachanlagen - kumulierte AfA (Lieferwagen) | | 4,000.00 |

Manager summiert, was Sie eingeben. Klicken Sie im Tab `Fixed Assets` bei einer Sachanlage auf den Betrag unter `Depreciation`, um alle Abschreibungen zu sehen, die für sie erfasst wurden.

::: example Linear, monatlich
Eine Verpackungsmaschine kostet 10,500 und soll 10 Jahre halten, also 120 Monate. Jeden Monat erfassen Sie 10,500 ÷ 120 = 87.50.
:::

### Manager rechnen lassen

`Reports` → `Depreciation Calculation Worksheet` berechnet die Beträge für Sie.

1. Klicken Sie auf `New Report` und geben Sie den Zeitraum ein.
2. Für jede Sachanlage zeigt der Bericht die von ihm berechnete Abschreibung, die Abschreibung, die Sie für den Zeitraum bereits erfasst haben, und die Differenz.
3. Klicken Sie im Bericht auf `New Depreciation Entry`. Manager füllt eine Abschreibung mit den Differenzen aus, datiert auf den letzten Tag des Zeitraums. Prüfen Sie die Zahlen, ändern Sie sie bei Bedarf und klicken Sie auf `Create`.

Der Bericht rechnet nach der **degressiven** Methode: In jedem Zeitraum wendet er den Wert aus `Depreciation rate` auf den Buchwert zu Beginn des Zeitraums an, anteilig nach der Anzahl der Tage. Sachanlagen, die während des Zeitraums gekauft wurden, werden ab dem Kauftag abgeschrieben.

Zwei Dinge sollten Sie wissen:

- **Arbeiten Sie in zeitlicher Reihenfolge.** Der Bericht geht vom Buchwert jeder Sachanlage am ersten Tag des Zeitraums aus. Wenn die Abschreibung für einen früheren Zeitraum noch nicht erfasst ist, ist dieser Buchwert zu hoch und das Ergebnis ebenfalls. Erfassen Sie frühere Zeiträume zuerst.
- **Der Satz gilt für 365 Tage.** Die Abschreibung eines Tages ist der Jahressatz ÷ 365. Ein Schaltjahr fällt deshalb ganz geringfügig höher aus als ein normales Jahr.

### Zwei Methoden im Vergleich

| Methode | Abschreibung pro Jahr | Verlauf |
|---|---|---|
| Linear | Anschaffungskosten × Satz | Jedes Jahr gleich, bis auf null |
| Degressiv | Buchwert × Satz | Anfangs höher, später niedriger, nie ganz null |

<div data-widget="depreciation"></div>

Wenn Sie linear abschreiben oder nach einer Methode, die Ihre Steuervorschriften vorgeben, berechnen Sie die Beträge selbst und tragen Sie sie in die Abschreibung ein. Der Bericht ist eine Hilfe, keine Pflicht.

## Den Tab „Sachanlagen“ lesen

| Spalte | Bedeutung |
|---|---|
| `Acquisition cost` | Summe dessen, was Sie bezahlt haben |
| `Depreciation` | Kumulierte Abschreibung |
| `Book value` | Anschaffungskosten abzüglich Abschreibung |
| `Status` | `Active` oder `Disposed` |

`Reports` → `Fixed Asset Summary` zeigt Anschaffungskosten, Abschreibung und Buchwert für einen Zeitraum: ein Anlagenverzeichnis.

## 4. Eine Sachanlage verkaufen oder verschrotten

Wenn eine Sachanlage verkauft, verschrottet, verloren oder verschenkt wird, nehmen Sie sie aus der Bilanz. Sonst wachsen Anschaffungskosten und kumulierte Abschreibung immer weiter um Sachanlagen, die Sie gar nicht mehr besitzen.

Gehen Sie in dieser Reihenfolge vor:

1. **Buchen Sie die Abschreibung** bis zum Abgangsdatum, falls das Ihren Bilanzierungsgrundsätzen entspricht.
2. **Wenn Sie die Sachanlage verkauft haben, erfassen Sie zuerst den Verkauf.** Erfassen Sie einen Zahlungseingang (oder eine Ausgangsrechnung, wenn der Käufer später zahlt) mit einem Datum am oder vor dem Abgangsdatum. Wählen Sie in der Zeile das Konto `Fixed assets, at cost` und dann die Sachanlage, und geben Sie den Verkaufspreis ein. Das verringert den Wert, mit dem die Sachanlage in Ihren Büchern steht.
3. **Kennzeichnen Sie sie als abgegangen.** Bearbeiten Sie die Sachanlage, setzen Sie das Häkchen bei `Disposed fixed asset`, geben Sie das Datum im Feld `Date of disposal` ein und klicken Sie auf `Update`.

Zum Abgangsdatum bucht Manager alles aus, was für die Sachanlage noch auf `Fixed assets, at cost` und auf `Fixed assets, accumulated depreciation` steht, und stellt die Differenz in das Aufwandskonto `Fixed assets - loss on disposal` ein. Wenn Sie ein anderes Konto verwenden möchten, wählen Sie es im Feld `Account`, das neben dem Datum erscheint.

Weil der Verkaufspreis bereits von der Sachanlage abgezogen wurde, landet auf `Fixed assets - loss on disposal` der Buchwert abzüglich des Verkaufspreises: Ihr Verlust aus dem Verkauf. Haben Sie über dem Buchwert verkauft, ist es ein negativer Aufwand, also ein Gewinn. Haben Sie die Sachanlage verschrottet und nichts dafür bekommen, ist es der gesamte Buchwert.

::: example
Der Lieferwagen hat 20,000 gekostet und eine kumulierte Abschreibung von 12,000, sein Buchwert beträgt also 8,000. Sie verkaufen ihn für 9,500.

Der Zahlungseingang:

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeldnahes Vermögen | 9,500.00 | |
| Sachanlagen - Anschaffungskosten (Lieferwagen) | | 9,500.00 |

Der Abgang, von Manager gebucht:

| Konto | Soll | Haben |
|---|--:|--:|
| Sachanlagen - kumulierte AfA (Lieferwagen) | 12,000.00 | |
| Sachanlagen - Anschaffungskosten (Lieferwagen) | | 10,500.00 |
| Verluste aus Anlagenverkäufen | | 1,500.00 |

Ein Habenbetrag von 1,500 auf einem Aufwandskonto: ein Gewinn aus dem Verkauf von 1,500.
:::

::: warning Erfassen Sie den Verkauf, bevor Sie das Häkchen setzen
Eine abgegangene Sachanlage kann in neuen Geschäftsfällen nicht mehr gewählt werden, und in den Abgang fließen nur Beträge mit einem Datum am oder vor dem Abgangsdatum ein. Wenn Sie den Abgang der Sachanlage bereits erfasst haben, entfernen Sie entweder das Häkchen, erfassen den Verkauf und setzen es wieder, oder Sie erfassen den Zahlungseingang direkt auf `Fixed assets - loss on disposal`. Der Gewinn ist in beiden Fällen derselbe.
:::

`Reports` → `Fixed Asset Summary` zeigt den gesamten Verlauf für einen Zeitraum. Für jede Sachanlage stehen Käufe unter `Acquisition cost`, ein wie oben erfasster Verkauf unter `Consideration received` und die beim Abgang ausgebuchten Beträge unter `Profit (loss)`. Ein Verkauf, der direkt auf `Fixed assets - loss on disposal` erfasst wurde, erscheint in diesem Bericht nicht, weil er nicht auf die Sachanlage gebucht wurde.

Eine abgegangene Sachanlage bleibt mit dem Status `Disposed` im Tab `Fixed Assets` stehen, und ihr Verlauf bleibt erhalten.

## Die gesamten Anschaffungskosten im ersten Jahr abschreiben

Manche Steuervorschriften erlauben es, die vollen Anschaffungskosten einer Sachanlage im Jahr des Kaufs abzuziehen. Legen Sie die Sachanlage trotzdem an und erfassen Sie den Kauf wie oben. Erfassen Sie dann eine Abschreibung über die gesamten Anschaffungskosten. Die Sachanlage bleibt mit einem Buchwert von null in Ihrem Anlagenverzeichnis, und genau das wollen Sie: Sie gehört Ihnen weiterhin, und wenn Sie sie später verkaufen, ist der Verkaufspreis ein Gewinn.

Wenn solche Vorschriften verlangen, dass die Sachanlage eine bestimmte Zahl von Jahren in Gebrauch bleibt, behalten Sie den Überblick mit [benutzerdefinierten Feldern](/customize/custom-fields/) für Sachanlagen, zum Beispiel für das Datum der Inbetriebnahme, die angewandte Methode und das Datum, an dem die Frist endet. Als Spalten angezeigt, machen sie den Tab `Fixed Assets` zu einem Verzeichnis, in dem Sie nachsehen können, bevor Sie etwas abgeben.

## Geringwertige Wirtschaftsgüter

Die meisten Unternehmen legen eine Grenze fest, unterhalb derer ein Kauf einfach Aufwand ist, auch wenn der Gegenstand jahrelang hält: ein Hefter, ein Stuhl. Möglicherweise geben Ihre Steuervorschriften diese Grenze vor.
