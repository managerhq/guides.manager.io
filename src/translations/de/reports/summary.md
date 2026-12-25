---
title: "Der Tab „Übersicht“"
description: "Wie Sie den ersten Bildschirm jeder Firma lesen, den angezeigten Zeitraum festlegen und damit Probleme aufspüren."
sourceHash: "8e867a6b164a"
---
`Summary` ist der erste Tab jeder Firma. Er zeigt Ihre beiden wichtigsten Geschäftsberichte nebeneinander, immer auf dem aktuellen Stand:

| Links: `Balance Sheet` | Rechts: `Profit and Loss Statement` |
|---|---|
| Was die Firma hat und schuldet | Was sie eingenommen und ausgegeben hat |
| `Assets`, `Liabilities`, `Equity` | Erträge, Aufwendungen, `Net profit (loss)` |
| Ein Stand zu einem Stichtag | Eine Summe über einen Zeitraum |

Die Konten und ihre Reihenfolge stammen aus Ihrem [Kontenplan](/accountants/chart-of-accounts/).

## So lesen Sie die Übersicht

Beginnen Sie mit fünf Zahlen.

| Sehen Sie auf | Das sagt Ihnen |
|---|---|
| `Net profit (loss)` | Ob die Firma im Zeitraum Geld verdient oder verloren hat |
| `Cash & cash equivalents` | Wie viel Geld Sie haben |
| `Accounts receivable` | Wie viel Kunden Ihnen schulden |
| `Accounts payable` | Wie viel Sie Lieferanten schulden |
| Summe `Equity` | Was für die Eigentümer übrig bliebe, wenn alles zum Buchwert verkauft und jede Schuld zum Buchwert beglichen würde |

Zwei Prüfungen, ob die Bücher in Ordnung sind:

- Vermögen = Verbindlichkeiten + Eigenkapital. Das gilt in Manager immer.
- Es gibt keine Zeile `Suspense`. Gibt es sie doch, ist etwas unvollständig: siehe [Das Interimskonto](/accountants/suspense/).

Wenn Ihnen die Begriffe neu sind, lesen Sie [Buchhaltung in zehn Minuten](/concepts/the-big-picture/).

## Jede Zahl ist ein Link

Klicken Sie auf einen beliebigen Saldo, um zu sehen, woraus er sich zusammensetzt.

- `Accounts receivable` → die Liste der Kunden mit Salden → die Rechnungen und Zahlungen eines Kunden → der Beleg.
- Ein Aufwandskonto → jeder darauf gebuchte Geschäftsfall.
- `Retained earnings` → die Ertrags- und Aufwandsbuchungen dahinter.

Die Schaltfläche `Transactions` listet jede Buchung der Firma auf.

## Den Zeitraum festlegen

Eine neue Firma zeigt alles, was je erfasst wurde. Im ersten Jahr ist das in Ordnung. Danach würde die Seite der Gewinn- und Verlustrechnung alle Jahre zusammengezählt zeigen, deshalb legen Sie einen Zeitraum fest.

1. Klicken Sie im Tab `Summary` neben dem Titel auf `Edit`.
2. Aktivieren Sie `Show balances for specified period`.
3. Füllen Sie `From` aus: der erste Tag Ihres laufenden Geschäftsjahres.
4. Lassen Sie `To` auf dem heutigen Tag oder wählen Sie ein Datum. Mit dem heutigen Tag ist der Bildschirm immer aktuell, und Geschäftsfälle mit einem Datum in der Zukunft bleiben außen vor, bis ihr Tag gekommen ist.
5. Klicken Sie auf `Update`.

Die Bilanz wird dann zum Datum im Feld `To` gezeigt, und die Gewinn- und Verlustrechnung umfasst den Zeitraum von `From` bis `To`.

Kommen Sie zu Beginn jedes Geschäftsjahres zurück und setzen Sie das Datum im Feld `From` weiter. Mehr gehört in Manager nicht dazu, ein neues Jahr zu beginnen: siehe [Jahresabschluss](/accountants/year-end/).

::: tip Von einem anderen System umgestiegen?
Wenn Sie alte unbezahlte Rechnungen mit einem Datum vor Ihrem Startdatum erfasst haben, legen Sie den Zeitraum sofort fest. Sonst sind die Erträge aus diesen alten Rechnungen im angezeigten Gewinn enthalten.
:::

## Weitere Optionen im Bearbeitungsformular

| Option | Funktion |
|---|---|
| `Show balances on cash basis` | Lässt unbezahlte Rechnungen weg, sodass Erträge und Aufwendungen bei Zahlung zählen. Nur für die Anzeige. Siehe [Gewinn ist nicht Geld](/concepts/profit-vs-cash/) |
| `Show account codes` | Zeigt die Nummer jedes Kontos neben seinem Namen |
| `Exclude zero balances` | Blendet Konten aus, die nichts enthalten |
| `Groups to collapse` | Zeigt die gewählten Gruppen jeweils als eine Zeile, für einen kürzeren Bildschirm |

## Gewinnrücklagen und Reingewinn

`Retained earnings` auf der linken Seite enthält bereits den rechts gezeigten Wert `Net profit (loss)`. Der Gewinn gehört den Eigentümern, er ist also von dem Moment an Teil des Eigenkapitals, in dem er erwirtschaftet wird. In Manager gibt es keinen Schritt, der ihn zum Jahresende „überträgt“.

## Die Übersicht ist kein Bericht zum Versenden

Sie ist ein Arbeitsbildschirm. Für einen Bericht, den Sie drucken, per E-Mail versenden oder einer Bank geben, verwenden Sie den Tab `Reports`: siehe [Geschäftsberichte](/reports/financial-statements/).

## Zahlen verbergen

Zwei kleine Symbole oben im Arbeitsbereich helfen, wenn Ihnen jemand über die Schulter schaut oder Sie Ihren Bildschirm teilen: Eines klappt die Tab-Liste ein, das andere verbirgt die Finanzzahlen.
