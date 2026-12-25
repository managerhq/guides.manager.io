---
title: "Zahlungen erhalten"
description: "Die Zahlung eines Kunden auf eine Rechnung erfassen. Teilzahlungen, eine Zahlung für mehrere Rechnungen, Anzahlungen und wie Manager Zahlungen von selbst zuordnet."
sourceHash: "1d26f8855b38"
---
Wenn ein Kunde eine Rechnung bezahlt, erfassen Sie einen Zahlungseingang. Der Zahlungseingang geht auf `Accounts receivable`, nicht auf ein Verkaufskonto: Der Verkauf wurde bereits gezählt, als Sie die Rechnung ausgestellt haben. Würden Sie ihn noch einmal als Verkauf erfassen, wäre er doppelt gezählt.

## Der schnelle Weg

1. Öffnen Sie die Rechnung mit `View`.
2. Klicken Sie auf `Copy to` → `New Receipt`.
3. Manager trägt den Kunden, das Konto, die Rechnung und den fälligen Betrag ein. Legen Sie das Datum unter `Date` fest, wählen Sie das Konto unter `Received in` und ändern Sie den Betrag, wenn es sich um eine Teilzahlung handelt.
4. Klicken Sie auf `Create`.

## Der lange Weg

Auf einem neuen Zahlungseingang:

1. `Paid by`: `Customer`, dann den Kunden wählen.
2. In der Position, `Account`: `Accounts receivable`.
3. Zwei weitere Felder erscheinen. `Customer`: den Kunden wählen. `Invoice`: die Rechnung wählen oder `Automatic` stehen lassen.
4. Tragen Sie den Betrag ein.

## Was er in Ihren Konten bewirkt

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeldnahes Vermögen (das Bankkonto) | 1,100.00 | |
| Forderungen (der Kunde) | | 1,100.00 |

Der Gewinn bleibt unberührt.

## Teilzahlungen

Tragen Sie den tatsächlich erhaltenen Betrag ein. Die Rechnung bleibt bei `Coming due` oder `Overdue`, mit einem kleineren Wert unter `Balance due`. Die nächste Zahlung erfassen Sie auf dieselbe Weise.

## Eine Zahlung für mehrere Rechnungen

Entweder:

- Sie fügen für jede Rechnung eine Position hinzu, jeweils mit `Accounts receivable`, dem Kunden, der Rechnung und dem Betrag für diese Rechnung, oder
- Sie verwenden eine einzige Position, lassen `Invoice` auf `Automatic` stehen und überlassen Manager die Verteilung des Geldes.

Aus einem Bericht `Customer Statements (Unpaid Invoices)` erstellt `Copy to` → `New Receipt` einen Zahlungseingang mit einer Position für jede unbezahlte Rechnung.

## Automatische Zuordnung

Wenn einem Kunden Geld gutgeschrieben wird, ohne dass eine Rechnung angegeben ist, ordnet Manager es für Sie zu:

1. Es nimmt die unbezahlten Rechnungen des Kunden in der Reihenfolge des **Fälligkeitsdatums**, die früheste zuerst. Rechnungen, die am selben Tag fällig sind, kommen in der Reihenfolge ihrer Belegnummer.
2. Es gleicht die erste aus und überträgt den Rest auf die nächste.
3. Was übrig bleibt, wenn alle Rechnungen bezahlt sind, bleibt als Guthaben auf dem Konto des Kunden stehen und wird mit seiner nächsten Rechnung verrechnet.

Wenn Sie in der Position eine Rechnung angeben, hat das für diesen Betrag Vorrang.

Probieren Sie es aus. Der Kunde unten hat drei unbezahlte Rechnungen. Tragen Sie einen erhaltenen Betrag ein und sehen Sie, wohin er geht. Geben Sie dann über die Schaltfläche „+ Hinzufügen“ oben eine Rechnung in der Position des Zahlungseingangs an.

<div data-widget="allocation"></div>

Dieselbe Zuordnung gilt für Gutschriftsanzeigen, bei denen keine Rechnung gewählt ist, und auf der Einkaufsseite für Zahlungen, die Sie an Lieferanten leisten.

::: tip Wann Sie die Rechnung angeben sollten
Lassen Sie die Zuordnung automatisch, wenn der Kunde einfach bezahlt, was er schuldet, das Älteste zuerst. Geben Sie die Rechnung an, wenn der Kunde Ihnen mitteilt, welche er bezahlt, vor allem, wenn er eine ältere bestreitet.
:::

## Anzahlungen und Vorauszahlungen

Ein Kunde zahlt, bevor Sie die Rechnung gestellt haben.

1. Erfassen Sie den Zahlungseingang auf `Accounts receivable` → den Kunden. Es gibt keine Rechnung, die Sie wählen könnten.
2. Der Wert unter `Status` des Kunden wird zu `Overpaid`, und sein Saldo ist negativ: Sie schulden ihm Ware oder sein Geld zurück.
3. Wenn Sie die Rechnung ausstellen, wird die Anzahlung automatisch mit ihr verrechnet.

Bis dahin ist das Geld kein Ertrag. Es liegt auf Ihrem Bankkonto, aber Sie schulden dem Kunden etwas dafür.

Worauf Sie achten sollten:

- **Wählen Sie unter `Item` nichts aus**, wenn Sie die Position für die Anzahlung erfassen, auch dann nicht, wenn die Anzahlung für Ware bestimmt ist. Ein Artikel würde einen Verkauf erfassen. Der Verkauf wird später durch die Rechnung erfasst.
- **Steuer.** Eine Anzahlung trägt meist keinen Eintrag unter `Tax Code`, weil noch nichts geliefert wurde. Manche Steuerbehörden besteuern Anzahlungen allerdings schon beim Zahlungseingang. Prüfen Sie, welche Regel bei Ihnen gilt.
- **Jemand anderes leistet die Anzahlung.** Setzen Sie `Paid by` auf `Other` und tippen Sie den Namen des Zahlers ein. In der Position mit `Accounts receivable` können Sie dann einen beliebigen Kunden wählen.
- **Die Anzahlung wird nur von einer Rechnung verbraucht.** Wenn Sie den Verkauf später als einfachen Zahlungseingang auf ein Ertragskonto erfassen, bleibt die Anzahlung unberührt auf dem Konto des Kunden stehen. Stellen Sie für den Verkauf eine Rechnung aus und erfassen Sie darauf einen Zahlungseingang über den Teil, den die Anzahlung nicht gedeckt hat.
- **Der Kunde hat ältere unbezahlte Rechnungen.** Eine so erfasste Anzahlung wird zuerst mit diesen verrechnet, die mit dem ältesten Fälligkeitsdatum zuerst. Das ist möglicherweise nicht, was Sie vereinbart haben. Um das zu verhindern, halten Sie die Anzahlung aus `Accounts receivable` heraus, wie im nächsten Abschnitt beschrieben.

### Eine Anzahlung getrennt halten

Wenn eine Anzahlung nicht von anderen Rechnungen aufgezehrt werden darf oder wenn Anzahlungen als eigene Zahl in der Bilanz erscheinen sollen, führen Sie sie auf einem [Sonderkonto](/assets/special-accounts/).

1. Legen Sie für die Anzahlung des Kunden ein Sonderkonto an, in einem Bestandskonto unter den Verbindlichkeiten, etwa „Erhaltene Anzahlungen von Kunden“.
2. Erfassen Sie den Zahlungseingang auf dieses Sonderkonto statt auf `Accounts receivable`. Die Rechnungen des Kunden bleiben unbezahlt, und das Sonderkonto zeigt, was Sie verwahren.
3. Wenn Sie den Auftrag abrechnen, fügen Sie der Rechnung eine Position für dasselbe Sonderkonto hinzu, mit der Anzahlung als negativem Betrag. Der Gesamtbetrag der Rechnung ist das, was der Kunde noch zu zahlen hat, und das Sonderkonto steht wieder auf null.

::: example
Ein Kunde mit zwei unbezahlten Rechnungen leistet 5,000 als Anzahlung auf einen neuen Auftrag. Auf `Accounts receivable` erfasst, würden die 5,000 die beiden alten Rechnungen ausgleichen. Auf dem Sonderkonto erfasst, bleiben die alten Rechnungen fällig. Der Auftrag wird später mit 12,000 berechnet, mit einer zweiten Position von −5,000 auf das Sonderkonto, sodass die Rechnung 7,000 verlangt.
:::

Das ist freiwillig. Für die meisten Unternehmen genügt der einfache Weg oben.

## Überzahlungen

Wenn ein Kunde mehr zahlt, als er schuldet, erfassen Sie, was Sie erhalten haben. Der Mehrbetrag bleibt als Guthaben auf seinem Konto stehen. Lassen Sie ihn für die nächste Rechnung stehen oder [erstatten Sie ihn](/sales/credit-notes/).

## Wenn die Zuordnung Sie überrascht

### Eine neue Rechnung ist bereits teilweise bezahlt

Sie erstellen eine Rechnung, und ihr Wert unter `Balance due` ist sofort niedriger als ihr Gesamtbetrag. Der Kunde hatte ein Guthaben auf seinem Konto, und Manager hat es verwendet. Meist ist das richtig: Sie sollten von einem Kunden kein Geld verlangen, das Sie schon haben.

Wenn Sie kein Guthaben erwartet haben, finden Sie heraus, woher es stammt:

1. Klicken Sie bei der Rechnung auf `Balance due`. Die Liste zeigt, welcher Zahlungseingang oder welche Gutschriftsanzeige verrechnet wurde.
2. Für das Gesamtbild klicken Sie auf der Registerkarte `Customers` auf den Wert des Kunden unter `Accounts receivable`, oder erstellen Sie für ihn einen Bericht `Customer Statements (Transactions)`.

Die üblichen Ursachen:

| Ursache | Abhilfe |
|---|---|
| Der Kunde hat tatsächlich zu viel oder im Voraus bezahlt | Nichts. Das ist richtig so |
| Ein Zahlungseingang wurde beim falschen Kunden erfasst | Bearbeiten Sie den Zahlungseingang und wählen Sie den richtigen Kunden |
| Ein Zahlungseingang oder eine Gutschriftsanzeige, die für eine bestimmte Rechnung gedacht war, blieb auf `Automatic` stehen, und diese Rechnung war nicht die älteste | Bearbeiten Sie den Beleg und wählen Sie die Rechnung |

### Eine Rechnung zeigt `Overpaid`

Mit der Rechnung wurde mehr verrechnet als ihr Gesamtbetrag, ihr Wert unter `Balance due` ist also negativ. Klicken Sie auf `Balance due`, um alles zu sehen, was mit ihr verrechnet wurde, und bearbeiten Sie dann den Geschäftsfall, der falsch ist.

| Ursache | Abhilfe |
|---|---|
| Der Kunde hat mehr bezahlt als den Rechnungsbetrag | Bearbeiten Sie den Zahlungseingang und teilen Sie ihn in zwei Positionen auf: den Rechnungsbetrag mit gewählter Rechnung und den Rest, bei dem `Invoice` auf `Automatic` bleibt. Der Rest geht auf die anderen unbezahlten Rechnungen des Kunden oder bleibt als Guthaben stehen |
| Ein Zahlungseingang nennt die falsche Rechnung | Bearbeiten Sie den Zahlungseingang und wählen Sie die richtige |
| Eine Gutschriftsanzeige nennt eine Rechnung, die bereits bezahlt war | Am Saldo des Kunden ist nichts falsch. Damit die Gutschrift auf andere Rechnungen übergehen kann, bearbeiten Sie die Gutschriftsanzeige und leeren Sie `Sales Invoice` |
| Sie haben auf einem Zahlungseingang eine Rechnung angegeben, und der Kunde meinte eine andere | Siehe das Beispiel |

::: example Die falsche Rechnung angegeben
Ein Kunde hat zwei unbezahlte Rechnungen: eine ältere über 5,000 und eine neuere über 150.

1. Er zahlt 150, ohne zu sagen, wofür. Sie erfassen die Zahlung auf die ältere Rechnung, die nun 4,850 als fällig zeigt.
2. Er zahlt 5,000 und sagt, das sei für die ältere Rechnung. Sie erfassen es so.

Die ältere Rechnung zeigt jetzt `Overpaid`, und zwar um 150, und die neuere zeigt weiterhin 150 als fällig, obwohl der Kunde nichts schuldet. Der Fehler war der erste Zahlungseingang. Bearbeiten Sie ihn und leeren Sie das Feld `Invoice`. Manager verschiebt die 150 auf die Rechnung, die sie noch braucht, und beide zeigen `Paid in full`.
:::

Eine Rechnung mit dem Status `Overpaid` bedeutet nicht, dass die Gesamtsumme des Kunden falsch ist. Der Wert des Kunden unter `Accounts receivable` ist in beiden Fällen derselbe. Es bedeutet, dass das Geld beim falschen Beleg steht. Bereinigen Sie solche Fälle, bevor Sie Kontoauszüge verschicken.

## Zahlung auf anderem Weg als mit Geld

| Situation | So erfassen Sie es |
|---|---|
| Der Kunde hat Ware zurückgegeben oder Sie haben einen Nachlass vereinbart | Eine [Gutschriftsanzeige](/sales/credit-notes/) |
| Der Kunde hat von der Zahlung Steuer einbehalten | [Quellensteuer](/tax/withholding-tax/) |
| Sie schulden demselben Geschäftspartner als Lieferant Geld und vereinbaren eine Verrechnung | Eine Buchung: Soll `Accounts payable` → Lieferant, Haben `Accounts receivable` → Kunde |
| Die Forderung wird nie bezahlt | Buchen Sie sie aus: siehe [Buchungen](/accountants/journal-entries/) |
| Die Bank hat von der Zahlung eine Gebühr abgezogen | Zwei Positionen auf dem Zahlungseingang: `Accounts receivable` über den vollen Rechnungsbetrag und eine negative Position auf ein Aufwandskonto für Bankgebühren über die Gebühr |

## Zahlungen, die mit einem Bankimport eintreffen

Wenn Sie einen Bankauszug importieren, trifft die Zahlung eines Kunden als Zahlungseingang ohne Zuordnung ein. Ordnen Sie ihn `Accounts receivable` → dem Kunden zu. Bei Kunden, die regelmäßig zahlen, kann das eine [Bankregel](/banking/bank-rules/) übernehmen.

## Prüfen, wer bezahlt hat

- Registerkarte `Sales Invoices`: Sortieren Sie nach `Status` oder `Days overdue`.
- Registerkarte `Customers`: die Spalte `Accounts receivable`.
- `Reports` → `Aged Receivables`.
