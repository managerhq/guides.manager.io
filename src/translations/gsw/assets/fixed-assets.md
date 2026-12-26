---
title: "Anlagevermögen und Abschreibung"
description: "Erfassen Sie Geräte, Fahrzeuge und Gebäude, verteilen Sie deren Kosten auf die Jahre der Nutzung und buchen Sie Verkauf oder Entsorgung richtig."
sourceHash: "60f9b8881bfa"
---
Ein Anlagegut ist etwas, das das Unternehmen kauft, um es mehrere Jahre zu nutzen: ein Fahrzeug, eine Maschine, ein Computer, Mobiliar, ein Gebäude. Manager führt Anlagegüter unter der Bezeichnung «Anlagevermögen». Die Anschaffungskosten sind kein Aufwand des Jahres, in dem Sie kaufen. Sie werden über die Nutzungsdauer verteilt. Der Teil, der jedem Jahr belastet wird, heisst **Abschreibung**.

::: owner
Sie kaufen einen Lieferwagen für 20,000 und rechnen damit, ihn fünf Jahre zu nutzen. Würden die ganzen 20,000 den Gewinn dieses Jahres belasten, sähe dieses Jahr miserabel aus und die nächsten vier zu gut, obwohl der Lieferwagen in jedem Jahr gleich viel geleistet hat. Die Abschreibung belastet jedem Jahr einen Anteil.
:::

## Die drei Konten

| Konto | Art | Enthält |
|---|---|---|
| `Fixed assets, at cost` | Aktivkonto | Was Sie für die Anlagegüter bezahlt haben |
| `Fixed assets, accumulated depreciation` | Aktivkonto (negativ) | Alle bisher gebuchten Abschreibungen |
| `Fixed assets - depreciation` | Aufwandkonto | Die in der Periode gebuchte Abschreibung |

**Buchwert** = Anschaffungskosten − kumulierte Abschreibungen. Zu diesem Wert steht das Anlagegut in der Bilanz.

## 1. Das Anlagegut erstellen

Schalten Sie `Fixed Assets` über `Customize` ein. Klicken Sie auf `New Fixed Asset`.

| Feld | Was Sie eingeben |
|---|---|
| `Item code` | Freiwillig: eine Anlagenummer |
| `Item name` | Zum Beispiel «Lieferwagen, ABC-123» |
| `Description` | Freiwillig: Seriennummer, Standort |
| `Depreciation rate` | Prozent pro Jahr. Wird vom Arbeitsblatt für die Abschreibung verwendet |
| `Division` | Falls Sie Abteilungen verwenden |
| Kontrollkonten | Falls Sie eigene erstellt haben, für die Anschaffungskosten und für die kumulierten Abschreibungen |
| `Custom depreciation expense account` | Um die Abschreibung dieses Anlageguts einem anderen Aufwandkonto zu belasten |

Ein Feld für die Anschaffungskosten gibt es nicht. Die Kosten stammen aus der Transaktion, mit der Sie das Anlagegut gekauft haben.

## 2. Den Kauf erfassen

In der Zahlung oder Kreditorenrechnung für das Anlagegut:

1. Wählen Sie auf der Zeile das Konto `Fixed assets, at cost`.
2. Wählen Sie das Anlagegut im Feld `Fixed asset`, das nun erscheint.
3. Geben Sie den Betrag ein.

| Konto | Soll | Haben |
|---|--:|--:|
| Anlagevermögen, zu Anschaffungskosten (Lieferwagen) | 20,000.00 | |
| Bargeld & Bargeld nahes Vermögen | | 20,000.00 |

Im Reiter `Fixed Assets` erscheint beim Anlagegut nun ein Betrag unter `Acquisition cost`.

Das Erstellen des Anlageguts bucht nichts in Ihren Konten. Bis Sie den Kauf erfassen, steht es ohne Anschaffungskosten im Reiter `Fixed Assets`. Welches Dokument Sie verwenden, hängt davon ab, wie Sie bezahlt haben:

| Wie Sie gekauft haben | Erfassen Sie |
|---|---|
| Sofort von einem Bank- oder Kassenkonto bezahlt | Zahlung |
| Auf Rechnung bei einem Lieferanten | [Kreditorenrechnung](/purchases/purchase-invoices/) |
| Jemand hat aus der eigenen Tasche bezahlt | [Spesenabrechnung](/purchases/expense-claims/) |
| Mit einem Darlehen, das direkt an den Verkäufer ausbezahlt wurde | [Journaleintrag](/accountants/journal-entries/): `Fixed assets, at cost` → das Anlagegut im Soll, das Darlehenskonto im Haben |

::: note Darlehensrückzahlungen gehören nicht zum Anlagegut
Wenn ein Darlehen ein Anlagegut finanziert, erstellen Sie zuerst ein Fremdkapitalkonto für das Darlehen. Die Rückzahlungen gehen auf dieses Darlehenskonto und die Zinsen auf ein Aufwandkonto. Sie verändern weder die Anschaffungskosten noch die Abschreibung noch den Buchwert des Anlageguts.
:::

Spätere Kosten, die das Anlagegut aufwerten, etwa ein neuer Motor, werden auf dieselbe Weise hinzugefügt. Reparaturen und Service sind gewöhnlicher Aufwand.

Wenn Sie das Anlagegut schon besassen, bevor Sie mit Manager begonnen haben, geben Sie seine Anschaffungskosten und die bisherigen Abschreibungen unter `Settings` → `Starting Balances` → `Fixed Assets` ein.

## 3. Die Abschreibung erfassen

Manager schreibt nicht automatisch ab. Sie erfassen die Abschreibung selbst, in der Regel einmal im Jahr oder einmal im Monat.

Schalten Sie `Depreciation Entries` ein. Klicken Sie auf `New Depreciation Entry`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Der letzte Tag der Periode |
| `Reference`, `Description` | Freiwillig |
| Zeilen | `Fixed asset` und `Amount` für jedes Anlagegut |

| Konto | Soll | Haben |
|---|--:|--:|
| Anlagevermögen - Abschreibungen | 4,000.00 | |
| Anlagevermögen, kumulierten Abschreibungen (Lieferwagen) | | 4,000.00 |

Manager zählt zusammen, was Sie erfassen. Klicken Sie im Reiter `Fixed Assets` bei einem Anlagegut auf den Betrag unter `Depreciation`, um jede Buchung zu sehen, die dafür gemacht wurde.

::: example Linear, monatlich
Eine Verpackungsmaschine kostet 10,500 und soll 10 Jahre halten, also 120 Monate. Jeden Monat erfassen Sie 10,500 ÷ 120 = 87.50.
:::

### Manager rechnen lassen

`Reports` → `Depreciation Calculation Worksheet` rechnet die Beträge für Sie aus.

1. Klicken Sie auf `New Report` und geben Sie die Periode ein.
2. Für jedes Anlagegut zeigt der Bericht die von ihm berechnete Abschreibung, die Abschreibung, die Sie für die Periode bereits erfasst haben, und die Differenz.
3. Klicken Sie im Bericht auf `New Depreciation Entry`. Manager füllt eine Abschreibungsbuchung mit den Differenzen aus, datiert auf den letzten Tag der Periode. Prüfen Sie die Zahlen, ändern Sie, was nötig ist, und klicken Sie auf `Create`.

Das Arbeitsblatt verwendet die **degressive** Methode: In jeder Periode wendet es den Satz unter `Depreciation rate` auf den Buchwert zu Beginn an, im Verhältnis zur Anzahl Tage. Anlagegüter, die während der Periode gekauft wurden, werden ab dem Kauftag abgeschrieben.

Zwei Dinge sollten Sie wissen:

- **Arbeiten Sie in der Reihenfolge der Daten.** Das Arbeitsblatt geht vom Buchwert jedes Anlageguts am ersten Tag der Periode aus. Wenn die Abschreibung für eine frühere Periode noch nicht erfasst ist, ist dieser Buchwert zu hoch und das Ergebnis ebenfalls. Erfassen Sie frühere Perioden zuerst.
- **Der Satz gilt pro 365 Tage.** Die Abschreibung eines Tages ist der Jahressatz ÷ 365, ein Schaltjahr fällt deshalb ganz leicht höher aus als ein normales Jahr.

### Zwei Methoden im Vergleich

| Methode | Abschreibung pro Jahr | Verlauf |
|---|---|---|
| Linear | Anschaffungskosten × Satz | Jedes Jahr gleich, bis auf null |
| Degressiv | Buchwert × Satz | Zuerst grösser, später kleiner, nie ganz null |

<div data-widget="depreciation"></div>

Wenn Sie linear abschreiben oder nach einer anderen Methode, die Ihre Steuervorschriften verlangen, rechnen Sie die Beträge selbst aus und tippen Sie sie in die Abschreibungsbuchung ein. Das Arbeitsblatt ist eine Hilfe, keine Pflicht.

## Den Reiter Anlagevermögen lesen

| Spalte | Bedeutung |
|---|---|
| `Acquisition cost` | Das Total dessen, was Sie bezahlt haben |
| `Depreciation` | Die kumulierten Abschreibungen |
| `Book value` | Anschaffungskosten abzüglich Abschreibungen |
| `Status` | `Active` oder `Disposed` |

`Reports` → `Fixed Asset Summary` zeigt Anschaffungskosten, Abschreibung und Buchwert für eine Periode: ein Anlagenverzeichnis.

## 4. Ein Anlagegut verkaufen oder entsorgen

Wenn ein Anlagegut verkauft, entsorgt, verloren oder verschenkt wird, nehmen Sie es aus der Bilanz. Sonst wachsen Anschaffungskosten und kumulierte Abschreibungen immer weiter, mit Anlagegütern, die Sie gar nicht mehr haben.

Gehen Sie in dieser Reihenfolge vor:

1. **Buchen Sie die Abschreibung** bis zum Abgangsdatum, falls Sie das so handhaben.
2. **Wenn Sie es verkauft haben, erfassen Sie zuerst den Verkauf.** Erfassen Sie eine Quittung oder, falls der Käufer später bezahlt, eine Debitorenrechnung, datiert auf das Abgangsdatum oder davor. Wählen Sie auf der Zeile das Konto `Fixed assets, at cost` und danach das Anlagegut, und geben Sie den Verkaufspreis ein. Das reduziert den Betrag, mit dem das Anlagegut in Ihren Büchern steht.
3. **Kennzeichnen Sie es als abgegangen.** Bearbeiten Sie das Anlagegut, setzen Sie das Häkchen bei `Disposed fixed asset`, geben Sie das Datum unter `Date of disposal` ein und klicken Sie auf `Update`.

Am Abgangsdatum entfernt Manager, was für das Anlagegut in `Fixed assets, at cost` und in `Fixed assets, accumulated depreciation` noch übrig ist, und bucht die Differenz auf das Aufwandkonto `Fixed assets - loss on disposal`. Um ein anderes Konto zu verwenden, wählen Sie es im Feld `Account`, das neben dem Datum erscheint.

Weil der Verkaufspreis bereits vom Anlagegut abgezogen wurde, ist der Betrag, der auf `Fixed assets - loss on disposal` gelangt, der Buchwert abzüglich des Verkaufspreises: Ihr Verlust aus dem Verkauf. Wenn Sie über dem Buchwert verkauft haben, ist es ein negativer Aufwand, also ein Gewinn. Wenn Sie das Anlagegut entsorgt und nichts dafür erhalten haben, ist es der ganze Buchwert.

::: example
Der Lieferwagen hat 20,000 gekostet und kumulierte Abschreibungen von 12,000, sein Buchwert beträgt also 8,000. Sie verkaufen ihn für 9,500.

Die Quittung:

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeld nahes Vermögen | 9,500.00 | |
| Anlagevermögen, zu Anschaffungskosten (Lieferwagen) | | 9,500.00 |

Der Abgang, von Manager gebucht:

| Konto | Soll | Haben |
|---|--:|--:|
| Anlagevermögen, kumulierten Abschreibungen (Lieferwagen) | 12,000.00 | |
| Anlagevermögen, zu Anschaffungskosten (Lieferwagen) | | 10,500.00 |
| Anlagevermögen - Veräusserungsverluste | | 1,500.00 |

Eine Habenbuchung von 1,500 auf einem Aufwandkonto: ein Gewinn aus dem Verkauf von 1,500.
:::

::: warning Erfassen Sie den Verkauf, bevor Sie das Häkchen setzen
Ein abgegangenes Anlagegut kann in neuen Transaktionen nicht mehr gewählt werden, und in den Abgang fliessen nur Beträge ein, die auf das Abgangsdatum oder davor datiert sind. Wenn Sie das Anlagegut bereits als abgegangen gekennzeichnet haben, entfernen Sie entweder das Häkchen, erfassen den Verkauf und setzen es wieder, oder Sie erfassen die Quittung direkt auf `Fixed assets - loss on disposal`. Der Gewinn ist in beiden Fällen derselbe.
:::

`Reports` → `Fixed Asset Summary` zeigt die ganze Geschichte für eine Periode. Für jedes Anlagegut erscheinen Käufe unter `Acquisition cost`, ein wie oben erfasster Verkauf unter `Consideration received` und die beim Abgang ausgebuchten Beträge unter `Profit (loss)`. Ein Verkauf, der direkt auf `Fixed assets - loss on disposal` erfasst wurde, erscheint in diesem Bericht nicht, weil er nicht auf das Anlagegut gebucht wurde.

Ein abgegangenes Anlagegut bleibt mit dem Status `Disposed` im Reiter `Fixed Assets`, und sein Verlauf bleibt erhalten.

## Die ganzen Kosten im ersten Jahr abschreiben

Manche Steuervorschriften erlauben, die vollen Anschaffungskosten eines Anlageguts im Jahr des Kaufs abzuziehen. Erstellen Sie das Anlagegut trotzdem und erfassen Sie den Kauf wie oben. Erfassen Sie dann eine Abschreibungsbuchung über die ganzen Kosten. Das Anlagegut bleibt mit einem Buchwert von null in Ihrem Anlagenverzeichnis, und genau das wollen Sie: Es gehört Ihnen weiterhin, und wenn Sie es später verkaufen, ist der Verkaufspreis ein Gewinn.

Wenn solche Vorschriften verlangen, dass das Anlagegut eine bestimmte Anzahl Jahre in Gebrauch bleibt, behalten Sie den Überblick mit [benutzerdefinierten Feldern](/customize/custom-fields/) für das Anlagevermögen, zum Beispiel für das Datum der Inbetriebnahme, die angewandte Methode und das Datum, an dem die Frist endet. Als Spalten angezeigt, machen sie den Reiter `Fixed Assets` zu einem Verzeichnis, das Sie prüfen können, bevor Sie etwas veräussern.

## Geringwertige Anschaffungen

Die meisten Unternehmen legen eine Schwelle fest, unter der ein Kauf einfach Aufwand ist, auch wenn der Gegenstand jahrelang hält: ein Heftapparat, ein Stuhl. Ihre Steuervorschriften geben diese Schwelle vielleicht vor.
