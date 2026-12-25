---
title: "Verrechenbare Zeit und verrechenbare Auslagen"
navTitle: "Verrechenbare Zeit und Auslagen"
description: "Erfassen Sie geleistete Stunden und für einen Kunden bezahlte Kosten laufend und stellen Sie sie später in einem Schritt in Rechnung."
sourceHash: "ae06c467bf8b"
---
Wenn Sie nach Stunden abrechnen oder Kosten für einen Kunden auslegen und sie weiterberechnen, brauchen Sie einen Ort, an dem sich diese Beträge sammeln, bis Sie die Rechnung stellen. Manager hat für beides einen.

## Verrechenbare Zeit

### Einrichten

Schalten Sie `Billable Time` über `Customize` ein. Wenn für einen Kunden ein üblicher Stundensatz gilt, tragen Sie ihn beim Kunden unter `Autofill` → `Billable Time` → `Hourly rate` ein.

### Zeit erfassen

Öffnen Sie `Billable Time` und klicken Sie auf `New Billable Time`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Der Tag, an dem die Arbeit geleistet wurde |
| `Customer` | Für wen sie geleistet wurde |
| `Description` | Was getan wurde. Daraus wird der Text der Rechnungsposition |
| `Hourly rate` | Wird vom Kunden übernommen |
| `Hours`, `Minutes` | Aufgewendete Zeit |
| `Status` | Beginnt mit `Uninvoiced`. Lassen Sie ihn unverändert: Die Rechnungsstellung ändert ihn für Sie |

Verrechenbare Zeit ist eine Aufzeichnung von Arbeit, die berechnet werden soll. Sie ist keine Stempeluhr: Sie kennt keine Anfangs- und Endzeiten und fließt nicht in Entgeltabrechnungen ein.

Um festzuhalten, wer die Arbeit geleistet hat oder um welche Art von Arbeit es sich handelte, fügen Sie der verrechenbaren Zeit [benutzerdefinierte Felder](/customize/custom-fields/) hinzu, zum Beispiel den Namen eines Mitarbeiters oder eine Liste von Leistungsarten. Sie können auf der Registerkarte als Spalten erscheinen, nach denen Sie suchen und sortieren können.

### In Rechnung stellen

1. Öffnen Sie die Registerkarte `Customers`. Die Spalte `Uninvoiced` zeigt für jeden Kunden den Wert der noch nicht berechneten Zeit.
2. Klicken Sie auf den Betrag. Manager listet die Einträge auf.
3. Haken Sie die an, die Sie berechnen möchten, und klicken Sie auf `New Sales Invoice`.

Manager erstellt eine Rechnung mit einer Position je Eintrag und setzt diese Einträge auf `Invoiced`. Jeder Eintrag zeigt nun die Rechnung, auf der er steht.

Die Rechnung ist eine gewöhnliche Rechnung. Mit `Edit` können Sie weitere Positionen hinzufügen, einen Preis ändern oder einen Rabatt gewähren, bevor Sie sie verschicken. Gehen Sie von der Liste `Uninvoiced` aus und fügen Sie die übrigen Positionen danach hinzu: Auf einer Rechnung gibt es keine Schaltfläche, um Zeit hereinzuholen.

### Weniger berechnen, als Sie erfasst haben

| Wann | So gehen Sie vor |
|---|---|
| Vor der Rechnungsstellung, Sie werden die Zeit nie berechnen | Bearbeiten Sie den Eintrag und setzen Sie `Status` auf `Written-off` |
| Vor der Rechnungsstellung, Sie werden einen Teil davon berechnen | Bearbeiten Sie den Eintrag und verringern Sie die Zeit oder den Satz |
| Bei der Rechnungsstellung | Bearbeiten Sie die neue Rechnung und senken Sie den Preis oder tragen Sie in der Position unter `Discount` einen Rabatt ein |
| Nach der Rechnungsstellung | Eine [Gutschriftsanzeige](/sales/credit-notes/) mit einer Position auf `Billable time - invoiced`, bei der die Rechnung ausgewählt ist. Wenn der Kunde schlicht nicht zahlen kann, buchen Sie die Forderung stattdessen aus: siehe [Buchungen](/accountants/journal-entries/) |

### Status

| Status | Bedeutung |
|---|---|
| `Uninvoiced` | Erfasst und noch zu berechnen |
| `Invoiced` | Steht auf einer Ausgangsrechnung |
| `Written-off` | Wird nicht berechnet. Bearbeiten Sie den Eintrag, setzen Sie den Status und das Datum, an dem Sie darauf verzichtet haben |

### Was sie in Ihren Konten bewirkt

::: accountant
Verrechenbare Zeit wird als Ertrag erfasst, wenn die Arbeit geleistet wird, nicht erst bei der Rechnungsstellung.

Wenn ein Eintrag über 300 erfasst wird:

| Konto | Soll | Haben |
|---|--:|--:|
| Verrechenbare Zeit (Vermögen) | 300.00 | |
| Verrechenbare Zeit - Kontenbewegung (Ertrag) | | 300.00 |

Wenn er in Rechnung gestellt wird, wird diese Buchung zum Rechnungsdatum storniert, und die Rechnungsposition wird im Haben von `Billable time - invoiced` gebucht:

| Konto | Soll | Haben |
|---|--:|--:|
| Forderungen | 300.00 | |
| Verrechenbare Zeit - fakturiert (Ertrag) | | 300.00 |
| Verrechenbare Zeit - Kontenbewegung (Ertrag) | 300.00 | |
| Verrechenbare Zeit (Vermögen) | | 300.00 |

Über beide Schritte beträgt der Ertrag per saldo 300, erfasst zu dem Zeitpunkt, an dem die Arbeit geleistet wurde. `Billable time` in der Bilanz ist Ihre noch nicht abgerechnete unfertige Leistung. Eine Abschreibung storniert die erste Buchung zum Datum der Abschreibung.

Wenn Sie den Preis auf der Rechnung ändern, ändert sich nur die Zeile `Billable time - invoiced`. Die Stornierung lautet immer auf die erfassten 300. Berechnen Sie die Zeit mit 250, beträgt der Ertrag am Ende 250: die zuvor erfassten 300, abzüglich 300 storniert, zuzüglich 250 berechnet.
:::

In einfachen Worten: Nicht berechnete Zeit erscheint auf Ihrer Registerkarte `Summary` als Vermögenswert und zählt bereits als Ertrag.

`Reports` → `Billable Time Summary` liefert Summen je Kunde.

## Verrechenbare Auslagen

Eine verrechenbare Auslage sind Kosten, die Sie für einen Kunden bezahlen und ihm weiterberechnen werden: ein Kurier, eine Anmeldegebühr, Material für seinen Auftrag.

### Einrichten

Gehen Sie zu `Settings` → `Billable Expenses` und haken Sie `Enabled` an. Manager fügt das Konto `Billable expenses` hinzu.

### Eine Auslage erfassen

Wenn Sie den Zahlungsausgang, die Eingangsrechnung oder die Spesenabrechnung für die Kosten erfassen, wählen Sie in der Position `Billable expenses` als Konto und anschließend unter `Customer` den Kunden.

Die Kosten sind zu diesem Zeitpunkt kein Aufwand von Ihnen. Sie stehen in der Bilanz als etwas, das Sie zurückerhalten werden.

Dasselbe können Sie in der Zeile einer Buchung tun. Auch eine [Belastungsanzeige](/purchases/debit-notes/) des Lieferanten für Kosten, die Sie verrechenbar gemacht hatten, geht auf `Billable expenses` und denselben Kunden. Sie erscheint als negativer Betrag, der weiterzugeben ist.

::: note Steuer auf die Kosten
- **Steuer, die Sie zurückfordern können** (Umsatzsteuer oder GST auf Ihre Einkäufe): Verwenden Sie den Steuersatz in der Einkaufsposition wie gewohnt. Die Steuer geht auf Ihr Steuerkonto, und nur die Nettokosten werden verrechenbar.
- **Steuer, die Sie nicht zurückfordern können**: Verwenden Sie keinen Steuersatz und tragen Sie den vollen Preis ein. Die Steuer ist Teil der Kosten, die Sie weitergeben.
:::

### In Rechnung stellen

Die Auslage erscheint in derselben Spalte `Uninvoiced` auf der Registerkarte `Customers`, zusammen mit der verrechenbaren Zeit. Klicken Sie auf den Betrag, haken Sie die Auslagen an und klicken Sie auf `New Sales Invoice`.

::: accountant
Bei der Rechnungsstellung wird die Rechnungsposition im Haben von `Billable expenses - invoiced` (Ertrag) gebucht, und die ursprünglichen Kosten werden vom Vermögenskonto `Billable expenses` auf `Billable expenses - cost` (Aufwand) umgebucht. Die Gewinn- und Verlustrechnung zeigt die Weiterberechnung und ihre Kosten dann in getrennten Zeilen.
:::

Enthält die Liste einen negativen Betrag aus einer Belastungsanzeige, haken Sie ihn zusammen mit den Kosten an, auf die er sich bezieht. Sonst berechnen Sie dem Kunden die vollen Kosten und behalten die Gutschrift des Lieferanten.

### Aufschlag und Abschlag

Die Rechnungsposition beginnt mit den Kosten. Ändern Sie den Preis auf der Rechnung, wenn Sie eine Marge aufschlagen oder einen Teil der Kosten selbst tragen wollen. Nur der Betrag, der auf `Billable expenses - invoiced` geht, ändert sich. Der Betrag, der auf `Billable expenses - cost` umgebucht wird, ist immer das, was Sie bezahlt haben. Die Differenz zwischen den beiden Konten ist also Ihr Gewinn oder Verlust aus Weiterberechnungen.

::: example
Sie haben 350 für Material für einen Kunden bezahlt und berechnen es ihm mit 400. `Billable expenses - invoiced` zeigt 400, `Billable expenses - cost` zeigt 350, und der Gewinn beträgt 50.
:::

### Kosten, die Sie nicht zurückerhalten

| Wann | So gehen Sie vor |
|---|---|
| Vor der Rechnungsstellung | Bearbeiten Sie den Zahlungsausgang oder die Eingangsrechnung und ändern Sie das Konto in der Position von `Billable expenses` in ein gewöhnliches Aufwandskonto. Die Kosten werden zu Ihrem eigenen Aufwand |
| Bei der Rechnungsstellung | Senken Sie den Preis oder tragen Sie in der Rechnungsposition unter `Discount` einen Rabatt ein. Mit einem Rabatt von 100 % verschenken Sie die Kosten |
| Nach der Rechnungsstellung | Eine [Gutschriftsanzeige](/sales/credit-notes/) mit einer Position auf `Billable expenses - invoiced`. Das verringert, was der Kunde schuldet, und lässt die Kosten, wie sie waren. `Billable expenses` selbst können Sie auf einer Gutschriftsanzeige nicht auswählen |

### Kosten von Hand auf eine Rechnung setzen

Die Liste `Uninvoiced` ist der sichere Weg. Wenn Sie die Weiterberechnung selbst auf einer Rechnung eingeben, wählen Sie in der Position `Billable expenses - invoiced` als Konto. Teilen Sie Manager dann mit, zu welchen Kosten sie gehört:

- **Die Kosten wurden bereits erfasst.** Bearbeiten Sie den Zahlungsausgang oder die Eingangsrechnung. Ändern Sie in der Position mit `Billable expenses` das Feld `Invoice` von `Uninvoiced` auf diese Ausgangsrechnung.
- **Die Kosten kommen später.** Wählen Sie beim Erfassen `Billable expenses`, den Kunden und unter `Invoice` diese Ausgangsrechnung.

::: warning
Wenn Sie das auslassen, bleiben die Kosten in `Billable expenses` stehen, als wären sie noch zu berechnen. Ihr Vermögen und Ihr Gewinn sind beide zu hoch ausgewiesen, bis Sie die Verknüpfung herstellen.
:::
