---
title: "Kunden"
description: "Legen Sie die Personen und Firmen an, denen Sie auf Rechnung verkaufen, lesen Sie ab, was jeder Kunde schuldet, und verschicken Sie Kundenauszüge."
sourceHash: "810b109ce1fd"
---
Ein Kunde ist in Manager jemand, dem Sie Rechnungen schicken und der später bezahlt. Für jemanden, der sofort bezahlt, brauchen Sie keinen Kundeneintrag: Erfassen Sie eine Quittung und tippen Sie den Namen ein: siehe [Quittungen und Zahlungen](/banking/receipts-and-payments/).

Schalten Sie den Reiter `Customers` über die Schaltfläche `Customize` ein.

## Einen Kunden hinzufügen

Öffnen Sie den Reiter `Customers`, klicken Sie auf `New Customer`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Der Name des Kunden, wie er auf Dokumenten gedruckt wird |
| `Code` | Freiwillig. Beim Auswählen des Kunden können Sie dieses Kennzeichen statt des Namens eintippen |
| `Credit limit` | Der höchste Betrag, den Sie ausstehend haben wollen. Manager zeigt, wie viel Kredit noch frei ist. Es hindert Sie nicht daran, darüber hinaus Rechnungen zu stellen |
| `Currency` | Erscheint, wenn Sie Fremdwährungen haben. Jede Offerte, jeder Auftrag, jede Rechnung und jede Gutschrift für diesen Kunden lautet dann auf diese Währung |
| `Billing address` | Wird auf Offerten, Aufträgen, Rechnungen und Gutschriften automatisch eingesetzt |
| `Delivery address` | Wird auf Lieferscheinen eingesetzt. Erscheint, wenn Sie den Reiter `Delivery Notes` verwenden |
| `Email` | Wird verwendet, wenn Sie dem Kunden ein Dokument per E-Mail schicken |
| `Division` | Erscheint, wenn Sie Abteilungen verwenden |
| `Control account` | Erscheint, wenn Sie eigene Kontrollkonten für Kunden angelegt haben |
| `Autofill` → `Sales Invoice` → `Due date` | Ihre Zahlungsbedingungen für diesen Kunden, zum Beispiel `Net` 30 `Days`. Neue Rechnungen für den Kunden beginnen mit diesen Bedingungen |
| `Autofill` → `Billable Time` → `Hourly rate` | Erscheint, wenn Sie verrechenbare Zeit verwenden |
| `Inactive` | Blendet den Kunden in Listen aus. Die Vergangenheit bleibt erhalten |

::: tip Wozu Kennzeichen gut sind
Der Eintrag im Feld `Code` unterscheidet zwei Kunden mit demselben Namen. Damit können Sie auch jede Abteilung oder Filiale eines grossen Kunden als eigenen Kunden anlegen, jeweils mit eigenen Rechnungen und eigenem Saldo.
:::

Für alles andere, was Sie zu einem Kunden festhalten wollen, etwa eine Liefertour oder ein Verkaufsgebiet, fügen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) hinzu.

Ein neuer Kunde schuldet nichts. Schuldete Ihnen ein Kunde bereits Geld, als Sie mit Manager begonnen haben, erfassen Sie seine unbezahlten Rechnungen: siehe [Eröffnungssaldi](/accountants/starting-balances/).

## Einen Kunden entfernen

Einen Kunden können Sie nur löschen, solange nichts auf ihn verweist: `Edit`, dann `Delete`. Sobald ein Kunde Rechnungen oder andere Transaktionen hat, lehnt Manager das ab und listet auf, was auf ihn verweist. Kreuzen Sie stattdessen `Inactive` an. Entfernen Sie das Kreuz, wenn der Kunde zurückkommt.

## Die Liste lesen

Mit `Edit columns` wählen Sie die Spalten. Die nützlichsten:

| Spalte | Bedeutung |
|---|---|
| `Accounts receivable` | Was der Kunde Ihnen jetzt schuldet, in seiner Währung. Ein Klick zeigt die Transaktionen dahinter |
| `Status` | `Paid`, wenn der Saldo null ist, `Unpaid`, wenn der Kunde Ihnen etwas schuldet, `Overpaid`, wenn Sie ihm etwas schulden |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Leer, wenn keine Limite gesetzt ist |
| `Uninvoiced` | Verrechenbare Zeit und verrechenbarer Aufwand für den Kunden, die Sie noch nicht in Rechnung gestellt haben. Ein Klick, und Sie können sie fakturieren |
| `Qty to deliver` | Ware, die Sie dem Kunden in Rechnung gestellt, aber noch nicht geliefert haben |
| `Qty to invoice` | Ware, die Sie dem Kunden geliefert, aber noch nicht in Rechnung gestellt haben |
| `Withholding tax receivable` | Steuer, die der Kunde von Zahlungen abgezogen hat und für die Sie noch auf eine Bescheinigung warten |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Wie viele es davon für den Kunden jeweils gibt. Ein Klick auf eine Zahl zeigt sie an |

Das Total der Spalte `Accounts receivable` ist die Zeile `Accounts receivable` in Ihrer Bilanz.

## Ein Kunde mit Guthaben

`Overpaid` und ein negativer Betrag unter `Accounts receivable` bedeuten, dass Sie dem Kunden etwas schulden. Das kommt vor, wenn:

- er eine Anzahlung geleistet hat, bevor Sie die Rechnung gestellt haben,
- er doppelt oder zu viel bezahlt hat oder
- Sie eine Gutschrift ausgestellt haben, nachdem er bezahlt hatte.

Das Guthaben wird von seiner nächsten Rechnung automatisch aufgebraucht. Wie Sie das Geld stattdessen zurückzahlen, steht unter [Gutschriften und Rückerstattungen](/sales/credit-notes/).

## Kundenauszüge

Ein Kundenauszug ist eine Übersicht, die Sie einem Kunden schicken, um ihn daran zu erinnern, was er schuldet. Es gibt zwei Arten, beide unter `Reports`:

| Bericht | Zeigt | Wofür |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Jede unbezahlte Rechnung mit Fälligkeitsdatum und offenem Betrag | Um Zahlungen einzufordern |
| `Customer Statements (Transactions)` | Jede Rechnung, Gutschrift und Zahlung in einem Zeitraum, mit laufendem Saldo | Wenn ein Kunde seine Aufzeichnungen mit Ihren abgleichen will |

Klicken Sie auf den Bericht, dann auf `New Report`, wählen Sie den Kunden und die Daten und klicken Sie auf `Create`. Vom Auszug aus können Sie mit `Print` drucken, mit `PDF` ein PDF erzeugen oder ihn mit `Email` verschicken.

Ein Kundenauszug hat keine Auswirkung auf Ihre Buchhaltung. Auf einem Auszug mit Transaktionen stehen Rechnungen im Soll (der Kunde schuldet mehr) und Zahlungen im Haben (der Kunde schuldet weniger).

::: note Barverkäufe stehen nicht auf Kundenauszügen
Ein Kundenauszug zeigt, was über den Saldo des Kunden im Konto `Accounts receivable` gelaufen ist. Ein Verkauf, der nur als Quittung auf ein Ertragskonto erfasst wurde, hat diesen Saldo nie berührt. Er erscheint darum nicht, auch wenn Sie den Kunden im Feld `Paid by` gewählt haben.
:::

## Wer Ihnen wie lange schon etwas schuldet

`Reports` → `Aged Receivables` listet unbezahlte Rechnungen danach auf, wie lange sie überfällig sind. Schauen Sie den Bericht jede Woche an. Siehe [Alle Berichte](/reports/all-reports/).

## Kundenportal

In der Server-Edition und der Cloud-Edition können Sie einem Kunden erlauben, seine eigenen Dokumente online anzusehen.

### Ein Portal einrichten

Gehen Sie zu `Settings` → `Customer Portals`, klicken Sie auf `New Customer Portal`, wählen Sie den Kunden und kreuzen Sie an, was er sehen darf: Offerten, Verkaufsaufträge, Debitorenrechnungen, Gutschriften, Lieferscheine.

### Dem Kunden Zugang geben

Es gibt weder Benutzernamen noch Passwort. Das Portal ist eine Webadresse mit einer langen, zufälligen Kennung, und wer die Adresse hat, kann es öffnen.

1. Klicken Sie unter `Settings` → `Customer Portals` beim Portal auf `View`.
2. Das Feld `Customer Portal` zeigt einen Link, `Go to Customer Portal`. Kopieren Sie die Adresse des Links.
3. Schicken Sie die Adresse dem Kunden.

### Was der Kunde sieht

- Eine Seite `Summary` mit seinem Namen, seiner Rechnungsadresse, seiner Lieferadresse und seiner E-Mail-Adresse, wie Sie sie erfasst haben.
- Eine Liste für jede Dokumentart, die Sie angekreuzt haben. Die Rechnungsliste zeigt für jede Rechnung das Total, den offenen Betrag und ob sie bezahlt ist.
- Jedes Dokument lässt sich öffnen und drucken.

Das Portal ist nur zum Lesen. Der Kunde kann nichts ändern und sieht weder Quittungen noch Kundenauszüge noch Berichte. Es liest Ihre aktuellen Daten: Eine neue oder geänderte Rechnung erscheint, sobald er das nächste Mal nachschaut.

### Gut zu wissen

- Der Browser des Kunden muss Ihr Manager erreichen können. In der Cloud-Edition ist das immer der Fall. In der Server-Edition muss Ihr Server aus dem Internet erreichbar sein. In der Desktop-Edition lässt sich der Link nur auf Ihrem eigenen Computer öffnen.
- Um zu ändern, was der Kunde sieht, bearbeiten Sie das Portal und setzen oder entfernen Sie die Kreuze bei den Dokumentarten.
- Um das Portal zu schliessen, bearbeiten Sie es und klicken Sie auf `Delete`. Die Adresse funktioniert sofort nicht mehr.

::: warning Behandeln Sie den Link wie einen Schlüssel
Wer an die Adresse gelangt, sieht dieselben Dokumente, mit Ihren Preisen darauf. Erraten lässt sie sich nicht, weiterleiten aber schon. Kreuzen Sie nur die Dokumentarten an, die der Kunde braucht, und löschen Sie das Portal, wenn die Adresse in falsche Hände gerät.
:::

## Ein Lieferant, der auch Kunde ist

Legen Sie ihn in jedem der beiden Reiter einmal an. In der Ansicht eines Kunden, die Sie mit `View` öffnen, kopiert `Copy to` → `New Supplier` die Angaben hinüber. Die beiden Saldi werden getrennt geführt. Wie Sie den einen mit dem anderen verrechnen, steht unter [Lieferanten bezahlen](/purchases/paying-suppliers/).
