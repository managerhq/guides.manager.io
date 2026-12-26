---
title: "Verrechenbare Zeit und verrechenbarer Aufwand"
navTitle: "Verrechenbare Zeit und Aufwand"
description: "Erfassen Sie geleistete Stunden und für Kunden bezahlte Kosten laufend und stellen Sie sie später in einem Schritt in Rechnung."
sourceHash: "ae06c467bf8b"
---
Wenn Sie nach Stunden abrechnen oder Kosten für einen Kunden auslegen und ihm weiterverrechnen, brauchen Sie einen Ort, an dem sich diese Beträge sammeln, bis Sie die Rechnung stellen. Manager hat für beides einen.

## Verrechenbare Zeit

### Einrichten

Schalten Sie den Reiter `Billable Time` über die Schaltfläche `Customize` ein. Hat ein Kunde einen üblichen Stundensatz, tragen Sie ihn beim Kunden unter `Autofill` → `Billable Time` → `Hourly rate` ein.

### Zeit erfassen

Öffnen Sie den Reiter `Billable Time` und klicken Sie auf `New Billable Time`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Der Tag, an dem die Arbeit geleistet wurde |
| `Customer` | Für wen sie geleistet wurde |
| `Description` | Was gemacht wurde. Das wird der Text der Rechnungszeile |
| `Hourly rate` | Wird vom Kunden übernommen |
| `Hours`, `Minutes` | Aufgewendete Zeit |
| `Status` | Beginnt mit `Uninvoiced`. Lassen Sie ihn unverändert: Beim Fakturieren ändert Manager ihn für Sie |

Verrechenbare Zeit ist eine Aufzeichnung von Arbeit, die Sie in Rechnung stellen wollen. Sie ist keine Stempeluhr: Es gibt keine Anfangs- und Endzeiten, und sie fliesst nicht in die Lohnabrechnungen ein.

Um festzuhalten, wer die Arbeit geleistet hat oder um welche Art von Arbeit es ging, fügen Sie der verrechenbaren Zeit [benutzerdefinierte Felder](/customize/custom-fields/) hinzu, zum Beispiel den Namen einer Mitarbeiterin oder eine Liste von Leistungsarten. Sie lassen sich im Reiter als Spalten anzeigen, nach denen Sie suchen und sortieren können.

### In Rechnung stellen

1. Öffnen Sie den Reiter `Customers`. Die Spalte `Uninvoiced` zeigt für jeden Kunden den Wert der Zeit, die noch nicht fakturiert ist.
2. Klicken Sie auf den Betrag. Manager listet die Einträge auf.
3. Kreuzen Sie die Einträge an, die Sie fakturieren wollen, und klicken Sie auf `New Sales Invoice`.

Manager erstellt eine Rechnung mit einer Zeile pro Eintrag und setzt diese Einträge auf `Invoiced`. Jeder Eintrag zeigt nun die Rechnung, auf der er steht.

Die Rechnung ist eine gewöhnliche Rechnung. Mit `Edit` können Sie weitere Zeilen hinzufügen, einen Preis ändern oder einen Rabatt geben, bevor Sie sie verschicken. Beginnen Sie mit der Liste `Uninvoiced` und fügen Sie die übrigen Zeilen danach hinzu: Auf einer Rechnung gibt es keine Schaltfläche, um Zeit hereinzuholen.

### Weniger verrechnen als erfasst

| Wann | Was Sie tun |
|---|---|
| Vor der Rechnung, Sie werden die Zeit nie fakturieren | Eintrag bearbeiten und `Status` auf `Written-off` setzen |
| Vor der Rechnung, Sie werden einen Teil fakturieren | Eintrag bearbeiten und die Zeit oder den Stundensatz herabsetzen |
| Beim Fakturieren | Die neue Rechnung bearbeiten und den Preis senken oder in der Zeile einen Wert unter `Discount` eintragen |
| Nach der Rechnung | Eine [Gutschrift](/sales/credit-notes/) mit einer Zeile auf das Konto `Billable time - invoiced`, bei der die Rechnung ausgewählt ist. Kann der Kunde schlicht nicht zahlen, schreiben Sie stattdessen die Forderung ab: siehe [Journaleinträge](/accountants/journal-entries/) |

### Status

| Status | Bedeutung |
|---|---|
| `Uninvoiced` | Erfasst und noch nicht fakturiert |
| `Invoiced` | Steht auf einer Debitorenrechnung |
| `Written-off` | Wird nicht fakturiert. Eintrag bearbeiten, den Status setzen und das Datum eintragen, an dem Sie darauf verzichtet haben |

### Was in Ihrer Buchhaltung geschieht

::: accountant
Verrechenbare Zeit wird als Ertrag erfasst, wenn die Arbeit geleistet wird, nicht erst bei der Rechnungsstellung.

Wenn ein Eintrag über 300 erfasst wird:

| Konto | Soll | Haben |
|---|--:|--:|
| verrechenbare Zeit (Aktiven) | 300.00 | |
| verrechenbare Zeit - Reisekosten (Ertrag) | | 300.00 |

Das Ertragskonto heisst in Manager «verrechenbare Zeit - Reisekosten»; gemeint ist die Veränderung der verrechenbaren Zeit, nicht Reisekosten. Wird der Eintrag fakturiert, wird diese Buchung auf das Rechnungsdatum storniert, und die Rechnungszeile bucht im Haben auf `Billable time - invoiced`:

| Konto | Soll | Haben |
|---|--:|--:|
| Debitoren | 300.00 | |
| Verrechenbare Zeit - fakturiert (Ertrag) | | 300.00 |
| verrechenbare Zeit - Reisekosten (Ertrag) | 300.00 | |
| verrechenbare Zeit (Aktiven) | | 300.00 |

Über beide Schritte beträgt der Ertrag netto 300, erfasst im Zeitpunkt der Leistung. Das Konto `Billable time` in der Bilanz zeigt Ihre noch nicht fakturierten angefangenen Arbeiten. Eine Abschreibung storniert die erste Buchung auf das Datum der Abschreibung.

Wenn Sie den Preis auf der Rechnung ändern, ändert sich nur die Zeile auf `Billable time - invoiced`. Storniert werden immer die erfassten 300. Fakturieren Sie die Zeit zu 250, beträgt der Ertrag am Ende 250: die früher erfassten 300, minus 300 storniert, plus 250 fakturiert.
:::

Einfach gesagt: Nicht fakturierte Zeit erscheint im Reiter `Summary` als Aktivum und zählt bereits zum Ertrag.

`Reports` → `Billable Time Summary` zeigt die Summen pro Kunde.

## Verrechenbarer Aufwand

Verrechenbarer Aufwand sind Kosten, die Sie für einen Kunden bezahlen und ihm weiterverrechnen: ein Kurier, eine Anmeldegebühr, Material für seinen Auftrag.

### Einrichten

Gehen Sie zu `Settings` → `Billable Expenses` und kreuzen Sie `Enabled` an. Manager fügt das Konto `Billable expenses` hinzu.

### Aufwand erfassen

Wenn Sie die Zahlung, die Kreditorenrechnung oder die Spesenabrechnung für die Kosten erfassen, wählen Sie in der Zeile als Konto `Billable expenses` und dann im Feld `Customer` den Kunden.

Die Kosten sind in diesem Moment kein Aufwand Ihres Unternehmens. Sie stehen in der Bilanz als Betrag, den Sie zurückerhalten werden.

Dasselbe geht in der Zeile eines Journaleintrags. Auch eine [Belastungsanzeige](/purchases/debit-notes/) des Lieferanten für Kosten, die Sie als verrechenbar erfasst hatten, geht auf `Billable expenses` und denselben Kunden. Sie erscheint als negativer Betrag, den Sie weitergeben.

::: note Steuer auf den Kosten
- **Steuer, die Sie zurückfordern können** (MWST oder GST auf Ihren Einkäufen): Verwenden Sie das Steuerkennzeichen in der Einkaufszeile wie gewohnt. Die Steuer geht auf Ihr Steuerkonto, und nur die Nettokosten werden verrechenbar.
- **Steuer, die Sie nicht zurückfordern können**: Verwenden Sie kein Steuerkennzeichen und tragen Sie den vollen Preis ein. Die Steuer ist Teil der Kosten, die Sie weitergeben.
:::

### In Rechnung stellen

Der Aufwand erscheint in derselben Spalte `Uninvoiced` im Reiter `Customers`, zusammen mit der verrechenbaren Zeit. Klicken Sie auf den Betrag, kreuzen Sie die Aufwandposten an und klicken Sie auf `New Sales Invoice`.

::: accountant
Bei der Rechnungsstellung bucht die Rechnungszeile im Haben auf `Billable expenses - invoiced` (Ertrag), und die ursprünglichen Kosten werden vom Aktivkonto `Billable expenses` auf `Billable expenses - cost` (Aufwand) umgebucht. Die Erfolgsrechnung zeigt dann die Weiterverrechnung und ihre Kosten in getrennten Zeilen.
:::

Enthält die Liste einen negativen Betrag aus einer Belastungsanzeige, kreuzen Sie ihn zusammen mit den Kosten an, zu denen er gehört. Sonst verrechnen Sie dem Kunden die vollen Kosten und behalten die Gutschrift des Lieferanten.

### Aufschlag und Abschlag

Die Rechnungszeile beginnt mit den Kosten. Ändern Sie den Preis auf der Rechnung, wenn Sie eine Marge aufschlagen oder einen Teil der Kosten selbst tragen wollen. Es ändert sich nur der Betrag, der auf `Billable expenses - invoiced` geht. Der auf `Billable expenses - cost` umgebuchte Betrag ist immer das, was Sie bezahlt haben. Die Differenz zwischen den beiden Konten ist also Ihr Gewinn oder Verlust aus Weiterverrechnungen.

::: example
Sie haben 350 für Material für einen Kunden bezahlt und stellen ihm 400 in Rechnung. `Billable expenses - invoiced` zeigt 400, `Billable expenses - cost` zeigt 350, und der Gewinn beträgt 50.
:::

### Kosten, die Sie nicht zurückerhalten

| Wann | Was Sie tun |
|---|---|
| Vor der Rechnung | Die Zahlung oder die Kreditorenrechnung bearbeiten und das Konto in der Zeile von `Billable expenses` auf ein gewöhnliches Aufwandkonto ändern. Die Kosten werden zu Ihrem eigenen Aufwand |
| Beim Fakturieren | Den Preis senken oder in der Rechnungszeile einen Wert unter `Discount` eintragen. Mit 100% Rabatt verschenken Sie die Kosten |
| Nach der Rechnung | Eine [Gutschrift](/sales/credit-notes/) mit einer Zeile auf `Billable expenses - invoiced`. Sie verringert, was der Kunde schuldet, und lässt die Kosten, wie sie waren. Das Konto `Billable expenses` selbst können Sie auf einer Gutschrift nicht wählen |

### Kosten von Hand auf eine Rechnung setzen

Die Liste `Uninvoiced` ist der sichere Weg. Wenn Sie die Weiterverrechnung selbst auf einer Rechnung eintippen, wählen Sie in der Zeile als Konto `Billable expenses - invoiced`. Sagen Sie Manager dann, zu welchen Kosten sie gehört:

- **Die Kosten sind bereits erfasst.** Bearbeiten Sie die Zahlung oder die Kreditorenrechnung. Ändern Sie in der Zeile mit `Billable expenses` das Feld `Invoice` von `Uninvoiced` auf diese Debitorenrechnung.
- **Die Kosten kommen später.** Wählen Sie beim Erfassen `Billable expenses`, den Kunden und im Feld `Invoice` diese Debitorenrechnung.

::: warning
Wenn Sie das auslassen, bleiben die Kosten in `Billable expenses` stehen, als wären sie noch zu fakturieren. Ihre Aktiven und Ihr Gewinn sind beide zu hoch ausgewiesen, bis Sie die Verknüpfung herstellen.
:::
