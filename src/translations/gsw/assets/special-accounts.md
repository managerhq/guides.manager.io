---
title: "Spezialkonten"
description: "Ein flexibler Ort für Darlehen, Depots, Rückbehalte und alles andere, wofür Sie viele getrennte Saldi brauchen."
sourceHash: "d98f10bb54f2"
---
Manchmal brauchen Sie viele Konten derselben Art, jedes mit eigenem Saldo, die weder Kunden noch Lieferanten, weder Angestellte noch Bankkonten sind. Für jedes ein eigenes Konto im Kontenplan zu erstellen, würde Ihre Bilanz überladen. Spezialkonten lösen dieses Problem.

Ein Spezialkonto funktioniert wie ein Kunde oder ein Lieferant: Es hat seinen eigenen Saldo, und alle Spezialkonten einer Art ergeben zusammen eine Zeile in der Bilanz.

## Wofür sie sich eignen

| Verwendung | Jedes Spezialkonto ist | Kontrollkonto unter |
|---|---|---|
| Darlehen, die Sie aufgenommen haben | Ein Darlehen | Fremdkapital (in Manager «Passiven») |
| Darlehen, die Sie gewährt haben | Ein Darlehensnehmer | Aktiven (in Manager «Vermögen») |
| Sicherheitsdepots, die Sie von Kunden oder Mietern halten | Ein Kunde oder Mieter | Fremdkapital |
| Depots, die Sie bezahlt haben | Ein Vermieter oder Lieferant | Aktiven |
| Rückbehalte aus Verträgen | Ein Vertrag | Aktiven oder Fremdkapital |
| Geld, das Sie treuhänderisch für Klienten halten | Ein Klient | Fremdkapital |
| Darlehenskonten von Verwaltungsräten oder Aktionären | Eine Person | Fremdkapital oder Aktiven |
| Geschenkkarten und Kundenguthaben | Eine Karte oder ein Kunde | Fremdkapital |

Spezialkonten sind reine Bilanzkonten. Für Ertrag oder Aufwand können sie nicht verwendet werden.

## Einrichten

1. Schalten Sie `Special Accounts` über `Customize` ein.
2. Entscheiden Sie, wohin sie in der Bilanz gehören. Standardmässig fliessen alle Spezialkonten in eine einzige Zeile namens `Special Accounts` unter den Aktiven. Für Fremdkapital, oder um verschiedene Arten zu trennen, erstellen Sie eigene Kontrollkonten: `Settings` → `Control Accounts`, für Spezialkonten, `New Control Account`, mit einem Namen wie «Darlehensschulden» und der richtigen Bilanzgruppe. Siehe [Kontrollkonten](/accountants/control-accounts/).
3. Klicken Sie auf `New Special Account`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Zum Beispiel «Maschinendarlehen, First Bank» |
| `Code` | Freiwillig |
| `Currency` | Falls der Saldo in einer Fremdwährung geführt wird |
| `Tax Code` | Ein Standard-Steuerkennzeichen für Transaktionen auf dem Konto, falls es eines gibt |
| `Division` | Falls Sie Abteilungen verwenden |
| `Control account` | Das Kontrollkonto, in das es einfliesst |

## Verwenden

Wählen Sie auf einer beliebigen Zeile einer Quittung, einer Zahlung, einer Rechnung oder eines Journaleintrags das Kontrollkonto (zum Beispiel «Darlehensschulden») und danach das Spezialkonto.

::: example Ein Darlehen
1. Kontrollkonto «Darlehensschulden» im Fremdkapital. Darin das Spezialkonto «Maschinendarlehen, First Bank».
2. Das Darlehen trifft ein: Quittung von 30,000 auf «Darlehensschulden» → «Maschinendarlehen, First Bank».
3. Jeden Monat zahlen Sie 900 zurück, wovon 200 Zins sind: Zahlung mit zwei Zeilen, 700 auf das Spezialkonto und 200 auf ein Konto «Zinsaufwand».

Der Reiter `Special Accounts` zeigt den Saldo, der noch geschuldet ist.
:::

::: example Das Sicherheitsdepot eines Kunden
1. Kontrollkonto «Erhaltene Kundendepots» im Fremdkapital. Ein Spezialkonto pro Kunde.
2. Depot erhalten: Quittung auf das Spezialkonto.
3. Depot zurückbezahlt: Zahlung auf das Spezialkonto.
:::

::: example Treuhänderisch gehaltenes Geld
Eine Liegenschaftsverwalterin zieht die Mieten für die Eigentümer der Gebäude ein, die sie betreut. Sie erstellt ein Kontrollkonto «Treuhandgelder» im Fremdkapital und ein Spezialkonto für jede Liegenschaft. Erhaltene Mieten gehen auf das Spezialkonto der Liegenschaft. Geld, das an den Eigentümer weitergeleitet oder für die Liegenschaft ausgegeben wird, geht davon ab. Die Bilanz zeigt eine einzige Zeile, egal wie viele Liegenschaften sie verwaltet, und der Reiter `Special Accounts` zeigt, was für jede gehalten wird.
:::

::: example Kundenguthaben
1. Kontrollkonto «Kundenguthaben» im Fremdkapital. Ein Spezialkonto für jede Geschenkkarte oder jeden Kunden.
2. Eine Geschenkkarte wird für 400 verkauft: Quittung auf das Spezialkonto.
3. Der Kunde kauft etwas für 500 und setzt die Karte ein: eine Quittung mit zwei Zeilen, 500 auf Ihr Verkaufskonto und −400 auf das Spezialkonto. Die restlichen 100 bezahlt der Kunde.

Das Spezialkonto steht wieder auf null, das Guthaben kann also nicht zweimal verwendet werden. Den Saldo eines Kunden können Sie im Reiter `Special Accounts` nachschlagen, auch wenn er die Karte vergessen hat.
:::

Wenn ein Spezialkonto erledigt ist, etwa ein zurückbezahltes Darlehen, bearbeiten Sie es und setzen Sie das Häkchen bei `Inactive`. Solange Transaktionen darauf verweisen, kann es nicht gelöscht werden.

## Spezialkonto oder etwas anderes?

| Sie brauchen | Verwenden Sie |
|---|---|
| Ein oder zwei Darlehen | Ein einfaches Fremdkapitalkonto im Kontenplan genügt |
| Viele Saldi derselben Art | Spezialkonten |
| Einen Saldo pro Inhaber | [Kapitalkonten](/assets/capital-accounts/) |
| Einen Saldo pro Kunde für Waren und Dienstleistungen | [Kunden](/sales/customers/) |
| Eine Vorauszahlung eines Kunden an eine Rechnung | Das eigene Konto des Kunden: siehe [Zahlungen von Kunden erfassen](/sales/getting-paid/) |
