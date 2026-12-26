---
title: "So funktionieren mehrere Währungen"
description: "Die Grundgedanken hinter Fremdwährungen in Manager, mit einer Rechnung in Euro zum Ausprobieren."
sourceHash: "e65e509fb28f"
---
Wenn Sie immer nur mit einer Währung zu tun haben, überspringen Sie diesen Abschnitt. Wenn Sie ein Bankkonto in einer anderen Währung haben oder Kunden oder Lieferanten, die in einer anderen Währung Rechnung stellen und bezahlen, lesen Sie weiter.

## Drei Grundgedanken

### 1. Eine Basiswährung

Ihre Buchhaltung wird in einer Währung geführt, Ihrer **Basiswährung**. Jeder Bericht lautet auf sie. Jeder Betrag in einer anderen Währung wird für die Buchhaltung in die Basiswährung umgerechnet.

### 2. Saldi, die in einer Fremdwährung bestehen

Manches hat einen Saldo, der in Wirklichkeit auf eine andere Währung lautet: Auf einem Euro-Bankkonto liegen Euro, und ein Kunde, dem Sie in Euro Rechnung stellen, schuldet Ihnen Euro. Manager führt den **Fremdwährungsbetrag** und seinen **Wert in Basiswährung** nebeneinander.

Diese können auf eine Fremdwährung lauten:

- Bank- und Kassenkonten
- Kunden
- Lieferanten
- Angestellte
- Spezialkonten

Alles andere lautet immer auf die Basiswährung: Ihre Ertrags- und Aufwandkonten, das Lager, das Anlagevermögen, die Kapitalkonten und die übrigen Bilanzkonten.

### 3. Wechselkurse ändern sich, also ändern sich die Werte

Ein Euro, der Ihnen geschuldet wird, ist jeden Tag eine andere Anzahl Dollar wert. Deshalb gilt:

- Wenn eine Transaktion stattfindet, wird sie zum **Kurs dieses Tages** umgerechnet, und ihr Wert in Basiswährung steht fest.
- Wenn Sie einen Bericht ansehen, wird jeder noch offene Fremdwährungssaldo zum **letzten Kurs am oder vor dem Berichtsdatum** ausgewiesen.
- Die Differenz ist ein **Währungsgewinn oder -verlust**.

Manager nimmt diese Neubewertung von selbst vor, jedes Mal, wenn ein Bericht geöffnet wird. Sie buchen sie nie selbst.

## Probieren Sie es aus

Ihre Buchhaltung lautet auf US-Dollar. Sie stellen einem Kunden 1,000 Euro in Rechnung. Das Beispiel beginnt mit zwei Wechselkursen: dem des Tages, an dem Sie die Rechnung stellen, und dem des Tages, an dem Sie bezahlt werden. Verschieben Sie sie.

Fügen Sie dann mit der Schaltfläche «+ Hinzufügen» oben im Beispiel einen Monatsendbericht dazwischen hinzu und danach eine Rechnung, die unbezahlt bleibt.

<div data-widget="currency"></div>

Was Sie ausprobieren können:

- Setzen Sie die Kurse gleich. Kein Gewinn und kein Verlust.
- Erhöhen Sie den Kurs bei der Zahlung. Aus den Euro werden mehr Dollar, als Sie als Verkaufsertrag erfasst haben: ein Gewinn.
- Erhöhen Sie, wenn der Monatsendbericht hinzugefügt ist, den Kurs von Ende Januar. Die Forderung ist mehr Dollar wert: Im Januar erscheint ein Gewinn, obwohl nichts bezahlt wurde. Das ist ein **nicht realisierter** Gewinn.
- Ändern Sie den Kurs bei der Zahlung erneut. Sobald der Kunde bezahlt, steht der Gewinn durch das fest, was tatsächlich eingegangen ist. Das ist ein **realisierter** Gewinn.
- Deaktivieren Sie, wenn die unbezahlte Rechnung hinzugefügt ist, `The customer pays in February`. Die Forderung bleibt offen und wird weiterhin neu bewertet.

## Dasselbe Beispiel in Zahlen

| Datum | Ereignis | Kurs (1 EUR =) | In der Buchhaltung |
|---|---|--:|---|
| 10. Jan. | Rechnung über 1,000 EUR | 1.10 USD | Forderung und Verkaufsertrag von 1,100 USD |
| 31. Jan. | Monatsende | 1.12 USD | Forderung mit 1,120 USD ausgewiesen. Gewinn im Januar: 20 |
| 15. Feb. | Der Kunde bezahlt; Ihre Bank rechnet in 1,150 USD um | 1.15 USD | Bank plus 1,150 USD. Forderung ausgeglichen. Gewinn im Februar: 30 |

Gewinn insgesamt: 50, nämlich 1,150 erhalten abzüglich 1,100 als Verkaufsertrag erfasst.

## Wer die Währung eines Dokuments bestimmt

Auf den meisten Dokumenten wählen Sie keine Währung. Sie ergibt sich daraus, für wen oder was das Dokument bestimmt ist.

| Dokument | Seine Währung ist die Währung |
|---|---|
| Offerte, Verkaufsauftrag, Debitorenrechnung; Gutschrift | des Kunden |
| Kaufangebot, Kaufauftrag, Kreditorenrechnung; Belastungsanzeige | des Lieferanten |
| Quittung, Zahlung | des Bank- oder Kassenkontos |
| Lohnabrechnung | des Angestellten |
| Journaleintrag, Spesenabrechnung | Sie wählen sie im Formular |

Um jemandem in Euro Rechnung zu stellen, erfassen Sie ihn also als Euro-Kunden.

## Wohin Gewinne und Verluste gebucht werden

Auf ein einziges Konto der Erfolgsrechnung: `Foreign exchange gains (losses)`. Manager legt es an, wenn Sie Ihre erste Fremdwährung erfassen.

## Was Sie tun müssen

1. Legen Sie Ihre Basiswährung fest und erfassen Sie die Fremdwährungen. Siehe [Währungen einrichten](/currencies/setup/).
2. Erfassen Sie regelmässig Wechselkurse: mindestens an jedem Monatsende und am Jahresende.
3. Weisen Sie Bankkonten, Kunden und Lieferanten ihre Währung zu.
4. Erfassen Sie Transaktionen wie gewohnt. Siehe [Transaktionen in Fremdwährung](/currencies/transactions/).

Wie die Zahlen zu Gewinn und Verlust zu verstehen sind, steht unter [Währungsgewinne und -verluste](/currencies/gains-and-losses/).
