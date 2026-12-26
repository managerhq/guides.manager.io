---
title: "Investitionen"
description: "Erfassen Sie Aktien und andere Wertschriften, die das Unternehmen hält, und weisen Sie sie zum Marktwert aus."
sourceHash: "7a347889c95d"
---
Der Reiter `Investments` ist für Wertschriften im Besitz des Unternehmens: Aktien, Fondsanteile, Obligationen. Manager führt die Menge jeder Wertschrift und weist sie in der Bilanz zum Marktwert aus.

Er ist nicht für Festgelder oder Sparkonten gedacht, denn das sind [Bankkonten](/banking/bank-accounts/), und auch nicht für die eigene Betriebsausstattung des Unternehmens, denn die gehört zum [Anlagevermögen](/assets/fixed-assets/).

## Einrichten

1. Schalten Sie `Investments` über `Customize` ein.
2. Klicken Sie auf `New Investment`. Geben Sie unter `Name` einen Namen ein und, wenn Sie möchten, unter `Code` ein Kürzel wie das Tickersymbol.

Es erscheinen zwei Konten: `Investments` (Aktivkonto) und `Investment gains (losses)` (Ertragskonto).

## Kaufen

Erfassen Sie eine Zahlung.

1. Schalten Sie die Mengenspalte ein: Setzen Sie das Häkchen bei `Column` → `Qty`.
2. Wählen Sie auf der Zeile das Konto `Investments` und danach die Investition.
3. Geben Sie unter `Qty` die gekaufte Menge ein und dazu den Preis.

## Verkaufen

Erfassen Sie auf dieselbe Weise eine Quittung: das Konto `Investments`, die Investition, unter `Qty` die verkaufte Menge und den Preis. Geben Sie die Menge als positive Zahl ein. Eine Zahlung erhöht Ihren Bestand um die Stücke, eine Quittung vermindert ihn.

## Courtagen und andere Gebühren

Eine Gebühr auf einem Verkauf vermindert das Geld, das Sie erhalten. Fügen Sie sie der Quittung als zweite Zeile hinzu, auf ein Aufwandkonto wie «Courtagen», mit einem **negativen** Betrag.

::: example
Sie verkaufen 10 Aktien zu 75.00, und der Broker behält 15.00. Die Quittung hat eine Zeile mit 10 Aktien zu 75.00 auf `Investments` und eine Zeile mit −15.00 auf «Courtagen». Das Total von 735.00 ist der Betrag, der auf Ihrem Bankkonto ankommt.
:::

Eine Gebühr auf einem Kauf ist eine zweite, positive Zeile auf der Zahlung. Ob sie auf ein Aufwandkonto geht oder zu den Anschaffungskosten der Investition geschlagen wird, indem Sie sie auf `Investments` → die Investition buchen, hängt von Ihren Steuer- und Rechnungslegungsvorschriften ab. Fragen Sie Ihren Treuhänder.

## Marktpreise

Gehen Sie zu `Settings` → `Investment Market Prices` und klicken Sie auf `New Investment Market Price`. Geben Sie unter `Date` das Datum ein, wählen Sie unter `Investment` die Investition und geben Sie den Preis pro Stück ein. Wenn der Preis in einer Fremdwährung notiert ist, wählen Sie die Währung.

Fügen Sie immer dann einen Preis hinzu, wenn die Bewertung aufgefrischt werden soll: zum Beispiel an jedem Monatsende oder am Jahresende.

## Wie Investitionen bewertet werden

Die Bilanz zeigt jede Investition zu **Menge × letzter Marktpreis** am Berichtsdatum oder davor.

Die Differenz zwischen diesem Wert und dem, was Sie bezahlt haben, geht in der Erfolgsrechnung auf `Investment gains (losses)`. Wie bei Fremdwährungen rechnet Manager dies jedes Mal neu aus, wenn ein Bericht erstellt wird. Sie buchen nie eine Neubewertung.

Der Reiter `Investments` zeigt für jede Investition `Qty`, `Market price` und `Market value`.

::: example
Sie kaufen 100 Aktien zu 20.00: Anschaffungskosten 2,000. Am Jahresende beträgt der Marktpreis 23.00.

- Bilanz: `Investments` 2,300.
- Erfolgsrechnung: `Investment gains (losses)` 300.

Im nächsten Jahr verkaufen Sie alle 100 zu 22.00 und erhalten 2,200. Dieses Jahr zeigt einen Verlust von 100. Über die zwei Jahre beträgt der Gewinn 200, und das ist, was Sie tatsächlich verdient haben.
:::

`Reports` → `Realized investment gains (losses)` zeigt den Teil der Gewinne, der aus tatsächlichen Verkäufen stammt.

Solange es für eine Investition keinen Marktpreis mit Datum am Berichtsdatum oder davor gibt, wird sie zu dem Betrag geführt, den Sie dafür bezahlt haben.

## Dividenden und Zinsen

Erfassen Sie eine Quittung auf ein Ertragskonto wie «Dividendenertrag». Sie verändert weder die Menge noch den Wert der Investition.
