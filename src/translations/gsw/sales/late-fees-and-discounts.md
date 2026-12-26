---
title: "Mahngebühren und Skonto"
description: "Belasten Sie Kunden, die zu spät zahlen, und belohnen Sie jene, die früh zahlen."
sourceHash: "6f0ed76f5a3a"
---
## Mahngebühren

Eine Mahngebühr ist eine zusätzliche Belastung auf einer überfälligen Rechnung. In Manager ist sie ein kleines eigenes Dokument, das erhöht, was der Kunde auf dieser Rechnung schuldet.

### Einrichten

1. Schalten Sie den Reiter `Late Payment Fees` über die Schaltfläche `Customize` ein.
2. Kreuzen Sie auf jeder Rechnung, auf der Gebühren anfallen sollen, `Late payment fees` an und tragen Sie den monatlichen Prozentsatz ein. Soll das auf jeder neuen Rechnung gelten, setzen Sie es unter `Form Defaults` für Debitorenrechnungen.

### Die Gebühren belasten

Manager fügt Gebühren nicht stillschweigend hinzu. Es rechnet aus, welche fällig sind, und fragt Sie.

1. Öffnen Sie den Reiter `Late Payment Fees`. Sind Gebühren fällig, zeigt Manager einen Hinweis mit der Anzahl der ausstehenden.
2. Öffnen Sie die Liste der ausstehenden Gebühren. Jede Zeile ist eine überfällige Rechnung mit der Gebühr, die Manager berechnet hat.
3. Kreuzen Sie jene an, die Sie belasten wollen, und klicken Sie auf `New Late Payment Fee`.

So wird die Gebühr berechnet:

- Die erste Gebühr wird am Tag nach dem Fälligkeitsdatum der Rechnung fällig.
- Jede weitere Gebühr wird einen Monat nach der vorherigen fällig.
- Der Betrag ist der dann offene Betrag der Rechnung, multipliziert mit dem monatlichen Prozentsatz.

::: example Gebühren summieren sich mit Zinseszins
Eine Rechnung über 100.00 belastet 1.5% pro Monat. Am Tag nach der Fälligkeit schlägt Manager eine Gebühr von 1.50 vor, und der offene Betrag wird 101.50. Einen Monat später ist sie immer noch unbezahlt, die nächste Gebühr ist also 1.5% von 101.50, das sind 1.52. Jede Gebühr wird auf dem berechnet, was geschuldet ist, frühere Gebühren eingeschlossen.
:::

Wissenswerte Einzelheiten:

- **Pro Rechnung eine Gebühr aufs Mal.** Ist eine Rechnung mehrere Monate im Rückstand, zeigt die Liste der ausstehenden Gebühren nur ihre nächste Gebühr. Erstellen Sie diese, und die Liste zeigt die folgende. Wiederholen Sie das, bis nichts mehr aussteht. Das ist nötig, weil jede Gebühr von der vorherigen abhängt.
- **Kurze Monate.** «Einen Monat später» hält sich an den Kalender. Auf eine Gebühr mit Datum 31. Oktober folgt der 30. November, dann der 30. Dezember.
- **Die Frist läuft ab der letzten Gebühr auf der Rechnung**, auch wenn Sie diese von Hand erfasst haben. Eine manuelle Gebühr mit heutigem Datum schiebt die nächste automatische auf einen Monat ab heute.
- **Auf einer bezahlten Rechnung fällt nichts mehr an.** Die Gebühren hören auf, wenn der offene Betrag null erreicht.
- Eine Rechnung, die als `Closed invoice` markiert ist, erzeugt keine Gebühren mehr.

::: tip Sich auf weniger einigen
Wenn Sie eine kleinere Gebühr vereinbaren, damit eine alte Rechnung bezahlt wird, löschen Sie im Reiter `Late Payment Fees` die bereits belasteten Gebühren, erfassen Sie den vereinbarten Betrag von Hand als eine einzige Gebühr und entfernen Sie auf der Rechnung das Kreuz bei `Late payment fees`, damit keine weiteren vorgeschlagen werden.
:::

Sie können eine Gebühr auch von Hand erfassen: `New Late Payment Fee`, dann `Date`, `Customer`, `Sales Invoice` und `Amount`.

### Was die Gebühr bewirkt

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren (der Kunde, auf dieser Rechnung) | 15.00 | |
| Mahngebühren (Ertrag) | | 15.00 |

Der offene Betrag der Rechnung steigt um die Gebühr. Das Ertragskonto `Late payment fees` fügt Manager Ihrem Kontenplan hinzu. Unter `Settings` → `Chart of Accounts` können Sie es umbenennen oder in eine andere Gruppe verschieben.

## Skonto

Ein Skonto ist ein Angebot: Wer innert so und so vielen Tagen zahlt, zahlt weniger.

### Skonto anbieten

Kreuzen Sie auf der Rechnung `Early payment discount` an. Tragen Sie den Abzug als Prozentsatz oder als Betrag ein und die Anzahl Tage im Feld `If paid within`.

Das Angebot wird auf die Rechnung gedruckt. In Ihrer Buchhaltung ändert sich noch nichts, denn Sie wissen nicht, ob der Kunde es annimmt.

Die Tage zählen ab dem Ausstellungsdatum der Rechnung. Ein Prozentsatz wird vom Rechnungstotal berechnet, Steuer inbegriffen.

Das ist nicht dasselbe wie die Spalte `Discount` in den Zeilen. Ein Rabatt in der Zeile senkt den Preis für alle und sofort. Ein Skonto ist an eine Bedingung geknüpft und gilt für die ganze Rechnung.

### Wenn der Kunde das Skonto nutzt

Der Kunde zahlt den reduzierten Betrag rechtzeitig. Erfassen Sie die Quittung über das, was Sie tatsächlich erhalten haben.

Auf der Rechnung bleibt nun ein kleiner Betrag offen: das Skonto. Manager erkennt, dass die Rechnung innerhalb der Skontofrist bezahlt wurde, und führt sie im Reiter `Credit Notes` als ausstehendes Skonto auf. Öffnen Sie die Liste der ausstehenden Skonti, kreuzen Sie die Rechnung an und klicken Sie auf `New Credit Note`. Die Gutschrift gleicht den Restbetrag aus und verringert Ihren Ertrag um das Skonto.

Damit der Anspruch besteht, muss der Kunde bis zum Ablauf der Frist alles ausser dem Skonto bezahlt haben. Eine kleinere Teilzahlung genügt dafür nicht.

::: example
Eine Rechnung über 300.00 plus 10% Steuer ergibt ein Total von 330.00 und bietet 5% bei Zahlung innert 10 Tagen. Das Skonto beträgt 16.50.

Der Kunde zahlt am 8. Tag 313.50. Sie erfassen auf die Rechnung eine Quittung über 313.50, wodurch 16.50 offen bleiben. Manager führt die Rechnung als ausstehendes Skonto auf. `New Credit Note` erstellt Folgendes:

| Konto | Soll | Haben |
|---|--:|--:|
| Verkäufe | 15.00 | |
| Steuerschuld | 1.50 | |
| Debitoren (der Kunde, auf dieser Rechnung) | | 16.50 |

Die Rechnung steht jetzt auf `Paid in full`.
:::

Die Gutschrift trägt das Datum des Tages, an dem Sie sie erstellen. Sie verwendet dieselben Konten und Steuerkennzeichen wie die Rechnungszeilen und verteilt das Skonto anteilmässig darauf, sodass sowohl der Ertrag als auch die Steuer sinken.

::: warning Steuer auf dem Skonto
An den meisten Orten verringert ein Skonto den steuerbaren Preis, und genau das tut die Gutschrift. An manchen bleibt die Steuer auf dem vollen Preis geschuldet. Trifft das auf Sie zu, bearbeiten Sie die Gutschrift und entfernen Sie das Steuerkennzeichen aus ihren Zeilen, damit das ganze Skonto vom Ertrag abgeht. Fragen Sie Ihre Treuhänderin oder Ihren Treuhänder, welche Regel gilt.
:::

### Wenn der Kunde zu spät zahlt

Er schuldet den vollen Betrag. Hat er trotzdem den reduzierten Betrag bezahlt, bleibt die Rechnung teilweise unbezahlt. Fordern Sie die Differenz ein oder stellen Sie dafür von Hand eine Gutschrift aus.
