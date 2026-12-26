---
title: "Ein Dienstleistungsunternehmen mit einer Person einrichten"
navTitle: "Dienstleistungsunternehmen mit einer Person"
description: "Eine Einrichtung für Freischaffende, Berater, Handwerker und andere Selbständigerwerbende, die ihre Zeit verkaufen. Welche Reiter Sie einschalten, welche Konten Sie anlegen und was Sie weglassen."
sourceHash: "dbb04d141310"
---
Diese Einrichtung passt zu Ihnen, wenn Sie selbständig arbeiten und Dienstleistungen verkaufen: als Treuhänder, Anwältin, Berater, Sanitärinstallateur, Schreinerin, Servicetechniker, Designerin oder Entwickler. Sie führen kein Lager, haben keine Angestellten, bezahlen meistens gleich beim Kauf und haben keine Geschäftspartner.

Sie möchten Offerten und Rechnungen stellen, Zeit und Kosten pro Auftrag erfassen, wenn nötig Steuern verrechnen und sehen, was Sie verdient haben. Alles Folgende dauert etwa eine halbe Stunde.

## 1. Das Unternehmen anlegen

Legen Sie es an und erfassen Sie Ihre Angaben und Ihr Logo: siehe [Installieren und Unternehmen anlegen](/start/install/).

## 2. Die Reiter einschalten

Klicken Sie auf `Customize` und kreuzen Sie diese an.

| Reiter | Wozu |
|---|---|
| `Bank and Cash Accounts` | Jedes Unternehmen braucht mindestens einen Ort, an dem Geld liegt, und sei es Ihre eigene Hosentasche |
| `Receipts`, `Payments` | Geldeingänge und Geldausgänge |
| `Customers`, `Sales Invoices` | Um Kunden Rechnung zu stellen und zu sehen, wer Ihnen noch etwas schuldet |
| `Capital Accounts` | Um Geld zu erfassen, das Sie ins Unternehmen einlegen und daraus beziehen |

Diese fügen Sie nur hinzu, wenn sie auf Sie zutreffen.

| Reiter oder Einstellung | Fügen Sie ihn hinzu, wenn |
|---|---|
| `Sales Quotes` | Kunden vor Arbeitsbeginn eine Offerte, einen Kostenvoranschlag oder einen Vorschlag erwarten |
| `Billable Time` | Sie nach Stunden abrechnen. Siehe [Verrechenbare Zeit und verrechenbarer Aufwand](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Sie Material oder andere Kosten für einen Kunden bezahlen und ihm weiterverrechnen |
| `Expense Claims` | Sie Geschäftskosten oft mit privatem Geld bezahlen. Siehe [Spesenabrechnungen](/purchases/expense-claims/) |
| `Inter Account Transfers` | Sie mehr als ein Bank- oder Kassenkonto haben und Geld zwischen ihnen verschieben |
| `Fixed Assets` | Sie Geräte, Werkzeuge oder ein Fahrzeug besitzen, die Sie abschreiben. Siehe [Anlagevermögen](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Sie auf Rechnung einkaufen und die Rechnungen der Lieferanten später bezahlen |

Wenn Sie bei einem Reiter unsicher sind, lassen Sie ihn ausgeschaltet. Sie können ihn an dem Tag hinzufügen, an dem Sie ihn brauchen.

## 3. Ihr Bankkonto hinzufügen

Fügen Sie jedes Konto hinzu, das das Unternehmen benutzt: siehe [Bank- und Kassenkonten](/banking/bank-accounts/). Eine Geschäftskreditkarte und eine Handkasse werden auf die gleiche Weise hinzugefügt.

## 4. Ihre Konten anlegen

Gehen Sie zu `Settings` → `Chart of Accounts` und legen Sie die Ertrags- und Aufwandkonten an, die Sie brauchen. Halten Sie die Liste kurz.

| Art | Beispiele |
|---|---|
| Ertrag | «Honorare», oder «Arbeit nach Stunden» und «Arbeit zum Festpreis», wenn Sie sie getrennt sehen möchten. «Übriger Ertrag» für Einzelfälle |
| Aufwand | «Mietaufwand», «Telefon und Internet», «Reisespesen», «Werkzeuge und Geräte», «Versicherungen», «Beratungshonorare», «Bankspesen» |

::: tip Auf die Steuererklärung abstimmen
Sehen Sie sich die Aufwandkategorien in der Steuererklärung an, die Sie als Selbständigerwerbende oder Selbständigerwerbender einreichen, und benennen Sie Ihre Aufwandkonten danach. Am Jahresende lassen sich die Zahlen direkt übertragen.
:::

Die Konten, die ein Reiter braucht, legt Manager an, wenn Sie den Reiter zum ersten Mal verwenden: `Accounts receivable` mit Ihrer ersten Rechnung, `Billable time` mit Ihrem ersten Zeiteintrag. Sie können sie umbenennen, aber nicht löschen, solange sie in Gebrauch sind. Für einen alleinigen Inhaber bedeutet `Retained earnings` (der Gewinnvortrag) einfach den Gewinn, den Sie im Unternehmen gelassen haben. Sie dürfen das Konto umbenennen, etwa in «Eigenkapital des Inhabers». Siehe [Kontenplan](/accountants/chart-of-accounts/).

## 5. Sich selbst als Inhaber hinzufügen

Öffnen Sie `Capital Accounts` und fügen Sie ein Kapitalkonto auf Ihren eigenen Namen hinzu. Geld, das Sie einlegen, ist eine Quittung auf dieses Konto. Geld, das Sie für sich selbst beziehen, ist eine Zahlung darauf. Beides ist weder Ertrag noch Aufwand. Siehe [Kapitalkonten](/assets/capital-accounts/).

## 6. Steuern, falls Sie welche verrechnen

Wenn Sie auf Ihren Dienstleistungen Umsatzsteuer, MWST oder GST verrechnen müssen, legen Sie die Steuerkennzeichen vor Ihrer ersten Rechnung unter `Settings` → `Tax Codes` an: siehe [Steuerkennzeichen](/tax/tax-codes/). Sehen Sie zuerst unter `Extensions` in der oberen Leiste nach, ob es für Ihr Land eine fertige Einrichtung gibt. Wenn Ihre Dienstleistungen nicht besteuert werden, überspringen Sie diesen Schritt, und die Steuerfelder bleiben Ihnen aus dem Weg.

## 7. Rechnungen richtig aussehen lassen

- Legen Sie mit `Form Defaults` im Reiter `Sales Invoices` die automatische Rechnungsnummerierung und Ihre üblichen Zahlungsbedingungen fest.
- Setzen Sie Ihre Bankverbindung und Ihre Zahlungshinweise in eine Fusszeile: siehe [Gestaltungen und Fusszeilen](/customize/themes-and-footers/).
- Richten Sie den [E-Mail-Versand](/customize/email/) ein, damit Sie Rechnungen aus Manager versenden können.

## Im Alltag

| Was geschieht | Was Sie erfassen |
|---|---|
| Ein Kunde fragt nach einem Preis | Eine Offerte. Wenn er zusagt, erstellen Sie mit `Copy to` die Rechnung |
| Sie arbeiten nach Stunden | Verrechenbare Zeit, laufend. Stellen Sie sie in Rechnung, wenn Sie dem Kunden Rechnung stellen |
| Sie schliessen einen Auftrag ab | Eine Debitorenrechnung |
| Der Kunde bezahlt | Eine Quittung auf die Rechnung. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/) |
| Sie kaufen etwas für das Unternehmen vom Geschäftskonto | Eine Zahlung auf das Aufwandkonto |
| Sie kaufen etwas für das Unternehmen mit eigenem Geld | Eine Spesenabrechnung mit Ihnen selbst unter `Paid by` |
| Sie kaufen Material für den Auftrag eines Kunden | Eine Zahlung auf `Billable expenses`, mit dem Kunden ausgewählt |
| Sie beziehen Geld für sich selbst | Eine Zahlung auf Ihr Kapitalkonto |

## Einfach halten

- Wenn jeder Kunde sofort bezahlt und niemand eine Rechnung braucht, können Sie `Customers` und `Sales Invoices` weglassen und jeden Verkauf als Quittung erfassen.
- Wenn Sie mitten im Jahr beginnen oder von einer anderen Software wechseln, erfassen Sie Ihre Eröffnungssaldi: siehe [Richtig einrichten](/start/setup-checklist/).
- Unsicher, wie sich etwas verhält? Probieren Sie es zuerst in einem [Testunternehmen](/start/practice-business/) aus.
