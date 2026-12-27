---
title: "Die Mengen, die Manager nachführt"
navTitle: "Mengenarten"
description: "«verfügbare Menge», «Anzahl im Besitz», «Zu liefernde Menge», «Anzahl auf Rechnung», «Zu erhaltende Menge», «Mängi reserviert» und die übrigen. Was jede bedeutet, was sie verändert, und ein Simulator zum Ausprobieren."
sourceHash: "41f0388ef16c"
---
Die meisten Lagersysteme führen pro Artikel eine einzige Zahl: wie viele es gibt. Manager führt mehrere, denn auf die Frage «Wie viele haben wir?» gibt es mehr als eine ehrliche Antwort.

Angenommen, Sie haben einem Kunden gestern 10 Stühle in Rechnung gestellt, und die Stühle stehen noch in Ihrem Lager und warten auf den Kurier. Wie viele Stühle haben Sie? Zehn stehen da. Keiner davon gehört Ihnen. Manager zeigt beides.

## Zwei Fragen

**Wem gehört die Ware?** Das Eigentum wechselt mit **Rechnungen**. Eine Kreditorenrechnung macht die Ware zu Ihrer. Eine Debitorenrechnung macht sie zur Ware des Kunden. Auf das Eigentum kommt es in Ihrer Buchhaltung an: Der Wert des Lagers in Ihrer Bilanz ist der Wert dessen, was Ihnen gehört.

**Wo ist die Ware?** Der Ort wechselt mit **Wareneingängen und Lieferscheinen**. Ein Wareneingang stellt Ware in Ihr Regal. Ein Lieferschein nimmt sie heraus. Diese Dokumente enthalten kein Geld und berühren Ihre Konten nie.

Aus der Lücke zwischen den beiden Fragen ergeben sich zwei weitere Zahlen: Ware, die Ihnen gehört, aber noch nicht eingetroffen ist, und Ware in Ihrem Regal, die Ihnen nicht mehr gehört.

Die Lücke kann auch in die andere Richtung gehen, wenn sich die Ware vor der Rechnung bewegt: Ware in Ihrem Regal, die Ihnen noch nicht gehört, und Ware, die weg ist, Ihnen aber noch gehört. Daraus ergeben sich zwei weitere.

## Die Mengenspalten

Klicken Sie im Reiter `Inventory Items` auf `Edit columns`, um sie einzublenden. Manager zeigt in dieser Sprache für zwei dieser Spalten denselben Namen, «verfügbare Menge»: für die physisch vorhandene Menge und für die Menge, die Sie noch zusagen können. Diese Anleitung schreibt deshalb «(am Lager)» hinter die erste und «(nach Reservierungen)» hinter die zweite.

| Spalte | Bedeutung | Wie sie berechnet wird |
|---|---|---|
| `Qty on hand` (am Lager) | Physisch bei Ihnen vorhanden | Erhaltene Ware abzüglich gelieferter Ware |
| `Qty to receive` | Sie haben die Rechnung erhalten, aber die Ware ist noch nicht eingetroffen | Kreditorenrechnungen abzüglich Wareneingänge |
| `Qty awaiting invoice` | Die Ware ist eingetroffen, aber der Lieferant hat Ihnen noch keine Rechnung gestellt | Wareneingänge abzüglich Kreditorenrechnungen |
| `Qty to deliver` | Sie haben Rechnung gestellt, aber die Ware noch nicht übergeben | Debitorenrechnungen abzüglich Lieferscheine |
| `Qty to invoice` | Sie haben die Ware übergeben, aber noch keine Rechnung gestellt | Lieferscheine abzüglich Debitorenrechnungen |
| `Qty owned` | Was Ihnen gehört | `Qty on hand` (am Lager) + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | In Verkaufsaufträgen zugesagt, die noch nicht fakturiert oder geliefert sind | Aus Verkaufsaufträgen |
| `Qty available` (nach Reservierungen) | Was Sie einem neuen Kunden noch zusagen könnten | `Qty on hand` (am Lager) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In Kaufaufträgen, die noch nicht fakturiert oder eingegangen sind | Aus Kaufaufträgen |
| `Qty to be available` | Was Sie verkaufen können, sobald alles eingetroffen ist, was unterwegs ist | `Qty available` (nach Reservierungen) + `Qty to receive` + `Qty on order` |
| `Qty desired` | Der Bestand, den Sie halten möchten | Der Bestellpunkt, der beim Artikel hinterlegt ist |
| `Qty to order` | Wie viele Sie kaufen müssen, um wieder auf den gewünschten Bestand zu kommen | `Qty desired` − `Qty to be available`, wenn das mehr als null ergibt |

`Qty to deliver` und `Qty to invoice` sind zwei Seiten eines einzigen Saldos, der für jeden Kunden geführt wird: Debitorenrechnungen abzüglich Lieferscheine. Wenn einem Kunden mehr in Rechnung gestellt wurde, als Sie geliefert haben, ist die Differenz `Qty to deliver`. Wenn Sie mehr geliefert haben, als Sie in Rechnung gestellt haben, ist sie `Qty to invoice`. Ein Kunde hat für denselben Artikel nie beides.

`Qty to receive` und `Qty awaiting invoice` funktionieren für jeden Lieferanten gleich.

Weil der Saldo für jeden Kunden und jeden Lieferanten geführt wird, hebt der eine den anderen nicht auf. Wenn Sie einem Kunden 10 Stühle schulden und einem anderen 4 Stühle geliefert haben, ohne Rechnung zu stellen, zeigt der Artikel `Qty to deliver` 10 und `Qty to invoice` 4.

Die Formel, die Sie sich merken sollten, wenn die Rechnung immer zuerst kommt:

**Anzahl im Besitz = verfügbare Menge (am Lager) + Zu erhaltende Menge − Zu liefernde Menge**

Die vollständige Fassung, für den Fall, dass sich Ware auch vor der Rechnung bewegt:

**Anzahl im Besitz = verfügbare Menge (am Lager) + Zu erhaltende Menge − Qty awaiting invoice − Zu liefernde Menge + Anzahl auf Rechnung**

## Probieren Sie es aus

Erfassen Sie Dokumente für einen Artikel und beobachten Sie die Zahlen.

Das Beispiel beginnt mit den vier Dokumenten und den vier Mengen, auf die es am meisten ankommt. Klicken Sie auf eine Kreditorenrechnung, einen Wareneingang, eine Debitorenrechnung und einen Lieferschein, und probieren Sie sie dann in anderer Reihenfolge aus: Liefern Sie, bevor Sie Rechnung stellen, oder nehmen Sie Ware entgegen, bevor der Lieferant Ihnen Rechnung stellt. `Qty to invoice` und `Qty awaiting invoice` erscheinen im Beispiel, sobald Sie sie zum ersten Mal brauchen.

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

### Wenn sich die Ware vor der Rechnung bewegt

Die Tabelle oben geht davon aus, dass die Rechnung zuerst kommt. Wenn sich die Ware zuerst bewegt, ändert sich die andere Menge des Paars:

| Dokument | Was sich ändert |
|---|---|
| Lieferschein für Ware, die noch nicht fakturiert ist | `Qty to invoice` +q, und `Qty to deliver` ändert sich nicht |
| Debitorenrechnung für Ware, die schon geliefert ist | `Qty to invoice` −q, und `Qty to deliver` ändert sich nicht |
| Wareneingang für Ware, die noch nicht fakturiert ist | `Qty awaiting invoice` +q, und `Qty to receive` ändert sich nicht |
| Kreditorenrechnung für Ware, die schon eingegangen ist | `Qty awaiting invoice` −q, und `Qty to receive` ändert sich nicht |

Im Besitz und vorhanden ändern sich wie in der Tabelle oben.

Manager gleicht Rechnungen und Warenbewegungen nach Kunde und Artikel oder nach Lieferant und Artikel ab, nicht Dokument für Dokument. Die Debitorenrechnung muss den Lieferschein nicht nennen, und keines von beiden muss mit einem Verkaufsauftrag verknüpft sein.

Ein Dokument kann von beidem etwas tun. Wenn einem Kunden 6 Stühle in Rechnung gestellt wurden, die noch bei Ihnen stehen, und Sie 10 liefern, sinkt `Qty to deliver` um 6 und `Qty to invoice` steigt um 4.

### Wie Aufträge freigegeben werden

Eine Auftragszeile zählt nicht mehr als reserviert oder als in Bestellung, sobald sie **entweder** fakturiert **oder** geliefert ist, je nachdem, was zuerst geschieht. Von da an wird die Menge für den Kunden oder Lieferanten geführt, nicht für den Auftrag, oder sie ist einfach weg:

| Was zuerst geschah | Wohin die Menge geht |
|---|---|
| Debitorenrechnung | `Qty to deliver`, bis Sie liefern |
| Lieferschein | `Qty to invoice`, bis Sie Rechnung stellen |
| Kreditorenrechnung | `Qty to receive`, bis die Ware eintrifft |
| Wareneingang | `Qty awaiting invoice`, bis der Lieferant Ihnen Rechnung stellt |

Darum genügt eines von beiden, um den Auftrag abzuschliessen. Welche Hälfte auch noch aussteht, es gibt eine Menge, die Sie daran erinnert.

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

Derselbe Verkauf, wenn die Ware zuerst hinausgeht. Die Schritte 1 bis 4 sind wie oben.

| Schritt | Dokument | Vorhanden | Zu liefern | Zu fakturieren | Im Besitz | Reserviert |
|---|---|--:|--:|--:|--:|--:|
| 4 | Verkaufsauftrag über 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Lieferschein über 8, mit dem Auftrag verknüpft | 12 | 0 | 8 | 20 | 0 |
| 6 | Debitorenrechnung über 8 | 12 | 0 | 0 | 12 | 0 |

Nach Schritt 5 sind die Stühle weg, der Auftrag reserviert nichts mehr, und Ihnen gehören immer noch 20: Die acht unter `Qty to invoice` gehören Ihnen, bis Sie sie in Rechnung stellen.

## Ins Detail gehen

Jede Menge ist ein Link.

| Klicken Sie auf | Sie sehen |
|---|---|
| `Qty on hand` (am Lager) | Die Menge an jedem Lagerort, danach die Transaktionen |
| `Qty owned` | Jede Transaktion für den Artikel, mit laufendem Total |
| `Qty to deliver` | Welche Kunden warten |
| `Qty to invoice` | Welche Kunden Ware haben, die Sie noch nicht in Rechnung gestellt haben |
| `Qty to receive` | Welche Lieferanten noch liefern müssen |
| `Qty awaiting invoice` | Welche Lieferanten Ihnen noch Rechnung stellen müssen |
| `Qty reserved` | Die Verkaufsaufträge |
| `Qty on order` | Die Kaufaufträge |

## Nachbestellen

Aktivieren Sie bei einem Artikel das Kästchen `Reorder point` und tragen Sie unter `Qty desired` den gewünschten Bestand ein. Fügen Sie der Liste die Spalte `Qty to order` hinzu. Sortieren Sie danach, und Sie haben eine Einkaufsliste, die bereits berücksichtigt, was unterwegs ist und was schon zugesagt ist.

## Warum es so funktioniert

Bei drei Entscheidungen, wie Manager zählt, lohnt es sich, die Gründe zu kennen.

### Ein Auftrag braucht nur eines von beiden

Man könnte meinen, ein Auftrag sollte offen bleiben, bis er sowohl fakturiert als auch geliefert ist. Manager lässt ihn nach dem ersten von beiden los, aus diesen Gründen:

- **Nicht alle verwenden beide Dokumente.** Wenn Sie `Also acts as delivery note` aktivieren oder Lieferungen gar nicht nachführen, würde eine Regel, die auf beides wartet, jeden Auftrag für immer offen lassen.
- **Nur ein Dokument muss mit dem Auftrag verknüpft sein.** Die zweite Hälfte wird über Kunde und Artikel gefunden und zählt deshalb auch dann, wenn niemand den Auftrag darauf gewählt hat.
- **Nichts geht verloren.** Die Hälfte, die noch aussteht, wird nicht vergessen, sondern verschoben: bei einem Verkauf zu `Qty to deliver` oder `Qty to invoice`, bei einem Einkauf zu `Qty to receive` oder `Qty awaiting invoice`. Diese Zahlen bleiben stehen, bis das zweite Dokument erfasst ist.

Ein Auftrag beantwortet also eine einzige Frage: Steht darauf noch etwas, bei dem noch niemand etwas unternommen hat? Was Sie einem Kunden noch schulden oder was ein Kunde Ihnen noch schuldet, ist eine Frage zum Kunden, und dort beantwortet Manager sie.

### Rechnungen und Lieferungen werden nach Artikel abgeglichen, nicht einzeln

Zehn Stühle derselben Art sind austauschbar. Wenn Sie einem Kunden 10 in drei Fahrten geliefert haben und sie am Monatsende einmal in Rechnung stellen, spielt es keine Rolle, welche Rechnungszeile welche Fahrt abdeckt: 10 geliefert und 10 fakturiert, da bleibt nichts offen.

Darum muss eine Debitorenrechnung ihre Lieferscheine nicht nennen, und darum funktioniert eine Sammelrechnung für viele kleine Lieferungen ohne zusätzliche Schritte.

### Jeder Kunde und jeder Lieferant wird separat gezählt

Ware, die Sie einem Kunden schulden, ist nicht durch Ware gedeckt, die Sie jemand anderem geliefert haben. Würde man die beiden zusammenzählen, so sähen 10 Stühle, die Sie einem Kunden noch schulden, und 10, die Sie einem anderen ohne Rechnung geliefert haben, so aus, als gäbe es nichts zu tun, obwohl zwei Dinge zu tun sind. Dasselbe gilt für Lieferanten.

## Eine negative «verfügbare Menge»

Manager lässt zu, dass `Qty on hand` (am Lager) unter null fällt, und zeigt die Zahl rot an. Das bedeutet: Nach dem, was Sie erfasst haben, ist mehr weggegangen als eingetroffen. Übliche Ursachen: ein Wareneingang, der nicht erfasst wurde, ein Einkauf, der nach dem Verkauf erfasst wurde, oder eine Kreditorenrechnung ohne `Also acts as goods receipt`. Siehe [Probleme mit dem Inventar](/inventory/troubleshooting/).
