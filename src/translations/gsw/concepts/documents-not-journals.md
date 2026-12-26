---
title: "Wie Manager die Bücher für Sie führt"
navTitle: "Wie Manager die Bücher führt"
description: "Sie erfassen, was geschehen ist, als Quittung, Zahlung oder Rechnung. Manager macht daraus die doppelte Buchhaltung. So hängen die beiden zusammen."
sourceHash: "1e9c951303ec"
---
Ältere Buchhaltungssysteme und die meisten Lehrbücher gehen vom Journal aus: Sie schreiben eine Buchung und übertragen sie dann ins Hauptbuch. Manager arbeitet umgekehrt. Sie erfassen, **was geschehen ist**, mit der Art von Dokument, die ein Unternehmen ohnehin hat, und Manager leitet die Buchung daraus ab.

## Sie erfassen Dokumente

| Was geschehen ist | Was Sie in Manager erfassen | Reiter |
|---|---|---|
| Geld ist auf einem Bank- oder Kassenkonto eingegangen | Eine Quittung | `Receipts` |
| Geld hat ein Bank- oder Kassenkonto verlassen | Eine Zahlung | `Payments` |
| Sie haben Geld zwischen Ihren eigenen Konten verschoben | Eine Interkonto-Überweisung | `Inter Account Transfers` |
| Sie haben einem Kunden Rechnung gestellt, der später bezahlt | Eine Debitorenrechnung | `Sales Invoices` |
| Ein Lieferant hat Ihnen Rechnung gestellt, und Sie bezahlen später | Eine Kreditorenrechnung | `Purchase Invoices` |
| Sie haben einem Kunden Geld zurückerstattet oder seine Schuld reduziert | Eine Gutschrift | `Credit Notes` |
| Ein Lieferant hat Ihre Schuld reduziert | Eine Belastungsanzeige | `Debit Notes` |
| Jemand hat Geschäftskosten aus der eigenen Tasche bezahlt | Eine Spesenabrechnung | `Expense Claims` |
| Sie haben den Lohn eines Angestellten berechnet | Eine Lohnabrechnung | `Payslips` |
| Alles, was sonst nirgends hinpasst | Einen Journaleintrag | `Journal Entries` |

Jeder Reiter wird erst eingeschaltet, wenn Sie ihn brauchen. Ein Unternehmen, das gegen bar verkauft und kein Lager führt, verwendet vielleicht `Bank and Cash Accounts`, `Receipts` und `Payments` und sonst nichts. Siehe [Ihre Reiter auswählen](/start/tabs/).

## Manager erstellt die Buchungen

Jedes Dokument folgt einem festen Muster. Einige Beispiele, jeweils für einen Betrag von 100 ohne Steuer:

**Eine Zahlung für die Miete vom Bankkonto**

| Konto | Soll | Haben |
|---|--:|--:|
| Mietaufwand | 100.00 | |
| Bargeld & Bargeld nahes Vermögen | | 100.00 |

**Eine Debitorenrechnung für Beratung**

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 100.00 | |
| Beratungsertrag | | 100.00 |

**Eine Quittung von diesem Kunden, der die Rechnung bezahlt**

| Konto | Soll | Haben |
|---|--:|--:|
| Bargeld & Bargeld nahes Vermögen | 100.00 | |
| Debitoren | | 100.00 |

Auf den Dokumenten haben Sie nur gewählt: «welches Bankkonto», «welcher Kunde» und «welches Ertrags- oder Aufwandkonto». Die Gegenseite ergab sich aus der Art des Dokuments.

Die vollständige Liste finden Sie unter [Was jede Transaktion bucht](/reference/postings/).

## Das Hauptbuch ist immer aktuell

Manager speichert keine Hauptbuchbuchungen. Das Programm berechnet sie jedes Mal aus Ihren Dokumenten, wenn es eine Zahl anzeigt. Daraus ergeben sich drei nützliche Dinge:

- **Es gibt keinen Schritt «Verbuchen».** Ein Dokument wirkt sich in dem Moment auf die Berichte aus, in dem Sie es speichern.
- **Bearbeiten korrigiert alles.** Wenn Sie auf einer alten Rechnung den Betrag, das Datum oder das Konto ändern, übernimmt jeder Bericht die Änderung. Es gibt nichts zu stornieren und neu zu erfassen.
- **Löschen entfernt wirklich.** Ein gelöschtes Dokument hinterlässt in den Konten keine Spur.

Wegen dieser Freiheit hat Manager auch ein [Sperrdatum](/accountants/lock-date/): Sobald eine Periode definitiv ist, sperren Sie sie, damit niemand sie versehentlich ändert.

## Die Buchungen hinter jeder Zahl ansehen

Im Reiter `Summary` ist jeder Saldo ein Link. Klicken Sie auf die Zahl neben `Accounts receivable`, und Manager zeigt, wer das Geld schuldet. Klicken Sie auf den Saldo eines Kunden, und Manager listet die Rechnungen und Quittungen auf, aus denen er besteht. Klicken Sie auf die Zahl neben einem Aufwandkonto, und Sie sehen jede Buchung darin, mit den Spalten `Debit` und `Credit`.

Wenn eine Zahl falsch aussieht, finden Sie so den Grund: Klicken Sie darauf und klicken Sie weiter, bis Sie beim Dokument angelangt sind.

## Konten, die Sie nie anlegen müssen

Einige Konten erscheinen von selbst, wenn Sie beginnen, eine Funktion zu verwenden:

| Wenn Sie Folgendes hinzufügen | Fügt Manager dieses Konto hinzu |
|---|---|
| Ein Bank- oder Kassenkonto | `Cash & cash equivalents` |
| Einen Kunden | `Accounts receivable` |
| Einen Lieferanten | `Accounts payable` |
| Einen Inventarartikel | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Einen Angestellten | `Employee clearing account` |
| Ein Anlagegut | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Ein Steuerkennzeichen | `Tax payable` |

Jedes davon ist eine einzige Zeile in der Bilanz, die viele kleinere Saldi zusammenfasst. `Accounts receivable` ist die Summe dessen, was alle Kunden schulden; der Betrag jedes einzelnen Kunden steht im Reiter `Customers`. In der Buchhaltung heissen solche Konten **Sammelkonten**; Manager nennt sie «Kontrollkonten». Sie können sie umbenennen und aufteilen, aber Sie können sie nicht löschen, solange die Funktion in Gebrauch ist. Mehr dazu unter [Kontrollkonten](/accountants/control-accounts/).

Die Ertrags- und Aufwandkonten gestalten Sie selbst. Siehe [Kontenplan](/accountants/chart-of-accounts/).

## Wenn Manager nicht weiss, wohin mit einem Betrag

Wenn Sie eine Zeile speichern, ohne ein Konto zu wählen, geht der Betrag auf ein Konto namens `Suspense`. Es erscheint nur dann im Reiter `Summary`, wenn es etwas enthält. Behandeln Sie es wie eine Pendenzenliste: Klicken Sie auf den Saldo, öffnen Sie jede Buchung und wählen Sie das richtige Konto. Eine fertige Buchhaltung hat keinen Saldo auf `Suspense`. Siehe [Das Interimskonto](/accountants/suspense/).
