---
title: "Währungsgewinne und -verluste"
description: "Woher die Zahl unter Währungsgewinne (Verluste) stammt, realisiert im Vergleich zu nicht realisiert, und wie Sie sie prüfen."
sourceHash: "4ab156596423"
---
Wenn Sie Fremdwährungssaldi halten, hat Ihre Erfolgsrechnung eine Zeile namens `Foreign exchange gains (losses)`. Sie buchen nie selbst darauf. Diese Seite erklärt, wie Manager zu dieser Zahl kommt.

## Die Berechnung

Jedes Mal, wenn ein Bericht für ein Datum erstellt wird, tut Manager für jedes Bankkonto, jeden Kunden, jeden Lieferanten, jeden Angestellten und jedes Spezialkonto in Fremdwährung Folgendes:

1. Es summiert den Saldo in der **Fremdwährung** bis zum Berichtsdatum.
2. Es summiert, mit welchem Wert dieser Saldo in **Basiswährung** verbucht ist, und zwar zu dem Kurs, mit dem jede Transaktion erfasst wurde.
3. Es rechnet den Fremdwährungssaldo zum **Stichtagskurs** um: dem letzten Wechselkurs am oder vor dem Berichtsdatum.
4. Die Differenz zwischen 3 und 2 ist der Gewinn oder Verlust.

Die Bilanz zeigt den Saldo zum Wert nach Stichtagskurs. Der Gewinn oder Verlust geht auf `Foreign exchange gains (losses)`.

Für eine Periode zeigt die Erfolgsrechnung die **Veränderung** dieser Zahl zwischen dem Tag vor Beginn der Periode und dem Tag, an dem sie endet.

::: example
Auf einem Euro-Bankkonto liegen 5,000 EUR. Die Euro sind eingegangen, als der Kurs 1.08 betrug, die Buchhaltung führt sie also mit 5,400 USD.

| Berichtsdatum | Stichtagskurs | Wert in der Bilanz | Gewinn (Verlust) bis dahin |
|---|--:|--:|--:|
| 31. März | 1.10 | 5,500 | 100 |
| 30. April | 1.07 | 5,350 | (50) |

Die Erfolgsrechnung für April zeigt einen Verlust von 150: die Bewegung von +100 auf −50.
:::

## Realisiert und nicht realisiert

| | Bedeutung |
|---|---|
| **Nicht realisiert** | Der Saldo ist noch offen. Der Gewinn besteht auf dem Papier und ändert sich mit dem nächsten Kurs |
| **Realisiert** | Der Saldo wurde beglichen oder umgetauscht. Der Gewinn ist endgültig |

Die Erfolgsrechnung trennt die beiden **nicht**. `Foreign exchange gains (losses)` ist das Total.

Um den realisierten Teil zu sehen, verwenden Sie `Reports` → `Realized Currency Gains and Losses`. Der Bericht listet die Begleichungen auf, je mit `Acquisition cost`, `Settlement amount` und `Realized Gain`. Der nicht realisierte Teil ist die Zahl der Erfolgsrechnung abzüglich des Totals dieses Berichts.

::: accountant
Der Bericht über die realisierten Gewinne fasst alle Saldi **pro Währung** zusammen, nicht pro Konto, und bewertet jede Verminderung dieses Bestands zu dessen Durchschnittskurs. Eine Überweisung zwischen zwei Konten in derselben Fremdwährung ist deshalb keine Realisierung. Wenn Ihre Steuervorschriften eine andere Methode verlangen, etwa First in, first out pro Rechnung, berechnen Sie sie ausserhalb von Manager.
:::

## Der wichtigste Kurs: der Stichtagskurs

Der Bilanzwert jedes Fremdwährungssaldos hängt vom letzten Wechselkurs am oder vor dem Berichtsdatum ab. Wenn Ihr letzter Euro-Kurs vom Januar stammt und Sie eine Bilanz per Juni erstellen, werden die Euro zum Januarkurs bewertet.

Geben Sie den Kurs für das Datum des Periodenendes ein, bevor Sie Berichte zum Periodenende erstellen. Siehe [Währungen einrichten](/currencies/setup/).

Gibt es überhaupt keinen Kurs, greift Manager auf den Wechselkurs der Eröffnungssaldi zurück, und wenn es auch davon keinen gibt, auf 1.

## Warum sich die Zahl ändert, obwohl ich nichts ändere

Weil sie jedes Mal neu berechnet wird. Ein neu erfasster Wechselkurs ändert den Stichtagskurs für jeden Bericht mit einem Datum an oder nach dem Datum dieses Kurses. Das ist beabsichtigt: So bleiben die Saldi auf dem aktuellen Wert.

Berichte für eine vergangene Periode ändern sich nicht, es sei denn, Sie erfassen oder bearbeiten einen Kurs mit einem Datum in oder vor dieser Periode oder Sie bearbeiten Transaktionen darin. Verwenden Sie das [Sperrdatum](/accountants/lock-date/), um das zu verhindern.

## Einen Saldo prüfen

1. Klicken Sie unter `Summary` auf das Kontrollkonto, zum Beispiel `Accounts receivable`.
2. Klicken Sie auf den Saldo des ausländischen Kunden.
3. Die Transaktionsliste zeigt jeden Betrag in der Währung des Kunden und in Basiswährung sowie die Neubewertung als eigene Zeile.

Ein Fremdwährungssaldo von null bei einem Saldo in Basiswährung, der nicht null ist, ist normal: Dieser Betrag in Basiswährung ist der realisierte Gewinn oder Verlust auf den beglichenen Transaktionen.

## Häufige Probleme

| Symptom | Wahrscheinliche Ursache |
|---|---|
| Ein riesiger Gewinn oder Verlust | Kein Wechselkurs für die Währung (sodass 1 verwendet wurde), ein verkehrt herum eingegebener Kurs oder ein Dokument, das mit einem falschen Kurs gespeichert wurde |
| Eine vollständig bezahlte Rechnung zeigt immer noch einen kleinen Saldo | Die Quittung hatte keinen Währungsbetrag, also wurde der Kurs aus der Tabelle verwendet. Bearbeiten Sie die Quittung und geben Sie den Fremdwährungsbetrag ein |
| Der Saldo eines Fremdwährungsbankkontos in Manager weicht von dem der Bank ab | Vergleichen Sie in der **Fremdwährung**. Der Wert in Basiswährung stimmt nie mit etwas überein, das die Bank zeigt |
| Gewinne erscheinen auf einem Konto, das Ihrer Meinung nach auf die Basiswährung lautet | Sein Feld `Currency` ist ausgefüllt. Prüfen Sie den Eintrag |

## Buche ich je einen Journaleintrag für die Neubewertung?

Nein. Und buchen Sie auch keinen «zur Sicherheit»: Manager würde trotzdem seine eigene Neubewertung vornehmen, und der Gewinn würde doppelt gezählt.
