---
title: "Gutschriftsanzeigen und Erstattungen"
description: "Verringern Sie bei Rücksendungen, Fehlern oder Nachlässen, was ein Kunde schuldet, und zahlen Sie Geld zurück."
sourceHash: "d6652e82c708"
---
Eine Gutschriftsanzeige ist das Gegenstück zu einer Rechnung. Sie verringert, was der Kunde Ihnen schuldet, und verringert Ihre Erträge um denselben Betrag. Verwenden Sie sie, wenn:

- der Kunde Waren zurückgibt,
- Sie zu viel berechnet haben,
- Sie nach der Rechnungsstellung einen Nachlass vereinbaren oder
- eine Rechnung nicht hätte ausgestellt werden dürfen und der Kunde sie schon hat.

Schalten Sie `Credit Notes` über `Customize` ein.

## Eine Gutschriftsanzeige erstellen

Am schnellsten geht es von der Rechnung aus: Öffnen Sie sie, dann `Copy to` → `New Credit Note`. Manager übernimmt den Kunden und die Positionen und verknüpft die Gutschriftsanzeige mit der Rechnung. Entfernen Sie die Positionen, die nicht gutgeschrieben werden, und passen Sie Mengen oder Preise an.

Oder klicken Sie auf der Registerkarte `Credit Notes` auf `New Credit Note`.

| Feld | Was Sie eintragen |
|---|---|
| `Issue date` | Das Datum der Gutschrift |
| `Reference` | Die Nummer der Gutschriftsanzeige |
| `Customer` | Wer die Gutschrift erhält |
| `Sales Invoice` | Die Rechnung, auf die sie sich bezieht. Lassen Sie `Automatic` stehen, damit Manager die Gutschrift mit den ältesten Rechnungen des Kunden verrechnet |
| Positionen | Was gutgeschrieben wird: derselbe Artikel oder dasselbe Konto, dieselbe Menge und derselbe Preis wie auf der Rechnung |
| `Amounts are tax inclusive` | Wie auf der Rechnung |
| `Also acts as delivery note` | Für zurückgegebene Lagerartikel: Die Waren gehen mit dieser Gutschriftsanzeige zurück ins Lager |

Geben Sie Mengen und Beträge als positive Zahlen ein. Eine Gutschriftsanzeige bedeutet bereits „minus“.

::: tip Ein Preisnachlass, bei dem nichts zurückkommt
Wenn Sie bei einem Lagerartikel einen Nachlass gewähren und der Kunde die Ware behält, lassen Sie in dieser Position `Qty` leer und tragen Sie den Betrag des Nachlasses als `Unit price` ein. Ohne Menge verringert die Gutschriftsanzeige die Erträge und lässt den Lagerbestand unberührt.
:::

Wenn Sie Lieferscheine verwenden und `Also acts as delivery note` nicht anhaken, erfassen Sie die zurückkommende Ware mit einem [Lieferschein](/sales/delivery-notes/), der bei `Qty` einen negativen Wert hat.

## Was sie bewirkt

Eine Gutschriftsanzeige über 200 zuzüglich 10 % Steuer:

| Konto | Soll | Haben |
|---|--:|--:|
| Verkäufe | 200.00 | |
| Verbindlichkeiten gegenüber Finanzbehörden | 20.00 | |
| Forderungen (der Kunde) | | 220.00 |

- Ist die Rechnung unbezahlt, sinkt ihr fälliger Betrag um 220.
- War die Rechnung bereits bezahlt, hat der Kunde jetzt ein Guthaben von 220 auf seinem Konto. Sein Status wird zu `Overpaid`.

Bei Lagerartikeln kommt die zurückgegebene Ware wieder in `Inventory on hand`, und der Wareneinsatz wird zurückgebucht.

## Das Geld zurückzahlen

Wenn der Kunde ein Guthaben hat und es erstattet haben möchte, statt es für das nächste Mal stehen zu lassen, erfassen Sie einen Zahlungsausgang:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, dann den Kunden wählen.
3. Position: `Account` `Accounts receivable`, dann der Kunde. Betrag: die Erstattung.
4. `Create`.

Der Saldo des Kunden steht wieder auf null. Geben Sie den Betrag als positive Zahl ein. Gehört die Erstattung zu einer bestimmten Rechnung, wählen Sie diese unter `Invoice`; andernfalls lassen Sie dort `Automatic` stehen.

::: warning Der Zahlungsausgang bewegt nur Geld
Ein Zahlungsausgang für eine Erstattung auf `Accounts receivable` verringert weder Ihre Erträge noch Ihre Steuer, und er bringt keine Ware zurück ins Lager. Das erledigt die Gutschriftsanzeige. Steht dem Kunden wegen einer Rücksendung oder eines zu hohen Rechnungsbetrags eine Erstattung zu, stellen Sie zuerst die Gutschriftsanzeige aus und zahlen Sie dann das Guthaben aus, das dadurch entsteht.
:::

## Einen Barverkauf erstatten

Ein Verkauf, der mit einem Zahlungseingang und ohne Rechnung erfasst wurde, ist nie über `Accounts receivable` gelaufen. Eine Gutschriftsanzeige hat hier also nichts, was sie verringern könnte. Machen Sie den Verkauf so rückgängig, wie er erfasst wurde: mit einem Zahlungseingang, und zwar mit negativen Zahlen.

1. Öffnen Sie den ursprünglichen Zahlungseingang und klicken Sie auf `Clone`, oder beginnen Sie mit `New Receipt`.
2. Behalten Sie für alles, was erstattet wird, je eine Position, mit demselben Eintrag bei `Item` oder `Account` und demselben Eintrag bei `Tax Code` wie beim Verkauf.
3. Tragen Sie bei Waren, die zurückkommen, unter `Qty` einen negativen Wert ein. Wenn es keine Spalte `Qty` gibt, haken Sie `Column` → `Qty` an. Bei einem Nachlass, bei dem nichts zurückkommt, lassen Sie `Qty` leer und geben Sie den Betrag als negative Zahl ein.
4. `Create`. Der Zahlungseingang hat eine negative Gesamtsumme: Geld verlässt das Bankkonto, und Erträge und Steuer gehen zurück.

::: warning Erstatten Sie Artikelverkäufe nicht mit einem Zahlungsausgang
Auf einem Zahlungsausgang bedeutet ein Lagerartikel, dass Sie ihn einkaufen. Eine so erfasste Erstattung wird als Einkauf behandelt: Sie macht weder den Verkauf noch dessen Wareneinsatz rückgängig, und sie verändert die durchschnittlichen Anschaffungskosten des Artikels. Ein Zahlungseingang mit negativer Menge wird als umgekehrter Verkauf behandelt. Die Ware kehrt in `Inventory on hand` zurück, und der Wareneinsatz wird zurückgenommen.
:::

Wenn der Barkäufer auch als Kunde angelegt ist und lieber ein Guthaben auf seinem Konto hätte als Geld zurück, können Sie stattdessen eine Gutschriftsanzeige ausstellen.

## Was wann verwenden

| Situation | So gehen Sie vor |
|---|---|
| Die Rechnung enthält einen Fehler und wurde noch nicht verschickt | Die Rechnung bearbeiten |
| Die Rechnung wurde verschickt und ein Teil davon muss rückgängig gemacht werden | Gutschriftsanzeige über diesen Teil |
| Die Rechnung wurde verschickt und ist vollständig falsch | Gutschriftsanzeige über den gesamten Betrag, dann eine neue, richtige Rechnung |
| Ein Barverkauf ohne Rechnung wird erstattet | Ein negativer Zahlungseingang. Siehe [Einen Barverkauf erstatten](#refunding-a-cash-sale) |
| Der Kunde hat versehentlich zu viel bezahlt | Keine Gutschriftsanzeige. Die Überzahlung ist bereits ein Guthaben. Erstatten Sie sie mit einem Zahlungsausgang oder lassen Sie sie für die nächste Rechnung stehen |
| Ein Kunde wird nie bezahlen | Gutschriftsanzeige, wenn Sie nach Ihren Steuervorschriften die Steuer zurückfordern können; andernfalls eine [Buchung](/accountants/journal-entries/) für den Forderungsausfall |
