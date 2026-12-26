---
title: "Journaleinträge"
description: "Wann Sie einen Journaleintrag verwenden und wann nicht, wie Sie das Formular ausfüllen, und häufige Korrekturbuchungen mit durchgerechneten Beispielen."
sourceHash: "f523927e0799"
---
Ein Journaleintrag ist die einzige Stelle in Manager, an der Sie Soll und Haben selbst eingeben. Er ist für Korrekturbuchungen gedacht, die kein anderes Dokument abdeckt.

## Wann Sie einen verwenden und wann nicht

Verwenden Sie den dafür vorgesehenen Reiter, wann immer es einen gibt. Er bietet Ihnen Nummerierung, Status, Auszüge und Berichte, die ein Journaleintrag nicht bietet.

| Verwenden Sie keinen Journaleintrag für | Verwenden Sie stattdessen |
|---|---|
| Erhaltenes oder bezahltes Geld | `Receipts`, `Payments` |
| Geld zwischen Ihren Konten verschieben | `Inter Account Transfers` |
| Verkäufe und Einkäufe auf Rechnung | `Sales Invoices`, `Purchase Invoices` |
| Löhne | `Payslips` |
| Abschreibungen | `Depreciation Entries` |
| Lagerverluste | `Inventory Write-offs` |
| Eröffnungssaldi | `Settings` → `Starting Balances` |

Verwenden Sie einen Journaleintrag für:

- Aktive und passive Rechnungsabgrenzungen am Periodenende
- Die Korrektur eines Betrags, der auf das falsche Konto gebucht wurde, wenn Sie das Original nicht bearbeiten können
- Die Zuweisung des Gewinns an die Kapitalkonten der Gesellschafter
- Den Beschluss einer Dividende
- Die Erfassung von Zinsen, die einem Darlehen belastet wurden
- Die Ausbuchung einer uneinbringlichen Forderung
- Umgliederungen zwischen Bilanzkonten

## Das Formular ausfüllen

Öffnen Sie `Journal Entries` und klicken Sie auf `New Journal Entry`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Das Datum, für das die Korrekturbuchung gilt |
| `Reference` | Eine Nummer. Setzen Sie das Häkchen bei `Automatic reference`, damit Manager die Einträge für Sie nummeriert |
| `Narration` | Warum der Eintrag gemacht wird. Schreiben Sie es für die Person, die es in zwei Jahren liest |
| `Currency` | Nur, wenn der Eintrag in einer Fremdwährung lautet |

Jede Zeile hat:

| Spalte | Was Sie eingeben |
|---|---|
| `Account` | Das Konto. Kontrollkonten fragen nach dem Kunden, dem Lieferanten, dem Angestellten, dem Anlagegut und so weiter |
| `Description` | Freiwillige Einzelheiten zur Zeile |
| `Debit` oder `Credit` | Der Betrag, nur auf einer Seite |
| `Tax Code` | Nur, wenn die Zeile in den Steuerberichten erscheinen soll. Siehe [Zeilen mit Steuerkennzeichen](#lines-with-a-tax-code) |
| `Project`, `Division` | Wenn Sie sie verwenden und das Konto sie zulässt |

Klicken Sie für weitere Zeilen auf `Add line`. Ein Eintrag braucht mindestens zwei.

**Soll und Haben müssen gleich gross sein.** Während Sie arbeiten, zeigt Manager die Differenz als `Out of balance` an. In der Liste zeigt die Spalte `Status` entweder `Balanced` oder `Unbalanced`. Jede Differenz in einem unausgeglichenen Eintrag wird auf `Suspense` gebucht, damit die Bücher als Ganzes trotzdem ausgeglichen sind.

Optionen unterhalb der Zeilen:

- `Column` → `Item`, `Description`, `Qty`: zusätzliche Spalten für Einträge, die Inventarartikel bewegen, etwa beim [Einbuchen von Ware, die Sie finden](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: ob Zeilen mit Steuerkennzeichen in den Steuerberichten als Verkäufe oder als Einkäufe zählen.
- `Cash transaction for cash flow statement purposes`: Setzen Sie das Häkchen, wenn der Eintrag für eine Geldbewegung steht.

### Zeilen mit Steuerkennzeichen

In einem Journaleintrag ist ein Betrag mit Steuerkennzeichen immer der Betrag **inklusive** Steuer. Manager teilt ihn auf: Der Nettoteil geht auf das Konto der Zeile und der Steuerteil auf das Steuerkonto, auf derselben Seite. Zeilen ohne Steuerkennzeichen werden in voller Höhe gebucht.

Sobald eine Zeile ein Steuerkennzeichen hat, erscheint `For tax purposes, this is`. Wählen Sie `sale or sale adjustment` oder `purchase or purchase adjustment`, damit die Steuer auf der richtigen Seite Ihrer Steuerberichte landet.

::: example Einen besteuerten Aufwand in ein Anlagegut umbuchen
Ein Gestell für einen neuen Lastwagen kostete 100.00 inklusive 10% Steuer und wurde als Fahrzeugaufwand erfasst, mit Abzug der Vorsteuer. Ihr Treuhänder entscheidet, dass die ganzen 100.00, Steuer inbegriffen, zu den Anschaffungskosten des Lastwagens gehören und die Steuer nicht abgezogen werden kann.

| Konto | Steuerkennzeichen | Soll | Haben |
|---|---|--:|--:|
| Anlagevermögen, zu Anschaffungskosten → der Lastwagen | | 100.00 | |
| Fahrzeugaufwand | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Die Anschaffungskosten des Lastwagens steigen um 100.00. Der Aufwand sinkt um 90.91, also um den Betrag, der ursprünglich darauf gebucht wurde, und die abgezogene Steuer von 9.09 wird rückgängig gemacht.
:::

## Durchgerechnete Beispiele

Die Beträge sind Beispiele. Kontonamen, die nicht zu den eingebauten Konten von Manager gehören, sind Konten, die Sie selbst anlegen würden.

### Einen Aufwand abgrenzen

Der im Dezember verbrauchte Strom, 400, wird im Januar in Rechnung gestellt.

| Konto | Soll | Haben |
|---|--:|--:|
| Energie- und Entsorgungsaufwand | 400.00 | |
| Passive Rechnungsabgrenzungen | | 400.00 |

Datiert auf den 31. Dezember. Wenn die Rechnung im Januar eintrifft, erfassen Sie die Kreditorenrechnung gegen «Passive Rechnungsabgrenzungen» statt gegen `Electricity`.

### Eine Vorauszahlung erfassen

Am 1. Oktober haben Sie 1,200 für ein Jahr Versicherung bezahlt und die Zahlung gegen «Aktive Rechnungsabgrenzungen» erfasst. Am 31. Dezember sind drei Monate verbraucht.

| Konto | Soll | Haben |
|---|--:|--:|
| Versicherungen | 300.00 | |
| Aktive Rechnungsabgrenzungen | | 300.00 |

### Eine uneinbringliche Forderung ausbuchen

Ein Kunde wird die Rechnung 1042 über 950 nie bezahlen.

| Konto | Soll | Haben |
|---|--:|--:|
| Debitorenverluste | 950.00 | |
| Debitoren → der Kunde → Rechnung 1042 | | 950.00 |

Die Rechnung gilt danach als bezahlt. Der Ertrag bleibt dort, wo er ursprünglich erfasst wurde. Ihre Verkaufszahlen zeigen den Verkauf also weiterhin, und der Aufwand in «Debitorenverluste» hebt ihn auf.

Eine Ausbuchung ist für Geld gedacht, das Sie nicht eintreiben können. Zurückgegebene Ware, Preisnachlässe und Rückerstattungen aus Garantie sind [Gutschriften](/sales/credit-notes/), keine Debitorenverluste.

**Wenn die Rechnung Steuer enthielt**, hängt der Eintrag von Ihren Steuervorschriften ab. Fragen Sie Ihren Treuhänder, welcher Fall gilt. Nehmen wir eine Rechnung über 350.00 plus 10% Steuer, insgesamt 385.00.

*Die Steuer bleibt geschuldet, obwohl Sie nie bezahlt wurden.* Buchen Sie die vollen 385.00 ohne Steuerkennzeichen aus. Die Steuer von 35.00 wird Teil Ihres Verlusts.

| Konto | Soll | Haben |
|---|--:|--:|
| Debitorenverluste | 385.00 | |
| Debitoren → der Kunde → die Rechnung | | 385.00 |

*Die Steuer kann zurückgefordert werden.* Geben Sie dieselben Beträge ein, setzen Sie das Steuerkennzeichen der Rechnung in die Zeile «Debitorenverluste» und stellen Sie `For tax purposes, this is` auf `sale or sale adjustment`. Manager bucht 350.00 auf «Debitorenverluste» und zieht 35.00 von `Tax payable` ab.

| Konto | Steuerkennzeichen | Soll | Haben |
|---|---|--:|--:|
| Debitorenverluste | 10% | 385.00 | |
| Debitoren → der Kunde → die Rechnung | | | 385.00 |

**Wenn der Kunde doch noch bezahlt**, löschen Sie die Ausbuchung nicht. Machen Sie an dem Tag, an dem Sie davon erfahren, den umgekehrten Eintrag: `Accounts receivable` für den Kunden und die Rechnung im Soll, «Debitorenverluste» im Haben, mit demselben Steuerkennzeichen, falls Sie eines verwendet haben. Die Rechnung ist wieder unbezahlt, und Sie erfassen die Quittung wie gewohnt dagegen.

### Was ein Kunde Ihnen schuldet, mit dem verrechnen, was Sie ihm schulden

Ein Unternehmen ist zugleich Ihr Kunde und Ihr Lieferant. Es schuldet Ihnen 1,000 aus einer Debitorenrechnung, und Sie schulden ihm 200 aus einer Kreditorenrechnung. Sie vereinbaren, das eine mit dem anderen zu verrechnen.

| Konto | Soll | Haben |
|---|--:|--:|
| Kreditoren → der Lieferant → die Kreditorenrechnung | 200.00 | |
| Debitoren → der Kunde → die Debitorenrechnung | | 200.00 |

Der Betrag ist der kleinere der beiden Saldi. Die Kreditorenrechnung gilt als bezahlt, und bei der Debitorenrechnung sind noch 800 offen.

Wenn mehrere Rechnungen betroffen sind, lassen Sie `Invoice` in beiden Zeilen auf `Automatic`. Manager rechnet den Betrag zuerst auf die Rechnungen mit den frühesten Fälligkeitsdaten an.

Ein Journaleintrag ist eine interne Aufzeichnung, bei der es nichts gibt, was Sie der anderen Partei schicken könnten. Vereinbaren Sie die Verrechnung deshalb schriftlich mit ihr. Wenn Sie lieber Dokumente austauschen, stellen Sie ihr als Kundin eine [Gutschrift](/sales/credit-notes/) aus und erfassen Sie für sie als Lieferantin eine [Belastungsanzeige](/purchases/debit-notes/), beide über den verrechneten Betrag.

### Zinsen einem Darlehen belasten

Die Bank hat Ihrem Darlehenssaldo 85 Zinsen belastet.

| Konto | Soll | Haben |
|---|--:|--:|
| Zinsaufwand | 85.00 | |
| Bankdarlehen | | 85.00 |

### Den Gewinn unter Gesellschaftern aufteilen

Der Jahresgewinn von 60,000 wird zu gleichen Teilen auf zwei Gesellschafter aufgeteilt. Er steht im Gewinnvortrag, den Manager «Rückstellungen» nennt.

| Konto | Soll | Haben |
|---|--:|--:|
| Rückstellungen | 60,000.00 | |
| Kapitalkonten → Gesellschafter A → Gewinnanteil | | 30,000.00 |
| Kapitalkonten → Gesellschafter B → Gewinnanteil | | 30,000.00 |

Siehe [Kapitalkonten](/assets/capital-accounts/).

### Eine Dividende beschliessen

| Konto | Soll | Haben |
|---|--:|--:|
| Rückstellungen | 10,000.00 | |
| Geschuldete Dividenden | | 10,000.00 |

Die spätere Auszahlung ist eine Zahlung gegen «Geschuldete Dividenden».

## Wiederkehrende Journaleinträge

Für einen Eintrag, den Sie jeden Monat machen, etwa das Auflösen einer Vorauszahlung, richten Sie unter `Settings` → `Recurring Transactions` einen wiederkehrenden Journaleintrag ein. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).

## Einen Eintrag stornieren

Manager hat keine Schaltfläche zum Stornieren. Um eine Abgrenzung in der nächsten Periode aufzulösen, öffnen Sie den Eintrag mit `View`, klicken Sie auf `Clone`, ändern Sie das Datum und vertauschen Sie die Soll- und Habenbeträge.
