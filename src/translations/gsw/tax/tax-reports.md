---
title: "Steuerberichte und Steuerzahlung"
description: "Die Zahlen für Ihre Steuerabrechnung ermitteln, prüfen und die Zahlung an die Steuerbehörde erfassen."
navTitle: "Steuerberichte"
sourceHash: "b35b156167b0"
---
Am Ende jeder Steuerperiode brauchen Sie zwei Dinge: die Zahlen für die Abrechnung und einen Beleg für die Zahlung oder die Rückerstattung.

## Die Berichte

Sie finden sie im Reiter `Reports` unter der Überschrift `Tax Codes`, sobald Sie ein Steuerkennzeichen haben.

| Bericht | Zeigt | Verwenden Sie ihn für |
|---|---|---|
| `Tax Summary` | Für jedes Steuerkennzeichen: auf Verkäufen eingezogene Steuer, auf Einkäufen gezahlte Steuer und den Nettobetrag | Die Hauptzahlen für die Abrechnung |
| `Tax Audit` | Für jedes Steuerkennzeichen: Nettoverkäufe, Nettoeinkäufe und die Steuer, mit Aufschlüsselung bis zu jeder einzelnen Transaktion | Die Zahlen prüfen und Fragen dazu beantworten |
| `Tax Totals` | Für jedes Steuerkennzeichen und jeden Bestandteil: Total vor Steuer, Steuer, Total inklusive Steuer | Abrechnungen, die den steuerbaren Umsatz verlangen |
| `Tax Transactions` | Jede besteuerte Zeile der Periode | Eine vollständige Aufstellung, zur Durchsicht oder zum Export |
| `Tax Reconciliation` | Die Steuerkonten: Anfangssaldo, Steuer aus Steuerkennzeichen, Zahlungen und Rückerstattungen, Schlusssaldo | Den Nachweis, dass die Bilanz mit Ihren Abrechnungen übereinstimmt |
| `Taxable Sales per Customer` | Steuerbare Verkäufe, nach Kunde gruppiert | Abrechnungen, die Kunden auflisten |
| `Taxable Purchases per Supplier` | Steuerbare Einkäufe, nach Lieferant gruppiert | Abrechnungen, die Lieferanten auflisten |

## Einen Bericht erstellen

1. Klicken Sie auf den Namen des Berichts und dann auf `New Report`.
2. Geben Sie die Periode in `From` und `To` ein.
3. Wählen Sie die `Accounting method`:
   - `Accrual basis`: Die Steuer zählt am Rechnungsdatum.
   - `Cash basis`: Die Steuer zählt, wenn die Rechnung bezahlt wird, im Verhältnis zum bezahlten Betrag.
4. Klicken Sie auf `Create`.

Berichte werden gespeichert. Öffnen Sie in der nächsten Periode den Bericht der letzten Periode, klicken Sie auf `Clone` und ändern Sie die Daten.

## Vor dem Einreichen prüfen

1. **Gleichen Sie das Konto `Suspense` aus** und ordnen Sie alle importierten Banktransaktionen zu. Was nicht zugeordnet ist, hat kein Steuerkennzeichen.
2. **Öffnen Sie `Tax Audit`** und gehen Sie die Transaktionen jedes Kennzeichens durch. Achten Sie auf Einkäufe mit einem Kennzeichen für Verkäufe und auf grosse oder ungewohnte Beträge.
3. **Suchen Sie nach fehlenden Kennzeichen.** Klicken Sie unter `Summary` auf den Saldo eines Ertragskontos und prüfen Sie, ob jede Zeile, die Steuer tragen sollte, ein Kennzeichen hat.
4. **Stimmen Sie ab.** In `Tax Reconciliation` sollte der Schlusssaldo von `Tax payable` dem Betrag entsprechen, den Sie gleich zahlen werden, zuzüglich allem, was aus früheren Perioden noch unbezahlt ist.

## Die Zahlung erfassen

Wenn Sie der Steuerbehörde zahlen:

1. `Payments` → `New Payment`.
2. `Paid from`: Ihr Bankkonto. `Payee`: `Other`, die Steuerbehörde.
3. Zeile: `Account` `Tax payable`. Betrag: was Sie gezahlt haben. **Kein Steuerkennzeichen.**

| Konto | Soll | Haben |
|---|--:|--:|
| Steuerschuld | 1,850.00 | |
| Bargeld & Bargeld nahes Vermögen | | 1,850.00 |

Eine Rückerstattung der Steuerbehörde ist auf dieselbe Weise eine Quittung auf `Tax payable`.

Nach der Zahlung sollte `Tax payable` nur noch Steuer zeigen, die seit dem Ende der Periode entstanden ist, für die Sie gezahlt haben.

## Rundung und Korrekturen

Abrechnungen werden oft auf ganze Einheiten gerundet. Wenn Sie 1,850 zahlen und in den Büchern 1,850.37 steht, bleiben die 0.37 in `Tax payable`. Gleichen Sie sie mit einem kleinen Journaleintrag auf ein Aufwand- oder Ertragskonto aus.

Bussen und Zinsen, die die Steuerbehörde verrechnet, sind keine Steuer: Buchen Sie sie auf ein Aufwandkonto, nicht auf `Tax payable`.

## Die Periode sperren

Setzen Sie nach dem Einreichen das [Sperrdatum](/accountants/lock-date/) auf den letzten Tag der Periode, damit sich die gemeldeten Zahlen nicht mehr ändern können.

## Länderspezifische Abrechnungen

Die Abrechnungen mancher Länder haben Felder, die sich nicht eins zu eins den Steuerkennzeichen zuordnen lassen. Sehen Sie in der oberen Leiste unter `Extensions` nach, was es für Ihr Land gibt: Mehrere Erweiterungen liefern ein Arbeitsblatt oder eine Abrechnung im amtlichen Layout. Siehe [Erweiterungen](/customize/extensions/).
