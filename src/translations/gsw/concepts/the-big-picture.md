---
title: "Buchhaltung in zehn Minuten"
navTitle: "Buchhaltung in zehn Minuten"
description: "Die ganze Idee der Buchhaltung auf einer Seite, für alle, die sie nie gelernt haben. Mit einer kleinen Bäckerei, die Sie selbst führen können."
sourceHash: "d15c51860822"
---
Sie müssen nicht Treuhänderin oder Treuhänder sein, um Manager zu benutzen. Sie brauchen aber ein ungefähres Bild davon, was die Zahlen auf dem Bildschirm bedeuten, denn Manager zeigt sie Ihnen vom ersten Tag an. Diese Seite vermittelt Ihnen dieses Bild.

## Welche Fragen die Buchhaltung beantwortet

Die Buchhaltung beantwortet zwei Fragen:

1. **Wo steht das Unternehmen jetzt gerade?** Was besitzt es, und wer hat einen Anspruch darauf?
2. **Wie ist es ihm in einem Zeitraum ergangen?** Hat es mehr erwirtschaftet, als es verbraucht hat?

Zu jeder Frage gehört ein eigener Bericht. Der erste ist die **Bilanz**. Der zweite ist die **Erfolgsrechnung**. In Manager stehen beide nebeneinander auf dem ersten Bildschirm, den Sie sehen, dem Reiter `Summary`.

## Fünf Arten von Konten

Alles, was Sie erfassen, wird auf **Konten** verteilt. Ein Konto ist nichts weiter als ein Stapel mit einem Namen, etwa «Geld auf der Bank» oder «Miete». Jedes Konto gehört zu einer von fünf Arten:

| Art | Was sie enthält | Beispiele | Bericht |
|---|---|---|---|
| **Aktiven** (in Manager «Vermögen») | Was das Unternehmen besitzt | Geld auf der Bank, Geld, das Kunden Ihnen schulden, Warenlager, Geräte | Bilanz |
| **Fremdkapital** (in Manager «Passiven») | Was das Unternehmen anderen schuldet | Unbezahlte Kreditorenrechnungen, Darlehen, für den Staat eingenommene Steuern | Bilanz |
| **Eigenkapital** | Was für die Inhaber übrig bleibt | Geld, das die Inhaber eingelegt haben, plus der Gewinn, der im Unternehmen geblieben ist | Bilanz |
| **Ertrag** | Was das Unternehmen erwirtschaftet hat | Verkäufe, erhaltene Zinsen | Erfolgsrechnung |
| **Aufwand** | Was das Unternehmen dafür verbraucht hat | Miete, Löhne, die Kosten der verkauften Waren | Erfolgsrechnung |

## Die eine Regel

Alles, was das Unternehmen besitzt, kommt irgendwoher. Entweder hat es jemand geliehen, oder die Inhaber haben es eingebracht, oder das Unternehmen hat es erwirtschaftet. Deshalb gilt immer:

**Aktiven = Fremdkapital + Eigenkapital**

Dieser Satz heisst Bilanzgleichung. Er ist der Grund, warum eine Bilanz «aufgeht». Sie müssen nicht dafür sorgen, dass er stimmt: Wenn jeder Vorgang richtig erfasst ist, kann er gar nicht falsch sein.

Der Gewinn gehört den Inhabern, also **ist der Gewinn Teil des Eigenkapitals**. Wenn das Unternehmen 100 erwirtschaftet, wachsen seine Aktiven um 100 und das Eigenkapital ebenso. Das ist die Verbindung zwischen den beiden Berichten.

## Jeder Vorgang berührt zwei Konten

Weil die Gleichung immer stimmen muss, kann sich nichts nur an einer Stelle ändern. Wenn Geld auf der Bank eingeht, gibt es dafür immer einen Grund: Ein Kunde hat bezahlt, ein Darlehen wurde ausbezahlt, der Inhaber hat Geld eingelegt. Beide Seiten jedes Vorgangs zu erfassen, nennt man **doppelte Buchhaltung**.

Die beiden Seiten haben merkwürdige Namen, **Soll** und **Haben**. Betrachten Sie sie vorerst als «linke Seite» und «rechte Seite». Die nächste Anleitung, [Soll und Haben](/concepts/debits-and-credits/), erklärt sie richtig.

## Probieren Sie es aus: Führen Sie eine Bäckerei

Klicken Sie die Vorgänge unten in beliebiger Reihenfolge an. Achten Sie auf zwei Dinge: die Buchung, die erfasst wird, und die beiden Balken, die immer gleich lang bleiben.

Das Beispiel beginnt klein, mit fünf Vorgängen. Wenn Ihnen das klar ist, holen Sie mit der Schaltfläche «+ Hinzufügen» oben im Beispiel die beiden Berichte dazu, danach Verkauf auf Rechnung und Darlehen, danach das Lager.

<div data-widget="ledger"></div>

Was sich auszuprobieren lohnt:

In der einfachen Version:

- Klicken Sie auf `Owner puts in 10,000`. Die flüssigen Mittel betragen 10,000, und nichts wurde erwirtschaftet. **Geld, das hereinkommt, ist nicht dasselbe wie Ertrag.**
- Klicken Sie auf `Buy an oven for 3,000`. Die Länge der Balken ändert sich nicht. **Etwas zu kaufen, das lange hält, ist kein Aufwand.** Ein Vermögenswert wird gegen einen anderen getauscht.
- Klicken Sie auf `Sell 400 of bread for cash` und dann auf `Pay 600 rent`. Ertrag lässt die Seite der Inhaber wachsen, Aufwand lässt sie schrumpfen.

Nachdem Sie die beiden Berichte hinzugefügt haben, wiederholen Sie diese Klicks und beobachten Sie, in welchem Bericht jeder Vorgang landet.

Nachdem Sie Verkauf auf Rechnung und Darlehen hinzugefügt haben:

- Klicken Sie auf `Borrow 5,000 from the bank`. Die flüssigen Mittel steigen, der Gewinn nicht. Auch ein Darlehen ist kein Ertrag.
- Klicken Sie auf `Invoice a café 1,200 for cakes`. Der Gewinn steigt, obwohl noch kein Geld eingegangen ist. **Ertrag entsteht, wenn Sie verkaufen, nicht wenn Sie bezahlt werden.**
- Klicken Sie auf `The café pays 1,200`. Die flüssigen Mittel steigen. Der Gewinn ändert sich nicht.
- Klicken Sie auf `Owner takes out 500`. Die flüssigen Mittel sinken. Der Gewinn ändert sich nicht. **Geld, das der Inhaber bezieht, ist kein Aufwand.**

Nachdem Sie das Lager hinzugefügt haben:

- Klicken Sie auf `Buy 800 of flour on credit`. Noch kein Aufwand: Das Mehl ist ein Vermögenswert in Ihrem Regal.
- Klicken Sie auf `Invoice a café 1,200 for cakes`. Diesmal verschiebt der Verkauf zusätzlich Zutaten für 500 aus dem Regal in den Aufwand, sodass der Gewinn um 700 steigt und nicht um 1,200.

::: manager Wie das in Manager aussieht
Buchungen wie die obigen tippen Sie nie ein. Sie füllen eine Quittung, eine Zahlung, eine Debitorenrechnung oder eine Kreditorenrechnung aus, und Manager erstellt die Buchung. `Cash & cash equivalents`, `Accounts receivable` und `Accounts payable` der Bäckerei sind Konten, die Manager für Sie anlegt. Siehe [Wie Manager die Bücher für Sie führt](/concepts/documents-not-journals/).
:::

## Dasselbe Beispiel als Tabelle

Wenn Sie lieber lesen als klicken: Hier ist ein möglicher Weg durch den Monat der Bäckerei.

| Vorgang | Aktiven | Fremdkapital | Eigenkapital | Gewinn bisher |
|---|--:|--:|--:|--:|
| Inhaber legt 10,000 ein | 10,000 | 0 | 10,000 | 0 |
| Darlehen von 5,000 bei der Bank aufnehmen | 15,000 | 5,000 | 10,000 | 0 |
| Ofen für 3,000 kaufen | 15,000 | 5,000 | 10,000 | 0 |
| Mehl für 800 auf Rechnung kaufen | 15,800 | 5,800 | 10,000 | 0 |
| Einem Café 1,200 in Rechnung stellen (die Kuchen kosteten 500) | 16,500 | 5,800 | 10,700 | 700 |
| Das Café bezahlt 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| 600 Miete bezahlen | 15,900 | 5,800 | 10,100 | 100 |

In jeder Zeile sind die Aktiven gleich Fremdkapital plus Eigenkapital.

## Was Sie sich merken sollten

- Die **Bilanz** ist eine Fotografie an einem Stichtag. Die **Erfolgsrechnung** ist ein Film über einen Zeitraum.
- Aktiven = Fremdkapital + Eigenkapital, immer.
- Gewinn ist der Zuwachs an Eigenkapital, den das Unternehmen selbst erwirtschaftet hat.
- Flüssige Mittel und Gewinn sind verschiedene Dinge. [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) erklärt, warum.
