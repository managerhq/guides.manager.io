---
title: "Die Mengen, die Manager verfolgt"
navTitle: "Mengenarten"
description: "„Lagerbestand“, „Im Besitz“, „Menge zu liefern“, „Abzurechnende Menge“, „Ausstehend“, „Menge reserviert“ und alle weiteren. Was jede Menge bedeutet, was sie verändert, und ein Simulator zum Ausprobieren."
sourceHash: "41f0388ef16c"
---
Die meisten Lagersysteme führen eine Zahl je Artikel: wie viele es gibt. Manager führt mehrere, denn auf die Frage „Wie viele haben wir?“ gibt es mehr als eine ehrliche Antwort.

Angenommen, Sie haben einem Kunden gestern 10 Stühle in Rechnung gestellt, und die Stühle stehen noch in Ihrem Lager und warten auf den Kurier. Wie viele Stühle haben Sie? Zehn stehen da. Keiner davon gehört Ihnen. Manager zeigt beide Tatsachen.

## Zwei Fragen

**Wem gehört die Ware?** Das Eigentum wechselt mit **Rechnungen**. Eine Eingangsrechnung macht Ware zu Ihrer Ware. Eine Ausgangsrechnung macht sie zur Ware des Kunden. Für Ihre Konten zählt das Eigentum: Der Wert des Bestands in Ihrer Bilanz ist der Wert dessen, was Ihnen gehört.

**Wo ist die Ware?** Der Ort wechselt mit **Wareneingängen und Lieferscheinen**. Ein Wareneingang stellt Ware in Ihr Regal. Ein Lieferschein nimmt sie heraus. Diese Belege enthalten keine Geldbeträge und berühren Ihre Konten nie.

Aus dem Abstand zwischen den beiden Fragen ergeben sich zwei weitere Zahlen: Ware, die Ihnen gehört, aber noch nicht eingetroffen ist, und Ware in Ihrem Regal, die Ihnen nicht mehr gehört.

Der Abstand kann auch in die andere Richtung gehen, wenn sich Ware vor der Rechnung bewegt: Ware in Ihrem Regal, die Ihnen noch nicht gehört, und Ware, die hinausgegangen ist, Ihnen aber noch gehört. Das ergibt zwei weitere Zahlen.

## Die Mengenspalten

Klicken Sie im Tab `Inventory Items` auf `Edit columns`, um sie einzublenden.

| Spalte | Bedeutung | Wie sie berechnet wird |
|---|---|---|
| `Qty on hand` | Physisch bei Ihnen vorhanden | Eingegangene Ware abzüglich ausgelieferter Ware |
| `Qty to receive` | Ihnen wurde eine Rechnung gestellt, aber die Ware ist noch nicht eingetroffen | Eingangsrechnungen abzüglich Wareneingänge |
| `Qty awaiting invoice` | Die Ware ist eingetroffen, aber der Lieferant hat Ihnen noch keine Rechnung gestellt | Wareneingänge abzüglich Eingangsrechnungen |
| `Qty to deliver` | Sie haben eine Rechnung gestellt, aber die Ware noch nicht übergeben | Ausgangsrechnungen abzüglich Lieferscheine |
| `Qty to invoice` | Sie haben die Ware übergeben, aber noch keine Rechnung gestellt | Lieferscheine abzüglich Ausgangsrechnungen |
| `Qty owned` | Was Ihnen gehört | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | In Auftragsbestätigungen zugesagt, die noch nicht berechnet oder geliefert sind | Aus Auftragsbestätigungen |
| `Qty available` | Was Sie einem neuen Kunden noch zusagen könnten | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | In Bestellungen enthalten, die noch nicht berechnet oder eingegangen sind | Aus Bestellungen |
| `Qty to be available` | Was Sie verkaufen können, sobald alles eingetroffen ist, was unterwegs ist | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Der Bestand, den Sie halten möchten | Die am Artikel eingestellte Bestandsüberwachung |
| `Qty to order` | Wie viel Sie einkaufen müssen, um wieder auf den gewünschten Bestand zu kommen | `Qty desired` − `Qty to be available`, wenn das mehr als null ergibt |

`Qty to deliver` und `Qty to invoice` sind zwei Seiten eines Saldos, der für jeden Kunden geführt wird: Ausgangsrechnungen abzüglich Lieferscheine. Wenn einem Kunden mehr berechnet wurde, als Sie geliefert haben, ist die Differenz die Menge `Qty to deliver`. Wenn Sie mehr geliefert als berechnet haben, ist sie die Menge `Qty to invoice`. Ein Kunde hat für denselben Artikel nie beides.

`Qty to receive` und `Qty awaiting invoice` funktionieren für jeden Lieferanten genauso.

Weil der Saldo für jeden Kunden und jeden Lieferanten einzeln geführt wird, hebt der eine den anderen nicht auf. Wenn Sie einem Kunden 10 Stühle schulden und einem anderen 4 Stühle ohne Rechnung geliefert haben, zeigt der Artikel unter `Qty to deliver` 10 und unter `Qty to invoice` 4.

Die eine Formel, die Sie sich merken sollten, wenn die Rechnung immer zuerst kommt:

**Im Besitz = Lagerbestand + Ausstehend − Menge zu liefern**

Die vollständige Fassung für den Fall, dass sich Ware auch vor der Rechnung bewegt:

**Im Besitz = Lagerbestand + Ausstehend − Qty awaiting invoice − Menge zu liefern + Abzurechnende Menge**

## Probieren Sie es aus

Erfassen Sie Belege für einen Artikel und beobachten Sie die Zahlen.

Das Beispiel beginnt mit den vier Belegen und den vier Mengen, auf die es am meisten ankommt. Klicken Sie auf eine Eingangsrechnung, einen Wareneingang, eine Ausgangsrechnung und einen Lieferschein, und probieren Sie sie dann in anderer Reihenfolge aus: Liefern Sie, bevor Sie die Rechnung stellen, oder nehmen Sie Ware an, bevor der Lieferant sie Ihnen berechnet. `Qty to invoice` und `Qty awaiting invoice` erscheinen im Beispiel, sobald Sie sie zum ersten Mal brauchen.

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

### Wenn sich die Ware vor der Rechnung bewegt

Die Tabelle oben geht davon aus, dass die Rechnung zuerst kommt. Wenn sich die Ware zuerst bewegt, ändert sich die andere Menge des Paars:

| Beleg | Was sich ändert |
|---|---|
| Lieferschein über noch nicht berechnete Ware | `Qty to invoice` +q, und `Qty to deliver` ändert sich nicht |
| Ausgangsrechnung über bereits gelieferte Ware | `Qty to invoice` −q, und `Qty to deliver` ändert sich nicht |
| Wareneingang über noch nicht berechnete Ware | `Qty awaiting invoice` +q, und `Qty to receive` ändert sich nicht |
| Eingangsrechnung über bereits eingegangene Ware | `Qty awaiting invoice` −q, und `Qty to receive` ändert sich nicht |

„Im Besitz“ und „Lagerbestand“ ändern sich wie in der Tabelle oben.

Manager gleicht Rechnungen und Warenbewegungen nach Kunde und Artikel oder nach Lieferant und Artikel ab, nicht Beleg für Beleg. Die Ausgangsrechnung muss den Lieferschein nicht nennen, und keiner von beiden muss mit einer Auftragsbestätigung verknüpft sein.

Ein Beleg kann von beidem etwas bewirken. Wenn einem Kunden 6 Stühle berechnet wurden, die noch bei Ihnen stehen, und Sie 10 liefern, sinkt `Qty to deliver` um 6 und `Qty to invoice` steigt um 4.

### Wie Aufträge und Bestellungen ausgebucht werden

Eine Zeile einer Auftragsbestätigung oder Bestellung zählt nicht mehr als reserviert oder in Bestellung, sobald sie **entweder** berechnet **oder** geliefert ist, je nachdem, was zuerst geschieht. Von da an wird die Menge für den Kunden oder Lieferanten geführt, nicht für die Auftragsbestätigung oder Bestellung, oder ist einfach erledigt:

| Was zuerst geschah | Wohin die Menge geht |
|---|---|
| Ausgangsrechnung | `Qty to deliver`, bis Sie liefern |
| Lieferschein | `Qty to invoice`, bis Sie die Rechnung stellen |
| Eingangsrechnung | `Qty to receive`, bis die Ware eintrifft |
| Wareneingang | `Qty awaiting invoice`, bis der Lieferant Ihnen die Rechnung stellt |

Deshalb genügt eines von beiden, um mit der Auftragsbestätigung oder Bestellung abzuschließen. Welche Hälfte auch noch aussteht, es gibt eine Menge, die Sie weiter daran erinnert.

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

Derselbe Verkauf, bei dem die Ware zuerst hinausgeht. Die Schritte 1 bis 4 sind wie oben.

| Schritt | Beleg | Lagerbestand | Zu liefern | Abzurechnen | Im Besitz | Reserviert |
|---|---|--:|--:|--:|--:|--:|
| 4 | Auftragsbestätigung über 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Lieferschein über 8, mit der Auftragsbestätigung verknüpft | 12 | 0 | 8 | 20 | 0 |
| 6 | Ausgangsrechnung über 8 | 12 | 0 | 0 | 12 | 0 |

Nach Schritt 5 haben die Stühle das Lager verlassen, die Auftragsbestätigung reserviert nichts mehr, und Ihnen gehören weiterhin 20: Die acht unter `Qty to invoice` gehören Ihnen, bis Sie sie berechnen.

## Einzelheiten aufrufen

Jede Menge ist ein Link.

| Klicken Sie auf | Sie sehen |
|---|---|
| `Qty on hand` | Die Menge an jedem Lagerort, dann die Geschäftsfälle |
| `Qty owned` | Jeden Geschäftsfall für den Artikel, mit laufender Summe |
| `Qty to deliver` | Welche Kunden warten |
| `Qty to invoice` | Welche Kunden Ware haben, die Sie noch nicht berechnet haben |
| `Qty to receive` | Welche Lieferanten noch liefern müssen |
| `Qty awaiting invoice` | Welche Lieferanten Ihnen noch eine Rechnung stellen müssen |
| `Qty reserved` | Die Auftragsbestätigungen |
| `Qty on order` | Die Bestellungen |

## Nachbestellen

Setzen Sie bei einem Artikel das Häkchen bei `Reorder point` und tragen Sie unter `Qty desired` den gewünschten Bestand ein. Fügen Sie der Liste die Spalte `Qty to order` hinzu. Sortieren Sie danach, und Sie haben eine Einkaufsliste, die Ware, die unterwegs ist, und bereits zugesagte Ware schon berücksichtigt.

## Warum es so funktioniert

Bei drei Entscheidungen darüber, wie Manager zählt, lohnt es sich, die Gründe zu kennen.

### Eine Auftragsbestätigung oder Bestellung braucht nur eines von beiden

Es kann so aussehen, als müsste eine Auftragsbestätigung oder Bestellung offen bleiben, bis sie sowohl berechnet als auch geliefert ist. Manager gibt sie nach dem ersten der beiden Schritte frei, aus diesen Gründen:

- **Nicht jeder verwendet beide Belege.** Wenn Sie das Häkchen bei `Also acts as delivery note` setzen oder Lieferungen gar nicht verfolgen, würde eine Regel, die auf beides wartet, jede Auftragsbestätigung für immer offen lassen.
- **Nur ein Beleg muss mit der Auftragsbestätigung oder Bestellung verknüpft sein.** Die zweite Hälfte wird über Kunde und Artikel gefunden und deshalb auch dann gezählt, wenn niemand die Auftragsbestätigung oder Bestellung darin ausgewählt hat.
- **Nichts geht verloren.** Die Hälfte, die noch aussteht, wird nicht vergessen, sondern verschoben: bei einem Verkauf nach `Qty to deliver` oder `Qty to invoice`, bei einem Einkauf nach `Qty to receive` oder `Qty awaiting invoice`. Diese Zahlen bleiben stehen, bis der zweite Beleg erfasst ist.

Eine Auftragsbestätigung oder Bestellung beantwortet also eine Frage: Steht darin noch etwas, bei dem bisher niemand etwas unternommen hat? Was Sie einem Kunden noch schulden oder ein Kunde Ihnen noch schuldet, ist eine Frage zum Kunden, und dort beantwortet Manager sie.

### Rechnungen und Lieferungen werden nach Artikel abgeglichen, nicht einzeln

Zehn Stühle derselben Art sind austauschbar. Wenn Sie einem Kunden 10 Stück in drei Fahrten geliefert haben und sie am Monatsende in einer Rechnung berechnen, spielt es keine Rolle, welche Rechnungszeile welche Fahrt abdeckt: 10 geliefert und 10 berechnet, da bleibt nichts offen.

Deshalb muss eine Ausgangsrechnung ihre Lieferscheine nicht nennen, und deshalb funktioniert eine Sammelrechnung über viele kleine Lieferungen ohne zusätzliche Schritte.

### Jeder Kunde und jeder Lieferant wird einzeln gezählt

Ware, die Sie einem Kunden schulden, ist nicht durch Ware gedeckt, die Sie jemand anderem geliefert haben. Würde man beides zusammenrechnen, erschienen 10 Stühle, die Sie einem Kunden noch schulden, und 10, die Sie einem anderen ohne Rechnung geliefert haben, als „nichts zu tun“, obwohl zwei Dinge zu tun sind. Dasselbe gilt für Lieferanten.

## Ein negativer Lagerbestand

Manager lässt zu, dass die Menge `Qty on hand` unter null fällt, und zeigt sie dann in Rot. Das bedeutet: Nach dem, was Sie erfasst haben, ist mehr hinausgegangen als hereingekommen. Übliche Ursachen: ein nicht erfasster Wareneingang, ein Einkauf, der erst nach dem Verkauf erfasst wurde, oder eine Eingangsrechnung ohne `Also acts as goods receipt`. Siehe [Probleme im Warenlager](/inventory/troubleshooting/).
