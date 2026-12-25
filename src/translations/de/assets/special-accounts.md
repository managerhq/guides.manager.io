---
title: "Sonderkonten"
description: "Ein flexibler Ort für Darlehen, Kautionen, Sicherheitseinbehalte und alles andere, wofür Sie viele getrennte Salden brauchen."
sourceHash: "d98f10bb54f2"
---
Manchmal brauchen Sie viele Konten derselben Art, jedes mit eigenem Saldo, die weder Kunden noch Lieferanten, Mitarbeiter oder Bankkonten sind. Für jedes ein eigenes Konto im Kontenplan anzulegen, würde Ihre Bilanz überfrachten. Sonderkonten lösen dieses Problem.

Ein Sonderkonto funktioniert wie ein Kunde oder Lieferant: Es hat einen eigenen Saldo, und alle Sonderkonten einer Art ergeben zusammen eine Zeile in der Bilanz.

## Wofür sie sich eignen

| Verwendung | Jedes Sonderkonto ist | Bestandskonto unter |
|---|---|---|
| Darlehen, die Sie aufgenommen haben | Ein Darlehen | Verbindlichkeiten |
| Darlehen, die Sie gewährt haben | Ein Darlehensnehmer | Vermögen |
| Kautionen, die Sie von Kunden oder Mietern halten | Ein Kunde oder Mieter | Verbindlichkeiten |
| Kautionen, die Sie gezahlt haben | Ein Vermieter oder Lieferant | Vermögen |
| Sicherheitseinbehalte aus Verträgen | Ein Vertrag | Vermögen oder Verbindlichkeiten |
| Geld, das Sie treuhänderisch für Mandanten verwalten | Ein Mandant | Verbindlichkeiten |
| Darlehenskonten von Geschäftsführern oder Gesellschaftern | Eine Person | Verbindlichkeiten oder Vermögen |
| Geschenkgutscheine und Kundenguthaben | Ein Gutschein oder Kunde | Verbindlichkeiten |

Sonderkonten sind ausschließlich Bilanzkonten. Für Erträge oder Aufwendungen können sie nicht verwendet werden.

## Einrichten

1. Schalten Sie `Special Accounts` über `Customize` ein.
2. Entscheiden Sie, wohin sie in der Bilanz gehören. Standardmäßig fließt jedes Sonderkonto in eine einzige Zeile namens `Special Accounts` unter dem Vermögen ein. Für Verbindlichkeiten oder um verschiedene Arten zu trennen, legen Sie eigene Bestandskonten an: `Settings` → `Control Accounts`, für Sonderkonten, `New Control Account`, mit einem Namen wie „Darlehensverbindlichkeiten“ und der richtigen Bilanzgruppe. Siehe [Bestandskonten](/accountants/control-accounts/).
3. Klicken Sie auf `New Special Account`.

| Feld | Was Sie eintragen |
|---|---|
| `Name` | Zum Beispiel „Maschinendarlehen, First Bank“ |
| `Code` | Optional |
| `Currency` | Falls der Saldo in einer Fremdwährung geführt wird |
| `Tax Code` | Ein Standard-Steuersatz für Geschäftsfälle auf dem Konto, falls gewünscht |
| `Division` | Falls Sie Abteilungen verwenden |
| `Control account` | Das Bestandskonto, in das es einfließt |

## Verwenden

Wählen Sie in einer beliebigen Zeile eines Zahlungseingangs, eines Zahlungsausgangs, einer Rechnung oder einer Buchung das Bestandskonto (zum Beispiel „Darlehensverbindlichkeiten“) und dann das Sonderkonto.

::: example Ein Darlehen
1. Bestandskonto „Darlehensverbindlichkeiten“ unter den Verbindlichkeiten. Darin das Sonderkonto „Maschinendarlehen, First Bank“.
2. Das Darlehen wird ausgezahlt: Zahlungseingang von 30,000 auf „Darlehensverbindlichkeiten“ → „Maschinendarlehen, First Bank“.
3. Jeden Monat zahlen Sie 900 zurück, davon sind 200 Zinsen: Zahlungsausgang mit zwei Zeilen, 700 auf das Sonderkonto und 200 auf ein Konto „Zinsaufwand“.

Der Tab `Special Accounts` zeigt den Saldo, den Sie noch schulden.
:::

::: example Die Kaution eines Kunden
1. Bestandskonto „Erhaltene Kundenkautionen“ unter den Verbindlichkeiten. Ein Sonderkonto je Kunde.
2. Kaution erhalten: Zahlungseingang auf das Sonderkonto.
3. Kaution zurückgezahlt: Zahlungsausgang auf das Sonderkonto.
:::

::: example Treuhänderisch verwaltetes Geld
Eine Hausverwalterin zieht die Miete für die Eigentümer der Gebäude ein, die sie betreut. Sie legt ein Bestandskonto „Verbindlichkeiten aus Treuhandgeldern“ unter den Verbindlichkeiten an und ein Sonderkonto für jede Immobilie. Eingehende Miete geht auf das Sonderkonto der Immobilie. Geld, das an den Eigentümer weitergeleitet oder für die Immobilie ausgegeben wird, geht davon ab. Die Bilanz zeigt eine einzige Zeile, ganz gleich, wie viele Immobilien sie verwaltet, und der Tab `Special Accounts` zeigt, was für jede einzelne gehalten wird.
:::

::: example Kundenguthaben
1. Bestandskonto „Kundenguthaben“ unter den Verbindlichkeiten. Ein Sonderkonto für jeden Geschenkgutschein oder Kunden.
2. Ein Geschenkgutschein wird für 400 verkauft: Zahlungseingang auf das Sonderkonto.
3. Der Kunde kauft etwas für 500 und löst den Gutschein ein: ein Zahlungseingang mit zwei Zeilen, 500 auf Ihr Erlöskonto und −400 auf das Sonderkonto. Der Kunde zahlt die restlichen 100.

Das Sonderkonto steht wieder auf null, dasselbe Guthaben kann also nicht zweimal verwendet werden. Den Saldo eines Kunden können Sie im Tab `Special Accounts` nachschlagen, auch wenn er den Gutschein vergessen hat.
:::

Wenn ein Sonderkonto nicht mehr gebraucht wird, etwa bei einem zurückgezahlten Darlehen, bearbeiten Sie es und setzen Sie das Häkchen bei `Inactive`. Es lässt sich nicht löschen, solange Geschäftsfälle darauf verweisen.

## Sonderkonto oder etwas anderes?

| Sie brauchen | Verwenden Sie |
|---|---|
| Ein oder zwei Darlehen | Ein einfaches Verbindlichkeitenkonto im Kontenplan genügt |
| Viele Salden derselben Art | Sonderkonten |
| Einen Saldo je Inhaber | [Kapitalkonten](/assets/capital-accounts/) |
| Einen Saldo je Kunde für Waren und Dienstleistungen | [Kunden](/sales/customers/) |
| Eine Vorauszahlung eines Kunden auf eine Rechnung | Das eigene Konto des Kunden: siehe [Zahlungen erhalten](/sales/getting-paid/) |
