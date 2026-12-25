---
title: "Investments"
description: "Erfassen Sie Aktien und andere Wertpapiere, die das Unternehmen hält, und weisen Sie sie zum Marktwert aus."
sourceHash: "7a347889c95d"
---
Der Tab `Investments` ist für Wertpapiere gedacht, die dem Unternehmen gehören: Aktien, Fondsanteile, Anleihen. Manager führt die Menge jedes Wertpapiers und weist es in der Bilanz zum Marktwert aus.

Er ist nicht für Festgelder oder Sparkonten gedacht, die [Bankkonten](/banking/bank-accounts/) sind, und auch nicht für die eigene Ausstattung des Unternehmens, die zu den [Sachanlagen](/assets/fixed-assets/) gehört.

## Einrichten

1. Schalten Sie `Investments` über `Customize` ein.
2. Klicken Sie auf `New Investment`. Füllen Sie das Feld `Name` aus und, wenn Sie möchten, das Feld `Code`, etwa mit dem Börsenkürzel.

Es erscheinen zwei Konten: `Investments` (Vermögen) und `Investment gains (losses)` (Ertrag).

## Kaufen

Erfassen Sie einen Zahlungsausgang.

1. Schalten Sie die Mengenspalte ein: Setzen Sie das Häkchen bei `Column` → `Qty`.
2. Wählen Sie in der Zeile das Konto `Investments` und dann das Investment.
3. Geben Sie im Feld `Qty` die gekaufte Menge und dazu den Preis ein.

## Verkaufen

Erfassen Sie auf dieselbe Weise einen Zahlungseingang: das Konto `Investments`, das Investment, im Feld `Qty` die verkaufte Menge und den Preis. Geben Sie die Menge als positive Zahl ein. Ein Zahlungsausgang fügt Ihrem Bestand Anteile hinzu, ein Zahlungseingang nimmt sie heraus.

## Maklergebühren und andere Gebühren

Eine Gebühr bei einem Verkauf verringert das Geld, das Sie erhalten. Fügen Sie sie dem Zahlungseingang als zweite Zeile hinzu, auf ein Aufwandskonto wie „Maklergebühren“, mit einem **negativen** Betrag.

::: example
Sie verkaufen 10 Aktien zu 75.00, und der Makler behält 15.00 ein. Der Zahlungseingang hat eine Zeile mit 10 Aktien zu 75.00 auf `Investments` und eine Zeile mit −15.00 auf „Maklergebühren“. Die Summe, 735.00, ist der Betrag, der auf Ihrem Bankkonto ankommt.
:::

Eine Gebühr bei einem Kauf ist eine zweite, positive Zeile im Zahlungsausgang. Ob sie auf ein Aufwandskonto geht oder zu den Anschaffungskosten des Investments hinzukommt, indem Sie sie auf `Investments` → Investment buchen, hängt von Ihren Steuer- und Rechnungslegungsvorschriften ab. Fragen Sie Ihren Steuerberater.

## Marktpreise

Gehen Sie zu `Settings` → `Investment Market Prices` und klicken Sie auf `New Investment Market Price`. Füllen Sie die Felder `Date` und `Investment` aus und geben Sie den Preis je Anteil ein. Wenn der Preis in einer Fremdwährung notiert ist, wählen Sie die Währung.

Fügen Sie einen Preis hinzu, wann immer die Bewertung aktualisiert werden soll: zum Beispiel an jedem Monats- oder Jahresende.

## Wie Investments bewertet werden

Die Bilanz weist jedes Investment mit **Menge × letzter Marktpreis** am oder vor dem Berichtsdatum aus.

Die Differenz zwischen diesem Wert und dem, was Sie bezahlt haben, geht in der Gewinn- und Verlustrechnung auf `Investment gains (losses)`. Wie bei Fremdwährungen berechnet Manager das jedes Mal, wenn ein Bericht erstellt wird. Sie buchen nie eine Neubewertung.

Der Tab `Investments` zeigt für jedes Investment `Qty`, `Market price` und `Market value`.

::: example
Sie kaufen 100 Aktien zu 20.00: Anschaffungskosten 2,000. Am Jahresende liegt der Marktpreis bei 23.00.

- Bilanz: `Investments` 2,300.
- Gewinn- und Verlustrechnung: `Investment gains (losses)` 300.

Im nächsten Jahr verkaufen Sie alle 100 zu 22.00 und erhalten 2,200. Dieses Jahr weist einen Verlust von 100 aus. Über die beiden Jahre beträgt der Gewinn 200, und so viel haben Sie tatsächlich verdient.
:::

`Reports` → `Realized investment gains (losses)` zeigt den Teil der Gewinne, der aus tatsächlichen Verkäufen stammt.

Solange es für ein Investment keinen Marktpreis mit einem Datum am oder vor dem Berichtsdatum gibt, wird es mit dem Betrag geführt, den Sie dafür bezahlt haben.

## Dividenden und Zinsen

Erfassen Sie einen Zahlungseingang auf ein Ertragskonto wie „Dividendenerträge“. Er ändert weder die Menge noch den Wert des Investments.
