---
title: "Anfangsbestände"
description: "So übernehmen Sie ein bestehendes Unternehmen in Manager. Ein Startdatum wählen und erfassen, was Sie an diesem Tag besaßen und schuldeten."
sourceHash: "54928ee58f72"
---
Ein ganz neues Unternehmen hat nichts zu übernehmen: Überspringen Sie diese Anleitung. Ein Unternehmen, das schon besteht, hat an dem Tag, an dem es mit Manager beginnt, Bankguthaben, unbezahlte Rechnungen, Warenbestand, Ausstattung und Schulden. Das sind seine Anfangsbestände.

## Ein Startdatum wählen

Wählen Sie den Tag, ab dem jeder Geschäftsfall in Manager erfasst wird. Am einfachsten ist der erste Tag eines Geschäftsjahres, weil Sie die Zahlen aus der Schlussbilanz des Vorjahres übernehmen können. Der erste Tag eines beliebigen Monats geht ebenfalls.

Ihre Anfangsbestände sind die Salden **am Ende des Vortages**.

Manager hat kein Feld für das Startdatum. Anfangsbestände werden einfach vor jeden datierten Geschäftsfall gestellt. Sie halten Ihr Startdatum ein, indem Sie keine gewöhnlichen Geschäftsfälle mit einem früheren Datum erfassen.

## Wo Anfangsbestände erfasst werden

Gehen Sie zu `Settings` → `Starting Balances`. Der Bildschirm zeigt einen Abschnitt für jede Art von Konto, die einen Anfangsbestand haben kann. Öffnen Sie einen Abschnitt und klicken Sie auf `New Starting Balance`.

| Abschnitt | Was Sie erfassen |
|---|---|
| `Bank and Cash Accounts` | Das Konto und das Feld `Cleared balance`: der Saldo auf dem Kontoauszug zum Start |
| `Sales Invoices` | Für eine Rechnung, die vor dem Start teilweise bezahlt wurde: die Rechnung und das Feld `Partial payment` |
| `Purchase Invoices` | Dasselbe für Lieferantenrechnungen |
| `Inventory Items` | Mengen und das Feld `Average cost` für jeden Artikel |
| `Fixed Assets` | Die Felder `Acquisition cost` und `Accumulated depreciation` für jede Anlage |
| `Intangible Assets` | Anschaffungskosten und kumulierte Abschreibung |
| `Investments` | Menge und das Feld `Market price` |
| `Employees` | Ob der Saldo im `Debit` oder im `Credit` steht, und den Betrag |
| `Capital Accounts` | `Debit` oder `Credit` und den Betrag |
| `Special Accounts` | `Debit` oder `Credit` und den Betrag |
| `Balance Sheet Accounts` | Für Konten, die Sie selbst angelegt haben: `Debit` oder `Credit` und den Betrag |
| `Exchange Rates` | Den Kurs jeder Fremdwährung zum Start |

Ertrags- und Aufwandskonten haben keine Anfangsbestände. Sie beginnen bei null.

::: tip Soll oder Haben?
Vermögen steht im Soll. Verbindlichkeiten und Eigenkapital stehen im Haben. Ein Darlehen, das Sie schulden, steht also im Haben. Lohn, den Sie einem Mitarbeiter schulden, steht im Haben. Geld, das ein Mitarbeiter Ihnen schuldet, steht im Soll.
:::

## Bankkonten

Tragen Sie in das Feld `Cleared balance` den Saldo ein, den der Kontoauszug am Ende des Tages vor Ihrem Startdatum zeigt.

Wenn Schecks, die Sie ausgestellt hatten, oder Einzahlungen, die Sie vorgenommen hatten, noch nicht auf dem Kontoauszug standen, erfassen Sie jeden als gewöhnlichen Zahlungsausgang oder Zahlungseingang mit dem Datum der Ausstellung und lassen Sie ihn ausstehend. Siehe [Bankabstimmung](/banking/reconciliation/).

Sehen Sie zur Kontrolle auf die Registerkarte `Bank and Cash Accounts`. Der Wert unter `Cleared balance` sollte dem Kontoauszug entsprechen und der Wert unter `Actual balance` dem Saldo in Ihren alten Büchern; die Werte unter `Pending deposits` und `Pending withdrawals` erklären den Unterschied.

## Kunden und Lieferanten

Einen einzelnen „Eröffnungssaldo“ für einen Kunden gibt es nicht. Manager muss wissen, welche Rechnungen unbezahlt sind, damit Zahlungen zugeordnet werden können und Kontoauszüge und Fälligkeitsberichte stimmen.

1. Legen Sie jede Rechnung, die zum Start unbezahlt war, auf der Registerkarte `Sales Invoices` an, mit ihrem **ursprünglichen** Rechnungsdatum, Fälligkeitsdatum und ihrer Beleg-Nummer.
2. Wenn eine Rechnung teilweise bezahlt war, gehen Sie zu `Settings` → `Starting Balances` → `Sales Invoices`, klicken Sie auf `New Starting Balance`, wählen Sie die Rechnung und tragen Sie den bereits erhaltenen Betrag in das Feld `Partial payment` ein.

Verfahren Sie bei Lieferanten ebenso mit `Purchase Invoices`.

Ein Kunde, der Ihnen im Voraus bezahlt hatte oder dem Sie eine Erstattung schuldeten, wird als Gutschriftsanzeige erfasst.

::: warning Alte Rechnungen und der Gewinn dieses Jahres
Eine Rechnung mit einem Datum vor Ihrem Startdatum weist ihren Ertrag zu diesem früheren Datum aus. Wenn Ihre Registerkarte `Summary` den gesamten Zeitraum zeigt, ist dieser Ertrag in der Gewinnzahl enthalten. Stellen Sie den Zeitraum der Übersicht auf Ihr laufendes Geschäftsjahr ein, um ihn auszuschließen: Klicken Sie auf der Registerkarte `Summary` auf `Edit`, setzen Sie das Häkchen bei `Show balances for specified period` und legen Sie die Daten fest. Siehe [Die Registerkarte Übersicht](/reports/summary/).
:::

## Warenlager

Für jeden Artikel, unter `Settings` → `Starting Balances` → `Inventory Items`:

1. Wählen Sie im Feld `Inventory Item` den Artikel.
2. Setzen Sie das Häkchen bei `Qty on hand` und tragen Sie die Menge an jedem Lagerort ein.
3. Wenn Sie Ware gekauft hatten, die noch nicht eingetroffen war, setzen Sie das Häkchen bei `Qty to receive` und tragen Sie die Mengen je Lieferant ein. Wenn Sie Ware verkauft hatten, die Sie noch nicht übergeben hatten, setzen Sie das Häkchen bei `Qty to deliver` und tragen Sie die Mengen je Kunde ein.
4. Tragen Sie in das Feld `Average cost` die Kosten je Einheit ein. Manager zeigt die Werte für `Qty owned` und `Total cost` an.

Fügen Sie dann Stückkosten für den Artikel hinzu, damit Ihre ersten Verkäufe einen Wareneinsatz erhalten: siehe [Bewertung des Lagerbestands](/inventory/costing/).

::: warning Auch alte Rechnungen bewegen den Bestand
Eine unbezahlte Rechnung, die Sie mit ihrem ursprünglichen Datum erfassen, zählt ihre Lagerartikel trotzdem mit. Eine alte Ausgangsrechnung nimmt ihre Einheiten aus dem Bestand, und eine alte Eingangsrechnung legt ihre Einheiten in den Bestand, zusätzlich zum Anfangsbestand. Die Anfangsmenge eines Artikels ist also die Menge **vor** diesen Rechnungen:

- Zählen Sie die Einheiten auf alten unbezahlten Ausgangsrechnungen zu dem hinzu, was Sie gezählt haben, und
- lassen Sie die Einheiten auf alten unbezahlten Eingangsrechnungen weg.

Wenn die Ware bereits übergeben oder eingegangen war, setzen Sie auf der alten Rechnung das Häkchen bei `Also acts as delivery note` oder `Also acts as goods receipt`. Prüfen Sie dann, ob der Wert unter `Qty on hand` auf der Registerkarte `Inventory Items` dem entspricht, was zu Ihrem Startdatum wirklich im Regal lag.
:::

## Sachanlagen

Legen Sie zuerst jede Anlage auf der Registerkarte `Fixed Assets` an. Tragen Sie dann unter `Starting Balances` → `Fixed Assets` ihren ursprünglichen Wert im Feld `Acquisition cost` und im Feld `Accumulated depreciation` die Abschreibung bis zum Startdatum ein. Die Differenz ist ihr Buchwert.

## Alles Übrige in der Bilanz

Darlehen, Steuerschulden, abgegrenzte Aufwendungen, Vorauszahlungen: Legen Sie das Konto im Kontenplan an und erfassen Sie dann seinen Saldo unter `Balance Sheet Accounts`.

Beim Konto `Tax payable` ist es am einfachsten, das, was Sie der Finanzbehörde zum Start schuldeten, als Haben-Betrag auf diesem Konto zu erfassen.

## Wie es aufgeht

Jeder Anfangsbestand bucht seine Gegenseite automatisch auf das Konto `Retained earnings`. Sie erfassen nie einen Ausgleichsbetrag, und nichts ist „nicht ausgeglichen“, während Sie mitten in der Arbeit sind.

Wenn Sie alles erfasst haben, entspricht das Konto `Retained earnings` dem Vermögen abzüglich der Verbindlichkeiten abzüglich des Kapitals der Inhaber zum Start, und genau so soll es sein.

## Prüfen Sie Ihre Arbeit

1. Öffnen Sie `Reports` → `Balance Sheet` und erstellen Sie einen Bericht mit dem Datum des Tages vor Ihrem Startdatum.
2. Vergleichen Sie ihn Zeile für Zeile mit der Schlussbilanz aus Ihrem alten System.
3. Vergleichen Sie die Summe des Kontos `Accounts receivable` mit Ihrer alten Liste unbezahlter Kundenrechnungen und die des Kontos `Accounts payable` mit den unbezahlten Lieferantenrechnungen.

Wenn das Konto `Retained earnings` vom alten System abweicht, fehlt etwas oder ist auf der falschen Seite erfasst, oder die alte Bilanz ging nicht auf. Suchen Sie die Ursache und berichtigen Sie den betreffenden Anfangsbestand. Buchen Sie keine Korrektur auf `Retained earnings`, um die Zahlen zur Übereinstimmung zu zwingen: Das verdeckt den Fehler und lässt ein anderes Konto falsch zurück.

## Wenn Ihr altes System eine Saldenbilanz exportieren kann

Verwenden Sie sie als Prüfliste. Jede Bilanzzeile darin muss über einen der obigen Abschnitte in Manager ankommen. Die Erfolgszeilen einer Saldenbilanz zum Jahresende stecken bereits in den Gewinnrücklagen und werden nicht erfasst.

Wenn Sie mitten im Jahr beginnen und die bisherigen Erträge und Aufwendungen dieses Jahres in Manager haben möchten, erfassen Sie entweder die Geschäftsfälle seit Jahresbeginn oder eine einzige Buchung mit dem Datum des Tages vor Ihrem Startdatum, die die aufgelaufenen Jahressummen jedes Ertrags- und Aufwandskontos enthält und gegen das Konto `Retained earnings` ausgeglichen ist.
