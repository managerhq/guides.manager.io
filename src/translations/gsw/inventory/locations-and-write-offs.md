---
title: "Lagerorte, Umlagerungen und Abschreibungen"
description: "Ware an mehr als einem Ort führen, sie zwischen den Orten verschieben und Ware erfassen, die verloren, beschädigt oder verbraucht ist."
sourceHash: "83c1ffe0bb75"
---
## Lagerorte

Wenn Sie Ware an mehr als einem Ort lagern, etwa in einem Lager und einem Laden, in zwei Lagern oder in einem Lieferwagen, kann Manager für jeden Ort nachführen, wie viel dort vorhanden ist.

### Lagerorte einrichten

Gehen Sie zu `Settings` → `Inventory Locations`. Es gibt immer einen fest eingebauten Lagerort, den Standardlagerort, den Sie umbenennen können. Klicken Sie auf `New Inventory Location`, um weitere hinzuzufügen. Jeder hat einen `Name` und optional ein `Code`.

Wenn Sie Ihre ersten Lagerorte hinzufügen, befindet sich alles, was Sie bereits haben, am Standardlagerort. Zählen Sie, was wo ist, und verschieben Sie es dann mit [Bestandsumlagerungen](#inventory-transfers).

Wenn Sie einen Lagerort nicht mehr verwenden, bearbeiten Sie ihn und aktivieren Sie das Kästchen `Inactive`. Er verschwindet aus den Listen, und seine Historie bleibt erhalten.

### Lagerorte verwenden

Sobald Sie mehr als einen Lagerort haben, fragen Dokumente, die Ware physisch bewegen, nach dem Ort:

| Dokument | Feld |
|---|---|
| Wareneingang | `To` |
| Lieferschein | `From` |
| Debitorenrechnung mit `Also acts as delivery note` | `Inventory Location` |
| Kreditorenrechnung mit `Also acts as goods receipt` | `Inventory Location` |
| Quittung, Zahlung oder Spesenabrechnung mit einem Inventarartikel | `Inventory Location` |
| Inventarabschreibung, Produktionsauftrag | `Inventory Location` |

Wenn Sie das Feld leer lassen, wird der Standardlagerort verwendet.

### Mengen pro Lagerort ansehen

- Klicken Sie im Reiter `Inventory Items` auf die Zahl in der Spalte `Qty on hand` (am Lager) eines Artikels.
- `Reports` → `Inventory Quantity by Location`.

Lagerorte gelten nur für die Spalte `Qty on hand` (am Lager). Eigentum und Kosten werden für den Artikel als Ganzes geführt: Die Durchschnittskosten sind dieselben, wo immer sich der Artikel befindet.

## Bestandsumlagerungen

Eine Umlagerung verschiebt Ware von einem Lagerort an einen anderen. Sie ändert nicht, wie viel Ihnen gehört oder was es wert ist, und sie berührt Ihre Konten nicht.

Schalten Sie den Reiter `Inventory Transfers` über `Customize` ein. Klicken Sie auf `New Inventory Transfer`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann die Ware verschoben wurde |
| `Reference` | Optional |
| `From` | Der Lagerort, den sie verlassen hat |
| `To` | Der Lagerort, an den sie gegangen ist |
| Zeilen | `Item`, `Qty` |

Die Zahl unter `Qty on hand` (am Lager) sinkt am einen Lagerort und steigt am anderen. Das Total bleibt unverändert.

Eine Umlagerung verschiebt, was physisch dort ist, ob es Ihnen noch gehört oder ob Sie es einem Kunden bereits in Rechnung gestellt haben.

## Inventarabschreibungen

Eine Abschreibung bucht Ware aus, die aus einem anderen Grund als einem Verkauf nicht mehr da ist:

- beschädigte, verfallene oder gestohlene Ware,
- ein Fehlbestand, der bei einer Inventur festgestellt wurde,
- Ware, die das Unternehmen selbst verbraucht oder als Muster verschenkt hat.

Schalten Sie den Reiter `Inventory Write-offs` ein. Klicken Sie auf `New Write-off`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Wann der Verlust eingetreten ist oder festgestellt wurde |
| `Reference` | Optional |
| `Inventory Location` | Wo die Ware war |
| `Description` | Warum |
| Zeilen | `Inventory Item`, `Qty` |
| `Account` | Das Aufwandkonto, das die Kosten aufnimmt. Lassen Sie für gewöhnliche Verluste die Vorgabe stehen |
| `Tax Code` | Wenn Ihre Steuervorschriften Steuer auf Ware verlangen, die für den Eigenverbrauch entnommen wird |
| `Project`, `Division` | Wenn Sie sie verwenden |

### Was sie bewirkt

Die Zahlen unter `Qty on hand` (am Lager) und `Qty owned` sinken. Die Kosten der Artikel, zu ihren Stückkosten an diesem Datum, werden aus dem Konto `Inventory on hand` ausgebucht.

Abschreibung von 3 Stück mit Stückkosten von 6.00:

| Konto | Soll | Haben |
|---|--:|--:|
| Inventarabschreibungen | 18.00 | |
| Lagerbestand | | 18.00 |

### Ein anderes Konto wählen

| Situation | Konto |
|---|---|
| Verschenkte Muster | Ein Aufwandkonto für Marketing |
| Ware, die im Büro verbraucht wurde | Das passende Aufwandkonto |
| Ware, die zu Betriebsausstattung geworden ist | `Fixed assets, at cost`, dann das Anlagegut |
| Ware, die der Inhaber entnommen hat | `Capital Accounts` → der Inhaber, als Privatbezug |

## Ware, die Sie finden: Zubuchung

Manchmal haben Sie mehr, als Ihre Aufzeichnungen sagen: Eine Inventur ergibt zusätzliche Stücke, ein Lieferant hat mehr geliefert als fakturiert, oder abgeschriebene Ware taucht wieder auf. Einen Reiter für Zubuchungen gibt es nicht. Verwenden Sie einen Journaleintrag.

1. `Journal Entries` → `New Journal Entry`.
2. Aktivieren Sie `Column` → `Item` und `Column` → `Qty`.
3. Wählen Sie in der ersten Zeile den Inventarartikel. Das Konto wird zu `Inventory on hand`. Tragen Sie unter `Qty` die gefundene Menge ein und unter `Debit` den Wert dieser Stücke.
4. Schreiben Sie in der zweiten Zeile denselben Betrag dem Konto gut, das Sie für Bestandskorrekturen verwenden. Üblich ist das Konto, auf das Ihre Abschreibungen gehen, damit sich Gewinne und Verluste aus Inventuren an einem Ort ausgleichen.

Manager berechnet den Wert nicht für Sie. Sie legen ihn fest:

| Situation | Anzusetzender Wert |
|---|---|
| Zusätzliche Stücke, die bei einer Inventur gefunden wurden | Menge × der aktuelle Wert des Artikels unter `Average cost`. Der Durchschnitt bleibt gleich |
| Früher abgeschriebene Ware, die wieder aufgetaucht ist | Der Betrag der ursprünglichen Abschreibung, sodass sie genau storniert wird |
| Ein Artikel, der lange nicht mehr eingekauft wurde | Menge × ein aktueller Lieferantenpreis, wenn Ihre Rechnungslegungsvorschriften das erlauben |

Zubuchung von 2 Lampen zu Durchschnittskosten von 196.06:

| Konto | Soll | Haben |
|---|--:|--:|
| Lagerbestand (Tischlampe, Anzahl 2) | 392.12 | |
| Inventarabschreibungen | | 392.12 |

Ein Journaleintrag kann mehrere Artikel zubuchen: Fügen Sie für jeden eine Sollzeile hinzu und eine Habenzeile für das Total.

## Inventuren

Zählen Sie Ihren Bestand regelmässig: mindestens am Jahresende.

1. Fügen Sie der Liste `Inventory Items` die Spalte `Qty on hand` (am Lager) hinzu und klicken Sie auf `Copy to clipboard`, um sie als Zählliste in eine Tabellenkalkulation einzufügen.
2. Zählen Sie.
3. Erfassen Sie für jeden Artikel, bei dem die Zählung **tiefer** ist als die Zahl in Manager, eine Abschreibung für die Differenz.
4. Klären Sie bei jedem Artikel, bei dem die Zählung **höher** ist, zuerst die Ursache. Meist wurde ein Einkauf oder ein Wareneingang nicht erfasst oder ein Verkauf doppelt erfasst. Korrigieren Sie das. Wenn Sie keine Ursache finden, buchen Sie den Überschuss zu. Siehe [Ware, die Sie finden: Zubuchung](#stock-you-find-writing-on).
5. Führen Sie die Funktion `Inventory Cost Correction` aus.

Um viele Abschreibungszeilen auf einmal zu erfassen, verwenden Sie `Batch Create`. Siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).
