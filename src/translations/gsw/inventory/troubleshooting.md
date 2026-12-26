---
title: "Probleme mit dem Inventar und wie Sie sie beheben"
navTitle: "Probleme mit dem Inventar"
description: "Negative Mengen, Warenaufwand von null, ein Saldo auf dem Konto «Negativ Lagerbeständler kläre» und Mengen, die nie sinken."
sourceHash: "2d39c5898243"
---
Die meisten Probleme mit dem Inventar haben eine von drei Ursachen: Dokumente, die in der falschen Reihenfolge erfasst wurden, das Kästchen «dient auch als», oder veraltete Stückkosten. Diese Seite führt die Symptome auf und die Abhilfe für jedes.

## Die «verfügbare Menge» sinkt nie (oder steigt nie)

**Symptom.** Sie verkaufen seit Monaten, und `Qty on hand` (am Lager) ist unverändert. `Qty to deliver` ist gross.

**Ursache.** Bei Ihren Debitorenrechnungen ist `Also acts as delivery note` nicht aktiviert, und Sie erfassen keine Lieferscheine. Dasselbe auf der Einkaufsseite: `Qty to receive` ist gross, weil bei den Kreditorenrechnungen `Also acts as goods receipt` nicht aktiviert ist.

**Abhilfe.**

1. Aktivieren Sie für die Zukunft das Kästchen unter `Form Defaults` in den Reitern `Sales Invoices` und `Purchase Invoices`.
2. Verwenden Sie für bestehende Rechnungen in diesen Reitern `Batch Update`, um das Kästchen bei allen auf einmal zu aktivieren. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

## Der Warenaufwand ist null, oder der Gewinn sieht zu hoch aus

**Symptom.** `Inventory - cost` ist null oder viel zu tief. `Inventory Profit Margin` zeigt eine Marge von fast 100%.

**Ursache.** Die Artikel haben keine Stückkosten, oder die Stückkosten sind veraltet.

**Abhilfe.** Führen Sie die Funktion `Inventory Cost Correction` aus: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, danach `Apply Changes`. Siehe [Bewertung des Lagerbestands](/inventory/costing/).

## «Anzahl im Besitz» oder «verfügbare Menge» ist negativ

**Symptom.** Eine Menge liegt unter null und wird rot angezeigt.

**Ursache.** Nach Ihren Aufzeichnungen haben Sie mehr verkauft oder geliefert, als Sie je eingekauft oder erhalten haben. Manager lässt das zu, weil der Verkauf in der Praxis oft vor dem Einkauf erfasst wird. Übliche Gründe:

| Grund | Abhilfe |
|---|---|
| Der Einkauf ist noch nicht erfasst | Erfassen Sie ihn |
| Der Einkauf ist auf einen Tag nach dem Verkauf datiert | Korrigieren Sie das Datum |
| Der Einkauf wurde unter einem anderen Artikel erfasst | Bearbeiten Sie den Einkauf und wählen Sie den richtigen Artikel |
| Ein Verkauf wurde doppelt erfasst | Löschen Sie das Duplikat |
| Es gab Bestand, bevor Sie mit Manager begonnen haben | Erfassen Sie einen Anfangsbestand für den Artikel |
| Die Einheiten passen nicht zusammen: in Schachteln eingekauft, einzeln verkauft | Verwenden Sie durchgehend eine Einheit, oder rechnen Sie mit einem Produktionsauftrag um |

Klicken Sie auf die Menge, um die Transaktionen in zeitlicher Reihenfolge zu sehen und zu finden, wo sie zum ersten Mal negativ wurde.

::: note Barverkäufe von Ware, die Sie noch nicht haben
Eine Quittung nimmt die Ware immer sofort aus dem Regal. Wenn Sie eine Zahlung für etwas entgegennehmen, das nicht an Lager ist, wird der Artikel negativ, und unter `Qty to deliver` erscheint nichts, was Sie daran erinnert, dass der Kunde noch wartet. Führen Sie selbst Buch darüber, was Sie noch schulden. Oder erfassen Sie den Verkauf als Debitorenrechnung ohne `Also acts as delivery note` und eine Quittung zu dieser Rechnung: Die Ware erscheint dann unter `Qty to deliver`, bis Sie sie übergeben.
:::

## Ein Saldo auf dem Konto «Negativ Lagerbeständler kläre»

**Symptom.** Ein Konto mit dem Namen `Negative inventory clearing` zeigt im Reiter `Summary` einen Saldo.

**Was das ist.** Wenn die Anzahl im Besitz eines Artikels null oder negativ ist, steht nichts im Regal, was das Konto `Inventory on hand` bewerten könnte. Ein Kostenbetrag, der noch am Artikel hängt, wird stattdessen im Konto `Negative inventory clearing` gezeigt, damit `Inventory on hand` immer nur den Wert der Ware zeigt, die Ihnen wirklich gehört.

Ein Saldo dort bedeutet: Diese Artikel haben eine Menge von null oder weniger, und ihre Kosten sind noch nicht bereinigt.

**Abhilfe.**

1. Klicken Sie auf den Saldo. Manager listet die betroffenen Artikel auf.
2. Beheben Sie die Ursache: meist ein fehlender oder verspäteter Einkauf, wie in der Tabelle oben.
3. Klicken Sie auf `Recalculate`, um die Funktion `Inventory Cost Correction` auszuführen.

Sobald der Artikel wieder Bestand hat und seine Kosten neu berechnet sind, löst sich der Saldo von selbst auf.

Wenn bei einem Artikel, den Sie nicht mehr führen, ein kleiner Betrag stehen bleibt, finden Sie auf demselben Bildschirm die Schaltfläche `New Journal Entry`. Sie bereitet eine Buchung vor, die die gewählten Saldi auf das Konto `Inventory - cost` umbucht.

## «Total Kosten» im Reiter «Inventarartikel» stimmt nicht mit der Bilanz überein

**Prüfen Sie Folgendes.**

- `Negative inventory clearing`: Beträge dort sind nicht in `Inventory on hand` enthalten.
- Eigene Kontrollkonten: Artikel, die einem anderen Kontrollkonto zugewiesen sind, stehen in einer anderen Bilanzzeile.
- Daten: Der Reiter zeigt den heutigen Stand; Ihre Bilanz ist vielleicht auf ein anderes Datum erstellt.

`Reports` → `Inventory Value Summary` stimmt für jeden Artikel Anfangswert, Bewegungen und Endwert ab.

## Die Durchschnittskosten eines Artikels sehen falsch aus

Klicken Sie beim Artikel auf die Zahl unter `Total cost` oder `Qty owned`, um jede Transaktion mit ihrem Betrag aufzulisten.

| Was Sie sehen | Bedeutung |
|---|---|
| Ein Einkauf mit Menge und ohne Betrag, oder mit Betrag und ohne Menge | Eine falsch erfasste Zeile. Bearbeiten Sie das Dokument |
| Ein Einkauf in Fremdwährung mit einem seltsamen Wert | Der Wechselkurs auf dieser Rechnung ist falsch |
| Eine Kreditorenrechnung mit Preisen inklusive Steuer und ohne Steuerkennzeichen | Die Steuer ist in die Kosten eingeflossen |
| Verkäufe, die an nahe beieinanderliegenden Daten zu sehr unterschiedlichen Stückkosten bewertet wurden | Die Stückkosten wurden von Hand erfasst, oder eine Korrektur ist überfällig. Führen Sie die Funktion `Inventory Cost Correction` aus |

## Ich habe einen alten Einkauf geändert, und beim Warenaufwand ist nichts geschehen

Die Stückkosten werden nur aktualisiert, wenn Sie die Funktion `Inventory Cost Correction` ausführen. Führen Sie sie aus.

Wenn die Periode gesperrt ist, werden die Stückkosten darin nicht geändert. Siehe [Sperrdatum](/accountants/lock-date/).

## Ich kann einen Inventarartikel nicht löschen

Er wird in mindestens einem Dokument verwendet. Manager listet die Dokumente auf. Aktivieren Sie stattdessen beim Artikel das Kästchen `Inactive`: Er verschwindet aus den Listen, und seine Historie bleibt erhalten.
