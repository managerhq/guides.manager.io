---
title: "Zahlungen von Kunden erfassen"
description: "Erfassen Sie die Zahlung eines Kunden für eine Rechnung. Teilzahlungen, eine Zahlung für mehrere Rechnungen, Anzahlungen und wie Manager Zahlungen selbst zuordnet."
---
Wenn ein Kunde eine Rechnung bezahlt, erfassen Sie eine Quittung, in Manager eine «Quittung». Die Quittung geht auf `Accounts receivable`, nicht auf ein Verkaufskonto: Der Verkauf wurde bereits gezählt, als Sie die Rechnung ausgestellt haben. Würden Sie ihn nochmals als Verkauf erfassen, wäre er doppelt gezählt.

## Der schnelle Weg

1. Öffnen Sie die Rechnung mit `View`.
2. Klicken Sie auf `Copy to` → `New Receipt`.
3. Manager setzt den Kunden, das Konto, die Rechnung und den offenen Betrag ein. Setzen Sie das Datum im Feld `Date`, wählen Sie das Konto im Feld `Received in` und ändern Sie den Betrag, wenn es eine Teilzahlung ist.
4. Klicken Sie auf `Create`.

## Der lange Weg

Auf einer neuen Quittung:

1. `Paid by`: `Customer`, und wählen Sie den Kunden.
2. In der Zeile, `Account`: `Accounts receivable`.
3. Zwei weitere Felder erscheinen. `Customer`: Wählen Sie den Kunden. `Invoice`: Wählen Sie die Rechnung oder lassen Sie `Automatic` stehen.
4. Tragen Sie den Betrag ein.

## Was in Ihrer Buchhaltung geschieht

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeld nahes Vermögen (das Bankkonto) | 1,100.00 | |
| Debitoren (der Kunde) | | 1,100.00 |

Der Gewinn bleibt unberührt.

## Teilzahlungen

Tragen Sie den tatsächlich erhaltenen Betrag ein. Die Rechnung bleibt auf `Coming due` oder `Overdue`, mit einem kleineren offenen Betrag in der Spalte `Balance due`. Erfassen Sie die nächste Zahlung auf dieselbe Weise.

## Eine Zahlung für mehrere Rechnungen

Entweder:

- fügen Sie für jede Rechnung eine Zeile hinzu, jeweils mit `Accounts receivable`, dem Kunden, der Rechnung und dem Betrag für diese Rechnung; oder
- verwenden Sie eine einzige Zeile, lassen Sie `Invoice` auf `Automatic` und überlassen Sie Manager die Verteilung des Geldes.

Aus einem Bericht `Customer Statements (Unpaid Invoices)` erstellt `Copy to` → `New Receipt` eine Quittung mit einer Zeile für jede unbezahlte Rechnung.

## Automatische Zuordnung

Wenn einem Kunden Geld gutgeschrieben wird, ohne dass eine Rechnung genannt ist, ordnet Manager es für Sie zu:

1. Es nimmt die unbezahlten Rechnungen des Kunden in der Reihenfolge des **Fälligkeitsdatums**, die früheste zuerst. Rechnungen, die am selben Tag fällig sind, kommen in der Reihenfolge ihrer Referenz.
2. Es begleicht die erste und trägt den Rest auf die nächste vor.
3. Was übrig bleibt, wenn alle Rechnungen bezahlt sind, bleibt als Guthaben auf dem Konto des Kunden und wird von seiner nächsten Rechnung aufgebraucht.

Wenn Sie in der Zeile eine Rechnung nennen, gilt für diesen Betrag Ihre Wahl.

Probieren Sie es aus. Der Kunde unten hat drei unbezahlte Rechnungen. Tragen Sie einen erhaltenen Betrag ein und schauen Sie, wohin er geht. Nennen Sie dann mit der Schaltfläche «+ Hinzufügen» oben eine Rechnung in der Zeile der Quittung.

<div data-widget="allocation"></div>

Dieselbe Zuordnung gilt für Gutschriften, bei denen keine Rechnung gewählt ist, und auf der Einkaufsseite für Zahlungen, die Sie an Lieferanten leisten.

::: tip Wann Sie die Rechnung nennen
Lassen Sie es auf automatisch, wenn der Kunde einfach bezahlt, was er schuldet, das Älteste zuerst. Nennen Sie die Rechnung, wenn der Kunde Ihnen sagt, welche er bezahlt, besonders wenn er eine ältere bestreitet.
:::

## Anzahlungen und Vorauszahlungen

Ein Kunde bezahlt, bevor Sie die Rechnung gestellt haben.

1. Erfassen Sie die Quittung auf `Accounts receivable` → den Kunden. Es gibt keine Rechnung zu wählen.
2. Der Kunde erhält unter `Status` den Wert `Overpaid`, und sein Saldo ist negativ: Sie schulden ihm Ware oder sein Geld zurück.
3. Wenn Sie die Rechnung ausstellen, wird die Anzahlung automatisch damit verrechnet.

Bis dahin ist das Geld kein Ertrag. Es liegt auf Ihrem Bankkonto, aber Sie schulden es dem Kunden.

Worauf Sie achten sollten:

- **Wählen Sie in der Zeile der Anzahlung nichts im Feld `Item`**, auch wenn die Anzahlung für Ware ist. Ein Artikel würde einen Verkauf erfassen. Der Verkauf wird später erfasst, durch die Rechnung.
- **Steuer.** Eine Anzahlung trägt in der Regel keinen Eintrag unter `Tax Code`, weil noch nichts geliefert wurde. Manche Steuerbehörden besteuern Anzahlungen aber schon beim Eingang. Klären Sie, welche Regel bei Ihnen gilt.
- **Jemand anderes bezahlt die Anzahlung.** Setzen Sie `Paid by` auf `Other` und tippen Sie den Namen des Zahlers ein. In der Zeile mit `Accounts receivable` können Sie dann jeden beliebigen Kunden wählen.
- **Die Anzahlung wird nur von einer Rechnung aufgebraucht.** Wenn Sie den Verkauf später als einfache Quittung auf ein Ertragskonto erfassen, bleibt die Anzahlung unberührt auf dem Konto des Kunden stehen. Stellen Sie für den Verkauf eine Rechnung aus und erfassen Sie darauf eine Quittung für den Teil, den die Anzahlung nicht gedeckt hat.
- **Der Kunde hat ältere unbezahlte Rechnungen.** Eine so erfasste Anzahlung wird zuerst mit diesen verrechnet, die mit dem ältesten Fälligkeitsdatum zuerst. Das ist vielleicht nicht, was Sie vereinbart haben. Um das zu verhindern, halten Sie die Anzahlung aus `Accounts receivable` heraus, wie es im nächsten Abschnitt beschrieben ist.

### Eine Anzahlung getrennt halten

Wenn eine Anzahlung nicht von anderen Rechnungen geschluckt werden darf oder wenn Sie Anzahlungen als eigenen Betrag in der Bilanz sehen wollen, führen Sie sie auf einem [Spezialkonto](/assets/special-accounts/).

1. Legen Sie für die Anzahlung des Kunden ein Spezialkonto an, in einem Kontrollkonto im Fremdkapital, etwa «Erhaltene Anzahlungen von Kunden».
2. Erfassen Sie die Quittung auf dieses Spezialkonto statt auf `Accounts receivable`. Die Rechnungen des Kunden bleiben unbezahlt, und das Spezialkonto zeigt, was Sie halten.
3. Wenn Sie den Auftrag fakturieren, fügen Sie der Rechnung eine Zeile für dasselbe Spezialkonto hinzu, mit der Anzahlung als negativem Betrag. Das Total der Rechnung ist, was der Kunde noch zahlen muss, und das Spezialkonto steht wieder auf null.

::: example
Ein Kunde mit zwei unbezahlten Rechnungen zahlt 5,000 als Anzahlung auf eine neue Bestellung. Auf `Accounts receivable` erfasst, würden die 5,000 die zwei alten Rechnungen begleichen. Auf das Spezialkonto erfasst, bleiben die alten Rechnungen fällig. Die Bestellung wird später mit 12,000 fakturiert, mit einer zweiten Zeile von −5,000 auf das Spezialkonto, sodass die Rechnung 7,000 verlangt.
:::

Das ist freiwillig. Für die meisten Unternehmen genügt der einfache Weg oben.

## Überzahlungen

Zahlt ein Kunde mehr, als er schuldet, erfassen Sie, was Sie erhalten haben. Der Mehrbetrag bleibt als Guthaben auf seinem Konto. Lassen Sie ihn für die nächste Rechnung stehen oder [erstatten Sie ihn zurück](/sales/credit-notes/).

## Wenn die Zuordnung Sie überrascht

### Eine neue Rechnung ist schon teilweise bezahlt

Sie erstellen eine Rechnung, und der offene Betrag unter `Balance due` ist sofort tiefer als das Total. Der Kunde hatte ein Guthaben auf seinem Konto, und Manager hat es verwendet. Meistens ist das richtig: Sie sollten von einem Kunden kein Geld verlangen, das Sie bereits haben.

Wenn Sie kein Guthaben erwartet haben, finden Sie heraus, woher es kommt:

1. Klicken Sie bei der Rechnung auf den Betrag unter `Balance due`. Die Liste zeigt, welche Quittung oder Gutschrift verrechnet wurde.
2. Für das ganze Bild klicken Sie im Reiter `Customers` beim Kunden auf den Betrag unter `Accounts receivable`, oder erstellen Sie für ihn einen Bericht `Customer Statements (Transactions)`.

Die üblichen Ursachen:

| Ursache | Lösung |
|---|---|
| Der Kunde hat wirklich zu viel oder im Voraus bezahlt | Nichts. Das ist richtig |
| Eine Quittung wurde beim falschen Kunden erfasst | Die Quittung bearbeiten und den richtigen Kunden wählen |
| Eine Quittung oder Gutschrift, die für eine bestimmte Rechnung gedacht war, blieb auf `Automatic`, und diese Rechnung war nicht die älteste | Bearbeiten und die Rechnung wählen |

### Eine Rechnung zeigt `Overpaid`

Mit der Rechnung wurde mehr verrechnet als ihr Total, ihr Betrag unter `Balance due` ist also negativ. Klicken Sie auf den Betrag unter `Balance due`, um alles zu sehen, was mit ihr verrechnet wurde, und bearbeiten Sie dann die Transaktion, die falsch ist.

| Ursache | Lösung |
|---|---|
| Der Kunde hat mehr bezahlt als die Rechnung | Die Quittung bearbeiten und in zwei Zeilen aufteilen: den Rechnungsbetrag mit gewählter Rechnung und den Rest, bei dem `Invoice` auf `Automatic` bleibt. Der Rest geht auf seine anderen unbezahlten Rechnungen oder bleibt als Guthaben stehen |
| Eine Quittung nennt die falsche Rechnung | Die Quittung bearbeiten und die richtige wählen |
| Eine Gutschrift nennt eine Rechnung, die bereits bezahlt war | Am Saldo des Kunden ist nichts falsch. Damit die Gutschrift auf andere Rechnungen übergehen kann, die Gutschrift bearbeiten und das Feld `Sales Invoice` leeren |
| Sie haben auf einer Quittung eine Rechnung genannt, und der Kunde meinte eine andere | Siehe Beispiel |

::: example Die falsche Rechnung genannt
Ein Kunde hat zwei unbezahlte Rechnungen: eine ältere über 5,000 und eine neuere über 150.

1. Er zahlt 150, ohne zu sagen, wofür. Sie erfassen die Zahlung auf die ältere Rechnung, die nun 4,850 offen zeigt.
2. Er zahlt 5,000 und sagt, das sei für die ältere Rechnung. Sie erfassen es so.

Die ältere Rechnung ist jetzt um 150 `Overpaid`, und die neuere zeigt immer noch 150 offen, obwohl der Kunde nichts schuldet. Der Fehler war die erste Quittung. Bearbeiten Sie sie und leeren Sie das Feld `Invoice`. Manager verschiebt die 150 auf die Rechnung, die sie noch braucht, und beide zeigen `Paid in full`.
:::

Eine Rechnung mit `Overpaid` heisst nicht, dass das Total des Kunden falsch ist. Der Betrag des Kunden unter `Accounts receivable` ist so oder so derselbe. Es heisst, dass das Geld beim falschen Dokument steht. Bereinigen Sie solche Fälle, bevor Sie Kundenauszüge verschicken.

## Bezahlung mit etwas anderem als Geld

| Situation | Wie Sie es erfassen |
|---|---|
| Der Kunde hat Ware zurückgegeben oder Sie haben einen Nachlass vereinbart | Eine [Gutschrift](/sales/credit-notes/) |
| Der Kunde hat von der Zahlung Steuer abgezogen | [Quellensteuer](/tax/withholding-tax/) |
| Sie schulden derselben Partei als Lieferanten Geld und vereinbaren eine Verrechnung | Ein Journaleintrag: Soll `Accounts payable` → Lieferant, Haben `Accounts receivable` → Kunde |
| Die Forderung wird nie bezahlt | Schreiben Sie sie ab: siehe [Journaleinträge](/accountants/journal-entries/) |
| Die Bank hat von der Zahlung eine Gebühr abgezogen | Zwei Zeilen auf der Quittung: `Accounts receivable` für den vollen Rechnungsbetrag und eine negative Zeile auf ein Aufwandkonto für Bankspesen für die Gebühr |

## Zahlungen, die mit einem Bankimport kommen

Wenn Sie einen Bankauszug importieren, kommt die Zahlung eines Kunden als unkategorisierte Quittung herein. Kategorisieren Sie sie auf `Accounts receivable` → den Kunden. Bei Kunden, die regelmässig zahlen, kann das eine [Bankregel](/banking/bank-rules/) übernehmen.

## Prüfen, wer bezahlt hat

- Reiter `Sales Invoices`: Sortieren Sie nach `Status` oder `Days overdue`.
- Reiter `Customers`: die Spalte `Accounts receivable`.
- `Reports` → `Aged Receivables`.
