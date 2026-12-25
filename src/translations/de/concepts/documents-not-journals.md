---
title: "Wie Manager die Bücher für Sie führt"
navTitle: "Wie Manager die Bücher führt"
description: "Sie erfassen, was geschehen ist, als Zahlungseingang, Zahlungsausgang oder Rechnung. Manager macht daraus doppelte Buchführung. So hängt beides zusammen."
sourceHash: "1e9c951303ec"
---
Ältere Buchhaltungssysteme und die meisten Lehrbücher gehen vom Journal aus: Sie schreiben einen Buchungssatz und übertragen ihn dann ins Hauptbuch. Manager arbeitet umgekehrt. Sie erfassen, **was geschehen ist**, und zwar mit der Art von Beleg, die ein Unternehmen ohnehin hat, und Manager leitet den Buchungssatz daraus ab.

## Sie erfassen Belege

| Was geschehen ist | Was Sie in Manager erfassen | Tab |
|---|---|---|
| Geld ist auf einem Bank- oder Kassenkonto eingegangen | Einen Zahlungseingang | `Receipts` |
| Geld hat ein Bank- oder Kassenkonto verlassen | Einen Zahlungsausgang | `Payments` |
| Sie haben Geld zwischen Ihren eigenen Konten bewegt | Eine Umbuchung | `Inter Account Transfers` |
| Sie haben einem Kunden eine Rechnung gestellt, die er später bezahlt | Eine Ausgangsrechnung | `Sales Invoices` |
| Ein Lieferant hat Ihnen eine Rechnung gestellt, die Sie später bezahlen | Eine Eingangsrechnung | `Purchase Invoices` |
| Sie haben einem Kunden Geld erstattet oder seine Schuld gemindert | Eine Gutschriftsanzeige | `Credit Notes` |
| Ein Lieferant hat Ihre Schuld gemindert | Eine Belastungsanzeige | `Debit Notes` |
| Jemand hat betriebliche Kosten aus eigener Tasche bezahlt | Eine Spesenabrechnung | `Expense Claims` |
| Sie haben das Entgelt eines Mitarbeiters berechnet | Eine Entgeltabrechnung | `Payslips` |
| Alles, was nirgendwo sonst hinpasst | Eine Buchung | `Journal Entries` |

Jeder Tab wird erst eingeschaltet, wenn Sie ihn brauchen. Ein Unternehmen, das gegen Barzahlung verkauft und kein Lager führt, kommt vielleicht mit `Bank and Cash Accounts`, `Receipts` und `Payments` aus und braucht sonst nichts. Siehe [Tabs auswählen](/start/tabs/).

## Manager bildet die Buchungssätze

Jeder Beleg folgt einem festen Muster. Einige Beispiele, jeweils über einen Betrag von 100 ohne Steuer:

**Ein Zahlungsausgang für Miete vom Bankkonto**

| Konto | Soll | Haben |
|---|--:|--:|
| Miete | 100.00 | |
| Bargeld & Bargeldnahes Vermögen | | 100.00 |

**Eine Ausgangsrechnung für Beratung**

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen | 100.00 | |
| Beratungserträge | | 100.00 |

**Ein Zahlungseingang von diesem Kunden, der die Rechnung bezahlt**

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeldnahes Vermögen | 100.00 | |
| Forderungen | | 100.00 |

Auf den Belegen haben Sie nur gewählt, „welches Bankkonto“, „welcher Kunde“ und „welches Ertrags- oder Aufwandskonto“. Die Gegenseite ergab sich aus der Art des Belegs.

Die vollständige Liste steht in [Was jede Transaktion bucht](/reference/postings/).

## Das Hauptbuch ist immer aktuell

Manager speichert keine Hauptbuchbuchungen. Es ermittelt sie jedes Mal aus Ihren Belegen, wenn es eine Zahl anzeigt. Daraus ergeben sich drei nützliche Dinge:

- **Es gibt keinen Schritt „Verbuchen“.** Ein Beleg wirkt sich in dem Moment auf die Berichte aus, in dem Sie ihn speichern.
- **Bearbeiten berichtigt alles.** Wenn Sie in einer alten Rechnung den Betrag, das Datum oder das Konto ändern, zeigt jeder Bericht die Änderung. Sie müssen nichts stornieren und neu erfassen.
- **Löschen entfernt den Beleg wirklich.** Ein gelöschter Beleg hinterlässt keine Spur in den Konten.

Wegen dieser Freiheit hat Manager auch ein [Abschlussdatum](/accountants/lock-date/): Sobald ein Zeitraum endgültig ist, sperren Sie ihn, damit ihn niemand versehentlich ändert.

## Die Buchungssätze hinter jeder Zahl ansehen

Im Tab `Summary` ist jeder Saldo ein Link. Klicken Sie auf die Zahl neben `Accounts receivable`, und Manager zeigt, wer das Geld schuldet. Klicken Sie auf den Saldo eines Kunden, und Manager führt die Rechnungen und Zahlungseingänge auf, aus denen er besteht. Klicken Sie auf die Zahl neben einem Aufwandskonto, und Sie sehen jede Transaktion darin, mit den Spalten `Debit` und `Credit`.

Wenn eine Zahl falsch aussieht, finden Sie so den Grund heraus: Klicken Sie darauf, und klicken Sie weiter, bis Sie beim Beleg ankommen.

## Konten, die Sie nie anlegen müssen

Manche Konten erscheinen von selbst, wenn Sie beginnen, eine Funktion zu verwenden:

| Wenn Sie Folgendes anlegen | Legt Manager dieses Konto an |
|---|---|
| Ein Bank- oder Kassenkonto | `Cash & cash equivalents` |
| Einen Kunden | `Accounts receivable` |
| Einen Lieferanten | `Accounts payable` |
| Einen Lagerartikel | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Einen Mitarbeiter | `Employee clearing account` |
| Eine Sachanlage | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Einen Steuersatz | `Tax payable` |

Jedes dieser Konten ist eine einzige Zeile in der Bilanz, die viele kleinere Salden zusammenfasst. `Accounts receivable` ist die Summe dessen, was alle Kunden schulden; der Betrag für jeden einzelnen Kunden steht im Tab `Customers`. In der Buchhaltung spricht man von Sammelkonten, in Manager heißen sie **Bestandskonten**. Sie können sie umbenennen und aufteilen, aber nicht löschen, solange die Funktion verwendet wird. Mehr dazu in [Bestandskonten](/accountants/control-accounts/).

Die Ertrags- und Aufwandskonten gestalten Sie selbst. Siehe [Kontenplan](/accountants/chart-of-accounts/).

## Wenn Manager nicht weiß, wohin mit einem Betrag

Wenn Sie eine Position speichern, ohne ein Konto zu wählen, landet der Betrag auf einem Konto namens `Suspense`. Es erscheint im Tab `Summary` nur, wenn es etwas enthält. Behandeln Sie es als Aufgabenliste: Klicken Sie auf den Saldo, öffnen Sie jede Transaktion und wählen Sie das richtige Konto. In einer fertigen Buchhaltung hat das Konto `Suspense` keinen Saldo. Siehe [Das Interimskonto](/accountants/suspense/).
