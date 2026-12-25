---
title: "Mitarbeiter"
description: "Erfassen Sie die Personen, die Sie entlohnen, und verstehen Sie den Saldo, den Manager für jede von ihnen führt."
sourceHash: "8b2e4ff1237c"
---
Der Tab `Employees` enthält die Personen, die bei Ihnen auf der Lohnliste stehen. Für jede führt Manager einen laufenden Saldo: was das Unternehmen ihr schuldet oder was sie dem Unternehmen schuldet.

Schalten Sie den Tab `Employees` über `Customize` ein.

## Brauchen Sie diesen Tab?

::: note Wer als Mitarbeiter gilt
Das entscheidet das Recht Ihres Landes. Jemand, der regelmäßig Geld erhält, kann dennoch Gesellschafter oder Einzelunternehmer sein, dessen Bezüge [Entnahmen](/assets/capital-accounts/) sind, oder ein Subunternehmer, der ein [Lieferant](/purchases/suppliers/) ist. Erfassen Sie eine Person als Mitarbeiter, wenn das, was Sie ihr zahlen, Lohn oder Gehalt ist.
:::

Wenn ein Lohnbüro oder Ihr Steuerberater die Abrechnung erstellt und die Unterlagen jeder Person führt, brauchen Sie die Tabs `Employees` und `Payslips` vielleicht gar nicht. Erfassen Sie dann jeden Abrechnungslauf in wenigen Sammelbeträgen nach den Zahlen, die Sie vom Lohnbüro erhalten: die ausgezahlten Löhne sowie die abgeführten Steuern und sonstigen Beträge. Das ist der einfachere Weg, wo die Vorschriften zur Lohnabrechnung kompliziert sind oder sich häufig ändern.

Verwenden Sie die Tabs, wenn Manager Entgeltabrechnungen erstellen und für jede Person einen Saldo führen soll.

## Einen Mitarbeiter anlegen

Öffnen Sie den Tab `Employees`, klicken Sie auf `New Employee`, füllen Sie das Formular aus und klicken Sie auf `Create`.

| Feld | Wozu es dient |
|---|---|
| `Name` | Wird auf Entgeltabrechnungen gedruckt |
| `Code` | Optional: eine Personalnummer |
| `Address` | Wird auf Entgeltabrechnungen gedruckt |
| `Email` | Wird verwendet, wenn Sie Entgeltabrechnungen per E-Mail versenden |
| `Currency` | Wenn der Mitarbeiter in einer Fremdwährung bezahlt wird |
| `Division` | Wenn Sie Abteilungen verwenden |
| `Control account` | Wenn Sie benutzerdefinierte Bestandskonten für Mitarbeiter angelegt haben |
| `Inactive` | Blendet jemanden aus, der ausgeschieden ist. Die Historie bleibt erhalten. Entfernen Sie das Häkchen, wenn die Person zurückkommt |

Wenn Sie einem Mitarbeiter an dem Tag, an dem Sie mit Manager begonnen haben, Lohn schuldeten oder er Ihnen Geld schuldete, erfassen Sie das unter `Settings` → `Starting Balances` → `Employees`. Siehe [Anfangsbestände](/accountants/starting-balances/).

## Der Saldo des Mitarbeiters

Der Saldo jedes Mitarbeiters steht auf einem Konto namens `Employee clearing account`, das in Ihrer Bilanz unter den Verbindlichkeiten erscheint.

| Was geschieht | Auswirkung auf den Saldo |
|---|---|
| Sie erstellen eine Entgeltabrechnung | Steigt um das Nettogehalt: Sie schulden es dem Mitarbeiter |
| Sie zahlen den Lohn aus | Sinkt |
| Der Mitarbeiter rechnet Auslagen ab, die er selbst bezahlt hat | Steigt |
| Sie geben dem Mitarbeiter einen Vorschuss | Sinkt, möglicherweise unter null: Der Mitarbeiter schuldet Ihnen Geld |

Die Liste zeigt den Saldo und einen Status:

| `Status` | Bedeutung |
|---|---|
| `Paid` | Der Saldo ist null |
| `Unpaid` | Sie schulden dem Mitarbeiter Geld |
| `Paid in advance` | Der Mitarbeiter schuldet Ihnen Geld oder wurde vor einer Entgeltabrechnung bezahlt |

Klicken Sie auf einen Saldo, um die Entgeltabrechnungen und Zahlungen dahinter zu sehen.

Die Schaltfläche `Amount to pay` listet alle Mitarbeiter auf, denen Sie Geld schulden. Das ist am Zahltag praktisch.

## Der übliche Ablauf

1. **Erstellen Sie eine Entgeltabrechnung** für jeden Mitarbeiter für den Abrechnungszeitraum. Sie erfasst die Lohnkosten und das, was Sie schulden. Siehe [Entgeltabrechnungen](/payroll/payslips/).
2. **Bezahlen Sie** jeden Mitarbeiter. Erfassen Sie einen Zahlungsausgang mit `Employee clearing account` und dem Mitarbeiter in der Zeile.
3. **Zahlen Sie an die Steuerbehörde** und die Pensionskassen die Beträge, die Sie einbehalten haben.

## Vorschüsse und Darlehen an Mitarbeiter

Um einen Vorschuss zu geben, erfassen Sie einen Zahlungsausgang auf `Employee clearing account` → den Mitarbeiter. Sein Status wechselt zu `Paid in advance`. Die nächste Entgeltabrechnung verringert den Vorschuss.

Für ein längerfristiges Darlehen, das über viele Monate zurückgezahlt wird, ist Ihnen vielleicht ein eigenes benutzerdefiniertes Bestandskonto für Mitarbeiter lieber, zum Beispiel mit dem Namen „Mitarbeiterdarlehen“, damit Darlehen nicht mit geschuldeten Löhnen vermischt werden. Siehe [Bestandskonten](/accountants/control-accounts/).

Eine andere Möglichkeit ist, das Darlehen aus dem Saldo des Mitarbeiters herauszuhalten und die Rückzahlungen von seinem Lohn abzuziehen:

1. Legen Sie im Kontenplan ein Vermögenskonto an, etwa „Mitarbeiterdarlehen“.
2. Wenn Sie das Darlehen auszahlen, erfassen Sie einen Zahlungsausgang auf dieses Konto.
3. Legen Sie einen [Lohnzahlungsposten](/payroll/payslips/) für einen Abzug an, etwa „Darlehensrückzahlung“, mit „Mitarbeiterdarlehen“ als Konto.
4. Fügen Sie den Abzug in jede Entgeltabrechnung ein, bis das Darlehen zurückgezahlt ist.

Jede Entgeltabrechnung verringert dann das Darlehen und das Nettogehalt des Mitarbeiters um denselben Betrag. Ein gewöhnliches Konto führt eine Gesamtsumme für alle Mitarbeiter, daher eignet sich dieser Weg für ein Unternehmen, das nur wenige Darlehen im Blick behalten muss.

## Berichte

| Bericht | Zeigt |
|---|---|
| `Employee Summary` | Summen der Entgeltabrechnungen je Mitarbeiter über einen Zeitraum |
| `Employee Statements (Transactions)` | Jede Entgeltabrechnung und jede Zahlung für einen Mitarbeiter |
| `Payslip Summary` | Summen jedes Lohnzahlungspostens über einen Zeitraum |
| `Payslip Totals per Item and Employee` | Dasselbe, aufgeschlüsselt nach Mitarbeitern |
