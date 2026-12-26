---
title: "Angestellte"
description: "Die Personen erfassen, denen Sie Lohn zahlen, und den Saldo verstehen, den Manager für jede von ihnen führt."
sourceHash: "8b2e4ff1237c"
---
Der Reiter `Employees` enthält die Personen in Ihrer Lohnbuchhaltung. Für jede führt Manager einen laufenden Saldo: was das Unternehmen ihr schuldet oder was sie dem Unternehmen schuldet.

Schalten Sie den Reiter `Employees` über `Customize` ein.

## Brauchen Sie diesen Reiter?

::: note Wer als Angestellter gilt
Das entscheidet das Recht Ihres Landes. Jemand, der regelmässig bezahlt wird, kann trotzdem ein Gesellschafter oder Einzelunternehmer sein, dessen Bezüge [Privatbezüge](/assets/capital-accounts/) sind, oder ein Subunternehmer, der ein [Lieferant](/purchases/suppliers/) ist. Erfassen Sie eine Person als Angestellten, wenn das, was Sie ihr zahlen, ein Lohn ist.
:::

Wenn ein Lohnbüro oder Ihr Treuhänder die Löhne berechnet und die Unterlagen jeder Person führt, brauchen Sie die Reiter `Employees` und `Payslips` vielleicht gar nicht. Erfassen Sie stattdessen jeden Lohnlauf als einige wenige Sammelbeträge, nach den Zahlen, die Sie vom Lohnbüro erhalten: die ausbezahlten Löhne sowie die Steuern und die anderen abgelieferten Beträge. Das ist die einfachere Wahl, wo die Vorschriften für die Lohnabrechnung kompliziert sind oder oft ändern.

Verwenden Sie die Reiter, wenn Manager Lohnabrechnungen erstellen und für jede Person einen Saldo führen soll.

## Einen Angestellten hinzufügen

Öffnen Sie `Employees`, klicken Sie auf `New Employee`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Wird auf Lohnabrechnungen gedruckt |
| `Code` | Optional: eine Personalnummer |
| `Address` | Wird auf Lohnabrechnungen gedruckt |
| `Email` | Wird verwendet, wenn Sie Lohnabrechnungen per E-Mail senden |
| `Currency` | Wenn der Angestellte in einer Fremdwährung bezahlt wird |
| `Division` | Wenn Sie Abteilungen verwenden |
| `Control account` | Wenn Sie für Angestellte eigene Kontrollkonten angelegt haben |
| `Inactive` | Blendet jemanden aus, der ausgetreten ist. Die Historie bleibt erhalten. Entfernen Sie das Häkchen, wenn die Person zurückkommt |

Wenn Sie an dem Tag, an dem Sie mit Manager begonnen haben, einem Angestellten Lohn schuldeten oder er Ihnen Geld schuldete, erfassen Sie das unter `Settings` → `Starting Balances` → `Employees`. Siehe [Eröffnungssaldi](/accountants/starting-balances/).

## Der Saldo des Angestellten

Der Saldo jedes Angestellten steht auf einem Konto mit dem Namen `Employee clearing account`, das in Ihrer Bilanz im Fremdkapital erscheint.

| Was geschieht | Auswirkung auf den Saldo |
|---|---|
| Sie stellen eine Lohnabrechnung aus | Steigt um das Nettogehalt: Sie schulden es dem Angestellten |
| Sie zahlen den Lohn aus | Sinkt |
| Der Angestellte rechnet Spesen ab, die er selbst bezahlt hat | Steigt |
| Sie geben dem Angestellten einen Vorschuss | Sinkt, unter Umständen unter null: Der Angestellte schuldet Ihnen Geld |

Die Liste zeigt den Saldo und einen Status:

| `Status` | Bedeutung |
|---|---|
| `Paid` | Der Saldo ist null |
| `Unpaid` | Sie schulden dem Angestellten Geld |
| `Paid in advance` | Der Angestellte schuldet Ihnen Geld oder wurde vor einer Lohnabrechnung bezahlt |

Klicken Sie auf einen Saldo, um die Lohnabrechnungen und Zahlungen dahinter zu sehen.

Die Schaltfläche `Amount to pay` listet alle Angestellten auf, denen Sie Geld schulden. Das ist am Zahltag praktisch.

## Der übliche Ablauf

1. **Erstellen Sie eine Lohnabrechnung** für jeden Angestellten für die Lohnperiode. Sie erfasst den Lohnaufwand und was Sie schulden. Siehe [Lohnabrechnungen](/payroll/payslips/).
2. **Bezahlen** Sie jeden Angestellten. Erfassen Sie eine Zahlung mit `Employee clearing account` und dem Angestellten in der Zeile.
3. **Überweisen Sie der Steuerbehörde** und den Pensionskassen die Beträge, die Sie abgezogen haben.

## Vorschüsse und Darlehen an das Personal

Um einen Vorschuss zu geben, erfassen Sie eine Zahlung auf `Employee clearing account` → der Angestellte. Sein Status wechselt auf `Paid in advance`. Die nächste Lohnabrechnung baut den Vorschuss ab.

Für ein längeres Darlehen, das über viele Monate zurückgezahlt wird, ziehen Sie vielleicht ein separates eigenes Kontrollkonto für Angestellte vor, zum Beispiel mit dem Namen «Personaldarlehen», damit Darlehen nicht mit geschuldeten Löhnen vermischt werden. Siehe [Kontrollkonten](/accountants/control-accounts/).

Eine andere Möglichkeit: Sie halten das Darlehen aus dem Saldo des Angestellten heraus und ziehen die Rückzahlungen vom Lohn ab:

1. Legen Sie im Kontenplan ein Aktivkonto an, zum Beispiel «Personaldarlehen».
2. Wenn Sie das Darlehen auszahlen, erfassen Sie eine Zahlung auf dieses Konto.
3. Legen Sie einen [Lohnzahlungsposten](/payroll/payslips/) der Art Abzug an, zum Beispiel «Darlehensrückzahlung», mit «Personaldarlehen» als Konto.
4. Fügen Sie den Abzug jeder Lohnabrechnung hinzu, bis das Darlehen zurückgezahlt ist.

Jede Lohnabrechnung verringert dann das Darlehen und das Nettogehalt des Angestellten um denselben Betrag. Ein gewöhnliches Konto enthält ein einziges Total für das ganze Personal, das eignet sich also für ein Unternehmen, das nur wenige Darlehen zu überwachen hat.

## Berichte

| Bericht | Zeigt |
|---|---|
| `Employee Summary` | Die Totale der Lohnabrechnungen für jeden Angestellten über einen Zeitraum |
| `Employee Statements (Transactions)` | Jede Lohnabrechnung und jede Zahlung für einen Angestellten |
| `Payslip Summary` | Die Totale jedes Lohnzahlungspostens über einen Zeitraum |
| `Payslip Totals per Item and Employee` | Dasselbe, aufgeschlüsselt nach Angestellten |
