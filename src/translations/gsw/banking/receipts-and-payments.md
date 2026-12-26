---
title: "Quittungen und Zahlungen"
description: "Erfassen Sie Geld, das hereinkommt und hinausgeht. Jedes Feld der Formulare, mit den häufigsten Fällen Schritt für Schritt."
sourceHash: "1afc8d0c0824"
---
Eine **Quittung** erfasst Geld, das auf einem Bank- oder Kassenkonto eintrifft: So nennt Manager einen Zahlungseingang. Eine **Zahlung** erfasst Geld, das ein solches Konto verlässt. Zusammen decken die beiden den grössten Teil dessen ab, was ein kleines Unternehmen erfasst.

Die beiden Formulare sind spiegelbildlich aufgebaut. Diese Anleitung beschreibt deshalb die Quittung und weist darauf hin, wo die Zahlung abweicht.

## Eine Quittung erfassen

Öffnen Sie `Receipts` und klicken Sie auf `New Receipt`.

| Feld | Was Sie eingeben |
|---|---|
| `Date` | Der Tag, an dem das Geld eingegangen ist |
| `Reference` | Freiwillig: eine Quittungsnummer oder die Referenz aus dem Bankauszug |
| `Paid by` | Wer bezahlt hat: `Customer`, `Supplier` oder `Other`. Bei `Other` können Sie einen beliebigen Namen eintippen |
| `Received in` | Das Bank- oder Kassenkonto, auf dem das Geld eingegangen ist |
| `Cleared` | Nur bei Konten, die pendente Transaktionen haben können. Siehe [Bank- und Kassenkonten](/banking/bank-accounts/) |
| `Description` | Freiwillige Zusammenfassung der ganzen Quittung |

Dann folgen die Zeilen. Jede Zeile sagt, wofür ein Teil des Geldes bestimmt war.

| Spalte | Was Sie eingeben |
|---|---|
| `Item` | Freiwillig. Ein Inventarartikel oder ein nicht inventarisierter Artikel. Füllt den Rest der Zeile aus |
| `Account` | Wofür das Geld bestimmt war |
| `Description` | Freiwillige Einzelheiten |
| `Qty`, `Unit price` | Erscheinen, wenn Sie diese Spalten einschalten. Sonst gibt es nur das eine Feld `Amount` |
| `Tax Code` | Erscheint, sobald Sie Steuerkennzeichen haben |
| `Project`, `Division` | Erscheinen, wenn Sie sie verwenden und das Konto sie zulässt |

Klicken Sie auf `Add line`, um eine Quittung auf mehrere Konten aufzuteilen. Klicken Sie zum Schluss auf `Create`.

Bei einer **Zahlung** wird `Paid by` zu `Payee` und `Received in` zu `Paid from`. Alles andere ist gleich.

## Das Konto wählen

Das Konto beantwortet die Frage: «Wofür war dieses Geld?»

| Situation | Zu wählendes Konto |
|---|---|
| Ein Barverkauf | Ihr Ertragskonto für Verkäufe, oder Sie wählen den Inventarartikel |
| Ein Kunde bezahlt eine Rechnung | `Accounts receivable`, dann der Kunde, dann die Rechnung |
| Sie bezahlen die Rechnung eines Lieferanten | `Accounts payable`, dann der Lieferant, dann die Rechnung |
| Sie bezahlen eine Rechnung, die Sie nie als Rechnung erfasst haben | Das Aufwandkonto: Miete, Strom, Treibstoff |
| Der Inhaber legt Geld ein oder bezieht Geld | `Capital Accounts`, dann der Inhaber |
| Sie zahlen einem Angestellten den Lohn aus | `Employee clearing account`, dann der Angestellte |
| Sie kaufen Betriebseinrichtung | `Fixed assets, at cost`, dann das Anlagegut |
| Sie bezahlen Steuern an den Staat | `Tax payable` |
| Ein Darlehen wird aufgenommen oder zurückbezahlt | Das Darlehenskonto |
| Erhaltene Bankzinsen, bezahlte Bankspesen | Ein Ertragskonto, ein Aufwandkonto |

Wenn Sie nicht sicher sind, ob etwas überhaupt Ertrag oder Aufwand ist, lesen Sie [Was weder Ertrag noch Aufwand ist](/concepts/not-income-not-expense/).

Wenn Sie `Account` leer lassen, geht der Betrag auf `Suspense`, bis Sie zurückkommen und ein Konto wählen.

## Steuern auf Quittungen und Zahlungen

Beträge auf Quittungen und Zahlungen gelten als **inklusive** Steuer, sofern Sie nichts anderes angeben. Wenn Sie 110 erhalten haben und das Steuerkennzeichen 10% lautet, geben Sie 110 ein, und Manager errechnet, dass 100 Ertrag und 10 Steuer sind.

Aktivieren Sie `Amounts are tax exclusive`, wenn die Beträge, die Sie eintippen, vor Steuer sind.

Bei Rechnungen ist es umgekehrt: Dort verstehen sich die Beträge exklusive Steuer, sofern Sie nicht `Amounts are tax inclusive` aktivieren. Siehe [Steuer auf Transaktionen](/tax/tax-on-transactions/).

## Optionen unterhalb der Zeilen

| Option | Was sie bewirkt |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Fügt den Zeilen diese Spalten hinzu |
| `Amounts are tax exclusive` | Die Steuer wird auf die Beträge aufgeschlagen |
| `Fixed total` | Sie geben das Total ein, das sich auf der Bank tatsächlich bewegt hat. Ergeben die Zeilen eine andere Summe, geht die Differenz auf `Suspense`. Nützlich, wenn Sie das Total kennen, die Aufteilung aber noch nicht ermittelt haben |
| `Custom title` | Ändert die Überschrift auf dem gedruckten Dokument |
| `Footers` | Fügt unten auf dem gedruckten Dokument Text hinzu |

## Durchgerechnete Beispiele

### Ein Barverkauf

Ein Kunde kauft Waren für 55.00 inklusive 10% Steuer und bezahlt bar.

- `Received in`: Ladenkasse. `Paid by`: `Other`.
- Zeile: `Account` Verkäufe, `Tax Code` 10%, Betrag 55.00.

Manager erfasst 50.00 Verkaufsertrag und 5.00 geschuldete Steuer.

Ein Barverkauf muss nicht mit Noten und Münzen bezahlt werden. Gemeint ist jeder Verkauf, bei dem der Kunde auf der Stelle bezahlt, sodass keine Rechnung nötig ist. Ein Laden mit vielen kleinen Verkäufen kann eine einzige Quittung für die gesamten Tageseinnahmen erfassen statt eine pro Verkauf.

::: note Was bei einem Barverkauf fehlt
Eine Quittung, die direkt auf ein Ertragskonto oder einen Artikel geht, berührt `Accounts receivable` nie. Sie verbraucht also kein Guthaben, das der Kunde bei Ihnen hat, und sie erscheint nicht auf dem Kundenauszug, selbst wenn Sie den Kunden unter `Paid by` auswählen. Wenn Sie eines von beiden brauchen, stellen Sie eine Debitorenrechnung aus und erfassen Sie die Quittung zu dieser Rechnung. Dasselbe gilt für den Einkauf bei einem Lieferanten mit einer einfachen Zahlung.
:::

### Ein Kunde bezahlt eine Rechnung

Der schnelle Weg: Öffnen Sie die Rechnung, klicken Sie auf `Copy to` → `New Receipt`, wählen Sie das Bankkonto und klicken Sie auf `Create`. Siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/).

### Eine Zahlung für mehrere Dinge

Sie bezahlen einem Baumarkt 1,340: 900 für Material für einen Auftrag, 240 für Werkzeug und 200 für Reinigungsmittel.

- Drei Zeilen, jede mit eigenem Konto und Betrag.

Der Bankauszug zeigt einen einzigen Abgang von 1,340 und Manager ebenfalls, während Ihr Aufwand richtig aufgeteilt ist.

### Eine Rückerstattung von einem Lieferanten

- `Paid by`: `Supplier`, dann den Lieferanten auswählen.
- Zeile: dasselbe Aufwandkonto, auf das der ursprüngliche Einkauf gebucht wurde. Die Rückerstattung vermindert diesen Aufwand.

War der ursprüngliche Einkauf eine Kreditorenrechnung mit einer Belastungsanzeige, verwenden Sie stattdessen `Accounts payable` und den Lieferanten. Siehe [Belastungsanzeigen](/purchases/debit-notes/).

### Eine Zahlung, die platzt

Der Check eines Kunden kommt unbezahlt zurück, oder die Bank bucht eine Gutschrift zurück. Siehe [Geplatzte und stornierte Zahlungen](/banking/bounced-payments/).

## Die Listen

Die Listen `Receipts` und `Payments` zeigen das Datum, das Datum der Bankbuchung, die Referenz, wer bezahlt hat oder bezahlt wurde, das Bankkonto, die Beschreibung, die verwendeten Konten und den Betrag. Mit `Search` finden Sie eine Transaktion nach Betrag, Name oder Referenz.

Interkonto-Überweisungen stehen nicht in diesen Listen. Sie haben einen eigenen Reiter. Alle drei Arten erscheinen zusammen, wenn Sie im Reiter `Bank and Cash Accounts` auf den Saldo eines Kontos klicken.

## Viele Zeilen auf ein anderes Konto umbuchen

`Find & recode`, unten in den Reitern `Receipts` und `Payments`, ändert das Konto oder das Steuerkennzeichen vieler Zeilen auf einmal.

1. Klicken Sie auf `Find & recode`. Manager listet die Zeilen der Quittungen (oder der Zahlungen) auf, pro Zeile eine eigene Reihe. So lässt sich eine Zeile einer aufgeteilten Transaktion ändern, ohne die anderen zu berühren.
2. Tippen Sie in das Suchfeld, um die Liste einzugrenzen. Durchsucht werden Datum, Bankkonto, Beschreibung, Konto und Steuerkennzeichen.
3. Markieren Sie die Zeilen, die geändert werden sollen.
4. Wählen Sie unten das neue Konto unter `Account`, das neue Steuerkennzeichen oder beides. Was Sie leer lassen, bleibt, wie es ist.
5. Klicken Sie auf `Bulk Update`.

Zeilen mit einem Artikel werden nicht aufgelistet, weil der Artikel ihr Konto bestimmt.

::: example Ein Ertragskonto in drei aufteilen
Eine Caterin hat jeden Verkauf auf ein einziges Konto «Verkäufe» gebucht. Nun möchte sie Hochzeiten und private Anlässe getrennt sehen. Sie benennt «Verkäufe» in «Firmencatering» um, legt zwei Ertragskonten an, sucht in `Find & recode` die Quittungen für Hochzeiten, markiert sie und bucht sie auf «Hochzeiten» um. Dann macht sie dasselbe für private Anlässe.
:::

Das ist auch die schnelle Korrektur, wenn eine [Bankregel](/banking/bank-rules/) importierte Zeilen auf das falsche Konto gebucht hat oder wenn Ihr Treuhänder beim Jahresabschluss entscheidet, dass eine ganze Gruppe von Zahlungen in ein anderes Aufwandkonto gehört.

## Quittungen und Zahlungen, die Sie nicht eintippen

- **Importierte Bankauszüge** legen Quittungen und Zahlungen für Sie an. Siehe [Bankauszüge importieren](/banking/import-bank-statements/).
- **Wiederkehrende** Quittungen und Zahlungen, etwa die Miete, lassen sich einmal einrichten. Siehe [Wiederkehrende Transaktionen](/customize/recurring-transactions/).
- **Kopieren nach** aus einer Rechnung heraus füllt eine Quittung oder eine Zahlung dafür aus.
