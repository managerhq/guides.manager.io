---
title: "Steuerberichte und Zahlung der Steuer"
description: "Ermitteln Sie die Zahlen für Ihre Steuererklärung, prüfen Sie sie, und erfassen Sie die Zahlung an die Finanzbehörde."
navTitle: "Steuerberichte"
sourceHash: "b35b156167b0"
---
Am Ende jedes Steuerzeitraums brauchen Sie zweierlei: die Zahlen, die Sie in die Steuererklärung eintragen, und einen Beleg über die Zahlung oder Erstattung.

## Die Berichte

Sie finden sie auf dem Tab `Reports` unter der Überschrift `Tax Codes`, sobald Sie einen Steuersatz haben.

| Bericht | Zeigt | Verwenden Sie ihn für |
|---|---|---|
| `Tax Summary` | Für jeden Steuersatz: auf Verkäufe eingenommene Steuer, auf Einkäufe gezahlte Steuer und den Nettobetrag | Die wichtigsten Zahlen für die Steuererklärung |
| `Tax Audit` | Für jeden Steuersatz: Nettoverkäufe und Nettoeinkäufe und die Steuer, mit Aufschlüsselung bis zu jedem Geschäftsfall | Die Prüfung der Zahlen und Antworten auf Rückfragen dazu |
| `Tax Totals` | Für jeden Steuersatz und Bestandteil: Summe vor Steuer, Steuer, Summe einschließlich Steuer | Steuererklärungen, die den steuerpflichtigen Umsatz abfragen |
| `Tax Transactions` | Jede besteuerte Position im Zeitraum | Eine vollständige Aufstellung, zur Durchsicht oder zum Export |
| `Tax Reconciliation` | Die Steuerkonten: Anfangsbestand, Steuer aus Steuersätzen, Zahlungen und Erstattungen, Schlussbestand | Den Nachweis, dass die Bilanz mit Ihren Steuererklärungen übereinstimmt |
| `Taxable Sales per Customer` | Steuerpflichtige Verkäufe, nach Kunde gruppiert | Steuererklärungen, die Kunden auflisten |
| `Taxable Purchases per Supplier` | Steuerpflichtige Einkäufe, nach Lieferant gruppiert | Steuererklärungen, die Lieferanten auflisten |

## Einen Bericht erstellen

1. Klicken Sie auf den Namen des Berichts und dann auf `New Report`.
2. Geben Sie den Zeitraum in `From` und `To` ein.
3. Wählen Sie die `Accounting method`:
   - `Accrual basis`: Die Steuer zählt zum Rechnungsdatum.
   - `Cash basis`: Die Steuer zählt, wenn die Rechnung bezahlt wird, im Verhältnis zum bezahlten Betrag.
4. Klicken Sie auf `Create`.

Berichte werden gespeichert. Öffnen Sie in der nächsten Periode den Bericht der letzten Periode, klicken Sie auf `Clone` und ändern Sie die Datumsangaben.

## Vor der Abgabe prüfen

1. **Gleichen Sie das Konto `Suspense` aus** und ordnen Sie alle importierten Bankbewegungen zu. Was nicht zugeordnet ist, hat keinen Steuersatz.
2. **Öffnen Sie `Tax Audit`** und sehen Sie die Geschäftsfälle jedes Steuersatzes durch. Achten Sie auf Einkäufe mit einem Steuersatz für Verkäufe und auf große oder ungewohnte Beträge.
3. **Suchen Sie nach fehlenden Steuersätzen.** Klicken Sie in `Summary` auf den Saldo eines Ertragskontos und prüfen Sie, ob jede Position, die Steuer tragen sollte, sie auch trägt.
4. **Stimmen Sie ab.** In `Tax Reconciliation` sollte der Schlussbestand von `Tax payable` der Betrag sein, den Sie gleich zahlen, zuzüglich allem, was aus früheren Zeiträumen noch offen ist.

## Die Zahlung erfassen

Wenn Sie an die Finanzbehörde zahlen:

1. `Payments` → `New Payment`.
2. `Paid from`: Ihr Bankkonto. `Payee`: `Other`, die Finanzbehörde.
3. Position: `Account` `Tax payable`. Betrag: was Sie gezahlt haben. **Kein Steuersatz.**

| Konto | Soll | Haben |
|---|--:|--:|
| Verbindlichkeiten gegenüber Finanzbehörden | 1,850.00 | |
| Bargeld & Bargeldnahes Vermögen | | 1,850.00 |

Eine Erstattung der Finanzbehörde ist entsprechend ein Zahlungseingang auf `Tax payable`.

Nach der Zahlung sollte `Tax payable` nur noch Steuer zeigen, die seit dem Ende des bezahlten Zeitraums entstanden ist.

## Rundung und Korrekturen

Steuererklärungen werden oft auf ganze Einheiten gerundet. Wenn Sie 1,850 zahlen und die Bücher 1,850.37 ausweisen, bleiben die 0.37 in `Tax payable` stehen. Gleichen Sie sie mit einer kleinen Buchung auf ein Aufwands- oder Ertragskonto aus.

Säumniszuschläge und Zinsen, die die Finanzbehörde berechnet, sind keine Steuer: Buchen Sie sie auf ein Aufwandskonto, nicht auf `Tax payable`.

## Den Zeitraum sperren

Setzen Sie nach der Abgabe das [Abschlussdatum](/accountants/lock-date/) auf den letzten Tag des Zeitraums, damit sich die gemeldeten Zahlen nicht mehr ändern können.

## Länderspezifische Steuererklärungen

Die Steuererklärungen mancher Länder haben Felder, die sich nicht eins zu eins auf Steuersätze abbilden lassen. Sehen Sie unter `Extensions` in der oberen Leiste nach Ihrem Land: Mehrere Erweiterungen liefern ein Arbeitsblatt oder eine Steuererklärung im amtlichen Layout. Siehe [Erweiterungen](/customize/extensions/).
