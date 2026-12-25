---
title: "Einen Dienstleistungsbetrieb mit einer Person einrichten"
navTitle: "Ein Dienstleistungsbetrieb mit einer Person"
description: "Eine Einrichtung für Freiberufler, Berater, Handwerker und andere Selbstständige, die ihre Zeit verkaufen. Welche Tabs Sie einschalten, welche Konten Sie anlegen und was Sie weglassen."
sourceHash: "dbb04d141310"
---
Diese Einrichtung passt zu Ihnen, wenn Sie selbstständig arbeiten und Dienstleistungen verkaufen: als Buchhalter, Anwalt, Berater, Installateur, Schreiner, Reparaturtechniker, Designer oder Entwickler. Sie führen kein Lager, haben keine Mitarbeiter, bezahlen Einkäufe in der Regel sofort und haben keine Teilhaber.

Sie möchten Angebote und Rechnungen schreiben, Zeit und Kosten für jeden Auftrag erfassen, Steuern berechnen, wenn Sie dazu verpflichtet sind, und sehen, was Sie verdient haben. Alles Folgende dauert etwa eine halbe Stunde.

## 1. Die Firma anlegen

Legen Sie die Firma an und tragen Sie Ihre Daten und Ihr Logo ein: siehe [Installieren und Firma anlegen](/start/install/).

## 2. Die Tabs einschalten

Klicken Sie auf `Customize` und setzen Sie bei diesen Tabs einen Haken.

| Tab | Warum |
|---|---|
| `Bank and Cash Accounts` | Jedes Unternehmen braucht mindestens einen Ort, an dem Geld liegt, und sei es Ihre eigene Tasche |
| `Receipts`, `Payments` | Geld, das hereinkommt, und Geld, das hinausgeht |
| `Customers`, `Sales Invoices` | Um Kunden Rechnungen zu stellen und zu sehen, wer Ihnen noch Geld schuldet |
| `Capital Accounts` | Um Geld zu erfassen, das Sie in das Unternehmen einlegen und aus ihm entnehmen |

Diese fügen Sie nur hinzu, wenn sie auf Sie zutreffen.

| Tab oder Einstellung | Fügen Sie ihn hinzu, wenn |
|---|---|
| `Sales Quotes` | Kunden ein Angebot, einen Kostenvoranschlag oder einen Vorschlag erwarten, bevor Sie anfangen |
| `Billable Time` | Sie nach Stunden abrechnen. Siehe [Verrechenbare Zeit und verrechenbare Auslagen](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Sie Material oder andere Kosten für einen Kunden auslegen und ihm weiterberechnen |
| `Expense Claims` | Sie betriebliche Kosten oft mit privatem Geld bezahlen. Siehe [Spesenabrechnungen](/purchases/expense-claims/) |
| `Inter Account Transfers` | Sie mehr als ein Bank- oder Kassenkonto haben und Geld zwischen ihnen bewegen |
| `Fixed Assets` | Sie Geräte, Werkzeuge oder ein Fahrzeug besitzen, die Sie abschreiben. Siehe [Sachanlagen](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Sie auf Rechnung einkaufen und die Rechnungen der Lieferanten später bezahlen |

Wenn Sie bei einem Tab unsicher sind, lassen Sie ihn ausgeschaltet. Sie können ihn an dem Tag hinzufügen, an dem Sie ihn brauchen.

## 3. Ihr Bankkonto anlegen

Legen Sie jedes Konto an, das das Unternehmen verwendet: siehe [Bank- und Kassenkonten](/banking/bank-accounts/). Eine Firmenkreditkarte und eine Portokasse werden auf dieselbe Weise angelegt.

## 4. Ihre Konten anlegen

Gehen Sie zu `Settings` → `Chart of Accounts` und legen Sie die Ertrags- und Aufwandskonten an, die Sie brauchen. Halten Sie die Liste kurz.

| Art | Beispiele |
|---|---|
| Erträge | „Honorare“, oder „Arbeit nach Stunden“ und „Festpreisaufträge“, wenn Sie beides getrennt sehen möchten. „Sonstige Erträge“ für Einzelfälle |
| Aufwendungen | „Miete“, „Telefon und Internet“, „Reisekosten“, „Werkzeuge und Ausstattung“, „Versicherungen“, „Rechts- und Beratungskosten“, „Bankgebühren“ |

::: tip Richten Sie sich nach Ihrer Steuererklärung
Sehen Sie sich die Aufwandskategorien in der Steuererklärung an, die Sie als Selbstständiger abgeben, und benennen Sie Ihre Aufwandskonten danach. Am Jahresende lassen sich die Zahlen dann direkt übertragen.
:::

Die Konten, die ein Tab braucht, legt Manager an, wenn Sie den Tab zum ersten Mal verwenden: `Accounts receivable` mit Ihrer ersten Rechnung, `Billable time` mit Ihrem ersten Zeiteintrag. Sie können sie umbenennen, aber nicht löschen, solange sie verwendet werden. Für einen Alleininhaber bedeutet `Retained earnings` einfach den Gewinn, den Sie im Unternehmen gelassen haben. Sie dürfen das Konto umbenennen, etwa in „Eigenkapital des Inhabers“. Siehe [Kontenplan](/accountants/chart-of-accounts/).

## 5. Sich selbst als Inhaber anlegen

Öffnen Sie `Capital Accounts` und legen Sie ein Kapitalkonto auf Ihren eigenen Namen an. Geld, das Sie einlegen, erfassen Sie als Zahlungseingang auf dieses Konto. Geld, das Sie für sich entnehmen, erfassen Sie als Zahlungsausgang auf dieses Konto. Keines von beiden ist Ertrag oder Aufwand. Siehe [Kapitalkonten](/assets/capital-accounts/).

## 6. Steuern, falls Sie welche berechnen

Wenn Sie auf Ihre Dienstleistungen Umsatzsteuer, Mehrwertsteuer oder GST berechnen müssen, legen Sie die Steuersätze vor Ihrer ersten Rechnung unter `Settings` → `Tax Codes` an: siehe [Steuersätze](/tax/tax-codes/). Sehen Sie vorher in der oberen Leiste unter `Extensions` nach, ob es für Ihr Land eine fertige Einrichtung gibt. Wenn Ihre Dienstleistungen nicht besteuert werden, überspringen Sie diesen Schritt, und die Steuerfelder bleiben ausgeblendet.

## 7. Rechnungen richtig gestalten

- Stellen Sie automatische Rechnungsnummern und Ihr übliches Zahlungsziel mit `Form Defaults` im Tab `Sales Invoices` ein.
- Setzen Sie Ihre Bankverbindung und Ihre Zahlungshinweise in eine Fußzeile: siehe [Vorlagen und Fußzeilen](/customize/themes-and-footers/).
- Richten Sie den [E-Mail-Versand](/customize/email/) ein, damit Sie Rechnungen aus Manager heraus versenden können.

## Im Alltag

| Was geschieht | Was Sie erfassen |
|---|---|
| Ein Kunde fragt nach einem Preis | Ein Angebot. Wenn er es annimmt, erstellen Sie mit `Copy to` die Rechnung |
| Sie arbeiten nach Stunden | Verrechenbare Zeit, laufend. Berechnen Sie sie, wenn Sie dem Kunden die Rechnung stellen |
| Sie schließen einen Auftrag ab | Eine Ausgangsrechnung |
| Der Kunde bezahlt | Ein Zahlungseingang zur Rechnung. Siehe [Bezahlt werden](/sales/getting-paid/) |
| Sie kaufen etwas für das Unternehmen vom Geschäftskonto | Ein Zahlungsausgang auf das Aufwandskonto |
| Sie kaufen etwas für das Unternehmen mit Ihrem eigenen Geld | Eine Spesenabrechnung mit Ihnen selbst im Feld `Paid by` |
| Sie kaufen Material für den Auftrag eines Kunden | Ein Zahlungsausgang auf das Konto `Billable expenses`, mit dem Kunden ausgewählt |
| Sie entnehmen Geld für sich | Ein Zahlungsausgang auf Ihr Kapitalkonto |

## Einfach halten

- Wenn jeder Kunde sofort bezahlt und niemand eine Rechnung braucht, können Sie `Customers` und `Sales Invoices` weglassen und jeden Verkauf als Zahlungseingang erfassen.
- Wenn Sie mitten im Jahr beginnen oder von einer anderen Software umsteigen, erfassen Sie Ihre Eröffnungswerte: siehe [Richtig einrichten](/start/setup-checklist/).
- Sie sind nicht sicher, wie sich etwas verhält? Probieren Sie es zuerst in einer [Testfirma](/start/practice-business/) aus.
