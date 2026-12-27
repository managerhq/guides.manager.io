---
title: "Kunden"
description: "Legen Sie die Personen und Unternehmen an, denen Sie auf Rechnung verkaufen, lesen Sie ab, was jeder Kunde schuldet, und versenden Sie Kontoauszüge."
sourceHash: "810b109ce1fd"
---
Ein Kunde ist in Manager jemand, dem Sie Rechnungen schicken und der später bezahlt. Für jemanden, der sofort bezahlt, brauchen Sie keinen Kundendatensatz: Erfassen Sie einen [Zahlungseingang](/banking/receipts-and-payments/) und tippen Sie den Namen ein.

Schalten Sie die Registerkarte `Customers` über `Customize` ein.

## Einen Kunden anlegen

Öffnen Sie `Customers`, klicken Sie auf `New Customer`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Der Name des Kunden, wie er auf Belegen gedruckt wird |
| `Code` | Optional. Bei der Auswahl des Kunden können Sie statt des Namens die Nummer eintippen |
| `Credit limit` | Der Betrag, den der Kunde Ihnen höchstens schulden darf. Manager zeigt an, wie viel Kredit noch frei ist. Es hindert Sie nicht daran, darüber hinaus Rechnungen zu stellen |
| `Currency` | Wird angezeigt, wenn Sie Fremdwährungen verwenden. Alle Angebote, Auftragsbestätigungen, Rechnungen und Gutschriftsanzeigen für diesen Kunden lauten dann auf diese Währung |
| `Billing address` | Wird auf Angeboten, Auftragsbestätigungen, Rechnungen und Gutschriftsanzeigen automatisch eingetragen |
| `Delivery address` | Wird auf Lieferscheinen eingetragen. Wird angezeigt, wenn Sie die Registerkarte `Delivery Notes` verwenden |
| `Email` | Wird verwendet, wenn Sie dem Kunden einen Beleg per E-Mail schicken |
| `Division` | Wird angezeigt, wenn Sie Abteilungen verwenden |
| `Control account` | Wird angezeigt, wenn Sie eigene Bestandskonten für Kunden angelegt haben |
| `Autofill` → `Sales Invoice` → `Due date` | Ihre Zahlungsbedingungen für diesen Kunden, zum Beispiel `Net` 30 `Days`. Neue Rechnungen für den Kunden beginnen mit diesen Bedingungen |
| `Autofill` → `Billable Time` → `Hourly rate` | Wird angezeigt, wenn Sie verrechenbare Zeit verwenden |
| `Inactive` | Blendet den Kunden in Listen aus. Die Historie bleibt erhalten |

::: tip Wozu Nummern gut sind
Mit dem Feld `Code` lassen sich zwei Kunden mit demselben Namen auseinanderhalten. Außerdem können Sie damit jede Abteilung oder Niederlassung eines großen Kunden als eigenen Kunden anlegen, jeweils mit eigenen Rechnungen und eigenem Saldo.
:::

Für alles Weitere, was Sie zu einem Kunden festhalten möchten, etwa eine Liefertour oder ein Verkaufsgebiet, legen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) an.

Ein neuer Kunde schuldet nichts. Wenn ein Kunde Ihnen bereits Geld schuldete, als Sie mit Manager begonnen haben, erfassen Sie seine unbezahlten Rechnungen: siehe [Anfangsbestände](/accountants/starting-balances/).

## Einen Kunden entfernen

Sie können einen Kunden nur löschen, solange nichts auf ihn verweist: `Edit`, dann `Delete`. Sobald ein Kunde Rechnungen oder andere Geschäftsfälle hat, lehnt Manager das Löschen ab und listet auf, was auf ihn verweist. Setzen Sie stattdessen das Häkchen bei `Inactive`. Entfernen Sie es wieder, wenn der Kunde zurückkommt.

## Die Liste lesen

Mit `Edit columns` wählen Sie die Spalten aus. Die nützlichsten:

| Spalte | Bedeutung |
|---|---|
| `Accounts receivable` | Was der Kunde Ihnen jetzt schuldet, in seiner Währung. Ein Klick zeigt die Geschäftsfälle dahinter |
| `Status` | `Paid`, wenn der Saldo null ist, `Unpaid`, wenn der Kunde Ihnen etwas schuldet, `Overpaid`, wenn Sie dem Kunden etwas schulden |
| `Available credit` | `Credit limit` abzüglich `Accounts receivable`. Leer, wenn kein Limit festgelegt ist |
| `Uninvoiced` | Verrechenbare Zeit und verrechenbare Auslagen für den Kunden, die Sie noch nicht in Rechnung gestellt haben. Ein Klick stellt sie in Rechnung |
| `Qty to deliver` | Waren, die Sie dem Kunden berechnet, aber noch nicht geliefert haben |
| `Qty to invoice` | Waren, die Sie dem Kunden geliefert, aber noch nicht berechnet haben |
| `Withholding tax receivable` | Steuer, die der Kunde von Zahlungen einbehalten hat und für die Sie noch auf eine Bescheinigung warten |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Wie viele Belege der jeweiligen Art der Kunde hat. Ein Klick auf eine Zahl zeigt sie an |

Die Summe der Spalte `Accounts receivable` ist die Zeile `Accounts receivable` in Ihrer Bilanz.

## Ein Kunde mit Guthaben

`Overpaid` und ein negativer Wert bei `Accounts receivable` bedeuten, dass Sie dem Kunden etwas schulden. Das kommt vor, wenn:

- der Kunde eine Anzahlung geleistet hat, bevor Sie die Rechnung gestellt haben,
- er doppelt oder zu viel bezahlt hat oder
- Sie eine Gutschriftsanzeige ausgestellt haben, nachdem er bereits bezahlt hatte.

Das Guthaben wird automatisch mit seiner nächsten Rechnung verrechnet. Wenn Sie das Geld stattdessen zurückzahlen möchten, lesen Sie [Gutschriftsanzeigen und Erstattungen](/sales/credit-notes/).

## Kontoauszüge

Ein Kontoauszug ist eine Aufstellung, die Sie einem Kunden schicken, um ihn daran zu erinnern, was er schuldet. Es gibt zwei Arten, beide unter `Reports`:

| Bericht | Zeigt | Verwenden Sie ihn |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Jede unbezahlte Rechnung mit Fälligkeitsdatum und fälligem Betrag | Um Zahlungen anzumahnen |
| `Customer Statements (Transactions)` | Jede Rechnung, Gutschriftsanzeige und Zahlung eines Zeitraums, mit laufendem Saldo | Wenn ein Kunde seine Unterlagen mit Ihren abgleichen möchte |

Klicken Sie auf den Bericht, dann auf `New Report`, wählen Sie den Kunden und den Zeitraum und klicken Sie auf `Create`. Den Kontoauszug können Sie mit `Print` drucken, als `PDF` speichern oder mit `Email` versenden.

Ein Kontoauszug wirkt sich nicht auf Ihre Konten aus. Auf einem Kontoauszug mit Geschäftsfällen stehen Rechnungen im Soll (der Kunde schuldet mehr) und Zahlungen im Haben (der Kunde schuldet weniger).

::: note Barverkäufe stehen nicht auf Kontoauszügen
Ein Kontoauszug zeigt, was über den Saldo des Kunden unter `Accounts receivable` gelaufen ist. Ein Verkauf, der nur als Zahlungseingang auf ein Ertragskonto erfasst wurde, hat diesen Saldo nie berührt. Er erscheint deshalb nicht, auch wenn Sie den Kunden unter `Paid by` ausgewählt haben.
:::

## Wer Ihnen etwas schuldet und wie lange schon

`Reports` → `Aged Receivables` listet unbezahlte Rechnungen danach auf, wie lange sie überfällig sind. Sehen Sie sich den Bericht jede Woche an. Siehe [Alle Berichte](/reports/all-reports/).

## Kundenportal

In der Server- und der Cloud-Edition können Sie einem Kunden erlauben, seine eigenen Belege online einzusehen.

### Ein Portal einrichten

Gehen Sie zu `Settings` → `Customer Portals`, klicken Sie auf `New Customer Portal`, wählen Sie den Kunden und haken Sie an, was er sehen darf: Angebote, Auftragsbestätigungen, Ausgangsrechnungen, Gutschriftsanzeigen, Lieferscheine.

### Dem Kunden Zugang geben

Es gibt weder Benutzernamen noch Passwort. Das Portal ist eine Webadresse, die eine lange zufällige Kennung enthält, und wer die Adresse hat, kann es öffnen.

1. Klicken Sie unter `Settings` → `Customer Portals` beim Portal auf `View`.
2. Das Feld `Customer Portal` zeigt einen Link, `Go to Customer Portal`. Kopieren Sie die Adresse des Links.
3. Schicken Sie die Adresse dem Kunden.

### Was der Kunde sieht

- Eine Seite `Summary` mit seinem Namen, seiner Rechnungsadresse, seiner Lieferadresse und seiner E-Mail-Adresse, so wie sie bei Ihnen hinterlegt sind.
- Eine Liste für jede Belegart, die Sie angehakt haben. Die Rechnungsliste zeigt zu jeder Rechnung den Gesamtbetrag, den fälligen Betrag und ob sie bezahlt ist.
- Jeder Beleg lässt sich öffnen und drucken.

Das Portal ist schreibgeschützt. Der Kunde kann nichts ändern und sieht weder Zahlungseingänge noch Kontoauszüge oder Berichte. Es greift auf Ihre aktuellen Daten zu, sodass eine neue oder geänderte Rechnung beim nächsten Aufruf erscheint.

### Was Sie wissen sollten

- Der Browser des Kunden muss Ihr Manager erreichen können. In der Cloud-Edition ist das immer der Fall. In der Server-Edition muss Ihr Server aus dem Internet erreichbar sein. In der Desktop-Edition lässt sich der Link nur auf Ihrem eigenen Computer öffnen.
- Um zu ändern, was der Kunde sieht, bearbeiten Sie das Portal und setzen oder entfernen Sie die Häkchen bei den Belegarten.
- Um das Portal zu schließen, bearbeiten Sie es und klicken Sie auf `Delete`. Die Adresse funktioniert dann sofort nicht mehr.

::: warning Behandeln Sie den Link wie einen Schlüssel
Wer an die Adresse gelangt, sieht dieselben Belege, mit Ihren Preisen darauf. Erraten lässt sie sich nicht, weiterleiten aber schon. Haken Sie nur die Belegarten an, die der Kunde braucht, und löschen Sie das Portal, wenn die Adresse in die falschen Hände gerät.
:::

## Ein Lieferant, der zugleich Kunde ist

Legen Sie ihn auf jeder der beiden Registerkarten einmal an. In der Ansicht `View` eines Kunden überträgt `Copy to` → `New Supplier` die Angaben. Die beiden Salden werden getrennt geführt. Wie Sie den einen mit dem anderen verrechnen, lesen Sie unter [Lieferanten bezahlen](/purchases/paying-suppliers/).
