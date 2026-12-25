---
title: "Die Mengen, die Manager verfolgt"
navTitle: "Mengenarten"
description: "„Lagerbestand“, „Im Besitz“, „Menge zu liefern“, „Ausstehend“, „Menge reserviert“ und alle weiteren. Was jede Menge bedeutet, was sie verändert, und ein Simulator zum Ausprobieren."
sourceHash: "7a78d14c9cc2"
---
Die meisten Lagersysteme führen eine Zahl je Artikel: wie viele es gibt. Manager führt mehrere, denn auf die Frage „Wie viele haben wir?“ gibt es mehr als eine ehrliche Antwort.

Angenommen, Sie haben einem Kunden gestern 10 Stühle in Rechnung gestellt, und die Stühle stehen noch in Ihrem Lager und warten auf den Kurier. Wie viele Stühle haben Sie? Zehn stehen da. Keiner davon gehört Ihnen. Manager zeigt beide Tatsachen.

## Zwei Fragen

**Wem gehört die Ware?** Das Eigentum wechselt mit **Rechnungen**. Eine Eingangsrechnung macht Ware zu Ihrer Ware. Eine Ausgangsrechnung macht sie zur Ware des Kunden. Für Ihre Konten zählt das Eigentum: Der Wert des Bestands in Ihrer Bilanz ist der Wert dessen, was Ihnen gehört.

**Wo ist die Ware?** Der Ort wechselt mit **Wareneingängen und Lieferscheinen**. Ein Wareneingang stellt Ware in Ihr Regal. Ein Lieferschein nimmt sie heraus. Diese Belege enthalten keine Geldbeträge und berühren Ihre Konten nie.

Aus dem Abstand zwischen den beiden Fragen ergeben sich zwei weitere Zahlen: Ware, die Ihnen gehört, aber noch nicht eingetroffen ist, und Ware in Ihrem Regal, die Ihnen nicht mehr gehört.

## Die Mengenspalten

Klicken Sie im Tab `Inventory Items` auf `Edit columns`, um sie einzublenden.

| Spalte | Bedeutung | Wie sie berechnet wird |
|---|---|---|
| `Qty on hand` | Physisch bei Ihnen vorhanden | Eingegangene Ware abzüglich ausgelieferter Ware |
| `Qty to receive` | Ihnen wurde eine Rechnung gestellt, aber die Ware ist noch nicht eingetroffen | Eingangsrechnungen abzüglich Wareneingänge |
| `Qty to deliver` | Sie haben eine Rechnung gestellt, aber die Ware noch nicht übergeben | Ausgangsrechnungen abzüglich Lieferscheine |
| `Qty owned` | Was Ihnen gehört | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | In Auftragsbestätigungen zugesagt, die noch nicht berechnet oder geliefert sind | Aus Auftragsbestätigungen |
| `Qty available` | Was Sie einem neuen Kunden noch zusagen könnten | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In Bestellungen enthalten, die noch nicht berechnet oder eingegangen sind | Aus Bestellungen |
| `Qty to be available` | Was Sie verkaufen können, sobald alles eingetroffen ist, was unterwegs ist | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Der Bestand, den Sie halten möchten | Die am Artikel eingestellte Bestandsüberwachung |
| `Qty to order` | Wie viel Sie einkaufen müssen, um wieder auf den gewünschten Bestand zu kommen | `Qty desired` − `Qty to be available`, wenn das mehr als null ergibt |

Die eine Formel, die Sie sich merken sollten:

**Im Besitz = Lagerbestand + Ausstehend − Menge zu liefern**

## Probieren Sie es aus

Erfassen Sie Belege für einen Artikel und beobachten Sie die Zahlen.

Das Beispiel beginnt mit den vier Belegen und den vier Mengen, auf die es am meisten ankommt. Klicken Sie auf eine Eingangsrechnung, einen Wareneingang, eine Ausgangsrechnung und einen Lieferschein, und probieren Sie sie dann in anderer Reihenfolge aus: Liefern Sie, bevor Sie die Rechnung stellen, oder stellen Sie die Rechnung, bevor die Ware eintrifft.

Wenn das klar ist, holen Sie über die Schaltfläche „+ Hinzufügen“ oben im Beispiel Rechnungen dazu, die Ware in einem Schritt bewegen, dann Aufträge und Bestellungen, dann die Nachbestellung.

<div data-widget="inventory-qty"></div>

## Was jeder Beleg verändert

`q` ist die Menge in der Zeile. Ein Strich bedeutet: keine Änderung.

| Beleg | Im Besitz | Lagerbestand | Ausstehend | Zu liefern | Reserviert | In Bestellung |
|---|---|---|---|---|---|---|
| Bestellung | – | – | – | – | – | +q |
| Eingangsrechnung | +q | – | +q | – | – | −q, wenn mit der Bestellung verknüpft |
| Eingangsrechnung mit `Also acts as goods receipt` | +q | +q | – | – | – | −q, wenn verknüpft |
| Wareneingang | – | +q | −q | – | – | −q, wenn verknüpft und noch nicht berechnet |
| Belastungsanzeige (Rücksendung an den Lieferanten) | −q | – | −q | – | – | – |
| Belastungsanzeige mit `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Auftragsbestätigung | – | – | – | – | +q | – |
| Ausgangsrechnung | −q | – | – | +q | −q, wenn mit der Auftragsbestätigung verknüpft | – |
| Ausgangsrechnung mit `Also acts as delivery note` | −q | −q | – | – | −q, wenn verknüpft | – |
| Lieferschein | – | −q | – | −q | −q, wenn verknüpft und noch nicht berechnet | – |
| Gutschriftsanzeige (Rückgabe durch den Kunden) | +q | – | – | −q | – | – |
| Gutschriftsanzeige mit `Also acts as delivery note` | +q | +q | – | – | – | – |
| Zahlungseingang mit dem Artikel in einer Zeile (Barverkauf) | −q | −q | – | – | – | – |
| Zahlungsausgang oder Spesenabrechnung mit dem Artikel (Bareinkauf) | +q | +q | – | – | – | – |
| Abschreibung im Warenlager | −q | −q | – | – | – | – |
| Warenumlagerung | – | −q an einem Lagerort, +q an einem anderen | – | – | – | – |
| Produktionsauftrag | Fertigerzeugnis +, Material − | Dasselbe | – | – | – | – |

Barverkäufe und Bareinkäufe bewegen die Ware sofort: Es gibt keine Stufe „zu liefern“, wenn der Kunde mit der Ware aus dem Laden geht.

### Wie Aufträge und Bestellungen ausgebucht werden

Eine Zeile einer Auftragsbestätigung oder Bestellung zählt nicht mehr als reserviert oder in Bestellung, sobald sie **entweder** berechnet **oder** geliefert ist, je nachdem, was zuerst geschieht. Von da an wird die Menge unter `Qty to deliver` oder `Qty to receive` geführt oder ist einfach erledigt.

Damit das funktioniert, muss die Rechnung oder der Lieferschein mit der Auftragsbestätigung oder Bestellung verknüpft sein. Das ist der Fall, wenn Sie den Beleg von dort aus mit `Copy to` erstellen oder die Auftragsbestätigung oder Bestellung in seinem Formular auswählen.

## Das Kontrollkästchen, das alles entscheidet

In einer Ausgangsrechnung: `Also acts as delivery note`.
In einer Eingangsrechnung: `Also acts as goods receipt`.

| | Häkchen gesetzt | Häkchen nicht gesetzt |
|---|---|---|
| Ausgangsrechnung | Die Ware verlässt die Menge `Qty on hand` sofort | Die Ware bleibt physisch vorhanden und erscheint unter `Qty to deliver`, bis Sie einen Lieferschein erfassen |
| Eingangsrechnung | Die Ware wird der Menge `Qty on hand` sofort hinzugefügt | Die Ware erscheint unter `Qty to receive`, bis Sie einen Wareneingang erfassen |

Das ist eine Entscheidung für jeden einzelnen Beleg, keine Einstellung für das Unternehmen oder den Artikel. Manager prüft nicht, ob die Tabs `Delivery Notes` oder `Goods Receipts` eingeschaltet sind.

::: warning Der häufigste Fehler im Warenlager
Wenn Sie das Häkchen nie setzen und nie Lieferscheine oder Wareneingänge erfassen, bleibt die Menge `Qty on hand` auf ihrem Ausgangswert stehen, während die Mengen `Qty to deliver` und `Qty to receive` unbegrenzt wachsen. Die Menge `Qty owned` stimmt trotzdem.

Entscheiden Sie, wie Sie arbeiten, und stellen Sie es dann unter `Form Defaults` ein:

- **Die Ware bewegt sich mit der Rechnung:** Setzen Sie unter `Form Defaults` für Ausgangsrechnungen und Eingangsrechnungen beide Häkchen.
- **Die Ware bewegt sich getrennt:** Lassen Sie die Häkchen weg und verwenden Sie die Tabs `Delivery Notes` und `Goods Receipts`.
:::

## Durchgerechnetes Beispiel

Sie verkaufen Stühle. Nichts auf Lager.

| Schritt | Beleg | Lagerbestand | Ausstehend | Zu liefern | Im Besitz | Reserviert | In Bestellung |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Bestellung über 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Eingangsrechnung über 20, mit der Bestellung verknüpft | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Wareneingang über 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Auftragsbestätigung über 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Ausgangsrechnung über 8, mit der Auftragsbestätigung verknüpft | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Lieferschein über 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Nach Schritt 4 beträgt die Menge `Qty available` 12: zwanzig im Regal, acht zugesagt. Nach Schritt 5 sind es immer noch 12: zwanzig im Regal, acht gehören einem Kunden.

## Einzelheiten aufrufen

Jede Menge ist ein Link.

| Klicken Sie auf | Sie sehen |
|---|---|
| `Qty on hand` | Die Menge an jedem Lagerort, dann die Geschäftsfälle |
| `Qty owned` | Jeden Geschäftsfall für den Artikel, mit laufender Summe |
| `Qty to deliver` | Welche Kunden warten |
| `Qty to receive` | Welche Lieferanten noch liefern müssen |
| `Qty reserved` | Die Auftragsbestätigungen |
| `Qty on order` | Die Bestellungen |

## Nachbestellen

Setzen Sie bei einem Artikel das Häkchen bei `Reorder point` und tragen Sie unter `Qty desired` den gewünschten Bestand ein. Fügen Sie der Liste die Spalte `Qty to order` hinzu. Sortieren Sie danach, und Sie haben eine Einkaufsliste, die Ware, die unterwegs ist, und bereits zugesagte Ware schon berücksichtigt.

## Ein negativer Lagerbestand

Manager lässt zu, dass die Menge `Qty on hand` unter null fällt, und zeigt sie dann in Rot. Das bedeutet: Nach dem, was Sie erfasst haben, ist mehr hinausgegangen als hereingekommen. Übliche Ursachen: ein nicht erfasster Wareneingang, ein Einkauf, der erst nach dem Verkauf erfasst wurde, oder eine Eingangsrechnung ohne `Also acts as goods receipt`. Siehe [Probleme im Warenlager](/inventory/troubleshooting/).
