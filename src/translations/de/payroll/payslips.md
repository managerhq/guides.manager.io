---
title: "Entgeltabrechnungen"
description: "Lohnzahlungsposten einrichten, eine Entgeltabrechnung erstellen, den Mitarbeiter bezahlen und die einbehaltenen Beträge abführen. Mit einem durchgerechneten Beispiel."
sourceHash: "594e5123bd7a"
---
Eine Entgeltabrechnung weist aus, was ein Mitarbeiter in einem Abrechnungszeitraum verdient hat, was abgezogen wurde und was er ausgezahlt bekommt. In Ihrer Buchhaltung erfasst sie die Lohnkosten und das, was Sie dem Mitarbeiter, der Steuerbehörde und anderen schulden.

Eine Entgeltabrechnung bewegt kein Geld. Die Zahlung an den Mitarbeiter ist ein eigener Schritt.

::: note Manager berechnet keine Steuern
Manager kennt weder die Lohnsteuertabellen noch die Sozialversicherungssätze Ihres Landes. Sie ermitteln die Abzüge selbst oder nutzen einen Rechner Ihrer Steuerbehörde und geben die Beträge ein. Sehen Sie in der oberen Leiste unter `Extensions` nach: Für einige Länder gibt es eine Erweiterung zur Lohnabrechnung.
:::

## 1. Lohnzahlungsposten einrichten

Lohnzahlungsposten sind die Bausteine: die Arten von Bezügen, Abzügen und Beiträgen, die auf Ihren Entgeltabrechnungen erscheinen. Richten Sie sie einmal unter `Settings` → `Payslip Items` ein.

| Art | Was es ist | Beispiele | Sie wählen |
|---|---|---|---|
| Bezüge | Was der Mitarbeiter verdient | Gehalt, Stundenlohn, Überstunden, Bonus, Provision | Ein Aufwandskonto, etwa „Löhne“ |
| Abzüge | Was vom Entgelt des Mitarbeiters abgezogen wird | Einbehaltene Lohnsteuer, Arbeitnehmerbeitrag zur Altersvorsorge, Darlehensrückzahlung | Meist ein Verbindlichkeitenkonto, etwa „Verbindlichkeiten Lohnsteuer“ |
| Beiträge | Was Sie zusätzlich zum Entgelt des Mitarbeiters zahlen | Arbeitgeberbeitrag zur Altersvorsorge, Arbeitgeberanteil zur Sozialversicherung | Ein Aufwandskonto und ein Verbindlichkeitenkonto |

Legen Sie zuerst die Konten in Ihrem [Kontenplan](/accountants/chart-of-accounts/) an. Typische Konten:

- Aufwendungen: „Löhne und Gehälter“, „Arbeitgeberbeiträge zur Altersvorsorge“
- Verbindlichkeiten: „Verbindlichkeiten Lohnsteuer“, „Verbindlichkeiten Altersvorsorge“

Ein Posten ohne Konto bucht seine Beträge auf das Konto `Suspense`.

Einige Hinweise, die Ihnen bei der Entscheidung über Posten und Konten helfen:

- **Posten sind das, was der Mitarbeiter sieht. Konten sind das, was Sie sehen.** Mehrere Posten können sich ein Konto teilen. „Grundlohn“, „Urlaubsentgelt“ und „Überstunden“ können alle auf „Löhne und Gehälter“ gebucht werden, oder jeder auf ein eigenes Konto, wenn Sie sie in der Gewinn- und Verlustrechnung getrennt sehen möchten. Prüfen Sie, ob Ihre Steuerbehörde verlangt, dass bestimmte Entgeltarten getrennt gemeldet werden.
- **Wählen Sie das Konto eines Abzugs danach, wer das Geld bekommt.** Die Steuer geht an die Steuerbehörde und der Gewerkschaftsbeitrag an die Gewerkschaft, das sind also Verbindlichkeitenkonten. Ein Abzug, den das Unternehmen selbst behält, etwa die Rückzahlung eines Mitarbeiterdarlehens, geht auf das Vermögenskonto, auf dem das Darlehen steht. Siehe [Vorschüsse und Darlehen an Mitarbeiter](/payroll/employees/#advances-and-loans-to-staff).
- **Ein Beitrag ist zugleich Aufwand und Schuld.** Sie zahlen ihn zusätzlich zum Entgelt des Mitarbeiters, also ist er ein Aufwand. Sie haben ihn noch nicht abgeführt, also ist er auch eine Verbindlichkeit. Deshalb hat ein Beitragsposten zwei Konten. Die Beiträge des Arbeitgebers und des Arbeitnehmers zur Altersvorsorge können sich ein Verbindlichkeitenkonto teilen, da beide an dieselbe Kasse gehen.
- **Alte Posten.** Setzen Sie das Häkchen bei `Inactive` für einen Posten, den Sie nicht mehr verwenden. Auf früheren Entgeltabrechnungen bleibt er erhalten.

## 2. Eine Entgeltabrechnung erstellen

Schalten Sie den Tab `Payslips` über `Customize` ein. Klicken Sie auf `New Payslip`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Der Zahltag oder der letzte Tag des Abrechnungszeitraums |
| `Reference` | Optional |
| `Employee` | Für wen sie bestimmt ist |
| `Description` | Zum Beispiel „Lohn für März“ |
| Zeilen unter `Earnings` | `Item`, optional `Description`, `Units` und Satz (zum Beispiel Stunden × Stundensatz; bei einem Gehalt 1 × der Betrag) |
| Zeilen unter `Deductions` | `Item`, `Amount` |
| Zeilen unter `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Druckt die seit Jahresbeginn aufgelaufenen Summen auf die Entgeltabrechnung. Geben Sie das Datum ein, ab dem die Summen gebildet werden |

Klicken Sie auf `Create`. Die Entgeltabrechnung zeigt `Gross pay`, `Deduction`, `Net pay` und `Contribution`.

- **Bruttogehalt** = Summe der Bezüge
- **Nettogehalt** = Bruttogehalt − Abzüge. Das ist der Betrag, den der Mitarbeiter erhält.
- **Beiträge** ändern das Nettogehalt nicht.

## 3. Durchgerechnetes Beispiel

Maria verdient 3,000 im Monat. Sie behalten 450 Lohnsteuer und 150 für ihre Altersvorsorge ein. Zusätzlich zahlen Sie 240 in ihre Altersvorsorge ein.

| | Betrag |
|---|--:|
| Bezüge: Gehalt | 3,000.00 |
| Abzug: Lohnsteuer | 450.00 |
| Abzug: Altersvorsorge (Arbeitnehmer) | 150.00 |
| **Nettogehalt** | **2,400.00** |
| Beitrag: Altersvorsorge (Arbeitgeber) | 240.00 |

Was die Entgeltabrechnung in Ihren Konten bewirkt:

| Konto | Soll | Haben |
|---|--:|--:|
| Löhne und Gehälter | 3,000.00 | |
| Arbeitgeberbeiträge zur Altersvorsorge | 240.00 | |
| Verbindlichkeiten Lohnsteuer | | 450.00 |
| Verbindlichkeiten Altersvorsorge | | 390.00 |
| Mitarbeiter-Verrechnungskonto (Maria) | | 2,400.00 |

Ihre Lohnkosten für den Monat betragen 3,240. Sie schulden Maria 2,400, der Steuerbehörde 450 und der Pensionskasse 390.

## 4. Den Mitarbeiter bezahlen

Es gibt drei Wege, die Zahlung anzulegen. Alle führen zur selben Buchung.

| Situation | So gehen Sie vor |
|---|---|
| Eine Entgeltabrechnung für einen Mitarbeiter | Öffnen Sie die Entgeltabrechnung und klicken Sie auf `Copy to` → `New Payment`. Die Zeile ist bereits mit `Employee clearing account`, dem Mitarbeiter und dem Nettogehalt ausgefüllt. Wählen Sie unter `Paid from` das Bankkonto aus |
| Alle auf einmal, am Zahltag | Öffnen Sie im Tab `Employees` die Ansicht `Amount to pay` und klicken Sie auf `New Payment`. Der Zahlungsausgang enthält eine Zeile für jeden Mitarbeiter, dem Sie Geld schulden, mit dem geschuldeten Betrag. Tragen Sie unter `Payee` etwas wie „Lohnzahlung“ ein |
| Von Hand | `Payments` → `New Payment`. `Paid from`: Ihr Bankkonto. Zeile: `Account` `Employee clearing account`, dann der Mitarbeiter. Betrag: was Sie zahlen |

Wenn Sie einem Mitarbeiter mehr als eine Entgeltabrechnung schulden oder zusätzlich Spesenabrechnungen, zahlen Sie seinen gesamten Saldo in einer Zeile. Klicken Sie im Tab `Employees` auf den Saldo, um zu sehen, woraus er sich zusammensetzt.

Das Erfassen eines Zahlungsausgangs überweist kein Geld. Führen Sie zusätzlich die Banküberweisungen aus, stellen Sie die Schecks aus oder füllen Sie die Lohntüten.

| Konto | Soll | Haben |
|---|--:|--:|
| Mitarbeiter-Verrechnungskonto (Maria) | 2,400.00 | |
| Bargeld & Bargeldnahes Vermögen | | 2,400.00 |

Marias Saldo steht wieder auf null.

::: warning Buchen Sie ausgezahlte Löhne nicht als Aufwand
Der Aufwand wurde bereits durch die Entgeltabrechnung gebucht. Wenn auch die Zahlung auf „Löhne“ geht, verdoppeln sich Ihre Lohnkosten, und das Konto `Employee clearing account` wächst immer weiter. Zahlungen an Mitarbeiter gehen auf das Konto `Employee clearing account`.
:::

## 5. Die Abzüge abführen

Wenn Sie an die Steuerbehörde zahlen, erfassen Sie einen Zahlungsausgang auf „Verbindlichkeiten Lohnsteuer“. Wenn Sie an die Pensionskasse zahlen, erfassen Sie einen Zahlungsausgang auf „Verbindlichkeiten Altersvorsorge“. Diese Konten sollten nach jeder Zahlung wieder auf null stehen.

## Wiederkehrende Entgeltabrechnungen

Für Angestellte mit festem Gehalt, deren Entgeltabrechnung jeden Monat gleich ist, richten Sie unter `Settings` → `Recurring Transactions` eine wiederkehrende Entgeltabrechnung ein. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).

## Entgeltabrechnungen versenden

Verwenden Sie in der Ansicht einer Entgeltabrechnung `Print`, `PDF` oder `Email`. Um einen ganzen Abrechnungslauf auf einmal zu drucken, verwenden Sie `Batch View` im Tab `Payslips`.

## Projekte und Abteilungen

Zeilen mit Bezügen können ein `Project` und eine `Division` tragen, sodass Lohnkosten einem Auftrag oder einer Abteilung zugerechnet werden können.

## Häufige Fragen

**Einem Mitarbeiter wurde der falsche Betrag gezahlt.** Bearbeiten Sie die Entgeltabrechnung. Sein Saldo zeigt die Differenz, die Sie mit der nächsten Zahlung ausgleichen.

**Urlaubsentgelt, Lohnfortzahlung bei Krankheit, Zulagen.** Legen Sie für jede Art, die Sie auf Entgeltabrechnungen und im Bericht `Payslip Summary` getrennt sehen möchten, einen eigenen Posten für Bezüge an.

**Sachbezüge, die versteuert, aber nicht bar ausgezahlt werden.** Fügen Sie sie als Posten für Bezüge hinzu und ziehen Sie denselben Betrag mit einem Abzugsposten wieder ab, sodass das Nettogehalt unverändert bleibt, während die Summen für die Steuer stimmen.

**Auftragnehmer.** Ein Auftragnehmer, der Ihnen Rechnungen stellt, ist ein Lieferant, kein Mitarbeiter.
