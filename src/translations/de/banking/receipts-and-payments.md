---
title: "Zahlungseingänge und Zahlungsausgänge"
description: "Erfassen Sie eingehendes und ausgehendes Geld. Jedes Feld der Formulare, mit durchgerechneten Beispielen für die häufigsten Fälle."
sourceHash: "1afc8d0c0824"
---
Ein **Zahlungseingang** erfasst Geld, das auf einem Bank- oder Kassenkonto ankommt. Ein **Zahlungsausgang** erfasst Geld, das ein solches Konto verlässt. Zusammen decken sie den größten Teil dessen ab, was ein kleines Unternehmen erfasst.

Die beiden Formulare sind spiegelbildlich aufgebaut. Diese Anleitung beschreibt deshalb den Zahlungseingang und weist darauf hin, wo der Zahlungsausgang abweicht.

## Einen Zahlungseingang erfassen

Öffnen Sie `Receipts` und klicken Sie auf `New Receipt`.

| Feld | Was Sie eintragen |
|---|---|
| `Date` | Der Tag, an dem das Geld eingegangen ist |
| `Reference` | Optional: eine Belegnummer oder die Referenz vom Kontoauszug |
| `Paid by` | Wer gezahlt hat: `Customer`, `Supplier` oder `Other`. Bei `Other` können Sie einen beliebigen Namen eintippen |
| `Received in` | Das Bank- oder Kassenkonto, auf dem das Geld eingegangen ist |
| `Cleared` | Nur bei Konten, die ausstehende Transaktionen haben können. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/) |
| `Description` | Optionale Zusammenfassung des gesamten Zahlungseingangs |

Dann folgen die Positionen. Jede Position sagt, wofür ein Teil des Geldes bestimmt war.

| Spalte | Was Sie eintragen |
|---|---|
| `Item` | Optional. Ein Lagerartikel oder eine Ware ohne Lagerbestand. Füllt den Rest der Position aus |
| `Account` | Wofür das Geld bestimmt war |
| `Description` | Optionale Einzelheiten |
| `Qty`, `Unit price` | Erscheinen, wenn Sie diese Spalten einschalten. Andernfalls gibt es nur das Feld `Amount` |
| `Tax Code` | Erscheint, sobald Sie Steuersätze angelegt haben |
| `Project`, `Division` | Erscheinen, wenn Sie sie verwenden und das Konto sie zulässt |

Klicken Sie auf `Add line`, um einen Zahlungseingang auf mehrere Konten aufzuteilen. Klicken Sie auf `Create`, wenn Sie fertig sind.

Bei einem **Zahlungsausgang** wird aus `Paid by` das Feld `Payee` und aus `Received in` das Feld `Paid from`. Alles andere ist gleich.

## Das Konto wählen

Das Konto beantwortet die Frage: „Wofür war dieses Geld?“

| Situation | Zu wählendes Konto |
|---|---|
| Ein Barverkauf | Ihr Erlöskonto für Verkäufe, oder wählen Sie den Lagerartikel |
| Ein Kunde bezahlt eine Rechnung | `Accounts receivable`, dann der Kunde, dann die Rechnung |
| Sie bezahlen die Rechnung eines Lieferanten | `Accounts payable`, dann der Lieferant, dann die Rechnung |
| Sie bezahlen eine Rechnung, die Sie nie als Rechnung erfasst haben | Das Aufwandskonto: Miete, Strom, Kraftstoff |
| Der Inhaber legt Geld ein oder entnimmt Geld | `Capital Accounts`, dann der Inhaber |
| Sie zahlen den Lohn eines Mitarbeiters | `Employee clearing account`, dann der Mitarbeiter |
| Sie kaufen Ausstattung | `Fixed assets, at cost`, dann die Sachanlage |
| Sie zahlen Steuern an den Staat | `Tax payable` |
| Ein Darlehen wird aufgenommen oder zurückgezahlt | Das Darlehenskonto |
| Erhaltene Bankzinsen, gezahlte Bankgebühren | Ein Ertragskonto, ein Aufwandskonto |

Wenn Sie nicht sicher sind, ob etwas überhaupt ein Ertrag oder ein Aufwand ist, lesen Sie [Was weder Ertrag noch Aufwand ist](/concepts/not-income-not-expense/).

Wenn Sie `Account` leer lassen, geht der Betrag auf `Suspense`, bis Sie zurückkommen und ein Konto wählen.

## Steuer bei Zahlungseingängen und Zahlungsausgängen

Beträge in Zahlungseingängen und Zahlungsausgängen gelten als Beträge **einschließlich** Steuer, sofern Sie nichts anderes angeben. Wenn Sie 110 erhalten haben und der Steuersatz 10 % beträgt, tragen Sie 110 ein, und Manager errechnet, dass 100 Ertrag und 10 Steuer sind.

Haken Sie `Amounts are tax exclusive` an, wenn die Beträge, die Sie eintippen, Beträge vor Steuer sind.

Bei Rechnungen ist es umgekehrt: Dort verstehen sich die Beträge ohne Steuer, sofern Sie nicht `Amounts are tax inclusive` anhaken. Siehe [Steuer in Transaktionen](/tax/tax-on-transactions/).

## Optionen unter den Positionen

| Option | Was sie bewirkt |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Fügt den Positionen diese Spalten hinzu |
| `Amounts are tax exclusive` | Die Steuer wird auf die Beträge aufgeschlagen |
| `Fixed total` | Sie tragen den Gesamtbetrag ein, der tatsächlich über die Bank gelaufen ist. Ergeben die Positionen zusammen etwas anderes, geht die Differenz auf `Suspense`. Nützlich, wenn Sie den Gesamtbetrag kennen, die Aufteilung aber noch nicht ermittelt haben |
| `Custom title` | Ändert die Überschrift auf dem gedruckten Beleg |
| `Footers` | Fügt unten auf dem gedruckten Beleg Text hinzu |

## Durchgerechnete Beispiele

### Ein Barverkauf

Ein Kunde kauft Waren für 55.00 einschließlich 10 % Steuer und zahlt bar.

- `Received in`: Ladenkasse. `Paid by`: `Other`.
- Position: `Account` Verkäufe, `Tax Code` 10 %, Betrag 55.00.

Manager erfasst 50.00 Verkäufe und 5.00 geschuldete Steuer.

Ein Barverkauf muss nicht mit Scheinen und Münzen bezahlt werden. Gemeint ist jeder Verkauf, bei dem der Kunde sofort bezahlt, sodass keine Rechnung nötig ist. Ein Laden mit vielen kleinen Verkäufen kann einen einzigen Zahlungseingang für die gesamten Tageseinnahmen eingeben statt einen pro Verkauf.

::: note Was ein Barverkauf auslässt
Ein Zahlungseingang, der direkt auf ein Ertragskonto oder einen Artikel geht, berührt `Accounts receivable` nie. Er verbraucht deshalb kein Guthaben, das der Kunde bei Ihnen hat, und er erscheint nicht in der Kundenauswertung, selbst wenn Sie den Kunden in `Paid by` auswählen. Wenn Sie eines von beiden brauchen, stellen Sie eine Ausgangsrechnung aus und erfassen Sie den Zahlungseingang zu dieser Rechnung. Dasselbe gilt, wenn Sie bei einem Lieferanten mit einem einfachen Zahlungsausgang einkaufen.
:::

### Ein Kunde bezahlt eine Rechnung

Der schnelle Weg: Öffnen Sie die Rechnung, klicken Sie auf `Copy to` → `New Receipt`, wählen Sie das Bankkonto und klicken Sie auf `Create`. Siehe [Zahlungen erhalten](/sales/getting-paid/).

### Ein Zahlungsausgang für mehrere Dinge

Sie zahlen 1,340 an einen Baumarkt: 900 für Material für einen Auftrag, 240 für Werkzeug und 200 für Reinigungsmittel.

- Drei Positionen, jede mit eigenem Konto und eigenem Betrag.

Der Kontoauszug zeigt eine einzige Abbuchung über 1,340, Manager ebenfalls, und Ihre Aufwendungen sind trotzdem richtig aufgeteilt.

### Eine Erstattung von einem Lieferanten

- `Paid by`: `Supplier`, wählen Sie den Lieferanten.
- Position: dasselbe Aufwandskonto, auf das der ursprüngliche Einkauf gebucht wurde. Die Erstattung mindert diesen Aufwand.

War der ursprüngliche Einkauf eine Eingangsrechnung mit einer Belastungsanzeige, verwenden Sie stattdessen `Accounts payable` und den Lieferanten. Siehe [Belastungsanzeigen](/purchases/debit-notes/).

### Eine Zahlung, die platzt

Der Scheck eines Kunden wird nicht eingelöst und zurückgegeben, oder die Bank bucht eine Einzahlung zurück. Siehe [Geplatzte und zurückgebuchte Zahlungen](/banking/bounced-payments/).

## Die Listen

Die Listen `Receipts` und `Payments` zeigen das Datum, den Zeitpunkt der Bestätigung, die Referenz, wer gezahlt hat oder bezahlt wurde, das Bankkonto, die Beschreibung, die verwendeten Konten und den Betrag. Mit `Search` finden Sie eine Transaktion nach Betrag, Name oder Referenz.

Umbuchungen stehen nicht in diesen Listen. Sie haben einen eigenen Reiter. Alle drei Arten erscheinen zusammen, wenn Sie im Reiter `Bank and Cash Accounts` auf den Saldo eines Kontos klicken.

## Viele Positionen auf ein anderes Konto verschieben

`Find & recode`, unten in den Reitern `Receipts` und `Payments`, ändert das Konto oder den Steuersatz vieler Positionen auf einmal.

1. Klicken Sie auf `Find & recode`. Manager listet die Positionen der Zahlungseingänge (oder der Zahlungsausgänge) auf, eine Zeile je Position. So lässt sich eine einzelne Position einer aufgeteilten Transaktion ändern, ohne die anderen zu berühren.
2. Tippen Sie etwas in das Suchfeld, um die Liste einzugrenzen. Durchsucht werden Datum, Bankkonto, Beschreibung, Konto und Steuersatz.
3. Haken Sie die Positionen an, die geändert werden sollen.
4. Wählen Sie unten das neue Konto im Feld `Account`, den neuen Steuersatz oder beides. Was Sie leer lassen, bleibt, wie es ist.
5. Klicken Sie auf `Bulk Update`.

Positionen mit einem Artikel werden nicht aufgelistet, weil der Artikel ihr Konto bestimmt.

::: example Ein Ertragskonto in drei aufteilen
Eine Caterin hat jeden Verkauf auf ein einziges Konto „Verkäufe“ gebucht. Nun möchte sie Hochzeiten und private Feiern getrennt sehen. Sie benennt „Verkäufe“ in „Firmencatering“ um, legt zwei weitere Ertragskonten an, sucht in `Find & recode` die Zahlungseingänge für Hochzeiten heraus, hakt sie an und verschiebt sie nach „Hochzeiten“. Dann macht sie dasselbe für die privaten Feiern.
:::

Das ist auch die schnelle Abhilfe, wenn eine [Bankregel](/banking/bank-rules/) importierte Zeilen dem falschen Konto zugewiesen hat oder wenn Ihr Steuerberater zum Jahresende entscheidet, dass eine ganze Gruppe von Zahlungsausgängen auf ein anderes Aufwandskonto gehört.

## Zahlungseingänge und Zahlungsausgänge, die Sie nicht eintippen

- **Importierte Kontoauszüge** legen Zahlungseingänge und Zahlungsausgänge für Sie an. Siehe [Kontoauszüge importieren](/banking/import-bank-statements/).
- **Wiederkehrende** Zahlungseingänge und Zahlungsausgänge, etwa die Miete, lassen sich einmalig einrichten. Siehe [Wiederkehrende Geschäftsfälle](/customize/recurring-transactions/).
- **Kopieren als** in einer Rechnung füllt einen Zahlungseingang oder Zahlungsausgang für diese Rechnung aus.
