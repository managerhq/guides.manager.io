---
title: "Jahresabschluss und Gewinnvortrag"
navTitle: "Jahresabschluss"
description: "Manager kennt keine Abschlussbuchung. Wie der Gewinnvortrag funktioniert, was am Ende eines Geschäftsjahres zu tun ist, und eine Checkliste."
sourceHash: "44fa56712d7b"
---
In vielen Buchhaltungssystemen «schliesst man das Jahr ab»: Ein Vorgang überträgt den Jahresgewinn in den Gewinnvortrag und setzt die Ertrags- und Aufwandkonten auf null zurück. Manager hat keinen solchen Vorgang, weil es keinen braucht. Das Konto für den Gewinnvortrag heisst in Manager «Rückstellungen».

## So funktioniert es

Jeder Betrag, der auf ein Ertrags- oder Aufwandkonto gebucht wird, wird im selben Moment auch in `Retained earnings` in der Bilanz mitgezählt.

Das heisst:

- **Die Bilanz enthält immer den bisherigen Gewinn.** An jedem Datum ist `Retained earnings` der gesamte Gewinn und Verlust, der bis zu diesem Datum je erfasst wurde, plus alles, was direkt auf `Retained earnings` gebucht wurde.
- **Die Erfolgsrechnung summiert bloss einen Zeitraum.** Für den 1. Januar bis 31. Dezember zeigt sie dieses Jahr. Ein neues Jahr beginnt bei null, weil Sie andere Daten verlangen.

::: owner
Denken Sie an ein Auto. Der Kilometerzähler zeigt jeden Kilometer, der je gefahren wurde: Das ist der Gewinnvortrag. Der Tageskilometerzähler zeigt die Kilometer, seit Sie das letzte Mal neu zu zählen begonnen haben: Das ist die Erfolgsrechnung. Ein neues Jahr zu beginnen heisst, den Knopf des Tageskilometerzählers zu drücken. Mit dem Kilometerzähler geschieht nichts.
:::

Auf dem Reiter `Summary` ist `Net profit (loss)` rechts bereits in `Retained earnings` links enthalten.

## Was der «Jahreswechsel» in Manager bedeutet

Nur eines: Ändern Sie die Daten, die Sie betrachten.

1. Klicken Sie auf dem Reiter `Summary` auf `Edit`.
2. Setzen Sie das Häkchen bei `Show balances for specified period`.
3. Setzen Sie `From` auf den ersten Tag des neuen Geschäftsjahres.
4. Klicken Sie auf `Update`.

Für Berichte erstellen Sie einen neuen Bericht, oder Sie duplizieren den des Vorjahres und ändern seine Daten.

## Den Jahresgewinn getrennt von früheren Jahren sehen

Die Bilanz zeigt für `Retained earnings` eine einzige Zahl. Um zu sehen, wie sie sich zusammensetzt, verwenden Sie `Reports` → `Statement of Changes in Equity`. Für den Gewinnvortrag zeigt dieser Bericht den Saldo zu Beginn der Periode, den Gewinn oder Verlust der Periode, die übrigen Bewegungen und den Saldo am Ende.

## Den Gewinn an die Inhaber übertragen

Was mit dem Gewinn geschieht, hängt von der Art des Unternehmens ab. Nichts davon geschieht automatisch.

| Unternehmen | Was üblicherweise geschieht | Wie |
|---|---|---|
| Einzelunternehmen | Der Gewinn gehört dem Inhaber. Viele lassen ihn in `Retained earnings`; manche übertragen ihn auf das Kapitalkonto des Inhabers | Journaleintrag: `Retained earnings` im Soll, `Capital Accounts` → Inhaber im Haben |
| Personengesellschaft | Der Gewinn wird gemäss Vertrag unter den Gesellschaftern aufgeteilt | Journaleintrag: `Retained earnings` im Soll, das Kapitalkonto jedes Gesellschafters im Haben |
| Kapitalgesellschaft | Der Gewinn bleibt in `Retained earnings`, bis eine Dividende beschlossen wird | Journaleintrag: `Retained earnings` im Soll, ein Konto «Geschuldete Dividenden» im Haben |

Durchgerechnete Beispiele finden Sie unter [Journaleinträge](/accountants/journal-entries/).

## Eine einfachere Lösung für Einzelunternehmen

Wenn Sie der einzige Inhaber sind, gehört der ganze Gewinn Ihnen und ebenso alles, was in `Retained earnings` steht. Sie können dann ganz auf Kapitalkonten und Übertragungen zum Jahresende verzichten.

1. Gehen Sie zu `Settings` → `Chart of Accounts`, klicken Sie neben `Retained earnings` auf `Edit` und benennen Sie das Konto um, zum Beispiel in «Eigenkapital des Inhabers».
2. Wenn Sie Geld ins Unternehmen einlegen, erfassen Sie die Quittung gegen dieses Konto. Wenn Sie Geld entnehmen, erfassen Sie die Zahlung dagegen.
3. Geben Sie diesen Zeilen eine einheitliche Beschreibung, etwa «Privatbezüge» und «Kapitaleinlagen».

Die Bilanz hat dann eine einzige Eigenkapitalzeile. Um zu sehen, wie viel Sie in diesem Jahr bezogen haben, erstellen Sie für das Jahr den Bericht `Statement of Changes in Equity`: Die Bewegungen auf dem Konto werden nach Beschreibung zusammengezählt, sodass alle Zeilen mit der Beschreibung «Privatbezüge» als eine Zahl neben dem Jahresgewinn erscheinen.

Das eignet sich nur für ein Unternehmen mit einem einzigen Inhaber. Bei Gesellschaftern oder Aktionären müssen Sie den Anteil jeder Person kennen, und dafür sind [Kapitalkonten](/assets/capital-accounts/) da.

## Checkliste zum Jahresende

| Schritt | Anleitung |
|---|---|
| Jedes Bankkonto per Abschlussstichtag mit seinem Bankauszug abstimmen | [Bankabstimmung](/banking/reconciliation/) |
| `Suspense` und nicht kategorisierte Banktransaktionen bereinigen | [Das Interimskonto](/accountants/suspense/) |
| `Aged Receivables` durchsehen. Forderungen ausbuchen, die nicht bezahlt werden | [Kunden](/sales/customers/) |
| `Aged Payables` durchsehen. Prüfen, ob Kreditorenrechnungen noch nicht erfasst sind | [Lieferanten](/purchases/suppliers/) |
| Lager zählen. Fehlmengen ausbuchen. `Inventory Cost Correction` ausführen | [Bewertung des Lagerbestands](/inventory/costing/) |
| Abschreibungen für das Jahr erfassen | [Anlagevermögen und Abschreibung](/assets/fixed-assets/) |
| Aktive und passive Rechnungsabgrenzungen erfassen | [Journaleinträge](/accountants/journal-entries/) |
| Wechselkurse per Abschlussstichtag erfassen, falls Sie Fremdwährungen haben | [Währungen einrichten](/currencies/setup/) |
| `Tax payable` mit Ihren Steuererklärungen abgleichen | [Steuerberichte](/tax/tax-reports/) |
| Erfolgsrechnung, Bilanz und Probebilanz erstellen | [Finanzberichte](/reports/financial-statements/) |
| Ein Backup erstellen und aufbewahren | [Sichern und wiederherstellen](/admin/backup/) |
| Das Sperrdatum auf den Abschlussstichtag setzen | [Sperrdatum](/accountants/lock-date/) |
| Die Periode von `Summary` auf das neue Jahr verschieben | Siehe oben |
