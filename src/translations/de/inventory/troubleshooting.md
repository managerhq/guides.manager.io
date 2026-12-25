---
title: "Probleme im Warenlager und wie Sie sie beheben"
navTitle: "Probleme im Warenlager"
description: "Negative Mengen, ein Wareneinsatz von null, ein Saldo auf dem Konto „Negative Bestandsverrechnung“ und Mengen, die nie sinken."
sourceHash: "2d39c5898243"
---
Die meisten Probleme im Warenlager haben eine von drei Ursachen: Belege, die in der falschen Reihenfolge erfasst wurden, das Kontrollkästchen „Dient gleichzeitig als …“ oder veraltete Stückkosten. Diese Seite nennt die Symptome und für jedes die Lösung.

## Der Lagerbestand sinkt nie (oder steigt nie)

**Symptom.** Sie verkaufen seit Monaten, und die Menge `Qty on hand` ist unverändert. Die Menge `Qty to deliver` ist groß.

**Ursache.** In Ihren Ausgangsrechnungen ist das Häkchen bei `Also acts as delivery note` nicht gesetzt, und Sie erfassen keine Lieferscheine. Dasselbe auf der Einkaufsseite: Die Menge `Qty to receive` ist groß, weil in den Eingangsrechnungen das Häkchen bei `Also acts as goods receipt` nicht gesetzt ist.

**Lösung.**

1. Setzen Sie für die Zukunft das Häkchen unter `Form Defaults` in den Tabs `Sales Invoices` und `Purchase Invoices`.
2. Verwenden Sie für vorhandene Rechnungen in diesen Tabs die Funktion `Batch Update`, um das Häkchen bei allen auf einmal zu setzen. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).

Siehe [Die Mengen, die Manager verfolgt](/inventory/quantities/).

## Der Wareneinsatz ist null, oder der Gewinn wirkt zu hoch

**Symptom.** Das Konto `Inventory - cost` steht auf null oder ist viel zu niedrig. Der Bericht `Inventory Profit Margin` zeigt eine Gewinnspanne nahe 100 %.

**Ursache.** Die Artikel haben keine Stückkosten, oder die Stückkosten sind veraltet.

**Lösung.** Führen Sie die Funktion `Inventory Cost Correction` aus: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, dann `Apply Changes`. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## „Im Besitz“ oder „Lagerbestand“ ist negativ

**Symptom.** Eine Menge liegt unter null und wird in Rot angezeigt.

**Ursache.** Nach Ihren Aufzeichnungen haben Sie mehr verkauft oder geliefert, als Sie je eingekauft oder erhalten haben. Manager lässt das zu, weil der Verkauf in der Praxis oft vor dem Einkauf erfasst wird. Übliche Gründe:

| Grund | Lösung |
|---|---|
| Der Einkauf wurde noch nicht erfasst | Erfassen Sie ihn |
| Der Einkauf trägt ein späteres Datum als der Verkauf | Korrigieren Sie das Datum |
| Der Einkauf wurde unter einem anderen Artikel erfasst | Bearbeiten Sie den Einkauf und wählen Sie den richtigen Artikel |
| Ein Verkauf wurde doppelt erfasst | Löschen Sie das Duplikat |
| Es gab Bestand, bevor Sie mit Manager begonnen haben | Erfassen Sie einen Anfangsbestand für den Artikel |
| Die Einheiten passen nicht zusammen: in Kartons eingekauft, einzeln verkauft | Verwenden Sie durchgehend eine Einheit, oder rechnen Sie mit einem Produktionsauftrag um |

Klicken Sie auf die Menge, um die Geschäftsfälle in zeitlicher Reihenfolge zu sehen und die Stelle zu finden, an der sie zum ersten Mal negativ wurde.

::: note Barverkäufe von Ware, die Sie noch nicht haben
Ein Zahlungseingang nimmt die Ware immer sofort aus dem Regal. Wenn Sie Geld für etwas annehmen, das nicht vorrätig ist, wird der Artikel negativ, und unter `Qty to deliver` erscheint nichts, was Sie daran erinnert, dass der Kunde noch wartet. Notieren Sie sich selbst, was Sie noch schulden. Oder erfassen Sie den Verkauf als Ausgangsrechnung ohne `Also acts as delivery note` und einen Zahlungseingang zu dieser Rechnung: Die Ware erscheint dann unter `Qty to deliver`, bis Sie sie übergeben.
:::

## Ein Saldo auf dem Konto „Negative Bestandsverrechnung“

**Symptom.** Ein Konto namens `Negative inventory clearing` weist im Tab `Summary` einen Saldo aus.

**Was das ist.** Wenn die Menge im Besitz eines Artikels null oder negativ ist, liegt nichts im Regal, was das Konto `Inventory on hand` bewerten könnte. Ein Kostenbetrag, der noch am Artikel hängt, wird stattdessen im Konto `Negative inventory clearing` ausgewiesen, damit das Konto `Inventory on hand` immer nur den Wert der Ware zeigt, die Ihnen tatsächlich gehört.

Ein Saldo dort bedeutet: Diese Artikel haben eine Menge von null oder weniger, und ihre Kosten sind noch nicht ausgeglichen.

**Lösung.**

1. Klicken Sie auf den Saldo. Manager listet die betroffenen Artikel auf.
2. Beheben Sie die Ursache: meist ein fehlender oder zu spät datierter Einkauf, wie in der Tabelle oben.
3. Klicken Sie auf `Recalculate`, um die Funktion `Inventory Cost Correction` auszuführen.

Sobald der Artikel wieder Bestand hat und seine Kosten neu berechnet sind, löst sich der Saldo von selbst auf.

Bleibt für einen Artikel, den Sie nicht mehr führen, ein kleiner Betrag stehen, finden Sie in derselben Ansicht die Schaltfläche `New Journal Entry`. Sie bereitet eine Buchung vor, die die ausgewählten Salden auf das Konto `Inventory - cost` umbucht.

## Die Gesamtkosten im Tab „Warenlager“ stimmen nicht mit der Bilanz überein

**Prüfen Sie Folgendes.**

- `Negative inventory clearing`: Beträge dort sind nicht im Konto `Inventory on hand` enthalten.
- Benutzerdefinierte Bestandskonten: Artikel, die einem anderen Bestandskonto zugeordnet sind, stehen in einer anderen Bilanzzeile.
- Datum: Der Tab zeigt den heutigen Stand; Ihre Bilanz ist vielleicht für ein anderes Datum erstellt.

`Reports` → `Inventory Value Summary` stimmt für jeden Artikel Anfangswert, Bewegungen und Endwert ab.

## Die Durchschnittskosten eines Artikels wirken falsch

Klicken Sie beim Artikel auf den Wert unter `Total cost` oder `Qty owned`, um jeden Geschäftsfall mit seinem Betrag aufzulisten.

| Was Sie sehen | Bedeutung |
|---|---|
| Ein Einkauf mit Menge, aber ohne Betrag, oder mit Betrag, aber ohne Menge | Eine falsch erfasste Zeile. Bearbeiten Sie den Beleg |
| Ein Einkauf in Fremdwährung mit einem merkwürdigen Wert | Der Wechselkurs in dieser Rechnung ist falsch |
| Eine Eingangsrechnung mit Preisen inklusive Steuer und ohne Steuersatz | Die Steuer ist in die Kosten eingeflossen |
| Verkäufe, die an nahe beieinanderliegenden Tagen mit sehr unterschiedlichen Stückkosten bewertet wurden | Die Stückkosten wurden von Hand eingegeben, oder eine Korrektur ist überfällig. Führen Sie die Funktion `Inventory Cost Correction` aus |

## Ich habe einen alten Einkauf geändert, und am Wareneinsatz hat sich nichts getan

Die Stückkosten werden nur aktualisiert, wenn Sie die Funktion `Inventory Cost Correction` ausführen. Führen Sie sie aus.

Ist der Zeitraum gesperrt, werden die Stückkosten darin nicht geändert. Siehe [Abschlussdatum](/accountants/lock-date/).

## Ich kann einen Lagerartikel nicht löschen

Er wird in mindestens einem Beleg verwendet. Manager listet die Belege auf. Setzen Sie stattdessen beim Artikel das Häkchen bei `Inactive`: Er verschwindet aus den Listen, und seine Historie bleibt erhalten.
