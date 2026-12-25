---
title: "Sich zurechtfinden"
description: "Die Bereiche des Bildschirms und die Schaltflächen, die in jedem Tab gleich funktionieren."
sourceHash: "026399421cb0"
---
Manager sieht auf jedem Bildschirm gleich aus. Wenn Sie wissen, wie ein Tab funktioniert, kennen Sie alle.

## Der Bildschirm „Firmen“

Das ist der erste Bildschirm. Er führt Ihre Firmen auf. Klicken Sie auf einen Namen, um eine Firma zu öffnen.

In der oberen Leiste:

| Element | Wozu es dient |
|---|---|
| `Businesses` | Zurück zur Liste der Firmen |
| `Users` | Personen, die sich anmelden können (Server- und Cloud-Edition) |
| `Extensions` | Zusatzmodule, darunter länderspezifische Steuereinrichtungen |
| `Support` | Wo Sie Hilfe bekommen |

In der oberen Leiste finden Sie außerdem einen Schalter für die Sprache und einen für den Dunkelmodus. In der Server- und der Cloud-Edition stehen dort auch Ihr Name und `Logout`.

## Innerhalb einer Firma

| Bereich des Bildschirms | Was dort steht |
|---|---|
| Oben links | Der Name der Firma, mit `Rename` |
| Oben rechts | `Backup`, `History`, `Emails` und `Attachments`, sobald es Anhänge gibt |
| Linke Seite | Die Tabs. Die Zahl neben einem Tab gibt an, wie viele Datensätze er enthält |
| Unter den Tabs | `Customize`, womit Sie Tabs ein- und ausschalten |
| Rechte Seite | Der Tab, in dem Sie gerade arbeiten |
| Unten auf jedem Bildschirm | Die Version von Manager, die Sie verwenden, in grauer Schrift |

In der Zeile über dem Tab, in dem Sie arbeiten, sitzen zwei kleine Symbole:

| Symbol | Was es bewirkt |
|---|---|
| Drei Balken | Verkleinert die Tabs auf der linken Seite zu Symbolen, damit auf einem kleinen Bildschirm mehr Platz bleibt. Zeigen Sie auf ein Symbol, um den Namen des Tabs zu sehen. Klicken Sie erneut auf die Balken, um die Namen wieder einzublenden |
| Maske | Macht die Zahlen im Tab `Summary` und in Listen unkenntlich, wenn jemand auf Ihren Bildschirm sehen kann: ein Kunde an der Theke, ein Besucher an Ihrem Schreibtisch. Ein Hinweisbalken meldet `Obscure mode is on. Financial figures are concealed.` Zeigen Sie auf eine Zahl, um nur diese eine zu lesen. Formulare, Ansichten und Berichte werden nicht unkenntlich gemacht |

Beide Einstellungen merkt sich Ihr Browser. Sie werden nicht in der Firma gespeichert.

## Ein Tab ist eine Liste

Klicken Sie auf einen Tab wie `Customers`, und Sie erhalten eine Liste. Jede Liste funktioniert gleich.

| Bedienelement | Wo | Was es bewirkt |
|---|---|---|
| `New Customer`, `New Receipt`, … | Oben rechts, blau | Öffnet ein leeres Formular, um einen Datensatz hinzuzufügen |
| `Search` | Oben rechts | Blendet Zeilen aus, die Ihre Eingabe nicht enthalten |
| `Edit` | Am Anfang jeder Zeile | Öffnet das Formular, um den Datensatz zu ändern |
| `View` | Am Anfang jeder Zeile | Zeigt den fertigen Beleg, bereit zum Drucken oder zum Versand per E-Mail |
| Spaltenüberschriften | Oben in der Liste | Anklicken, um zu sortieren |
| Blaue Zahlen | In der Liste | Anklicken, um zu sehen, woraus sie sich zusammensetzen |
| `Edit columns` | Unten rechts | Legen Sie fest, welche Spalten die Liste zeigt und in welcher Reihenfolge |
| `Form Defaults` | Unten rechts | Legen Sie Werte fest, mit denen neue Datensätze beginnen sollen |
| `Batch Operations` | Unten rechts | Viele Datensätze auf einmal anlegen, ändern oder löschen |
| `Copy to clipboard` | Unten rechts | Kopiert die Liste, damit Sie sie in eine Tabellenkalkulation einfügen können |

Die letzten vier werden in [Listen und Werkzeuge für viele Datensätze](/customize/lists-and-bulk-tools/) behandelt.

## Ein Formular legt einen Datensatz an oder ändert ihn

Formulare haben von oben nach unten Felder und ganz unten Schaltflächen.

| Schaltfläche | Was sie bewirkt |
|---|---|
| `Create` | Speichert einen neuen Datensatz |
| `Create & add another` | Speichert ihn und öffnet ein leeres Formular für den nächsten |
| `Update` | Speichert Änderungen an einem vorhandenen Datensatz |
| `Delete` | Entfernt den Datensatz. Manager fragt vorher `Are you sure?` |

Was Sie über Formulare wissen sollten:

- **Kontrollkästchen blenden weitere Felder ein.** Viele optionale Funktionen sind ein Kontrollkästchen. Setzen Sie den Haken, und die Felder für diese Funktion erscheinen. Wenn Sie ein Feld nicht finden, das in einer Anleitung beschrieben ist, suchen Sie nach einem Kontrollkästchen mit diesem Namen.
- **Felder erscheinen nur, wenn sie verwendet werden können.** Das Feld `Tax Code` erscheint erst, nachdem Sie einen Steuersatz angelegt haben. Das Feld `Currency` erscheint erst, nachdem Sie eine Fremdwährung hinzugefügt haben. Das Feld `Division` erscheint erst, nachdem Sie eine Abteilung angelegt haben.
- **Positionen.** Belege wie Rechnungen haben Positionen. Klicken Sie auf `Add line`, um eine weitere hinzuzufügen.
- **Was verwendet wird, können Sie nicht löschen.** Wenn Sie versuchen, einen Kunden zu löschen, für den es Rechnungen gibt, lehnt Manager das ab und führt die Rechnungen auf.

## Eine Ansicht zeigt den fertigen Beleg

Klicken Sie in einer Zeile auf `View`, um den Beleg so zu sehen, wie Ihr Kunde ihn sieht. Die Schaltflächen am oberen Rand:

| Schaltfläche | Was sie bewirkt |
|---|---|
| `Edit` | Zurück zum Formular |
| `Clone` | Beginnt einen neuen Beleg derselben Art mit demselben Inhalt |
| `Copy to` | Beginnt aus diesem Beleg einen Beleg anderer Art. Aus einem Angebot wird zum Beispiel eine Auftragsbestätigung und daraus eine Ausgangsrechnung |
| `Print` | Druckt ihn |
| `PDF` | Lädt ihn als PDF-Datei herunter |
| `Email` | Versendet ihn als PDF per E-Mail. Erscheint, nachdem Sie den [E-Mail-Versand](/customize/email/) eingerichtet haben |

Manager hält den Beleg so einfach wie Ihre Eingaben. Eine Spalte, die keine Position verwendet, wird weggelassen: Eine Rechnung, deren Positionen keinen Wert im Feld `Qty` haben, wird ohne die Spalten für Menge und Einzelpreis gedruckt.

In der Ansicht können Sie jedem Datensatz Dateien anhängen, zum Beispiel den Scan einer Lieferantenrechnung. Die kleine Schaltfläche `History` am unteren Rand einer Ansicht führt jede Änderung auf, die an diesem Datensatz vorgenommen wurde. Siehe [Verlauf](/admin/history-and-updates/).

## Blaue Zahlen sind Links

Fast jede Summe in Manager lässt sich anklicken. Klicken Sie im Tab `Summary` auf einen Saldo, um die Transaktionen zu sehen, aus denen er besteht. Klicken Sie im Tab `Customers` bei einem Kunden auf die Zahl in der Spalte `Accounts receivable`, um seine Rechnungen und Zahlungen zu sehen. Das nennt man Drilldown, und es ist der schnellste Weg, die Frage „Woher kommt diese Zahl?“ zu beantworten.

## Einstellungen

Der Tab `Settings` besteht aus Kacheln in alphabetischer Reihenfolge. Die Kacheln, die Sie bereits verwenden, stehen oben. Die noch nicht verwendeten stehen abgeblendet unter einer Linie. Manche Kacheln erscheinen erst, wenn Sie den Tab einschalten, zu dem sie gehören: `Inventory Kits` zum Beispiel setzt den Tab `Inventory Items` voraus. Die vollständige Liste steht in [Alle Einstellungen](/reference/settings/).

## Hilfe bekommen

- Durchsuchen Sie diese Anleitungen mit dem Suchfeld oben auf dieser Seite.
- Fragen Sie im [Forum](https://forum.manager.io).
