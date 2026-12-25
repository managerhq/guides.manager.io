---
title: "Jahresabschluss und Gewinnrücklagen"
description: "Manager kennt keine Abschlussbuchung. Wie die Gewinnrücklagen funktionieren, was am Ende eines Geschäftsjahres zu tun ist, und eine Prüfliste."
navTitle: "Jahresabschluss"
sourceHash: "44fa56712d7b"
---
In vielen Buchhaltungssystemen „schließen Sie das Jahr ab“: Ein Vorgang überträgt den Jahresgewinn in die Gewinnrücklagen und setzt die Ertrags- und Aufwandskonten auf null zurück. Manager hat keinen solchen Vorgang, weil es keinen braucht.

## So funktioniert es

Jeder Betrag, der auf ein Ertrags- oder Aufwandskonto gebucht wird, wird im selben Augenblick auch im Konto `Retained earnings` in der Bilanz mitgezählt.

Das heißt:

- **Die Bilanz enthält immer den bisherigen Gewinn.** Zu jedem Datum besteht das Konto `Retained earnings` aus allen Gewinnen und Verlusten, die bis zu diesem Datum je erfasst wurden, zuzüglich allem, was direkt auf `Retained earnings` gebucht wurde.
- **Die Gewinn- und Verlustrechnung summiert lediglich einen Zeitraum.** Für den 1. Januar bis 31. Dezember zeigt sie dieses Jahr. Ein neues Jahr beginnt bei null, weil Sie andere Daten abfragen.

::: owner
Denken Sie an ein Auto. Der Kilometerzähler zeigt jeden Kilometer, der je gefahren wurde: Das sind die Gewinnrücklagen. Der Tageskilometerzähler zeigt die Kilometer, seit Sie zuletzt zu zählen begonnen haben: Das ist die Gewinn- und Verlustrechnung. Ein neues Jahr zu beginnen heißt, den Knopf des Tageskilometerzählers zu drücken. Am Kilometerzähler ändert sich nichts.
:::

Auf der Registerkarte `Summary` steckt der Wert `Net profit (loss)` rechts bereits im Konto `Retained earnings` links.

## Was der „Jahreswechsel“ in Manager bedeutet

Nur eines: Sie ändern die Daten, die Sie betrachten.

1. Klicken Sie auf der Registerkarte `Summary` auf `Edit`.
2. Setzen Sie das Häkchen bei `Show balances for specified period`.
3. Stellen Sie das Feld `From` auf den ersten Tag des neuen Geschäftsjahres.
4. Klicken Sie auf `Update`.

Für Berichte legen Sie einen neuen Bericht an oder kopieren den des Vorjahres und ändern seine Daten.

## Den Jahresgewinn getrennt von früheren Jahren sehen

Die Bilanz zeigt für `Retained earnings` eine einzige Zahl. Wie sie sich zusammensetzt, sehen Sie unter `Reports` → `Statement of Changes in Equity`. Für die Gewinnrücklagen zeigt der Bericht den Saldo zu Beginn der Periode, den Gewinn oder Verlust der Periode, sonstige Bewegungen und den Saldo am Ende.

## Gewinn auf die Inhaber übertragen

Was mit dem Gewinn geschieht, hängt von der Art des Unternehmens ab. Nichts davon geschieht automatisch.

| Unternehmen | Was üblicherweise geschieht | Wie |
|---|---|---|
| Einzelunternehmen | Der Gewinn gehört dem Inhaber. Viele belassen ihn im Konto `Retained earnings`; manche übertragen ihn auf das Kapitalkonto des Inhabers | Buchung: `Retained earnings` im Soll, `Capital Accounts` → Inhaber im Haben |
| Personengesellschaft | Der Gewinn wird nach dem Gesellschaftsvertrag auf die Gesellschafter verteilt | Buchung: `Retained earnings` im Soll, das Kapitalkonto jedes Gesellschafters im Haben |
| Kapitalgesellschaft | Der Gewinn bleibt im Konto `Retained earnings`, bis eine Dividende beschlossen wird | Buchung: `Retained earnings` im Soll, ein Konto „Dividendenverbindlichkeiten“ im Haben |

Ausgearbeitete Beispiele finden Sie unter [Buchungen](/accountants/journal-entries/).

## Eine einfachere Einrichtung für Einzelunternehmen

Wenn Sie der einzige Inhaber sind, gehört Ihnen der gesamte Gewinn und damit auch alles im Konto `Retained earnings`. Sie können dann ganz auf Kapitalkonten und Übertragungen zum Jahresende verzichten.

1. Gehen Sie zu `Settings` → `Chart of Accounts`, klicken Sie neben `Retained earnings` auf `Edit` und benennen Sie das Konto um, zum Beispiel in „Eigenkapital des Inhabers“.
2. Wenn Sie Geld in das Unternehmen einbringen, erfassen Sie den Zahlungseingang auf diesem Konto. Wenn Sie Geld entnehmen, erfassen Sie den Zahlungsausgang darauf.
3. Geben Sie diesen Positionen eine einheitliche Beschreibung, etwa „Entnahmen“ und „Einlagen“.

Die Bilanz hat dann eine einzige Eigenkapitalzeile. Um zu sehen, wie viel Sie in diesem Jahr entnommen haben, erstellen Sie für das Jahr den Bericht `Statement of Changes in Equity`: Bewegungen auf dem Konto werden nach Beschreibung summiert, sodass alle Positionen mit der Beschreibung „Entnahmen“ als eine Zahl neben dem Jahresgewinn erscheinen.

Das eignet sich nur für ein Unternehmen mit einem einzigen Inhaber. Bei Gesellschaftern oder Anteilseignern müssen Sie den Anteil jeder Person kennen, und dafür gibt es [Kapitalkonten](/assets/capital-accounts/).

## Prüfliste zum Jahresende

| Schritt | Anleitung |
|---|---|
| Jedes Bankkonto zum Bilanzstichtag mit seinem Kontoauszug abstimmen | [Bankabstimmung](/banking/reconciliation/) |
| Das Konto `Suspense` und nicht kategorisierte Bankumsätze bereinigen | [Das Interimskonto](/accountants/suspense/) |
| Den Bericht `Aged Receivables` durchsehen. Forderungen ausbuchen, die nicht mehr bezahlt werden | [Kunden](/sales/customers/) |
| Den Bericht `Aged Payables` durchsehen. Auf noch nicht erfasste Lieferantenrechnungen prüfen | [Lieferanten](/purchases/suppliers/) |
| Den Bestand zählen. Fehlmengen ausbuchen. Die Funktion `Inventory Cost Correction` ausführen | [Bewertung des Lagerbestands](/inventory/costing/) |
| Die Abschreibung für das Jahr erfassen | [Sachanlagen und Abschreibung](/assets/fixed-assets/) |
| Abgrenzungen und Vorauszahlungen erfassen | [Buchungen](/accountants/journal-entries/) |
| Wechselkurse zum Bilanzstichtag erfassen, wenn Sie Fremdwährungen haben | [Währungen einrichten](/currencies/setup/) |
| Das Konto `Tax payable` mit Ihren Steuererklärungen abgleichen | [Steuerberichte](/tax/tax-reports/) |
| Gewinn- und Verlustrechnung, Bilanz und Saldenbilanz erstellen | [Geschäftsberichte](/reports/financial-statements/) |
| Eine Datensicherung erstellen und aufbewahren | [Sichern und Wiederherstellen](/admin/backup/) |
| Das Abschlussdatum auf den Bilanzstichtag setzen | [Abschlussdatum](/accountants/lock-date/) |
| Den Zeitraum der Registerkarte `Summary` auf das neue Jahr umstellen | Siehe oben |
