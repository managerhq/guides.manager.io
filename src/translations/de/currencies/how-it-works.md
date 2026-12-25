---
title: "So funktionieren mehrere Währungen"
description: "Die Grundgedanken hinter Fremdwährungen in Manager, mit einer Rechnung in Euro, an der Sie experimentieren können."
sourceHash: "e65e509fb28f"
---
Wenn Sie immer nur mit einer Währung zu tun haben, überspringen Sie diesen Abschnitt. Wenn Sie ein Bankkonto in einer anderen Währung haben oder Kunden oder Lieferanten, die in einer anderen Währung Rechnungen stellen und zahlen, lesen Sie weiter.

## Drei Grundgedanken

### 1. Eine Basis-Währung

Ihre Bücher werden in einer einzigen Währung geführt, Ihrer **Basis-Währung**. Jeder Bericht lautet auf sie. Jeder Betrag in einer anderen Währung wird für die Bücher in die Basis-Währung umgerechnet.

### 2. Salden, die in einer Fremdwährung bestehen

Manches hat einen Saldo, der tatsächlich auf eine andere Währung lautet: Auf einem Euro-Bankkonto liegen Euro, und ein Kunde, dem Sie in Euro Rechnungen stellen, schuldet Ihnen Euro. Manager führt den **Fremdwährungsbetrag** und seinen **Wert in Basis-Währung** nebeneinander.

Diese können auf eine Fremdwährung lauten:

- Bank- und Kassenkonten
- Kunden
- Lieferanten
- Mitarbeiter
- Sonderkonten

Alles andere lautet immer auf die Basis-Währung: Ihre Ertrags- und Aufwandskonten, Lagerbestand, Sachanlagen, Kapitalkonten und andere Bilanzkonten.

### 3. Wechselkurse ändern sich, also ändern sich Werte

Ein Euro, den man Ihnen schuldet, ist jeden Tag eine andere Anzahl Dollar wert. Deshalb gilt:

- Wenn eine Transaktion stattfindet, wird sie zum **Kurs dieses Tages** umgerechnet, und ihr Wert in Basis-Währung steht fest.
- Wenn Sie einen Bericht ansehen, wird jeder noch offene Fremdwährungssaldo zum **letzten Kurs am oder vor dem Berichtsdatum** ausgewiesen.
- Die Differenz ist ein **Wechselkursgewinn oder -verlust**.

Manager nimmt diese Neubewertung von selbst vor, jedes Mal, wenn ein Bericht geöffnet wird. Sie buchen sie nie.

## Probieren Sie es aus

Ihre Bücher werden in US-Dollar geführt. Sie stellen einem Kunden 1,000 Euro in Rechnung. Das Beispiel beginnt mit zwei Wechselkursen: dem am Tag der Rechnung und dem am Tag der Zahlung. Verschieben Sie sie.

Fügen Sie dann über die Schaltfläche „+ Hinzufügen“ oben im Beispiel einen Monatsendbericht dazwischen hinzu und danach eine Rechnung, die unbezahlt bleibt.

<div data-widget="currency"></div>

Zum Ausprobieren:

- Stellen Sie beide Kurse gleich ein. Kein Gewinn und kein Verlust.
- Erhöhen Sie den Kurs bei Zahlung. Aus den Euro werden mehr Dollar, als Sie als Verkäufe erfasst haben: ein Gewinn.
- Erhöhen Sie bei hinzugefügtem Monatsendbericht den Kurs von Ende Januar. Die Forderung ist mehr Dollar wert: Im Januar erscheint ein Gewinn, obwohl nichts bezahlt wurde. Das ist ein **unrealisierter** Gewinn.
- Ändern Sie den Kurs bei Zahlung noch einmal. Sobald der Kunde zahlt, steht der Gewinn durch das fest, was tatsächlich angekommen ist. Das ist ein **realisierter** Gewinn.
- Entfernen Sie bei hinzugefügter unbezahlter Rechnung das Häkchen bei `The customer pays in February`. Die Forderung bleibt offen und wird weiterhin neu bewertet.

## Dasselbe Beispiel in Zahlen

| Datum | Ereignis | Kurs (1 EUR =) | In den Büchern |
|---|---|--:|---|
| 10. Jan. | Rechnung über 1,000 EUR | 1.10 USD | Forderung und Verkäufe von 1,100 USD |
| 31. Jan. | Monatsende | 1.12 USD | Forderung mit 1,120 USD ausgewiesen. Gewinn im Januar: 20 |
| 15. Feb. | Der Kunde zahlt; Ihre Bank rechnet in 1,150 USD um | 1.15 USD | Bank um 1,150 USD gestiegen. Forderung ausgeglichen. Gewinn im Februar: 30 |

Gesamtgewinn: 50, nämlich 1,150 erhalten abzüglich 1,100 als Verkäufe erfasst.

## Wer die Währung eines Belegs bestimmt

Bei den meisten Belegen wählen Sie keine Währung. Sie ergibt sich daraus, für wen oder was der Beleg bestimmt ist.

| Beleg | Seine Währung ist die Währung |
|---|---|
| Angebot, Auftragsbestätigung, Ausgangsrechnung; Gutschriftsanzeige | Des Kunden |
| Anfrage, Bestellung, Eingangsrechnung; Belastungsanzeige | Des Lieferanten |
| Zahlungseingang, Zahlungsausgang | Des Bank- oder Kassenkontos |
| Entgeltabrechnung | Des Mitarbeiters |
| Buchung, Spesenabrechnung | Sie wählen sie im Formular |

Um jemandem in Euro Rechnungen zu stellen, legen Sie ihn also als Euro-Kunden an.

## Wohin Gewinne und Verluste gehen

Auf ein einziges Konto der Gewinn- und Verlustrechnung: `Foreign exchange gains (losses)`. Manager legt es an, wenn Sie Ihre erste Fremdwährung erstellen.

## Was Sie tun müssen

1. Legen Sie Ihre Basis-Währung fest und fügen Sie die Fremdwährungen hinzu. Siehe [Währungen einrichten](/currencies/setup/).
2. Tragen Sie regelmäßig Wechselkurse ein: mindestens zu jedem Monatsende und zum Jahresende.
3. Versehen Sie Bankkonten, Kunden und Lieferanten mit ihrer Währung.
4. Geben Sie Transaktionen wie gewohnt ein. Siehe [Transaktionen in Fremdwährung](/currencies/transactions/).

Wie die Gewinn- und Verlustzahlen zu verstehen sind, erklärt [Währungsgewinne und -verluste](/currencies/gains-and-losses/).
