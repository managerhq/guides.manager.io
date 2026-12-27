---
title: "Angebote und Auftragsbestätigungen"
navTitle: "Angebote und Aufträge"
description: "Ein Angebot verschicken, daraus eine Auftragsbestätigung und dann eine Rechnung machen. Wozu jeder Beleg dient und was sein Status bedeutet."
sourceHash: "543675053929"
---
Angebote und Auftragsbestätigungen kommen vor der Rechnung. Keines von beiden wirkt sich auf Ihre Konten aus: Sie halten Absichten fest, keine Verkäufe.

| Beleg | Sagt aus | Wirkt auf die Konten | Wirkt auf die Lagermengen |
|---|---|---|---|
| Angebot | „So viel würde es kosten“ | Nein | Nein |
| Auftragsbestätigung | „Der Kunde hat dem Kauf zugestimmt“ | Nein | Reserviert Bestand |
| Ausgangsrechnung | „Der Kunde schuldet uns Geld“ | Ja | Ja |
| Lieferschein | „Die Ware wurde übergeben“ | Nein | Ja |

Verwenden Sie nur die, die Sie brauchen. Viele Unternehmen beginnen gleich mit der Rechnung.

## Die Kette

Jeder Beleg lässt sich in seiner Ansicht mit `Copy to` in den nächsten überführen. Manager übernimmt den Kunden und die Positionen und verknüpft den neuen Beleg mit dem alten.

1. Erstellen Sie ein Angebot. Verschicken Sie es.
2. Der Kunde nimmt an: Öffnen Sie das Angebot, dann `Copy to` → `New Sales Order`.
3. Sie sind bereit abzurechnen: Öffnen Sie die Auftragsbestätigung, dann `Copy to` → `New Sales Invoice`.
4. Sie liefern: Öffnen Sie die Rechnung oder die Auftragsbestätigung, dann `Copy to` → `New Delivery Note`.

Datum und Belegnummer werden nicht übernommen, jeder Beleg bekommt also seine eigenen. Sie können auch Schritte überspringen: Ein Angebot lässt sich direkt in eine Rechnung kopieren.

## Angebote

Schalten Sie `Sales Quotes` ein. Klicken Sie auf `New Sales Quote`.

Das Formular gleicht dem einer Rechnung, mit diesen Unterschieden:

| Feld | Bedeutung |
|---|---|
| `Valid for` … `Days` | Wie lange das Angebot gilt. Danach wird es als abgelaufen angezeigt |
| `Cancelled` | Anhaken, um ein Angebot zu kennzeichnen, das der Kunde abgelehnt hat oder das Sie zurückgezogen haben |
| `Hide total amount` | Für Angebote, die Stückpreise ohne Gesamtsumme aufführen |

Verwendungen über ein einfaches Preisangebot hinaus:

- **Ein Angebot für jemanden, der noch kein Kunde ist.** Lassen Sie `Customer` leer und tippen Sie Namen und Adresse in `Billing address` ein. Sie werden an der üblichen Stelle gedruckt. Wird aus dem Angebot ein Geschäft, legen Sie den Kunden dann an. Bis dahin wird der Name nicht übernommen, wenn Sie das Angebot in eine Auftragsbestätigung oder Rechnung kopieren.
- **Eine Auswahl von Varianten.** Führen Sie jede Variante in einer eigenen Position auf und haken Sie `Hide total amount` an, damit das Angebot keine Alternativen zusammenzählt, von denen der Kunde nur eine wählen wird.
- **Eine Proformarechnung, ein Vorschlag oder eine Preisliste.** Haken Sie `Custom title` an und tippen Sie die Bezeichnung ein, die der Beleg tragen soll.
- **Aktualisierte Preise für einen Folgeauftrag.** Öffnen Sie die frühere Rechnung, dann `Copy to` → `New Sales Quote`.

### Status des Angebots

Manager ermittelt den Status. Sie legen ihn nicht selbst fest.

| Status | Wann |
|---|---|
| `Active` | Das Angebot ist offen und noch gültig |
| `Accepted` | Daraus wurde eine Auftragsbestätigung oder eine Ausgangsrechnung erstellt |
| `Expired` | Die Gültigkeitsdauer ist ohne Auftragsbestätigung oder Rechnung abgelaufen |
| `Cancelled` | Sie haben `Cancelled` angehakt |

Ein Angebot erhält den Status `Accepted` nur durch seine Verknüpfung mit einer Auftragsbestätigung oder Rechnung. `Copy to` stellt die Verknüpfung her. Wenn Sie die Auftragsbestätigung oder Rechnung selbst eingeben, wählen Sie das Angebot in deren Feld `Sales Quote` aus.

Angebote mit dem Status `Active` und `Expired` sind die, bei denen eine Entscheidung noch aussteht. Halten Sie die Liste ehrlich: Wenn ein Kunde absagt, haken Sie `Cancelled` an, statt das Angebot zu löschen. So behalten Sie den Nachweis darüber, was Sie angeboten haben.

## Auftragsbestätigungen

Schalten Sie `Sales Orders` ein. Klicken Sie auf `New Sales Order` oder kopieren Sie ein Angebot.

Eine Auftragsbestätigung hält fest, dass sich der Kunde verbindlich festgelegt hat. Am nützlichsten ist sie, wenn zwischen Auftrag und Rechnung Zeit vergeht: Ware, die erst gefertigt oder eingekauft werden muss, oder Lieferung in Teilen.

### Spalten der Auftragsbestätigungen

| Spalte | Bedeutung |
|---|---|
| `Order Amount` | Der Wert des Auftrags |
| `Invoice Amount` | Die Summe der damit verknüpften Rechnungen |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oder `Invoiced` |
| `Qty reserved` | Bei Lagerartikeln: was bisher weder berechnet noch geliefert ist |
| `Status` | `Pending`, `Completed` oder `Cancelled` |

`Status` zeigt Ihnen, ob die Auftragsbestätigung noch Aufmerksamkeit braucht:

- `Pending`, solange irgendein Lagerartikel darin weder berechnet noch geliefert ist.
- `Completed`, sobald jeder Lagerartikel darin entweder berechnet oder geliefert ist, je nachdem, was zuerst geschieht.
- `Cancelled`, wenn Sie `Cancelled` angehakt haben.

Eines von beiden genügt, denn von da an verfolgt Manager die Ware für den Kunden, nicht für die Auftragsbestätigung. Berechnete, aber noch nicht gelieferte Ware erscheint unter `Qty to deliver`. Gelieferte, aber noch nicht berechnete Ware erscheint unter `Qty to invoice`. Beides sind Spalten auf den Registerkarten `Customers` und `Inventory Items`. Bei einer Auftragsbestätigung mit dem Status `Completed` können also noch eine Lieferung oder eine Rechnung ausstehen, und dort sehen Sie danach. Die Gründe dafür finden Sie unter [Warum es so funktioniert](/inventory/quantities/#why-it-works-this-way).

Eine Auftragsbestätigung ohne Lagerartikel erhält den Status `Completed`, sobald ihre verknüpften Rechnungen zusammen den Wert unter `Order Amount` erreichen. Wenn eine Auftragsbestätigung sowohl Lagerartikel als auch andere Positionen enthält, richtet sich `Status` nur nach den Lagerartikeln. Prüfen Sie deshalb auch `Invoice Status`.

Über die Zahlung sagen die Status einer Auftragsbestätigung nichts aus: Die wird auf der Rechnung verfolgt.

Haken Sie bei einer Auftragsbestätigung, die nicht zustande kommt, `Cancelled` an.

### Auftragsbestätigungen und Lagerbestand

Eine Auftragsbestätigung über Lagerartikel reserviert diese. `Qty reserved` des Artikels steigt und `Qty available` sinkt. So sehen Sie, dass Ware im Regal bereits zugesagt ist. Wenn Sie zur Auftragsbestätigung eine Rechnung stellen oder liefern, wird die Reservierung aufgehoben, und die Ware wandert nach `Qty to deliver` oder `Qty to invoice`. Siehe [Die Mengen, die Manager führt](/inventory/quantities/).

### Einen Teil eines Auftrags berechnen

Kopieren Sie die Auftragsbestätigung in eine Rechnung und entfernen oder verringern Sie die Positionen, die Sie noch nicht berechnen. Die Auftragsbestätigung zeigt `Partially Invoiced`. Wiederholen Sie das später für den Rest. Jede Rechnung muss ihre Verknüpfung mit der Auftragsbestätigung behalten: das Feld `Sales Order` auf der Rechnung.

`Invoice Status` vergleicht Beträge, nicht Positionen. Die Auftragsbestätigung hat den Status `Invoiced`, sobald die verknüpften Rechnungen zusammen mindestens den Wert unter `Order Amount` erreichen. Wenn Sie am Ende weniger berechnen, als in der Auftragsbestätigung stand, zum Beispiel nach einer Preisänderung, bleibt sie bei `Partially Invoiced`, bis Sie die Auftragsbestätigung entsprechend anpassen. Eine Rechnung, die von Grund auf neu eingegeben und nicht mit der Auftragsbestätigung verknüpft wurde, wird überhaupt nicht mitgezählt.

### In Teilen liefern

Kopieren Sie die Auftragsbestätigung in einen Lieferschein über das, was Sie jetzt liefern. Später kopieren Sie jeden Lieferschein in eine Rechnung oder berechnen den Auftrag am Ende als Ganzes. Bis dahin erscheint das, was Sie geliefert haben, beim Kunden unter `Qty to invoice`.

## Tipps

- Geben Sie Angeboten, Auftragsbestätigungen und Rechnungen jeweils eigene Nummernkreise. Schalten Sie auf jeder Registerkarte unter `Form Defaults` die Option `Automatic reference` ein.
- Ein Angebot, das Sie überarbeiten möchten: Kopieren Sie es mit `Clone`, ändern Sie die Kopie und haken Sie beim Original `Cancelled` an.
- Angebote und Auftragsbestätigungen können wiederkehren. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).
