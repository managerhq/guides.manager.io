---
title: "Eröffnungssaldi"
description: "So übernehmen Sie ein bestehendes Unternehmen in Manager. Ein Startdatum wählen und erfassen, was Sie an diesem Tag besassen und schuldeten."
sourceHash: "54928ee58f72"
---
Ein ganz neues Unternehmen hat nichts zu übernehmen: Überspringen Sie diese Anleitung. Ein Unternehmen, das schon besteht, hat an dem Tag, an dem es mit Manager beginnt, Bankguthaben, unbezahlte Rechnungen, Warenlager, Geräte und Schulden. Das sind seine Eröffnungssaldi.

## Ein Startdatum wählen

Wählen Sie den Tag, ab dem jede Transaktion in Manager erfasst wird. Am einfachsten ist der erste Tag eines Geschäftsjahres, weil Sie die Zahlen aus der Schlussbilanz des Vorjahres übernehmen können. Der erste Tag eines beliebigen Monats geht auch.

Ihre Eröffnungssaldi sind die Saldi **am Ende des Vortages**.

Manager hat kein Feld für das Startdatum. Eröffnungssaldi werden einfach vor jede datierte Transaktion gestellt. Sie halten Ihr Startdatum ein, indem Sie keine gewöhnlichen Transaktionen mit einem früheren Datum erfassen.

## Wo Eröffnungssaldi erfasst werden

Gehen Sie zu `Settings` → `Starting Balances`. Der Bildschirm zeigt einen Abschnitt für jede Art von Konto, die einen Eröffnungssaldo haben kann. Öffnen Sie einen Abschnitt und klicken Sie auf `New Starting Balance`.

| Abschnitt | Was Sie eingeben |
|---|---|
| `Bank and Cash Accounts` | Das Konto und seinen Betrag in `Cleared balance`: den Saldo auf dem Bankauszug zu Beginn |
| `Sales Invoices` | Für eine Rechnung, die vor dem Start teilweise bezahlt wurde: die Rechnung und den Betrag in `Partial payment` |
| `Purchase Invoices` | Dasselbe, für Kreditorenrechnungen |
| `Inventory Items` | Mengen und `Average cost` für jeden Artikel |
| `Fixed Assets` | `Acquisition cost` und `Accumulated depreciation` für jedes Anlagegut |
| `Intangible Assets` | Anschaffungskosten und kumulierte Abschreibungen |
| `Investments` | Menge und `Market price` |
| `Employees` | Ob der Saldo im `Debit` oder im `Credit` steht, und den Betrag |
| `Capital Accounts` | `Debit` oder `Credit`, und den Betrag |
| `Special Accounts` | `Debit` oder `Credit`, und den Betrag |
| `Balance Sheet Accounts` | Für Konten, die Sie selbst angelegt haben: `Debit` oder `Credit`, und den Betrag |
| `Exchange Rates` | Den Kurs jeder Fremdwährung zu Beginn |

Ertrags- und Aufwandkonten haben keine Eröffnungssaldi. Sie beginnen bei null.

::: tip Soll oder Haben?
Aktiven stehen im Soll. Fremdkapital und Eigenkapital stehen im Haben. Ein Darlehen, das Sie schulden, steht also im Haben. Löhne, die Sie einem Angestellten schulden, stehen im Haben. Geld, das ein Angestellter Ihnen schuldet, steht im Soll.
:::

## Bankkonten

Geben Sie in `Cleared balance` den Saldo ein, den der Bankauszug am Ende des Tages vor Ihrem Startdatum zeigt.

Wenn Checks, die Sie ausgestellt hatten, oder Einzahlungen, die Sie gemacht hatten, noch nicht auf dem Auszug standen, erfassen Sie jede davon als gewöhnliche Zahlung oder Quittung mit dem Datum, an dem sie ausgestellt wurde, und lassen Sie sie pendent. Siehe [Bankabstimmung](/banking/reconciliation/).

Sehen Sie zur Kontrolle auf dem Reiter `Bank and Cash Accounts` nach. Der Betrag in `Cleared balance` sollte dem Bankauszug entsprechen und der Betrag in `Actual balance` dem Saldo in Ihrer alten Buchhaltung. Die Differenz besteht aus `Pending deposits` und `Pending withdrawals`.

## Kunden und Lieferanten

Einen einzelnen «Eröffnungssaldo» für einen Kunden gibt es nicht. Manager muss wissen, welche Rechnungen unbezahlt sind, damit Zahlungen zugeordnet werden können und Auszüge und Fälligkeitsberichte stimmen.

1. Legen Sie jede Rechnung, die zu Beginn unbezahlt war, auf dem Reiter `Sales Invoices` an, mit ihrem **ursprünglichen** Ausstellungsdatum, Fälligkeitsdatum und ihrer Referenz.
2. Wenn eine Rechnung teilweise bezahlt war, gehen Sie zu `Settings` → `Starting Balances` → `Sales Invoices`, klicken Sie auf `New Starting Balance`, wählen Sie die Rechnung und geben Sie in `Partial payment` den bereits erhaltenen Betrag ein.

Verfahren Sie für Lieferanten ebenso mit `Purchase Invoices`.

Ein Kunde, der Sie im Voraus bezahlt hatte oder dem Sie eine Rückerstattung schuldeten, wird als Gutschrift erfasst.

::: warning Alte Rechnungen und der Gewinn dieses Jahres
Eine Rechnung mit einem Datum vor Ihrem Startdatum trägt ihren Ertrag an diesem früheren Datum. Wenn Ihr Reiter `Summary` den gesamten Zeitraum zeigt, ist dieser Ertrag in der Gewinnzahl enthalten. Stellen Sie die Periode der Zusammenfassung auf Ihr laufendes Geschäftsjahr ein, um ihn auszuschliessen: Klicken Sie auf dem Reiter `Summary` auf `Edit`, setzen Sie das Häkchen bei `Show balances for specified period` und legen Sie die Daten fest. Siehe [Der Reiter «Zusammenfassung»](/reports/summary/).
:::

## Inventar

Für jeden Artikel, unter `Settings` → `Starting Balances` → `Inventory Items`:

1. Wählen Sie im Feld `Inventory Item` den Artikel.
2. Setzen Sie das Häkchen bei `Qty on hand` (am Lager) und geben Sie die Menge an jedem Lagerort ein.
3. Wenn Sie Ware gekauft hatten, die noch nicht eingetroffen war, setzen Sie das Häkchen bei `Qty to receive` und geben Sie sie pro Lieferant ein. Wenn Sie Ware verkauft hatten, die Sie noch nicht übergeben hatten, setzen Sie das Häkchen bei `Qty to deliver` und geben Sie sie pro Kunde ein.
4. Geben Sie in `Average cost` die Kosten pro Einheit ein. Manager zeigt die Werte für `Qty owned` und `Total cost`.

Fügen Sie dem Artikel danach Stückkosten hinzu, damit Ihre ersten Verkäufe einen Warenaufwand erhalten: siehe [Bewertung des Lagerbestands](/inventory/costing/).

::: warning Auch alte Rechnungen bewegen das Lager
Eine unbezahlte Rechnung, die Sie mit ihrem ursprünglichen Datum erfassen, zählt ihre Inventarartikel trotzdem mit. Eine alte Debitorenrechnung nimmt ihre Einheiten aus dem Lager, und eine alte Kreditorenrechnung legt ihre Einheiten ins Lager, zusätzlich zum Eröffnungssaldo. Die Anfangsmenge eines Artikels ist deshalb die Menge **vor** diesen Rechnungen:

- zählen Sie die Einheiten auf alten unbezahlten Debitorenrechnungen zu dem hinzu, was Sie gezählt haben, und
- lassen Sie die Einheiten auf alten unbezahlten Kreditorenrechnungen weg.

Wenn die Ware bereits übergeben oder empfangen worden war, setzen Sie in der alten Rechnung das Häkchen bei `Also acts as delivery note` oder `Also acts as goods receipt`. Prüfen Sie dann, ob `Qty on hand` (am Lager) auf dem Reiter `Inventory Items` dem entspricht, was an Ihrem Startdatum wirklich im Regal lag.
:::

## Anlagevermögen

Legen Sie zuerst jedes Anlagegut auf dem Reiter `Fixed Assets` an. Geben Sie dann unter `Starting Balances` → `Fixed Assets` ihren ursprünglichen Betrag in `Acquisition cost` und in `Accumulated depreciation` die Abschreibungen bis zum Startdatum ein. Die Differenz ist ihr Buchwert.

## Alles Übrige in der Bilanz

Darlehen, geschuldete Steuern, passive und aktive Rechnungsabgrenzungen: Legen Sie das Konto im Kontenplan an und geben Sie dann seinen Saldo unter `Balance Sheet Accounts` ein.

Für `Tax payable` ist es am einfachsten, das, was Sie der Steuerbehörde zu Beginn schuldeten, auf diesem Konto im Haben zu erfassen.

## Wie es aufgeht

Jeder Eröffnungssaldo bucht seine Gegenseite automatisch auf `Retained earnings`. Sie geben nie einen Ausgleichsbetrag ein, und nichts ist «nicht ausgeglichen», solange Sie mitten in der Arbeit sind.

Wenn Sie alles erfasst haben, entspricht `Retained earnings` den Aktiven abzüglich des Fremdkapitals und abzüglich des Kapitals der Inhaber zu Beginn. So soll es sein.

## Ihre Arbeit prüfen

1. Öffnen Sie `Reports` → `Balance Sheet` und erstellen Sie einen Bericht per Vortag Ihres Startdatums.
2. Vergleichen Sie ihn Zeile für Zeile mit der Schlussbilanz aus Ihrem alten System.
3. Vergleichen Sie das Total von `Accounts receivable` mit Ihrer alten Liste der unbezahlten Debitorenrechnungen und `Accounts payable` mit den unbezahlten Kreditorenrechnungen.

Wenn `Retained earnings` vom alten System abweicht, fehlt etwas oder steht auf der falschen Seite, oder die alte Bilanz ging nicht auf. Suchen Sie die Ursache und korrigieren Sie den betreffenden Eröffnungssaldo. Buchen Sie keine Korrektur auf `Retained earnings`, um die Zahlen zur Übereinstimmung zu zwingen: Das verdeckt den Fehler und lässt ein anderes Konto falsch.

## Wenn Ihr altes System eine Probebilanz exportieren kann

Verwenden Sie sie als Checkliste. Jede Bilanzzeile darauf muss über einen der obigen Abschnitte in Manager landen. Zeilen der Erfolgsrechnung in einer Probebilanz zum Jahresende sind bereits im Gewinnvortrag (in Manager das Konto «Rückstellungen») enthalten und werden nicht erfasst.

Wenn Sie mitten im Jahr beginnen und die Erträge und Aufwände dieses Jahres bis heute in Manager haben möchten, erfassen Sie entweder die Transaktionen seit Jahresbeginn, oder buchen Sie einen einzigen Journaleintrag per Vortag Ihres Startdatums mit den seit Jahresbeginn aufgelaufenen Totalen jedes Ertrags- und Aufwandkontos, ausgeglichen gegen `Retained earnings`.
