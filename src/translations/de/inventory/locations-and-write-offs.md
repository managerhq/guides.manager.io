---
title: "Lagerorte, Umlagerungen und Abschreibungen"
description: "Ware an mehr als einem Ort führen, sie zwischen den Orten umlagern und Ware erfassen, die verloren, beschädigt oder verbraucht wurde."
sourceHash: "83c1ffe0bb75"
---
## Lagerorte

Wenn Sie Ware an mehr als einem Ort lagern, etwa in einem Lager und einem Laden, in zwei Lagern oder in einem Lieferwagen, kann Manager den physisch vorhandenen Bestand an jedem Ort verfolgen.

### Lagerorte einrichten

Gehen Sie zu `Settings` → `Inventory Locations`. Es gibt immer einen fest eingebauten Lagerort, den Standard-Lagerort, den Sie umbenennen können. Klicken Sie auf `New Inventory Location`, um weitere hinzuzufügen. Jeder hat einen `Name` und optional einen `Code`.

Wenn Sie Ihre ersten Lagerorte anlegen, befindet sich alles, was Sie bereits haben, am Standard-Lagerort. Zählen Sie, was wo liegt, und verschieben Sie es dann mit [Warenumlagerungen](#inventory-transfers).

Wenn Sie einen Lagerort nicht mehr nutzen, bearbeiten Sie ihn und setzen Sie das Häkchen bei `Inactive`. Er verschwindet aus den Listen, und seine Historie bleibt erhalten.

### Lagerorte verwenden

Sobald Sie mehr als einen Lagerort haben, fragen Belege, die Ware physisch bewegen, nach dem Ort:

| Beleg | Feld |
|---|---|
| Wareneingang | `To` |
| Lieferschein | `From` |
| Ausgangsrechnung mit `Also acts as delivery note` | `Inventory Location` |
| Eingangsrechnung mit `Also acts as goods receipt` | `Inventory Location` |
| Zahlungseingang, Zahlungsausgang oder Spesenabrechnung mit einem Lagerartikel | `Inventory Location` |
| Abschreibung im Warenlager, Produktionsauftrag | `Inventory Location` |

Wenn Sie das Feld leer lassen, wird der Standard-Lagerort verwendet.

### Mengen je Lagerort ansehen

- Klicken Sie im Tab `Inventory Items` bei einem Artikel auf die Menge in der Spalte `Qty on hand`.
- `Reports` → `Inventory Quantity by Location`.

Lagerorte gelten nur für die Menge `Qty on hand`. Eigentum und Kosten werden für den Artikel als Ganzes geführt: Die Durchschnittskosten sind dieselben, wo auch immer der Artikel liegt.

## Warenumlagerungen

Eine Umlagerung verschiebt Ware von einem Lagerort an einen anderen. Sie ändert weder, wie viel Ihnen gehört, noch, was es wert ist, und sie berührt Ihre Konten nicht.

Schalten Sie den Tab `Inventory Transfers` über `Customize` ein. Klicken Sie auf `New Inventory Transfer`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann die Ware bewegt wurde |
| `Reference` | Optional |
| `From` | Der Lagerort, den sie verlassen hat |
| `To` | Der Lagerort, an den sie gegangen ist |
| Zeilen | `Item`, `Qty` |

Die Menge `Qty on hand` sinkt an dem einen Lagerort und steigt an dem anderen. Die Gesamtmenge bleibt unverändert.

Eine Umlagerung bewegt alles, was physisch vorhanden ist, gleichgültig, ob es Ihnen noch gehört oder ob Sie es einem Kunden bereits in Rechnung gestellt haben.

## Abschreibungen im Warenlager

Eine Abschreibung bucht Ware aus, die aus einem anderen Grund als einem Verkauf nicht mehr da ist:

- beschädigte, abgelaufene oder gestohlene Ware,
- ein Fehlbestand, der bei einer Inventur festgestellt wurde,
- Ware, die das Unternehmen selbst verbraucht oder als Muster verschenkt hat.

Schalten Sie den Tab `Inventory Write-offs` ein. Klicken Sie auf `New Write-off`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann der Verlust eingetreten ist oder festgestellt wurde |
| `Reference` | Optional |
| `Inventory Location` | Wo die Ware lag |
| `Description` | Der Grund |
| Zeilen | `Inventory Item`, `Qty` |
| `Account` | Das Aufwandskonto, das die Kosten aufnimmt. Lassen Sie für gewöhnliche Verluste die Vorgabe stehen |
| `Tax Code` | Wenn Ihre Steuervorschriften Steuer auf Ware verlangen, die für den Eigenverbrauch entnommen wurde |
| `Project`, `Division` | Wenn Sie sie verwenden |

### Was sie bewirkt

Die Mengen `Qty on hand` und `Qty owned` sinken. Die Kosten der Artikel, zu ihren Stückkosten an diesem Datum, werden aus dem Konto `Inventory on hand` ausgebucht.

Abschreibung von 3 Stück mit Stückkosten von 6.00:

| Konto | Soll | Haben |
|---|--:|--:|
| Warenlager - Abschreibungen | 18.00 | |
| Lagerbestand | | 18.00 |

### Ein anderes Konto wählen

| Situation | Konto |
|---|---|
| Verschenkte Muster | Ein Aufwandskonto für Marketing |
| Im Büro verbrauchte Ware | Das passende Aufwandskonto |
| Ware, die zu Betriebsausstattung des Unternehmens wird | `Fixed assets, at cost`, dann die Sachanlage |
| Vom Inhaber entnommene Ware | `Capital Accounts` → der Inhaber, als Entnahme |

## Ware, die Sie finden: Zuschreibung

Manchmal haben Sie mehr, als Ihre Aufzeichnungen ausweisen: Eine Zählung ergibt zusätzliche Stücke, ein Lieferant hat mehr geliefert als berechnet, oder abgeschriebene Ware taucht wieder auf. Einen Tab für Zuschreibungen gibt es nicht. Verwenden Sie eine Buchung.

1. `Journal Entries` → `New Journal Entry`.
2. Setzen Sie die Häkchen bei `Column` → `Item` und `Column` → `Qty`.
3. Wählen Sie in der ersten Zeile den Lagerartikel aus. Als Konto wird `Inventory on hand` eingesetzt. Geben Sie unter `Qty` die gefundene Menge und unter `Debit` den Wert dieser Stücke ein.
4. Buchen Sie in der zweiten Zeile denselben Betrag im Haben auf das Konto, das Sie für Bestandskorrekturen verwenden. Üblich ist das Konto, auf das Ihre Abschreibungen gehen, damit sich Gewinne und Verluste aus Zählungen an einer Stelle ausgleichen.

Manager ermittelt den Wert nicht für Sie. Sie legen ihn fest:

| Situation | Anzusetzender Wert |
|---|---|
| Zusätzliche Stücke bei einer Zählung gefunden | Menge × der aktuelle Wert unter `Average cost` für den Artikel. Der Durchschnitt bleibt gleich |
| Früher abgeschriebene Ware ist wieder aufgetaucht | Der Betrag der ursprünglichen Abschreibung, damit sie genau storniert wird |
| Ein Artikel, der lange nicht eingekauft wurde | Menge × ein aktueller Lieferantenpreis, sofern Ihre Rechnungslegungsvorschriften das zulassen |

Zuschreibung von 2 Lampen zu Durchschnittskosten von 196.06:

| Konto | Soll | Haben |
|---|--:|--:|
| Lagerbestand (Tischlampe, Menge 2) | 392.12 | |
| Warenlager - Abschreibungen | | 392.12 |

Eine einzige Buchung kann mehrere Artikel zuschreiben: Fügen Sie für jeden eine Sollzeile hinzu und eine Habenzeile für die Summe.

## Inventur

Zählen Sie Ihren Bestand regelmäßig: mindestens zum Jahresende.

1. Fügen Sie der Liste im Tab `Inventory Items` die Spalte `Qty on hand` hinzu und klicken Sie auf `Copy to clipboard`, um sie als Zählliste in eine Tabellenkalkulation einzufügen.
2. Zählen Sie.
3. Erfassen Sie für jeden Artikel, bei dem die gezählte Menge **niedriger** ist als die Zahl in Manager, eine Abschreibung über die Differenz.
4. Klären Sie bei jedem Artikel, bei dem die gezählte Menge **höher** ist, zuerst die Ursache. Meist wurde ein Einkauf oder ein Wareneingang nicht erfasst oder ein Verkauf doppelt erfasst. Beheben Sie das. Wenn Sie keine Ursache finden, schreiben Sie den Überschuss zu. Siehe [Ware, die Sie finden: Zuschreibung](#stock-you-find-writing-on).
5. Führen Sie die Funktion `Inventory Cost Correction` aus.

Um viele Abschreibungszeilen auf einmal zu erfassen, verwenden Sie `Batch Create`. Siehe [Listen und Stapelfunktionen](/customize/lists-and-bulk-tools/).
