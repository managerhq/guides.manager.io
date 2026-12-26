---
title: "Gutschriften und Rückerstattungen"
description: "Verringern Sie bei Retouren, Fehlern oder Rabatten, was ein Kunde schuldet, und zahlen Sie Geld zurück."
sourceHash: "d6652e82c708"
---
Eine Gutschrift ist das Gegenteil einer Rechnung. Sie verringert, was der Kunde Ihnen schuldet, und verringert Ihren Ertrag um denselben Betrag. Verwenden Sie eine Gutschrift, wenn:

- der Kunde Ware zurückgibt,
- Sie zu viel verrechnet haben,
- Sie nach der Rechnungsstellung einen Rabatt vereinbaren oder
- eine Rechnung nicht hätte ausgestellt werden sollen und der Kunde sie bereits hat.

Schalten Sie den Reiter `Credit Notes` über die Schaltfläche `Customize` ein.

## Eine Gutschrift erstellen

Am schnellsten geht es von der Rechnung aus: Öffnen Sie sie und wählen Sie `Copy to` → `New Credit Note`. Manager kopiert den Kunden und die Zeilen und verknüpft die Gutschrift mit der Rechnung. Entfernen Sie die Zeilen, die nicht gutgeschrieben werden, und passen Sie Mengen oder Preise an.

Oder klicken Sie im Reiter `Credit Notes` auf `New Credit Note`.

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum der Gutschrift |
| `Reference` | Die Nummer der Gutschrift |
| `Customer` | Wem gutgeschrieben wird |
| `Sales Invoice` | Die Rechnung, auf die sich die Gutschrift bezieht. Lassen Sie `Automatic` stehen, damit Manager die Gutschrift mit den ältesten Rechnungen des Kunden verrechnet |
| Zeilen | Was gutgeschrieben wird: derselbe Artikel oder dasselbe Konto, dieselbe Menge und derselbe Preis wie auf der Rechnung |
| `Amounts are tax inclusive` | Wie auf der Rechnung |
| `Also acts as delivery note` | Für zurückgegebene Inventarartikel: Die Ware geht mit dieser Gutschrift zurück an Lager |

Tragen Sie Mengen und Beträge als positive Zahlen ein. Eine Gutschrift bedeutet bereits «minus».

::: tip Eine Preisreduktion, ohne dass etwas zurückkommt
Wenn Sie auf einen Inventarartikel einen Nachlass geben und der Kunde die Ware behält, lassen Sie in dieser Zeile das Feld `Qty` leer und tragen Sie den Betrag des Nachlasses im Feld `Unit price` ein. Ohne Menge verringert die Gutschrift den Ertrag und lässt den Lagerbestand unverändert.
:::

Wenn Sie Lieferscheine verwenden und `Also acts as delivery note` nicht ankreuzen, erfassen Sie die zurückkommende Ware mit einem [Lieferschein](/sales/delivery-notes/), der im Feld `Qty` eine negative Menge hat.

## Was die Gutschrift bewirkt

Eine Gutschrift über 200 plus 10% Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Verkäufe | 200.00 | |
| Steuerschuld | 20.00 | |
| Debitoren (der Kunde) | | 220.00 |

- Ist die Rechnung unbezahlt, sinkt ihr offener Betrag um 220.
- War die Rechnung bereits bezahlt, hat der Kunde nun ein Guthaben von 220 auf seinem Konto. Sein Status wird `Overpaid`.

Bei Inventarartikeln kommt die zurückgegebene Ware wieder ins Konto `Inventory on hand`, und der Warenaufwand wird storniert.

## Das Geld zurückzahlen

Hat der Kunde ein Guthaben und möchte er das Geld zurück, statt es für das nächste Mal stehen zu lassen, erfassen Sie eine Zahlung:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, und wählen Sie den Kunden.
3. Zeile: `Account` `Accounts receivable`, dann der Kunde. Betrag: die Rückerstattung.
4. `Create`.

Der Saldo des Kunden ist wieder null. Tragen Sie den Betrag als positive Zahl ein. Gehört die Rückerstattung zu einer bestimmten Rechnung, wählen Sie diese im Feld `Invoice`; sonst lassen Sie es auf `Automatic`.

::: warning Die Zahlung bewegt nur Geld
Eine Rückzahlung auf `Accounts receivable` verringert weder Ihren Ertrag noch Ihre Steuer, und sie bringt keine Ware zurück an Lager. Das tut die Gutschrift. Steht dem Kunden wegen einer Retoure oder eines zu hohen Rechnungsbetrags eine Rückerstattung zu, stellen Sie zuerst die Gutschrift aus und zahlen Sie dann das Guthaben aus, das sie erzeugt.
:::

## Einen Barverkauf zurückerstatten

Ein Verkauf, der mit einer Quittung und ohne Rechnung erfasst wurde, ist nie über `Accounts receivable` gelaufen. Eine Gutschrift hat darum nichts, was sie verringern könnte. Stornieren Sie den Verkauf so, wie er erfasst wurde: mit einer Quittung, mit negativen Zahlen.

1. Öffnen Sie die ursprüngliche Quittung und klicken Sie auf `Clone`, oder beginnen Sie mit `New Receipt`.
2. Behalten Sie eine Zeile für jede Position, die zurückerstattet wird, mit demselben Eintrag unter `Item` oder `Account` und demselben Eintrag unter `Tax Code` wie beim Verkauf.
3. Setzen Sie bei Ware, die zurückkommt, den Wert im Feld `Qty` negativ. Fehlt die Spalte `Qty`, kreuzen Sie `Column` → `Qty` an. Bei einem Nachlass, ohne dass etwas zurückkommt, lassen Sie `Qty` leer und tragen Sie den Betrag als negative Zahl ein.
4. `Create`. Die Quittung hat ein negatives Total: Geld verlässt das Bankkonto, und Ertrag und Steuer sinken.

::: warning Erstatten Sie Artikelverkäufe nicht mit einer Zahlung zurück
Auf einer Zahlung bedeutet ein Inventarartikel, dass Sie ihn einkaufen. Eine so erfasste Rückerstattung wird als Einkauf behandelt: Sie storniert weder den Verkauf noch dessen Warenaufwand, und sie verändert den Durchschnittspreis des Artikels. Eine Quittung mit negativer Menge wird als umgekehrter Verkauf behandelt. Die Ware kehrt ins Konto `Inventory on hand` zurück, und der Warenaufwand wird zurückgenommen.
:::

Ist der Barkäufer auch als Kunde angelegt und hätte er lieber ein Guthaben auf seinem Konto als Geld zurück, können Sie stattdessen eine Gutschrift ausstellen.

## Was wann verwenden

| Situation | Was Sie tun |
|---|---|
| Die Rechnung enthält einen Fehler und ist noch nicht verschickt | Die Rechnung bearbeiten |
| Die Rechnung ist verschickt, und ein Teil davon muss storniert werden | Gutschrift für diesen Teil |
| Die Rechnung ist verschickt und völlig falsch | Gutschrift über den ganzen Betrag, dann eine neue, richtige Rechnung |
| Ein Barverkauf ohne Rechnung wird zurückerstattet | Eine negative Quittung. Siehe [Einen Barverkauf zurückerstatten](#refunding-a-cash-sale) |
| Der Kunde hat versehentlich zu viel bezahlt | Keine Gutschrift. Die Überzahlung ist bereits ein Guthaben. Erstatten Sie sie mit einer Zahlung zurück oder lassen Sie sie für die nächste Rechnung stehen |
| Ein Kunde wird nie zahlen | Gutschrift, wenn Sie nach Ihren Steuervorschriften die Steuer zurückfordern können; sonst ein [Journaleintrag](/accountants/journal-entries/) für den Debitorenverlust |
