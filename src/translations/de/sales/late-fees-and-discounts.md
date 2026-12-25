---
title: "Zuschläge bei Zahlungsverzug und Skonto"
description: "Berechnen Sie Kunden, die zu spät zahlen, einen Zuschlag, und belohnen Sie die, die früh zahlen."
sourceHash: "6f0ed76f5a3a"
---
## Zuschläge bei Zahlungsverzug

Ein Zuschlag bei Zahlungsverzug ist ein zusätzlicher Betrag auf eine überfällige Rechnung. In Manager ist er ein eigener kleiner Beleg, der erhöht, was der Kunde auf diese Rechnung schuldet.

### Einrichten

1. Schalten Sie die Registerkarte `Late Payment Fees` über `Customize` ein.
2. Haken Sie auf jeder Rechnung, für die Zuschläge anfallen sollen, `Late payment fees` an und tragen Sie den monatlichen Prozentsatz ein. Soll das für jede neue Rechnung gelten, legen Sie es unter `Form Defaults` für Ausgangsrechnungen fest.

### Die Zuschläge berechnen

Manager fügt Zuschläge nicht stillschweigend hinzu. Es ermittelt, welche fällig sind, und fragt Sie.

1. Öffnen Sie die Registerkarte `Late Payment Fees`. Sind Zuschläge fällig, zeigt Manager einen Hinweis mit der Anzahl der ausstehenden an.
2. Öffnen Sie die Liste der ausstehenden Zuschläge. Jede Zeile ist eine überfällige Rechnung mit dem Zuschlag, den Manager errechnet hat.
3. Haken Sie die an, die Sie berechnen möchten, und klicken Sie auf `New Late Payment Fee`.

So wird der Zuschlag errechnet:

- Der erste Zuschlag wird am Tag nach dem Fälligkeitsdatum der Rechnung fällig.
- Jeder weitere Zuschlag wird einen Monat nach dem vorherigen fällig.
- Der Betrag ist der zu diesem Zeitpunkt fällige Betrag der Rechnung, multipliziert mit dem monatlichen Prozentsatz.

::: example Zuschläge wirken wie Zinseszins
Eine Rechnung über 100.00 sieht 1.5 % pro Monat vor. Am Tag nach der Fälligkeit schlägt Manager einen Zuschlag von 1.50 vor, und der fällige Betrag steigt auf 101.50. Einen Monat später ist sie immer noch unbezahlt, also beträgt der nächste Zuschlag 1.5 % von 101.50, das sind 1.52. Jeder Zuschlag wird auf den geschuldeten Betrag einschließlich früherer Zuschläge berechnet.
:::

Wissenswerte Einzelheiten:

- **Immer nur ein Zuschlag je Rechnung.** Ist eine Rechnung mehrere Monate im Rückstand, zeigt die Liste der ausstehenden Zuschläge nur ihren nächsten Zuschlag. Erstellen Sie ihn, dann zeigt die Liste den folgenden. Wiederholen Sie das, bis nichts mehr aussteht. Das ist nötig, weil jeder Zuschlag vom vorherigen abhängt.
- **Kurze Monate.** „Einen Monat später“ richtet sich nach dem Kalender. Auf einen Zuschlag vom 31. Oktober folgt der 30. November, dann der 30. Dezember.
- **Die Frist läuft ab dem jüngsten Zuschlag auf der Rechnung**, auch wenn Sie ihn von Hand erfasst haben. Ein manueller Zuschlag mit heutigem Datum verschiebt den nächsten automatischen auf einen Monat ab heute.
- **Für eine bezahlte Rechnung fällt nichts mehr an.** Die Zuschläge enden, sobald der fällige Betrag null erreicht.
- Eine Rechnung, die als `Closed invoice` gekennzeichnet ist, erzeugt keine Zuschläge mehr.

::: tip Sich auf weniger einigen
Wenn Sie einen geringeren Zuschlag vereinbaren, damit eine alte Rechnung bezahlt wird, löschen Sie auf der Registerkarte `Late Payment Fees` die bereits berechneten Zuschläge, erfassen Sie den vereinbarten Betrag von Hand als einen einzigen Zuschlag und entfernen Sie auf der Rechnung das Häkchen bei `Late payment fees`, damit keine weiteren vorgeschlagen werden.
:::

Sie können einen Zuschlag auch von Hand erfassen: `New Late Payment Fee`, dann `Date`, `Customer`, `Sales Invoice` und `Amount`.

### Was er bewirkt

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen (der Kunde, auf dieser Rechnung) | 15.00 | |
| Zuschläge bei Zahlungsverzug (Ertrag) | | 15.00 |

Der fällige Betrag der Rechnung steigt um den Zuschlag. Das Ertragskonto `Late payment fees` fügt Manager Ihrem Kontenplan hinzu. Unter `Settings` → `Chart of Accounts` können Sie es umbenennen oder in eine andere Gruppe verschieben.

## Skonto

Skonto ist ein Angebot: Wer innerhalb einer bestimmten Zahl von Tagen zahlt, zahlt weniger.

### Skonto anbieten

Haken Sie auf der Rechnung `Early payment discount` an. Geben Sie das Skonto als Prozentsatz oder als Betrag ein und die Zahl der Tage unter `If paid within`.

Das Angebot wird auf die Rechnung gedruckt. In Ihren Konten ändert sich noch nichts, weil Sie nicht wissen, ob der Kunde es in Anspruch nimmt.

Die Tage zählen ab dem Ausstellungsdatum der Rechnung. Ein Prozentsatz wird vom Gesamtbetrag der Rechnung einschließlich Steuer berechnet.

Das ist nicht dasselbe wie die Spalte `Discount` in den Positionen. Ein Rabatt in der Position senkt den Preis für jeden, und zwar sofort. Skonto ist an eine Bedingung geknüpft und gilt für die gesamte Rechnung.

### Wenn der Kunde es in Anspruch nimmt

Der Kunde zahlt den verminderten Betrag rechtzeitig. Erfassen Sie den Zahlungseingang über das, was Sie tatsächlich erhalten haben.

Auf der Rechnung bleibt nun ein kleiner Betrag offen: das Skonto. Manager erkennt, dass die Rechnung innerhalb der Skontofrist bezahlt wurde, und führt sie auf der Registerkarte `Credit Notes` als ausstehendes Skonto auf. Öffnen Sie die Liste der ausstehenden Skonti, haken Sie die Rechnung an und klicken Sie auf `New Credit Note`. Die Gutschriftsanzeige gleicht den Restbetrag aus und verringert Ihre Erträge um das Skonto.

Damit der Anspruch besteht, muss der Kunde bis zum Ablauf der Frist alles außer dem Skonto bezahlt haben. Eine kleinere Teilzahlung reicht dafür nicht.

::: example
Eine Rechnung über 300.00 zuzüglich 10 % Steuer beläuft sich auf 330.00 und bietet 5 % bei Zahlung innerhalb von 10 Tagen. Das Skonto beträgt 16.50.

Der Kunde zahlt am 8. Tag 313.50. Sie erfassen einen Zahlungseingang von 313.50 auf die Rechnung, sodass 16.50 offen bleiben. Manager führt die Rechnung als ausstehendes Skonto auf. `New Credit Note` erzeugt Folgendes:

| Konto | Soll | Haben |
|---|--:|--:|
| Verkäufe | 15.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 1.50 | |
| Forderungen (der Kunde, auf dieser Rechnung) | | 16.50 |

Die Rechnung hat jetzt den Status `Paid in full`.
:::

Die Gutschriftsanzeige trägt das Datum des Tages, an dem Sie sie erstellen. Sie verwendet dieselben Konten und Steuersätze wie die Rechnungspositionen und verteilt das Skonto anteilig auf sie, sodass sowohl die Erträge als auch die Steuer sinken.

::: warning Steuer auf das Skonto
An den meisten Orten mindert Skonto den steuerpflichtigen Preis, und genau das bewirkt die Gutschriftsanzeige. An manchen bleibt die Steuer auf den vollen Preis geschuldet. Wenn das für Sie gilt, bearbeiten Sie die Gutschriftsanzeige und entfernen Sie den Steuersatz aus ihren Positionen, damit das gesamte Skonto die Erträge mindert. Fragen Sie Ihren Steuerberater, welche Regel gilt.
:::

### Wenn der Kunde zu spät zahlt

Dann schuldet er den vollen Betrag. Hat er trotzdem nur den verminderten Betrag gezahlt, bleibt die Rechnung teilweise unbezahlt. Fordern Sie die Differenz ein oder stellen Sie von Hand eine Gutschriftsanzeige darüber aus.
