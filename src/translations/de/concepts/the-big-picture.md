---
title: "Buchhaltung in zehn Minuten"
navTitle: "Buchhaltung in zehn Minuten"
description: "Der ganze Gedanke der Buchführung auf einer Seite, für alle, die sie nie gelernt haben. Mit einer kleinen Bäckerei, die Sie selbst führen können."
sourceHash: "d15c51860822"
---
Sie müssen kein Buchhalter sein, um Manager zu verwenden. Sie brauchen aber eine ungefähre Vorstellung davon, was die Zahlen auf dem Bildschirm bedeuten, denn Manager zeigt sie Ihnen vom ersten Tag an. Diese Seite vermittelt Ihnen diese Vorstellung.

## Welche Fragen die Buchführung beantwortet

Die Buchführung beantwortet zwei Fragen:

1. **Wo steht das Unternehmen jetzt gerade?** Was besitzt es, und wer hat einen Anspruch darauf?
2. **Wie hat es in einem Zeitraum gewirtschaftet?** Hat es mehr erwirtschaftet, als es verbraucht hat?

Zu jeder Frage gehört ein eigener Bericht. Der erste ist die **Bilanz**. Der zweite ist die **Gewinn- und Verlustrechnung**. In Manager stehen beide nebeneinander auf dem ersten Bildschirm, den Sie sehen, dem Tab `Summary`.

## Fünf Arten von Konten

Alles, was Sie erfassen, wird auf **Konten** verteilt. Ein Konto ist nichts weiter als ein Stapel mit einem Namen, etwa „Geld auf der Bank“ oder „Miete“. Jedes Konto gehört zu einer von fünf Arten:

| Art | Was sie enthält | Beispiele | Bericht |
|---|---|---|---|
| **Vermögen** | Was das Unternehmen besitzt | Geld auf der Bank, Geld, das Kunden Ihnen schulden, Warenbestand, Ausstattung | Bilanz |
| **Verbindlichkeiten** | Was das Unternehmen anderen schuldet | Unbezahlte Lieferantenrechnungen, Darlehen, für den Staat eingenommene Steuern | Bilanz |
| **Eigenkapital** | Was für die Inhaber übrig bleibt | Geld, das die Inhaber eingelegt haben, zuzüglich des Gewinns, der im Unternehmen geblieben ist | Bilanz |
| **Erträge** | Was das Unternehmen erwirtschaftet hat | Verkäufe, Zinserträge | Gewinn- und Verlustrechnung |
| **Aufwendungen** | Was das Unternehmen dafür verbraucht hat | Miete, Löhne, die Kosten der verkauften Waren | Gewinn- und Verlustrechnung |

## Die eine Regel

Alles, was das Unternehmen besitzt, kommt irgendwoher. Entweder hat es jemand geliehen, oder die Inhaber haben es eingebracht, oder das Unternehmen hat es erwirtschaftet. Deshalb gilt immer:

**Vermögen = Verbindlichkeiten + Eigenkapital**

Dieser Satz heißt Bilanzgleichung. Er ist der Grund, warum eine Bilanz „aufgeht“. Sie müssen nicht dafür sorgen, dass er stimmt: Wenn jeder Vorgang richtig erfasst ist, kann er gar nicht falsch sein.

Der Gewinn gehört den Inhabern, also **ist der Gewinn Teil des Eigenkapitals**. Wenn das Unternehmen 100 erwirtschaftet, wächst sein Vermögen um 100 und das Eigenkapital ebenso. Das ist die Verbindung zwischen den beiden Berichten.

## Jeder Vorgang berührt zwei Konten

Weil die Gleichung immer stimmen muss, kann sich nichts an nur einer Stelle ändern. Wenn Geld auf der Bank eingeht, gibt es dafür immer einen Grund: Ein Kunde hat bezahlt, ein Darlehen wurde ausgezahlt, der Inhaber hat Geld eingelegt. Beide Seiten jedes Vorgangs zu erfassen, nennt man **doppelte Buchführung**.

Die beiden Seiten tragen eigenartige Namen, **Soll** und **Haben**. Betrachten Sie sie vorerst als „linke Seite“ und „rechte Seite“. Die nächste Anleitung, [Soll und Haben](/concepts/debits-and-credits/), erklärt sie genau.

## Probieren Sie es aus: Führen Sie eine Bäckerei

Klicken Sie die Vorgänge unten in beliebiger Reihenfolge an. Achten Sie auf zwei Dinge: auf den Buchungssatz, der erfasst wird, und auf die beiden Balken, die immer gleich lang bleiben.

Das Beispiel beginnt klein, mit fünf Vorgängen. Wenn Sie diese verstanden haben, holen Sie mit der Schaltfläche „+ Hinzufügen“ oben im Beispiel die beiden Berichte dazu, danach den Verkauf auf Rechnung und die Kreditaufnahme, danach den Warenbestand.

<div data-widget="ledger"></div>

Was sich auszuprobieren lohnt:

In der einfachen Fassung:

- Klicken Sie auf `Owner puts in 10,000`. Der Geldbestand beträgt 10,000, und nichts wurde erwirtschaftet. **Geld, das hereinkommt, ist nicht dasselbe wie Ertrag.**
- Klicken Sie auf `Buy an oven for 3,000`. Die Länge der Balken ändert sich nicht. **Etwas zu kaufen, das lange hält, ist kein Aufwand.** Es tauscht einen Vermögenswert gegen einen anderen.
- Klicken Sie auf `Sell 400 of bread for cash` und dann auf `Pay 600 rent`. Ein Ertrag lässt die Seite der Inhaber wachsen, ein Aufwand lässt sie schrumpfen.

Nachdem Sie die beiden Berichte hinzugefügt haben, wiederholen Sie diese Klicks und beobachten Sie, in welchem Bericht jeder Vorgang landet.

Nachdem Sie Verkauf auf Rechnung und Darlehen hinzugefügt haben:

- Klicken Sie auf `Borrow 5,000 from the bank`. Der Geldbestand steigt, der Gewinn nicht. Auch geliehenes Geld ist kein Ertrag.
- Klicken Sie auf `Invoice a café 1,200 for cakes`. Der Gewinn steigt, obwohl kein Geld eingegangen ist. **Sie erzielen den Ertrag, wenn Sie verkaufen, nicht wenn Sie bezahlt werden.**
- Klicken Sie auf `The café pays 1,200`. Der Geldbestand steigt. Der Gewinn ändert sich nicht.
- Klicken Sie auf `Owner takes out 500`. Der Geldbestand sinkt. Der Gewinn ändert sich nicht. **Geld, das der Inhaber entnimmt, ist kein Aufwand.**

Nachdem Sie den Warenbestand hinzugefügt haben:

- Klicken Sie auf `Buy 800 of flour on credit`. Noch kein Aufwand: Das Mehl ist ein Vermögenswert in Ihrem Regal.
- Klicken Sie auf `Invoice a café 1,200 for cakes`. Diesmal bucht der Verkauf zusätzlich Zutaten im Wert von 500 aus dem Regal in den Aufwand, sodass der Gewinn um 700 steigt und nicht um 1,200.

::: manager So sieht das in Manager aus
Buchungssätze wie die oben tippen Sie nie selbst ein. Sie füllen einen Zahlungseingang, einen Zahlungsausgang, eine Ausgangsrechnung oder eine Eingangsrechnung aus, und Manager bildet den Buchungssatz. Die Konten `Cash & cash equivalents`, `Accounts receivable` und `Accounts payable` der Bäckerei legt Manager für Sie an. Siehe [Wie Manager die Bücher für Sie führt](/concepts/documents-not-journals/).
:::

## Dasselbe Beispiel als Tabelle

Wenn Sie lieber lesen als klicken, finden Sie hier einen möglichen Weg durch den Monat der Bäckerei.

| Vorgang | Vermögen | Verbindlichkeiten | Eigenkapital | Gewinn bisher |
|---|--:|--:|--:|--:|
| Inhaber legt 10,000 ein | 10,000 | 0 | 10,000 | 0 |
| 5,000 von der Bank leihen | 15,000 | 5,000 | 10,000 | 0 |
| Einen Ofen für 3,000 kaufen | 15,000 | 5,000 | 10,000 | 0 |
| Mehl für 800 auf Rechnung kaufen | 15,800 | 5,800 | 10,000 | 0 |
| Einem Café 1,200 berechnen (die Kuchen haben 500 gekostet) | 16,500 | 5,800 | 10,700 | 700 |
| Das Café zahlt 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| 600 Miete zahlen | 15,900 | 5,800 | 10,100 | 100 |

In jeder Zeile ist das Vermögen gleich den Verbindlichkeiten zuzüglich des Eigenkapitals.

## Was Sie sich merken sollten

- Die **Bilanz** ist ein Foto an einem Stichtag. Die **Gewinn- und Verlustrechnung** ist ein Film über einen Zeitraum.
- Vermögen = Verbindlichkeiten + Eigenkapital, immer.
- Der Gewinn ist der Zuwachs an Eigenkapital, den das Unternehmen selbst erwirtschaftet hat.
- Geld und Gewinn sind verschiedene Dinge. [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) erklärt, warum.
