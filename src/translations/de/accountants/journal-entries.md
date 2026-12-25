---
title: "Buchungen"
description: "Wann Sie eine Buchung verwenden und wann nicht, wie Sie das Formular ausfüllen, und übliche Korrekturen mit ausgearbeiteten Beispielen."
sourceHash: "f523927e0799"
---
Die Buchung ist die einzige Stelle in Manager, an der Sie Soll und Haben selbst eingeben. Sie ist für Korrekturen gedacht, die kein anderer Beleg abdeckt.

## Wann Sie eine verwenden und wann nicht

Verwenden Sie die dafür vorgesehene Registerkarte, wann immer es eine gibt. Sie bietet Ihnen Nummerierung, Status, Kontoauszüge und Berichte, die eine Buchung nicht bietet.

| Verwenden Sie keine Buchung für | Verwenden Sie stattdessen |
|---|---|
| Erhaltenes oder gezahltes Geld | `Receipts`, `Payments` |
| Geld zwischen Ihren Konten bewegen | `Inter Account Transfers` |
| Verkäufe und Einkäufe auf Ziel | `Sales Invoices`, `Purchase Invoices` |
| Löhne | `Payslips` |
| Abschreibung | `Depreciation Entries` |
| Bestandsverluste | `Inventory Write-offs` |
| Eröffnungssalden | `Settings` → `Starting Balances` |

Verwenden Sie eine Buchung für:

- Abgrenzungen und Vorauszahlungen zum Periodenende
- Die Berichtigung eines Betrags, der auf das falsche Konto gebucht wurde, wenn Sie den ursprünglichen Beleg nicht bearbeiten können
- Die Zuweisung des Gewinns auf die Kapitalkonten der Gesellschafter
- Den Beschluss einer Dividende
- Die Erfassung von Zinsen, die einem Darlehen zugeschlagen wurden
- Die Ausbuchung einer uneinbringlichen Forderung
- Umgliederungen zwischen Bilanzkonten

## Das Formular ausfüllen

Öffnen Sie `Journal Entries` und klicken Sie auf `New Journal Entry`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Das Datum, für das die Korrektur gilt |
| `Reference` | Eine Nummer. Setzen Sie das Häkchen bei `Automatic reference`, damit Manager die Buchungen für Sie nummeriert |
| `Narration` | Warum die Buchung vorgenommen wird. Schreiben Sie es für die Person, die es in zwei Jahren liest |
| `Currency` | Nur, wenn die Buchung in einer Fremdwährung lautet |

Jede Position hat:

| Spalte | Was Sie eintragen |
|---|---|
| `Account` | Das Konto. Bestandskonten fragen nach dem Kunden, dem Lieferanten, dem Mitarbeiter, der Anlage und so weiter |
| `Description` | Optionale Einzelheiten zur Position |
| `Debit` oder `Credit` | Den Betrag, nur auf einer Seite |
| `Tax Code` | Nur, wenn die Position in Steuerberichten erscheinen soll. Siehe [Positionen mit einem Steuersatz](#lines-with-a-tax-code) |
| `Project`, `Division` | Wenn Sie sie verwenden und das Konto sie zulässt |

Klicken Sie auf `Add line`, um weitere Positionen hinzuzufügen. Eine Buchung braucht mindestens zwei.

**Soll und Haben müssen gleich sein.** Manager zeigt die Differenz während der Arbeit als `Out of balance` an. In der Liste zeigt eine Spalte `Status` entweder `Balanced` oder `Unbalanced`. Jede Differenz in einer unausgeglichenen Buchung wird auf das Konto `Suspense` gebucht, damit die Bücher als Ganzes weiterhin aufgehen.

Optionen unterhalb der Positionen:

- `Column` → `Item`, `Description`, `Qty`: zusätzliche Spalten für Buchungen, die Lagerartikel bewegen, etwa [wenn Sie gefundenen Bestand zubuchen](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: ob Positionen mit einem Steuersatz in Steuerberichten als Verkäufe oder als Einkäufe zählen.
- `Cash transaction for cash flow statement purposes`: Setzen Sie das Häkchen, wenn die Buchung für eine Geldbewegung steht.

### Positionen mit einem Steuersatz

In einer Buchung ist ein Betrag mit einem Steuersatz immer der Betrag **einschließlich** Steuer. Manager teilt ihn auf: Der Nettoanteil geht auf das Konto der Position und der Steueranteil auf das Steuerkonto, auf derselben Seite. Positionen ohne Steuersatz werden in voller Höhe gebucht.

Sobald eine Position einen Steuersatz hat, erscheint die Option `For tax purposes, this is`. Wählen Sie `sale or sale adjustment` oder `purchase or purchase adjustment`, damit die Steuer auf der richtigen Seite Ihrer Steuerberichte landet.

::: example Einen besteuerten Aufwand in eine Sachanlage umbuchen
Ein Regal für einen neuen Lkw kostete 100.00 einschließlich 10% Steuer und wurde als Kfz-Kosten erfasst, wobei die Steuer geltend gemacht wurde. Ihr Steuerberater entscheidet, dass die gesamten 100.00 einschließlich Steuer zu den Anschaffungskosten des Lkw gehören und die Steuer nicht geltend gemacht werden kann.

| Konto | Steuersatz | Soll | Haben |
|---|---|--:|--:|
| Sachanlagen - Anschaffungskosten → der Lkw | | 100.00 | |
| Kfz-Kosten | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Die Anschaffungskosten des Lkw steigen um 100.00. Der Aufwand sinkt um 90.91, also um den Betrag, der ursprünglich darauf gebucht wurde, und die geltend gemachte Steuer von 9.09 wird zurückgenommen.
:::

## Ausgearbeitete Beispiele

Die Beträge sind Beispiele. Kontonamen, die nicht zu den eingebauten Konten von Manager gehören, sind Konten, die Sie selbst anlegen würden.

### Einen Aufwand abgrenzen

Der im Dezember verbrauchte Strom, 400, wird im Januar berechnet.

| Konto | Soll | Haben |
|---|--:|--:|
| Strom | 400.00 | |
| Abgegrenzte Aufwendungen | | 400.00 |

Datum: 31. Dezember. Wenn die Rechnung im Januar eintrifft, erfassen Sie die Eingangsrechnung auf dem Konto „Abgegrenzte Aufwendungen“ statt auf dem Konto `Electricity`.

### Eine Vorauszahlung erfassen

Am 1. Oktober haben Sie 1,200 für ein Jahr Versicherung bezahlt und den Zahlungsausgang auf dem Konto „Vorausbezahlte Aufwendungen“ erfasst. Am 31. Dezember sind drei Monate verbraucht.

| Konto | Soll | Haben |
|---|--:|--:|
| Versicherung | 300.00 | |
| Vorausbezahlte Aufwendungen | | 300.00 |

### Eine uneinbringliche Forderung ausbuchen

Ein Kunde wird die Rechnung 1042 über 950 nie bezahlen.

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungsverluste | 950.00 | |
| Forderungen → der Kunde → Rechnung 1042 | | 950.00 |

Die Rechnung wird danach als bezahlt angezeigt. Der Ertrag bleibt dort, wo er ursprünglich erfasst wurde. Ihre Verkaufszahlen zeigen den Verkauf also weiterhin, und der Aufwand im Konto „Forderungsverluste“ hebt ihn auf.

Eine Ausbuchung ist für Geld gedacht, das Sie nicht eintreiben können. Zurückgegebene Ware, Preisnachlässe und Erstattungen aus Gewährleistung sind [Gutschriftsanzeigen](/sales/credit-notes/), keine Forderungsverluste.

**Wenn die Rechnung Steuer enthielt**, hängt die Buchung von Ihren Steuervorschriften ab. Fragen Sie Ihren Steuerberater, was für Sie gilt. Nehmen wir eine Rechnung über 350.00 zuzüglich 10% Steuer, insgesamt 385.00.

*Die Steuer ist weiterhin zu zahlen, obwohl Sie nie bezahlt wurden.* Buchen Sie die vollen 385.00 ohne Steuersatz aus. Die Steuer von 35.00 wird Teil Ihres Verlusts.

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungsverluste | 385.00 | |
| Forderungen → der Kunde → die Rechnung | | 385.00 |

*Die Steuer kann zurückgefordert werden.* Erfassen Sie dieselben Beträge, setzen Sie den Steuersatz der Rechnung in die Position „Forderungsverluste“ und stellen Sie `For tax purposes, this is` auf `sale or sale adjustment`. Manager bucht 350.00 auf „Forderungsverluste“ und zieht 35.00 vom Konto `Tax payable` ab.

| Konto | Steuersatz | Soll | Haben |
|---|---|--:|--:|
| Forderungsverluste | 10% | 385.00 | |
| Forderungen → der Kunde → die Rechnung | | | 385.00 |

**Wenn der Kunde doch noch zahlt**, löschen Sie die Ausbuchung nicht. Nehmen Sie an dem Tag, an dem Sie davon erfahren, die umgekehrte Buchung vor: `Accounts receivable` für den Kunden und die Rechnung im Soll, „Forderungsverluste“ im Haben, mit demselben Steuersatz, falls Sie einen verwendet haben. Die Rechnung ist wieder unbezahlt, und Sie erfassen den Zahlungseingang wie gewohnt darauf.

### Verrechnen, was ein Kunde Ihnen schuldet, mit dem, was Sie ihm schulden

Ein Unternehmen ist zugleich Ihr Kunde und Ihr Lieferant. Es schuldet Ihnen 1,000 aus einer Ausgangsrechnung, und Sie schulden ihm 200 aus einer Eingangsrechnung. Sie vereinbaren, das eine mit dem anderen zu verrechnen.

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten → der Lieferant → die Eingangsrechnung | 200.00 | |
| Forderungen → der Kunde → die Ausgangsrechnung | | 200.00 |

Der Betrag ist der kleinere der beiden Salden. Die Eingangsrechnung wird als bezahlt angezeigt, und aus der Ausgangsrechnung sind noch 800 offen.

Wenn mehrere Rechnungen betroffen sind, lassen Sie das Feld `Invoice` in beiden Positionen auf `Automatic`. Manager verrechnet den Betrag zuerst mit den Rechnungen mit den frühesten Fälligkeitsdaten.

Eine Buchung ist eine interne Aufzeichnung, bei der es nichts gibt, was Sie der Gegenseite schicken könnten. Vereinbaren Sie die Verrechnung deshalb schriftlich mit ihr. Wenn Sie lieber Belege austauschen möchten, stellen Sie ihr als Kunden eine [Gutschriftsanzeige](/sales/credit-notes/) aus und erfassen Sie für sie als Lieferanten eine [Belastungsanzeige](/purchases/debit-notes/), jeweils über den Betrag, der verrechnet wird.

### Zinsen einem Darlehen zuschlagen

Die Bank hat Ihrem Darlehenssaldo Zinsen von 85 zugeschlagen.

| Konto | Soll | Haben |
|---|--:|--:|
| Zinsaufwand | 85.00 | |
| Bankdarlehen | | 85.00 |

### Gewinn auf Gesellschafter verteilen

Der Jahresgewinn von 60,000 wird zu gleichen Teilen auf zwei Gesellschafter verteilt.

| Konto | Soll | Haben |
|---|--:|--:|
| Gewinnrücklagen | 60,000.00 | |
| Kapitalkonten → Gesellschafter A → Gewinnanteil | | 30,000.00 |
| Kapitalkonten → Gesellschafter B → Gewinnanteil | | 30,000.00 |

Siehe [Kapitalkonten](/assets/capital-accounts/).

### Eine Dividende beschließen

| Konto | Soll | Haben |
|---|--:|--:|
| Gewinnrücklagen | 10,000.00 | |
| Dividendenverbindlichkeiten | | 10,000.00 |

Die spätere Auszahlung ist ein Zahlungsausgang auf dem Konto „Dividendenverbindlichkeiten“.

## Wiederkehrende Buchungen

Für eine Buchung, die Sie jeden Monat vornehmen, etwa die Auflösung einer Vorauszahlung, richten Sie unter `Settings` → `Recurring Transactions` eine wiederkehrende Buchung ein. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).

## Eine Buchung stornieren

Manager hat keine Schaltfläche „Stornieren“. Um eine Abgrenzung in der nächsten Periode aufzulösen, öffnen Sie die Buchung mit `View`, klicken Sie auf `Clone`, ändern Sie das Datum und vertauschen Sie die Soll- und Haben-Beträge.
