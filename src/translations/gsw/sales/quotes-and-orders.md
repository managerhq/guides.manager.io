---
title: "Offerten und Verkaufsaufträge"
navTitle: "Offerten und Aufträge"
description: "Schicken Sie eine Offerte, machen Sie daraus einen Auftrag und dann eine Rechnung. Wozu jedes Dokument dient und was sein Status bedeutet."
sourceHash: "543675053929"
---
Offerten und Aufträge kommen vor der Rechnung. Keines von beiden wirkt sich auf Ihre Buchhaltung aus: Sie halten Absichten fest, keine Verkäufe.

| Dokument | Sagt | Wirkt auf die Konten | Wirkt auf die Lagermengen |
|---|---|---|---|
| Offerte | «So viel würde es kosten» | Nein | Nein |
| Verkaufsauftrag | «Der Kunde hat dem Kauf zugestimmt» | Nein | Reserviert Lagerbestand |
| Debitorenrechnung | «Der Kunde schuldet uns» | Ja | Ja |
| Lieferschein | «Die Ware wurde übergeben» | Nein | Ja |

Verwenden Sie nur die Dokumente, die Sie brauchen. Viele Unternehmen beginnen direkt mit der Rechnung.

## Die Kette

Jedes Dokument lässt sich in seiner Ansicht mit `Copy to` in das nächste überführen. Manager kopiert den Kunden und die Zeilen und verknüpft das neue Dokument mit dem alten.

1. Erstellen Sie eine Offerte. Schicken Sie sie ab.
2. Der Kunde nimmt an: Öffnen Sie die Offerte, `Copy to` → `New Sales Order`.
3. Sie sind bereit zu fakturieren: Öffnen Sie den Auftrag, `Copy to` → `New Sales Invoice`.
4. Sie liefern: Öffnen Sie die Rechnung oder den Auftrag, `Copy to` → `New Delivery Note`.

Daten und Referenznummern werden nicht kopiert, jedes Dokument erhält also seine eigenen. Sie können auch Schritte überspringen: Eine Offerte lässt sich direkt in eine Rechnung kopieren.

## Offerten

Schalten Sie den Reiter `Sales Quotes` ein. Klicken Sie auf `New Sales Quote`.

Das Formular gleicht dem einer Rechnung, mit diesen Unterschieden:

| Feld | Bedeutung |
|---|---|
| `Valid for` … `Days` | Wie lange das Angebot gilt. Danach wird die Offerte als abgelaufen angezeigt |
| `Cancelled` | Ankreuzen, um eine Offerte zu markieren, die der Kunde abgelehnt hat oder die Sie zurückgezogen haben |
| `Hide total amount` | Für Offerten, die Stückpreise ohne Gesamttotal aufführen |

Verwendungen über ein einfaches Preisangebot hinaus:

- **Eine Offerte für jemanden, der noch kein Kunde ist.** Lassen Sie `Customer` leer und tippen Sie Name und Adresse ins Feld `Billing address`. Sie werden an der üblichen Stelle gedruckt. Wird aus der Offerte ein Geschäft, legen Sie den Kunden dann an. Solange Sie das nicht tun, wird der Name nicht übernommen, wenn Sie die Offerte in einen Auftrag oder eine Rechnung kopieren.
- **Eine Auswahl von Varianten.** Führen Sie jede Variante in einer eigenen Zeile auf und kreuzen Sie `Hide total amount` an, damit die Offerte nicht Alternativen zusammenzählt, von denen der Kunde nur eine wählen wird.
- **Eine Proforma-Rechnung, ein Angebot oder eine Preisliste.** Kreuzen Sie `Custom title` an und tippen Sie den Namen ein, den das Dokument tragen soll.
- **Aktualisierte Preise für eine Nachbestellung.** Öffnen Sie die frühere Rechnung und wählen Sie `Copy to` → `New Sales Quote`.

### Status der Offerte

Manager ermittelt den Status. Sie setzen ihn nicht selbst.

| Status | Wann |
|---|---|
| `Active` | Die Offerte ist offen und noch gültig |
| `Accepted` | Aus ihr wurde ein Verkaufsauftrag oder eine Debitorenrechnung erstellt |
| `Expired` | Die Gültigkeitsdauer ist abgelaufen, ohne dass es einen Auftrag oder eine Rechnung gibt |
| `Cancelled` | Sie haben `Cancelled` angekreuzt |

Eine Offerte erhält den Status `Accepted` nur durch ihre Verknüpfung mit einem Auftrag oder einer Rechnung. `Copy to` stellt die Verknüpfung her. Wenn Sie den Auftrag oder die Rechnung selbst eintippen, wählen Sie die Offerte dort im Feld `Sales Quote`.

Offerten mit dem Status `Active` und `Expired` sind jene, die auf einen Entscheid warten. Halten Sie die Liste ehrlich: Sagt ein Kunde Nein, kreuzen Sie `Cancelled` an, statt die Offerte zu löschen. So bleibt festgehalten, was Sie angeboten haben.

## Verkaufsaufträge

Schalten Sie den Reiter `Sales Orders` ein. Klicken Sie auf `New Sales Order` oder kopieren Sie aus einer Offerte.

Ein Verkaufsauftrag hält fest, dass sich der Kunde verpflichtet hat. Am nützlichsten ist er, wenn zwischen Auftrag und Rechnung Zeit vergeht: Ware, die erst hergestellt oder beschafft werden muss, oder Lieferung in Etappen.

### Spalten der Aufträge

| Spalte | Bedeutung |
|---|---|
| `Order Amount` | Der Wert des Auftrags |
| `Invoice Amount` | Das Total der damit verknüpften Rechnungen |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oder `Invoiced` |
| `Qty reserved` | Bei Inventarartikeln: was weder fakturiert noch geliefert ist |
| `Status` | `Pending`, `Completed` oder `Cancelled` |

`Status` zeigt Ihnen, ob Sie sich noch um den Auftrag kümmern müssen:

- `Pending`, solange irgendein Inventarartikel darauf weder fakturiert noch geliefert ist.
- `Completed`, sobald jeder Inventarartikel darauf entweder fakturiert oder geliefert ist, je nachdem, was zuerst geschieht.
- `Cancelled`, wenn Sie `Cancelled` angekreuzt haben.

Eines von beiden genügt, denn von da an führt Manager die Ware für den Kunden nach, nicht für den Auftrag. Ware, die fakturiert, aber noch nicht geliefert ist, erscheint unter `Qty to deliver`. Ware, die geliefert, aber noch nicht fakturiert ist, erscheint unter `Qty to invoice`. Beides sind Spalten in den Reitern `Customers` und `Inventory Items`. Bei einem Auftrag mit dem Status `Completed` kann also noch eine Lieferung oder eine Rechnung ausstehen, und dort schauen Sie danach. Die Gründe dafür finden Sie unter [Warum es so funktioniert](/inventory/quantities/#why-it-works-this-way).

Ein Auftrag ohne Inventarartikel erhält den Status `Completed`, sobald die damit verknüpften Rechnungen zusammen den Betrag unter `Order Amount` erreichen. Wenn ein Auftrag sowohl Inventarartikel als auch andere Zeilen enthält, richtet sich `Status` nur nach den Inventarartikeln. Prüfen Sie deshalb auch `Invoice Status`.

Die Status des Auftrags sagen nichts über die Bezahlung: Die wird auf der Rechnung verfolgt.

Kreuzen Sie `Cancelled` an bei einem Auftrag, der nicht zustande kommt.

### Aufträge und Lagerbestand

Ein Verkaufsauftrag für Inventarartikel reserviert diese. Der Wert unter `Qty reserved` steigt für den Artikel, und der Wert unter `Qty available` (nach Reservierungen) sinkt. So sehen Sie, dass Ware im Regal bereits versprochen ist. Wenn Sie auf den Auftrag fakturieren oder liefern, wird die Reservation aufgehoben, und die Ware wechselt zu `Qty to deliver` oder `Qty to invoice`. Siehe [Die Mengen, die Manager nachführt](/inventory/quantities/).

### Einen Teil eines Auftrags fakturieren

Kopieren Sie den Auftrag in eine Rechnung und entfernen oder verkleinern Sie die Zeilen, die Sie noch nicht fakturieren. Der Auftrag zeigt `Partially Invoiced`. Wiederholen Sie das später für den Rest. Jede Rechnung muss ihre Verknüpfung mit dem Auftrag behalten: das Feld `Sales Order` auf der Rechnung.

Die Spalte `Invoice Status` vergleicht Beträge, nicht Zeilen. Der Auftrag steht auf `Invoiced`, sobald die damit verknüpften Rechnungen zusammen mindestens den Betrag unter `Order Amount` erreichen. Wenn Sie am Ende weniger fakturieren, als im Auftrag stand, zum Beispiel nach einer Preisänderung, bleibt der Auftrag auf `Partially Invoiced`, bis Sie ihn entsprechend anpassen. Eine Rechnung, die von Grund auf eingetippt und nicht mit dem Auftrag verknüpft wurde, zählt überhaupt nicht mit.

### In Etappen liefern

Kopieren Sie den Auftrag in einen Lieferschein für das, was Sie jetzt liefern. Kopieren Sie später jeden Lieferschein in eine Rechnung, oder fakturieren Sie am Schluss den Auftrag als Ganzes. Bis dahin erscheint das, was Sie geliefert haben, beim Kunden unter `Qty to invoice`.

## Tipps

- Geben Sie Offerten, Aufträgen und Rechnungen je einen eigenen Nummernkreis. Schalten Sie in jedem Reiter unter `Form Defaults` die Option `Automatic reference` ein.
- Eine Offerte, die Sie überarbeiten wollen: Erstellen Sie mit `Clone` eine Kopie, ändern Sie die Kopie und kreuzen Sie auf dem Original `Cancelled` an.
- Offerten und Aufträge können sich wiederholen. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).
