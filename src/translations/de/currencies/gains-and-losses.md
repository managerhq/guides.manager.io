---
title: "Währungsgewinne und -verluste"
description: "Woher die Zahl im Konto für Wechselkursgewinne (-verluste) stammt, realisiert im Unterschied zu unrealisiert, und wie Sie sie prüfen."
sourceHash: "4ab156596423"
---
Wenn Sie Fremdwährungssalden haben, enthält Ihre Gewinn- und Verlustrechnung eine Zeile namens `Foreign exchange gains (losses)`. Sie buchen nie darauf. Diese Seite erklärt, wie Manager zu dieser Zahl kommt.

## Die Berechnung

Jedes Mal, wenn ein Bericht für ein Datum erstellt wird, tut Manager für jedes Bankkonto, jeden Kunden, jeden Lieferanten, jeden Mitarbeiter und jedes Sonderkonto in Fremdwährung Folgendes:

1. Den Saldo in der **Fremdwährung** bis zum Berichtsdatum aufsummieren.
2. Aufsummieren, mit welchem Wert dieser Saldo in **Basis-Währung** erfasst ist, und zwar mit dem Kurs, mit dem jede Transaktion eingegeben wurde.
3. Den Fremdwährungssaldo zum **Stichtagskurs** umrechnen: dem jüngsten Wechselkurs am oder vor dem Berichtsdatum.
4. Die Differenz zwischen 3 und 2 ist der Gewinn oder Verlust.

Die Bilanz zeigt den Saldo mit dem Wert zum Stichtagskurs. Der Gewinn oder Verlust geht auf `Foreign exchange gains (losses)`.

Für einen Zeitraum zeigt die Gewinn- und Verlustrechnung die **Veränderung** dieser Zahl zwischen dem Tag vor Beginn des Zeitraums und dem Tag, an dem er endet.

::: example
Auf einem Euro-Bankkonto liegen 5,000 EUR. Die Euro sind eingegangen, als der Kurs bei 1.08 lag, die Bücher führen sie also mit 5,400 USD.

| Berichtsdatum | Stichtagskurs | Wert in der Bilanz | Gewinn (Verlust) bis dahin |
|---|--:|--:|--:|
| 31. März | 1.10 | 5,500 | 100 |
| 30. April | 1.07 | 5,350 | (50) |

Die Gewinn- und Verlustrechnung für April zeigt einen Verlust von 150: die Bewegung von +100 auf −50.
:::

## Realisiert und unrealisiert

| | Bedeutung |
|---|---|
| **Unrealisiert** | Der Saldo ist noch offen. Der Gewinn besteht auf dem Papier und ändert sich mit dem nächsten Kurs |
| **Realisiert** | Der Saldo wurde beglichen oder umgetauscht. Der Gewinn ist endgültig |

Die Gewinn- und Verlustrechnung trennt die beiden **nicht**. `Foreign exchange gains (losses)` ist die Summe.

Um den realisierten Teil zu sehen, verwenden Sie `Reports` → `Realized Currency Gains and Losses`. Der Bericht listet Begleichungen mit den Spalten `Acquisition cost`, `Settlement amount` und `Realized Gain` auf. Der unrealisierte Teil ist die Zahl aus der Gewinn- und Verlustrechnung abzüglich der Summe dieses Berichts.

::: accountant
Der Bericht über realisierte Gewinne fasst alle Salden **je Währung** zusammen, nicht je Konto, und bewertet jede Minderung dieses Bestands mit dessen Durchschnittskurs. Eine Umbuchung zwischen zwei Konten in derselben Fremdwährung ist deshalb keine Realisierung. Verlangen Ihre Steuervorschriften ein anderes Verfahren, etwa First in, first out je Rechnung, berechnen Sie es außerhalb von Manager.
:::

## Der wichtigste Kurs: der Stichtagskurs

Der Bilanzwert jedes Fremdwährungssaldos hängt vom jüngsten Wechselkurs am oder vor dem Berichtsdatum ab. Stammt Ihr letzter Euro-Kurs aus dem Januar und Sie erstellen eine Bilanz für Juni, werden Euro zum Januarkurs bewertet.

Tragen Sie den Kurs für das Periodenende ein, bevor Sie Berichte zum Periodenende erstellen. Siehe [Währungen einrichten](/currencies/setup/).

Gibt es überhaupt keinen Kurs, greift Manager auf den Wechselkurs der Anfangsbestände zurück, und wenn es auch davon keinen gibt, auf 1.

## Warum sich die Zahl ändert, obwohl ich nichts ändere

Weil sie jedes Mal neu berechnet wird. Ein neu hinzugefügter Wechselkurs ändert den Stichtagskurs für jeden Bericht mit demselben oder einem späteren Datum. Das ist so gewollt: So bleiben Salden auf dem aktuellen Wert.

Berichte für einen vergangenen Zeitraum ändern sich nicht, es sei denn, Sie fügen einen Kurs hinzu oder bearbeiten einen, dessen Datum in oder vor diesem Zeitraum liegt, oder Sie bearbeiten Transaktionen darin. Verwenden Sie das [Abschlussdatum](/accountants/lock-date/), um das zu verhindern.

## Einen Saldo prüfen

1. Klicken Sie unter `Summary` auf das Bestandskonto, zum Beispiel `Accounts receivable`.
2. Klicken Sie auf den Saldo des Fremdwährungskunden.
3. Die Transaktionsliste zeigt jeden Betrag in der Währung des Kunden und in Basis-Währung sowie die Neubewertung als eigene Zeile.

Ein Fremdwährungssaldo von null mit einem Saldo in Basis-Währung, der nicht null ist, ist normal: Dieser Betrag in Basis-Währung ist der realisierte Gewinn oder Verlust aus den beglichenen Transaktionen.

## Häufige Probleme

| Symptom | Wahrscheinliche Ursache |
|---|---|
| Ein riesiger Gewinn oder Verlust | Kein Wechselkurs für die Währung (deshalb wurde 1 verwendet), ein verkehrt herum eingetragener Kurs oder ein Beleg, der mit einem falschen Kurs gespeichert wurde |
| Eine vollständig bezahlte Rechnung zeigt noch einen kleinen Saldo | Der Zahlungseingang hatte keinen Währungsbetrag, deshalb wurde der Kurs aus der Tabelle verwendet. Bearbeiten Sie den Zahlungseingang und tragen Sie den Fremdwährungsbetrag ein |
| Der Saldo eines Fremdwährungsbankkontos in Manager weicht von dem der Bank ab | Vergleichen Sie in der **Fremdwährung**. Der Wert in Basis-Währung stimmt nie mit etwas überein, das die Bank anzeigt |
| Gewinne erscheinen bei einem Konto, das Ihrer Meinung nach auf Basis-Währung lautet | Sein Feld `Currency` ist ausgefüllt. Prüfen Sie den Datensatz |

## Buche ich jemals eine Neubewertung von Hand?

Nein. Und buchen Sie auch keine „zur Sicherheit“: Manager würde trotzdem seine eigene Neubewertung vornehmen, und der Gewinn würde doppelt gezählt.
