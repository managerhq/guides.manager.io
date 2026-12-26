---
title: "Sich zurechtfinden"
description: "Die Bereiche des Bildschirms und die Schaltflächen, die in jedem Reiter gleich funktionieren."
sourceHash: "026399421cb0"
---
Manager sieht auf jedem Bildschirm gleich aus. Wenn Sie wissen, wie ein Reiter funktioniert, kennen Sie alle.

## Der Bildschirm «Unternehmen»

Das ist der erste Bildschirm. Er listet Ihre Unternehmen auf. Klicken Sie auf einen Namen, um eines zu öffnen.

Oben quer über den Bildschirm:

| Element | Wozu es dient |
|---|---|
| `Businesses` | Zurück zur Liste der Unternehmen |
| `Users` | Personen, die sich anmelden können (Server- und Cloud-Edition) |
| `Extensions` | Zusatzmodule, darunter länderspezifische Steuereinrichtungen |
| `Support` | Wo Sie Hilfe erhalten |

Die obere Leiste enthält ausserdem einen Sprachumschalter und einen Schalter für den Dunkelmodus. In der Server- und der Cloud-Edition zeigt sie Ihren Namen und `Logout`.

## In einem Unternehmen

| Bereich des Bildschirms | Was er enthält |
|---|---|
| Oben links | Der Name des Unternehmens, mit `Rename` |
| Oben rechts | `Backup`, `History`, `Emails` und `Attachments`, sobald Sie welche haben |
| Linke Seite | Die Reiter. Eine Zahl neben einem Reiter gibt an, wie viele Einträge er enthält |
| Unter den Reitern | `Customize`, womit Sie Reiter ein- und ausschalten |
| Rechte Seite | Der Reiter, in dem Sie arbeiten |
| Unten auf jedem Bildschirm | Die Version von Manager, die Sie verwenden, in Grau |

Auf der Zeile über dem Reiter, in dem Sie arbeiten, sitzen zwei kleine Symbole:

| Symbol | Was es bewirkt |
|---|---|
| Drei Balken | Verkleinert die Reiter links zu Symbolen, damit auf einem kleinen Bildschirm mehr Platz bleibt. Zeigen Sie auf ein Symbol, um den Namen des Reiters zu sehen. Klicken Sie erneut auf die Balken, um die Namen wieder einzublenden |
| Maske | Macht die Zahlen in `Summary` und in Listen unscharf, für den Fall, dass jemand Ihren Bildschirm sehen kann: ein Kunde an der Theke, ein Besucher an Ihrem Schreibtisch. Ein Banner meldet `Obscure mode is on. Financial figures are concealed.` Zeigen Sie auf eine Zahl, um nur diese eine zu lesen. Formulare, Ansichten und Berichte werden nicht unscharf gemacht |

Beide Einstellungen merkt sich Ihr Browser. Sie werden nicht im Unternehmen gespeichert.

## Ein Reiter ist eine Liste

Klicken Sie auf einen Reiter wie `Customers`, und Sie erhalten eine Liste. Jede Liste funktioniert gleich.

| Bedienelement | Wo | Was es bewirkt |
|---|---|---|
| `New Customer`, `New Receipt`, … | Oben rechts, blau | Öffnet ein leeres Formular, um einen Eintrag hinzuzufügen |
| `Search` | Oben rechts | Blendet Zeilen aus, die Ihre Eingabe nicht enthalten |
| `Edit` | Am Anfang jeder Zeile | Öffnet das Formular, um den Eintrag zu ändern |
| `View` | Am Anfang jeder Zeile | Zeigt das fertige Dokument, bereit zum Drucken oder zum Versenden per E-Mail |
| Spaltenüberschriften | Oben in der Liste | Klicken Sie darauf, um zu sortieren |
| Blaue Zahlen | In der Liste | Klicken Sie darauf, um zu sehen, woraus sie sich zusammensetzen |
| `Edit columns` | Unten rechts | Wählen Sie, welche Spalten die Liste zeigt und in welcher Reihenfolge |
| `Form Defaults` | Unten rechts | Legen Sie Werte fest, mit denen neue Einträge beginnen sollen |
| `Batch Operations` | Unten rechts | Viele Einträge auf einmal erstellen, ändern oder löschen |
| `Copy to clipboard` | Unten rechts | Kopiert die Liste, damit Sie sie in eine Tabellenkalkulation einfügen können |

Die letzten vier werden in [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) behandelt.

## Ein Formular erstellt oder ändert einen Eintrag

Formulare haben Felder von oben nach unten und Schaltflächen am unteren Rand.

| Schaltfläche | Was sie bewirkt |
|---|---|
| `Create` | Speichert einen neuen Eintrag |
| `Create & add another` | Speichert ihn und öffnet ein leeres Formular für den nächsten |
| `Update` | Speichert Änderungen an einem bestehenden Eintrag |
| `Delete` | Entfernt den Eintrag. Manager fragt zuerst `Are you sure?` |

Was Sie über Formulare wissen sollten:

- **Kontrollkästchen blenden weitere Felder ein.** Viele optionale Funktionen sind ein Kontrollkästchen. Kreuzen Sie es an, und die Felder für diese Funktion erscheinen. Wenn Sie ein Feld, das in einer Anleitung beschrieben ist, nicht finden, suchen Sie nach einem Kontrollkästchen mit diesem Namen.
- **Felder erscheinen erst, wenn sie verwendet werden können.** `Tax Code` erscheint erst, nachdem Sie ein Steuerkennzeichen angelegt haben. `Currency` erscheint erst, nachdem Sie eine Fremdwährung hinzugefügt haben. `Division` erscheint erst, nachdem Sie eine Abteilung angelegt haben.
- **Zeilen.** Dokumente wie Rechnungen haben Zeilen. Klicken Sie auf `Add line`, um eine weitere hinzuzufügen.
- **Was in Gebrauch ist, können Sie nicht löschen.** Wenn Sie versuchen, einen Kunden zu löschen, der Rechnungen hat, lehnt Manager das ab und listet die Rechnungen auf.

## Eine Ansicht zeigt das fertige Dokument

Klicken Sie in einer Zeile auf `View`, um das Dokument so zu sehen, wie Ihr Kunde es sehen würde. Die Schaltflächen am oberen Rand:

| Schaltfläche | Was sie bewirkt |
|---|---|
| `Edit` | Zurück zum Formular |
| `Clone` | Beginnt ein neues Dokument der gleichen Art mit dem gleichen Inhalt |
| `Copy to` | Beginnt aus diesem Dokument eines von anderer Art. Zum Beispiel wird aus einer Offerte ein Verkaufsauftrag und daraus eine Debitorenrechnung |
| `Print` | Druckt es |
| `PDF` | Lädt es als PDF-Datei herunter |
| `Email` | Versendet es als PDF per E-Mail. Wird angezeigt, nachdem Sie den [E-Mail-Versand](/customize/email/) eingerichtet haben |

Manager hält das Dokument so einfach wie Ihre Eingaben. Eine Spalte, die keine Zeile verwendet, wird weggelassen: Eine Rechnung, deren Zeilen keinen Wert unter `Qty` haben, wird ohne die Spalten für Menge und Einzelpreis gedruckt.

In der Ansicht eines Eintrags können Sie ihm Dateien anhängen, etwa den Scan einer Lieferantenrechnung. Die kleine Schaltfläche `History` am unteren Rand einer Ansicht listet jede Änderung auf, die an diesem Eintrag vorgenommen wurde. Siehe [Verlauf](/admin/history-and-updates/).

## Blaue Zahlen sind Links

Fast jede Summe in Manager lässt sich anklicken. Klicken Sie im Reiter `Summary` auf einen Saldo, um die Buchungen zu sehen, aus denen er besteht. Klicken Sie im Reiter `Customers` bei einem Kunden auf die Zahl unter `Accounts receivable`, um seine Rechnungen und Zahlungen zu sehen. Das nennt man Drilldown, und es ist der schnellste Weg, die Frage «Woher kommt diese Zahl?» zu beantworten.

## Einstellungen

Der Reiter `Settings` besteht aus Kacheln in alphabetischer Reihenfolge. Diejenigen, die Sie bereits verwenden, stehen oben. Diejenigen, die Sie noch nicht verwendet haben, sind abgeblendet und stehen unter einer Linie. Einige Kacheln erscheinen erst, nachdem Sie den Reiter eingeschaltet haben, zu dem sie gehören: `Inventory Kits` zum Beispiel braucht den Reiter `Inventory Items`. Die ganze Liste finden Sie unter [Alle Einstellungen](/reference/settings/).

## Hilfe erhalten

- Durchsuchen Sie diese Anleitungen mit dem Suchfeld oben auf dieser Seite.
- Fragen Sie im [Forum](https://forum.manager.io).
