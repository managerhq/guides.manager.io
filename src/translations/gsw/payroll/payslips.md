---
title: "Lohnabrechnungen"
description: "Lohnzahlungsposten einrichten, eine Lohnabrechnung erstellen, den Angestellten bezahlen und abliefern, was Sie abgezogen haben. Mit einem durchgerechneten Beispiel."
sourceHash: "594e5123bd7a"
---
Eine Lohnabrechnung hält fest, was ein Angestellter in einer Lohnperiode verdient hat, was abgezogen wurde und was er erhält. In Ihrer Buchhaltung erfasst sie den Lohnaufwand und was Sie dem Angestellten, der Steuerbehörde und anderen schulden.

Eine Lohnabrechnung bewegt kein Geld. Die Auszahlung an den Angestellten ist ein separater Schritt.

::: note Manager berechnet keine Steuern
Manager kennt weder die Einkommenssteuertarife noch die Sozialversicherungssätze Ihres Landes. Sie berechnen die Abzüge selbst oder verwenden einen Rechner Ihrer Steuerbehörde und geben die Beträge ein. Schauen Sie in der oberen Leiste unter `Extensions` nach: Für einige Länder gibt es eine Erweiterung für die Lohnabrechnung.
:::

## 1. Lohnzahlungsposten einrichten

Lohnzahlungsposten sind die Bausteine: die Arten von Einnahmen, Abzügen und Beiträgen, die auf Ihren Lohnabrechnungen erscheinen. Richten Sie sie einmal unter `Settings` → `Payslip Items` ein.

| Art | Was es ist | Beispiele | Sie wählen |
|---|---|---|---|
| Einnahmen | Was der Angestellte verdient | Monatslohn, Stundenlohn, Überstunden, Bonus, Provision | Ein Aufwandkonto, zum Beispiel «Löhne» |
| Abzüge | Werden vom Lohn des Angestellten abgezogen | Einbehaltene Einkommenssteuer, Pensionskassenbeitrag des Arbeitnehmers, Darlehensrückzahlung | Meist ein Fremdkapitalkonto, zum Beispiel «Geschuldete Lohnsteuer» |
| Beiträge | Von Ihnen zusätzlich zum Lohn des Angestellten bezahlt | Pensionskassenbeitrag des Arbeitgebers, Sozialversicherungsbeitrag des Arbeitgebers | Ein Aufwandkonto und ein Fremdkapitalkonto |

Legen Sie zuerst die Konten in Ihrem [Kontenplan](/accountants/chart-of-accounts/) an. Typische Konten:

- Aufwand: «Löhne und Gehälter», «Pensionskassenbeiträge Arbeitgeber»
- Fremdkapital: «Geschuldete Lohnsteuer», «Geschuldete Pensionskassenbeiträge»

Ein Posten ohne Konto bucht seine Beträge auf `Suspense`.

Einige Hinweise, die Ihnen bei der Wahl der Posten und Konten helfen:

- **Posten sind das, was der Angestellte sieht. Konten sind das, was Sie sehen.** Mehrere Posten können sich ein Konto teilen. «Ordentlicher Lohn», «Ferienlohn» und «Überstunden» können alle auf «Löhne und Gehälter» gehen, oder jeder auf ein eigenes Konto, wenn Sie sie in der Erfolgsrechnung getrennt sehen wollen. Klären Sie, ob Ihre Steuerbehörde verlangt, dass bestimmte Lohnarten separat gemeldet werden.
- **Wählen Sie das Konto eines Abzugs mit der Frage, wer das Geld bekommt.** Die Steuer geht an die Steuerbehörde und der Gewerkschaftsbeitrag an die Gewerkschaft, das sind also Fremdkapitalkonten. Ein Abzug, den das Unternehmen selbst behält, etwa die Rückzahlung eines Personaldarlehens, geht auf das Aktivkonto, auf dem das Darlehen steht. Siehe [Vorschüsse und Darlehen an das Personal](/payroll/employees/#advances-and-loans-to-staff).
- **Ein Beitrag ist zugleich Aufwand und Schuld.** Sie zahlen ihn zusätzlich zum Lohn des Angestellten, also ist er Aufwand. Sie haben ihn noch nicht abgeliefert, also ist er auch eine Verbindlichkeit. Darum hat ein Beitragsposten zwei Konten. Die Pensionskassenbeiträge des Arbeitgebers und des Arbeitnehmers können sich ein Fremdkapitalkonto teilen, weil beide an dieselbe Kasse gehen.
- **Alte Posten.** Aktivieren Sie bei einem Posten, den Sie nicht mehr verwenden, das Kästchen `Inactive`. Auf früheren Lohnabrechnungen bleibt er stehen.

## 2. Eine Lohnabrechnung erstellen

Schalten Sie den Reiter `Payslips` über `Customize` ein. Klicken Sie auf `New Payslip`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Der Zahltag oder der letzte Tag der Lohnperiode |
| `Reference` | Optional |
| `Employee` | Für wen sie ist |
| `Description` | Zum Beispiel «Lohn für März» |
| Zeilen unter `Earnings` | `Item`, optional `Description`, `Units` und Ansatz (zum Beispiel Stunden × Stundenansatz; bei einem Monatslohn 1 × der Betrag) |
| Zeilen unter `Deductions` | `Item`, `Amount` |
| Zeilen unter `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Druckt die seit Jahresbeginn aufgelaufenen Totale auf die Lohnabrechnung. Geben Sie das Datum ein, ab dem die Totale gerechnet werden |

Klicken Sie auf `Create`. Die Lohnabrechnung zeigt `Gross pay`, `Deduction`, `Net pay` und `Contribution`.

- **Bruttogehalt** = Total der Einnahmen
- **Nettogehalt** = Bruttogehalt − Abzüge. Das ist, was der Angestellte erhält.
- **Beiträge** verändern das Nettogehalt nicht.

## 3. Durchgerechnetes Beispiel

Maria verdient 3,000 im Monat. Sie behalten 450 Einkommenssteuer und 150 für ihre Pensionskasse ein. Zusätzlich zahlen Sie 240 an ihre Pensionskasse.

| | Betrag |
|---|--:|
| Einnahmen: Monatslohn | 3,000.00 |
| Abzug: Einkommenssteuer | 450.00 |
| Abzug: Pensionskasse (Arbeitnehmer) | 150.00 |
| **Nettogehalt** | **2,400.00** |
| Beitrag: Pensionskasse (Arbeitgeber) | 240.00 |

Was die Lohnabrechnung in Ihren Konten bewirkt:

| Konto | Soll | Haben |
|---|--:|--:|
| Löhne und Gehälter | 3,000.00 | |
| Pensionskassenbeiträge Arbeitgeber | 240.00 | |
| Geschuldete Lohnsteuer | | 450.00 |
| Geschuldete Pensionskassenbeiträge | | 390.00 |
| Angestellten-Verrechnungskonto (Maria) | | 2,400.00 |

Ihr Lohnaufwand für den Monat beträgt 3,240. Sie schulden Maria 2,400, der Steuerbehörde 450 und der Pensionskasse 390.

## 4. Den Angestellten bezahlen

Es gibt drei Wege, die Zahlung zu beginnen. Alle führen zur selben Buchung.

| Situation | Was Sie tun |
|---|---|
| Eine Lohnabrechnung für einen Angestellten | Öffnen Sie die Lohnabrechnung und klicken Sie auf `Copy to` → `New Payment`. Die Zeile ist bereits mit `Employee clearing account`, dem Angestellten und dem Nettogehalt ausgefüllt. Wählen Sie unter `Paid from` das Bankkonto |
| Alle auf einmal, am Zahltag | Öffnen Sie im Reiter `Employees` die Liste `Amount to pay` und klicken Sie auf `New Payment`. Die Zahlung hat eine Zeile für jeden Angestellten, dem Sie Geld schulden, mit dem geschuldeten Betrag. Tragen Sie unter `Payee` etwas wie «Löhne» ein |
| Von Hand | `Payments` → `New Payment`. `Paid from`: Ihr Bankkonto. Zeile: `Account` `Employee clearing account`, dann der Angestellte. Betrag: was Sie zahlen |

Wenn Sie einem Angestellten mehr als eine Lohnabrechnung schulden, oder auch Spesenabrechnungen, bezahlen Sie seinen ganzen Saldo in einer Zeile. Klicken Sie im Reiter `Employees` auf den Saldo, um zu sehen, woraus er sich zusammensetzt.

Das Erfassen einer Zahlung überweist kein Geld. Führen Sie zusätzlich die Banküberweisungen aus, stellen Sie die Checks aus oder füllen Sie die Lohntüten.

| Konto | Soll | Haben |
|---|--:|--:|
| Angestellten-Verrechnungskonto (Maria) | 2,400.00 | |
| Bargeld & Bargeld nahes Vermögen | | 2,400.00 |

Marias Saldo ist wieder null.

::: warning Buchen Sie ausbezahlte Löhne nicht als Aufwand
Der Aufwand wurde bereits von der Lohnabrechnung gebucht. Wenn auch die Zahlung auf «Löhne» geht, wird Ihr Lohnaufwand verdoppelt, und `Employee clearing account` wächst immer weiter. Zahlungen an das Personal gehen auf `Employee clearing account`.
:::

## 5. Die Abzüge abliefern

Wenn Sie die Steuerbehörde bezahlen, erfassen Sie eine Zahlung auf «Geschuldete Lohnsteuer». Wenn Sie die Pensionskasse bezahlen, erfassen Sie eine Zahlung auf «Geschuldete Pensionskassenbeiträge». Diese Konten sollten nach jeder Zahlung wieder auf null stehen.

## Lohnabrechnungen, die sich wiederholen

Für Angestellte im Monatslohn, deren Lohnabrechnung jeden Monat gleich ist, richten Sie unter `Settings` → `Recurring Transactions` eine wiederkehrende Lohnabrechnung ein. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).

## Lohnabrechnungen versenden

Verwenden Sie in der Ansicht einer Lohnabrechnung `Print`, `PDF` oder `Email`. Um einen ganzen Lohnlauf auf einmal zu drucken, verwenden Sie `Batch View` im Reiter `Payslips`.

## Projekte und Abteilungen

Zeilen unter den Einnahmen können ein `Project` und eine `Division` tragen, sodass der Lohnaufwand einem Auftrag oder einer Abteilung belastet werden kann.

## Häufige Fragen

**Einem Angestellten wurde der falsche Betrag bezahlt.** Bearbeiten Sie die Lohnabrechnung. Sein Saldo zeigt die Differenz, die Sie mit der nächsten Zahlung ausgleichen.

**Ferienlohn, Lohn bei Krankheit, Zulagen.** Legen Sie für jede Art, die Sie auf den Lohnabrechnungen und im Bericht `Payslip Summary` separat sehen wollen, einen Einnahmenposten an.

**Leistungen, die steuerbar sind, aber nicht in bar ausbezahlt werden.** Fügen Sie sie als Einnahmenposten hinzu und ziehen Sie denselben Betrag mit einem Abzugsposten wieder ab. So bleibt das Nettogehalt unverändert, während die Totale für die Steuer stimmen.

**Freie Mitarbeiter.** Ein freier Mitarbeiter, der Ihnen Rechnung stellt, ist ein Lieferant, kein Angestellter.
