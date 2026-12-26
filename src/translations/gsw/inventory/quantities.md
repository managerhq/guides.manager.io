---
title: "Die Mengen, die Manager nachführt"
navTitle: "Mengenarten"
description: "«verfügbare Menge», «Anzahl im Besitz», «Zu liefernde Menge», «Zu erhaltende Menge», «Mängi reserviert» und die übrigen. Was jede bedeutet, was sie verändert, und ein Simulator zum Ausprobieren."
sourceHash: "7a78d14c9cc2"
---
Die meisten Lagersysteme führen pro Artikel eine einzige Zahl: wie viele es gibt. Manager führt mehrere, denn auf die Frage «Wie viele haben wir?» gibt es mehr als eine ehrliche Antwort.

Angenommen, Sie haben einem Kunden gestern 10 Stühle in Rechnung gestellt, und die Stühle stehen noch in Ihrem Lager und warten auf den Kurier. Wie viele Stühle haben Sie? Zehn stehen da. Keiner davon gehört Ihnen. Manager zeigt beides.

## Zwei Fragen

**Wem gehört die Ware?** Das Eigentum wechselt mit **Rechnungen**. Eine Kreditorenrechnung macht die Ware zu Ihrer. Eine Debitorenrechnung macht sie zur Ware des Kunden. Auf das Eigentum kommt es in Ihrer Buchhaltung an: Der Wert des Lagers in Ihrer Bilanz ist der Wert dessen, was Ihnen gehört.

**Wo ist die Ware?** Der Ort wechselt mit **Wareneingängen und Lieferscheinen**. Ein Wareneingang stellt Ware in Ihr Regal. Ein Lieferschein nimmt sie heraus. Diese Dokumente enthalten kein Geld und berühren Ihre Konten nie.

Aus der Lücke zwischen den beiden Fragen ergeben sich zwei weitere Zahlen: Ware, die Ihnen gehört, aber noch nicht eingetroffen ist, und Ware in Ihrem Regal, die Ihnen nicht mehr gehört.

## Die Mengenspalten

Klicken Sie im Reiter `Inventory Items` auf `Edit columns`, um sie einzublenden. Manager zeigt in dieser Sprache für zwei dieser Spalten denselben Namen, «verfügbare Menge»: für die physisch vorhandene Menge und für die Menge, die Sie noch zusagen können. Diese Anleitung schreibt deshalb «(am Lager)» hinter die erste und «(nach Reservierungen)» hinter die zweite.

| Spalte | Bedeutung | Wie sie berechnet wird |
|---|---|---|
| `Qty on hand` (am Lager) | Physisch bei Ihnen vorhanden | Erhaltene Ware abzüglich gelieferter Ware |
| `Qty to receive` | Sie haben die Rechnung erhalten, aber die Ware ist noch nicht eingetroffen | Kreditorenrechnungen abzüglich Wareneingänge |
| `Qty to deliver` | Sie haben Rechnung gestellt, aber die Ware noch nicht übergeben | Debitorenrechnungen abzüglich Lieferscheine |
| `Qty owned` | Was Ihnen gehört | `Qty on hand` (am Lager) + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | In Verkaufsaufträgen zugesagt, die noch nicht fakturiert oder geliefert sind | Aus Verkaufsaufträgen |
| `Qty available` (nach Reservierungen) | Was Sie einem neuen Kunden noch zusagen könnten | `Qty on hand` (am Lager) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In Kaufaufträgen, die noch nicht fakturiert oder eingegangen sind | Aus Kaufaufträgen |
| `Qty to be available` | Was Sie verkaufen können, sobald alles eingetroffen ist, was unterwegs ist | `Qty available` (nach Reservierungen) + `Qty to receive` + `Qty on order` |
| `Qty desired` | Der Bestand, den Sie halten möchten | Der Bestellpunkt, der beim Artikel hinterlegt ist |
| `Qty to order` | Wie viele Sie kaufen müssen, um wieder auf den gewünschten Bestand zu kommen | `Qty desired` − `Qty to be available`, wenn das mehr als null ergibt |

Die Formel, die Sie sich merken sollten:

**Anzahl im Besitz = verfügbare Menge (am Lager) + Zu erhaltende Menge − Zu liefernde Menge**

## Probieren Sie es aus

Erfassen Sie Dokumente für einen Artikel und beobachten Sie die Zahlen.

Das Beispiel beginnt mit den vier Dokumenten und den vier Mengen, auf die es am meisten ankommt. Klicken Sie auf eine Kreditorenrechnung, einen Wareneingang, eine Debitorenrechnung und einen Lieferschein, und probieren Sie sie dann in anderer Reihenfolge aus: Liefern Sie, bevor Sie Rechnung stellen, oder stellen Sie Rechnung, bevor die Ware eintrifft.

Wenn das klar ist, holen Sie mit der Schaltfläche «+ Hinzufügen» oben im Beispiel Rechnungen dazu, die Ware in einem Schritt bewegen, danach Aufträge und danach die Nachbestellung.

<div data-widget="inventory-qty"></div>

## Was jedes Dokument verändert

`q` ist die Menge in der Zeile. Ein Strich bedeutet: keine Änderung.

| Dokument | Im Besitz | Vorhanden | Zu erhalten | Zu liefern | Reserviert | In Bestellung |
|---|---|---|---|---|---|---|
| Kaufauftrag | – | – | – | – | – | +q |
| Kreditorenrechnung | +q | – | +q | – | – | −q, wenn mit dem Auftrag verknüpft |
| Kreditorenrechnung mit `Also acts as goods receipt` | +q | +q | – | – | – | −q, wenn verknüpft |
| Wareneingang | – | +q | −q | – | – | −q, wenn verknüpft und noch nicht fakturiert |
| Belastungsanzeige (Rückgabe an den Lieferanten) | −q | – | −q | – | – | – |
| Belastungsanzeige mit `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Verkaufsauftrag | – | – | – | – | +q | – |
| Debitorenrechnung | −q | – | – | +q | −q, wenn mit dem Auftrag verknüpft | – |
| Debitorenrechnung mit `Also acts as delivery note` | −q | −q | – | – | −q, wenn verknüpft | – |
| Lieferschein | – | −q | – | −q | −q, wenn verknüpft und noch nicht fakturiert | – |
| Gutschrift (Rückgabe vom Kunden) | +q | – | – | −q | – | – |
| Gutschrift mit `Also acts as delivery note` | +q | +q | – | – | – | – |
| Quittung mit dem Artikel in einer Zeile (Barverkauf) | −q | −q | – | – | – | – |
| Zahlung oder Spesenabrechnung mit dem Artikel (Bareinkauf) | +q | +q | – | – | – | – |
| Inventarabschreibung | −q | −q | – | – | – | – |
| Bestandsumlagerung | – | −q an einem Lagerort, +q an einem anderen | – | – | – | – |
| Produktionsauftrag | Fertiggestellter Artikel +, Material − | Dasselbe | – | – | – | – |

Barverkäufe und Bareinkäufe bewegen die Ware sofort: Es gibt keine Stufe «zu liefern», wenn der Kunde mit der Ware aus dem Laden geht.

### Wie Aufträge freigegeben werden

Eine Auftragszeile zählt nicht mehr als reserviert oder als in Bestellung, sobald sie **entweder** fakturiert **oder** geliefert ist, je nachdem, was zuerst geschieht. Von da an wird die Menge unter `Qty to deliver` oder `Qty to receive` geführt, oder sie ist einfach weg.

Damit das funktioniert, muss die Rechnung oder der Lieferschein mit dem Auftrag verknüpft sein. Das ist der Fall, wenn Sie das Dokument mit `Copy to` aus dem Auftrag erstellen oder den Auftrag in seinem Formular wählen.

## Das Kästchen, das alles entscheidet

Auf einer Debitorenrechnung: `Also acts as delivery note`.
Auf einer Kreditorenrechnung: `Also acts as goods receipt`.

| | Kästchen aktiviert | Kästchen nicht aktiviert |
|---|---|---|
| Debitorenrechnung | Die Ware verlässt `Qty on hand` (am Lager) sofort | Die Ware bleibt vorhanden und erscheint unter `Qty to deliver`, bis Sie einen Lieferschein erfassen |
| Kreditorenrechnung | Die Ware kommt sofort zu `Qty on hand` (am Lager) hinzu | Die Ware erscheint unter `Qty to receive`, bis Sie einen Wareneingang erfassen |

Das ist eine Wahl auf jedem einzelnen Dokument, keine Einstellung für das Unternehmen oder den Artikel. Manager schaut nicht darauf, ob die Reiter `Delivery Notes` oder `Goods Receipts` eingeschaltet sind.

::: warning Der häufigste Fehler beim Inventar
Wenn Sie das Kästchen nie aktivieren und nie Lieferscheine oder Wareneingänge erfassen, bleibt `Qty on hand` (am Lager) dort stehen, wo sie begonnen hat, während `Qty to deliver` und `Qty to receive` unbegrenzt wachsen. `Qty owned` stimmt trotzdem.

Entscheiden Sie, wie Sie arbeiten, und legen Sie es dann unter `Form Defaults` fest:

- **Die Ware bewegt sich mit der Rechnung:** Aktivieren Sie unter `Form Defaults` für Debitorenrechnungen und für Kreditorenrechnungen beide Kästchen.
- **Die Ware bewegt sich separat:** Lassen Sie die Kästchen leer und verwenden Sie die Reiter `Delivery Notes` und `Goods Receipts`.
:::

## Durchgerechnetes Beispiel

Sie verkaufen Stühle. Nichts an Lager.

| Schritt | Dokument | Vorhanden | Zu erhalten | Zu liefern | Im Besitz | Reserviert | In Bestellung |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Kaufauftrag über 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Kreditorenrechnung über 20, mit dem Auftrag verknüpft | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Wareneingang über 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Verkaufsauftrag über 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Debitorenrechnung über 8, mit dem Auftrag verknüpft | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Lieferschein über 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Nach Schritt 4 steht `Qty available` (nach Reservierungen) auf 12: zwanzig im Regal, acht zugesagt. Nach Schritt 5 sind es immer noch 12: zwanzig im Regal, acht gehören einem Kunden.

## Ins Detail gehen

Jede Menge ist ein Link.

| Klicken Sie auf | Sie sehen |
|---|---|
| `Qty on hand` (am Lager) | Die Menge an jedem Lagerort, danach die Transaktionen |
| `Qty owned` | Jede Transaktion für den Artikel, mit laufendem Total |
| `Qty to deliver` | Welche Kunden warten |
| `Qty to receive` | Welche Lieferanten noch liefern müssen |
| `Qty reserved` | Die Verkaufsaufträge |
| `Qty on order` | Die Kaufaufträge |

## Nachbestellen

Aktivieren Sie bei einem Artikel das Kästchen `Reorder point` und tragen Sie unter `Qty desired` den gewünschten Bestand ein. Fügen Sie der Liste die Spalte `Qty to order` hinzu. Sortieren Sie danach, und Sie haben eine Einkaufsliste, die bereits berücksichtigt, was unterwegs ist und was schon zugesagt ist.

## Eine negative «verfügbare Menge»

Manager lässt zu, dass `Qty on hand` (am Lager) unter null fällt, und zeigt die Zahl rot an. Das bedeutet: Nach dem, was Sie erfasst haben, ist mehr weggegangen als eingetroffen. Übliche Ursachen: ein Wareneingang, der nicht erfasst wurde, ein Einkauf, der nach dem Verkauf erfasst wurde, oder eine Kreditorenrechnung ohne `Also acts as goods receipt`. Siehe [Probleme mit dem Inventar](/inventory/troubleshooting/).
