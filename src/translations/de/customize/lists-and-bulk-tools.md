---
title: "Listen und Stapelwerkzeuge"
description: "Spalten auswählen, Standardwerte für neue Datensätze festlegen, in eine Tabellenkalkulation exportieren und viele Datensätze auf einmal anlegen, ändern oder löschen."
sourceHash: "38eaa623057d"
---
Vier kleine Schaltflächen unten rechts in jeder Liste leisten viel: `Edit columns`, `Form Defaults`, `Batch Operations` und `Copy to clipboard`.

## Spalten ändern

Jede Liste kann viel mehr Spalten zeigen, als sie es anfangs tut.

1. Klicken Sie auf `Edit columns`.
2. Aktivieren Sie die Spalten, die angezeigt werden sollen. Ziehen Sie sie, um die Reihenfolge zu ändern.
3. Klicken Sie auf `Update`.

Benutzerdefinierte Felder werden als Spalten angeboten. Ebenso eine Spalte `Timestamp`, die zeigt, wann jeder Datensatz zuletzt geändert wurde.

Die Auswahl wird für diesen Tab gespeichert.

## Suchen

Das Feld `Search` blendet Zeilen aus, die Ihre Eingabe nicht enthalten. Es durchsucht den Text aller angezeigten Spalten: Namen, Beleg-Nummern, Beschreibungen, Beträge. Eine Zeile unter der Liste nennt Ihnen, wie viele Zeilen ausgeblendet sind, mit einem Link zum Aufheben der Suche.

So wird gesucht:

- Geben Sie mehrere Wörter ein, um das Ergebnis einzugrenzen. Eine Zeile muss alle enthalten, in beliebiger Reihenfolge: „bob ware“ und „ware bob“ finden beide „Bob's Hardware“.
- Wortteile werden gefunden, und Groß- und Kleinschreibung spielt keine Rolle.
- Zahlen und Datumsangaben werden als Text verglichen. „55“ findet die Rechnung 55 und auch einen Saldo von 1,550.00.
- Anführungszeichen haben keine besondere Bedeutung. Lassen Sie sie weg.
- Durchsucht wird die ganze Liste, nicht nur die Seite, auf der Sie sich befinden.
- Durchsucht werden nur angezeigte Spalten. Um nach etwas anderem zu suchen, fügen Sie zuerst dessen Spalte mit `Edit columns` hinzu.
- Die Spaltensummen am unteren Rand ändern sich auf die Summe der gefundenen Zeilen.

::: example
Ein Kunde fragt nach etwas, das er Anfang 2015 gekauft hat. Suchen Sie auf `Sales Invoices` nach seinem Namen und „2015“ zusammen, um nur diese Rechnungen zu sehen.
:::

## Sortieren

Klicken Sie auf eine Spaltenüberschrift, um die Liste nach dieser Spalte zu sortieren. Klicken Sie erneut darauf, um die Reihenfolge umzukehren.

Sortieren und Suchen wirken zusammen: Sortieren Sie zuerst und suchen Sie dann, oder umgekehrt, beides bleibt wirksam. `Copy to clipboard` und die Stapelverarbeitungen verwenden die Liste so, wie Sie sie eingegrenzt haben.

## Durch Datensätze blättern

Wenn Sie einen Datensatz aus einer Liste mit `View` öffnen, bringen Sie Pfeile oben rechts in der Ansicht zum ersten, vorherigen, nächsten und letzten Datensatz dieser Liste, ohne dass Sie zur Liste zurückkehren müssen. Zwischen den Pfeilen sehen Sie, wo Sie sind, zum Beispiel 5 / 51.

Die Pfeile folgen der Liste so, wie sie war, als Sie sie verlassen haben, einschließlich Ihrer Suche und Sortierung. Suchen Sie auf `Sales Invoices` nach einem Kunden, öffnen Sie die erste Rechnung und blättern Sie nur durch die Rechnungen dieses Kunden.

Für genauere Filter verwenden Sie eine [erweiterte Abfrage](/reports/custom-reports/).

## Formular-Grundeinstellungen

`Form Defaults` legt fest, womit ein neuer Datensatz auf diesem Tab beginnt. Klicken Sie darauf, füllen Sie das Formular so aus, wie ein neuer Datensatz aussehen soll, und klicken Sie auf `Update`. `Reset` löscht die Grundeinstellungen.

Die nützlichsten Grundeinstellungen:

| Tab | Grundeinstellung |
|---|---|
| `Sales Invoices` | `Automatic reference` aktiviert; Ihre übliche Frist unter `Due date`; eine Fußzeile mit Zahlungsangaben; `Also acts as delivery note`, wenn Sie keine Lieferscheine verwenden |
| `Purchase Invoices` | `Also acts as goods receipt`, wenn Sie keine Wareneingänge verwenden |
| `Sales Quotes` | `Automatic reference`; Tage unter `Valid for` |
| `Receipts`, `Payments` | Ihr wichtigstes Bankkonto |
| Jedes Dokument | Eine Vorlage unter `Custom theme`; Werte für benutzerdefinierte Felder |

Grundeinstellungen wirken nur auf neue Datensätze. Um bestehende zu ändern, verwenden Sie `Batch Update`.

Gut zu wissen:

- `Form Defaults` gibt es nicht nur bei Dokumenten, sondern auch bei Listen von Stammdaten: `Customers`, `Suppliers`, `Inventory Items` und so weiter.
- Ein Datum kann keine Grundeinstellung sein. Neue Datensätze beginnen mit dem heutigen Datum.
- `Clone` und `Copy to` übernehmen den Inhalt des ursprünglichen Dokuments. Dieser tritt dann an die Stelle der Grundeinstellungen.

### Beleg-Nummern

Das Feld `Reference` auf einem Dokument nimmt beliebigen Text auf: Ihre eigene Nummer, eine Schecknummer, die Rechnungsnummer des Lieferanten. Aktivieren Sie stattdessen `Automatic reference`, und Manager trägt die Nummer ein, wenn Sie auf `Create` klicken.

Die automatische Nummer ist um eins höher als die höchste Nummer, die bei dieser Art von Dokument schon verwendet wurde. Um die höchste zu finden, betrachtet Manager in jeder vorhandenen Beleg-Nummer nur die Ziffern und ignoriert Buchstaben und Satzzeichen.

::: warning Präfixe und automatische Nummern vertragen sich nicht
Wenn Ihre letzte Rechnung als „INV2018-45“ eingegeben wurde, liest Manager das als 201845, und die nächste automatische Nummer ist 201846. Verwenden Sie reine Zahlen bei jeder Art von Dokument, die Sie automatisch nummerieren.
:::

Jede Art von Dokument hat ihre eigene Nummernfolge. Sie können Ausgangsrechnungen automatisch nummerieren und auf Eingangsrechnungen trotzdem die Nummern der Lieferanten eintippen.

Um eine Nummernfolge bei einer bestimmten Nummer zu beginnen, geben Sie diese Nummer auf dem ersten Dokument ein und aktivieren ab dem zweiten `Automatic reference`.

## In Zwischenablage kopieren

`Copy to clipboard` kopiert die Liste so, wie sie angezeigt wird, mit Ihren Spalten, Ihrer Suche und Ihrer Sortierung, damit Sie sie in eine Tabellenkalkulation einfügen können. So exportieren Sie aus Manager. Das funktioniert in jeder Liste und jedem Bericht.

## Stapelverarbeitungen

Die Auswahlliste `Batch Operations` bietet:

| Vorgang | Wirkung |
|---|---|
| `Batch Create` | Legt viele Datensätze aus Zeilen einer Tabellenkalkulation an |
| `Batch Update` | Ändert viele bestehende Datensätze aus Zeilen einer Tabellenkalkulation |
| `Batch Recode` | Setzt ein Feld bei vielen Datensätzen auf denselben Wert. Wie Sie Positionen von Zahlungseingängen und Zahlungsausgängen auf ein anderes Konto verschieben, lesen Sie unter `Find & recode` in [Zahlungseingänge und Zahlungsausgänge](/banking/receipts-and-payments/) |
| `Batch Delete` | Löscht die Datensätze, die Sie markieren |
| `Batch View` | Zeigt viele Dokumente auf einer Seite, zum Drucken |

::: warning Erst sichern
Stapelverarbeitungen ändern vieles auf einmal, und es gibt kein gemeinsames Rückgängigmachen. Erstellen Sie vor einem großen Stapel eine [Datensicherung](/admin/backup/).
:::

### Stapel erfassen

Damit importieren Sie Kunden, Lieferanten, Lagerartikel, Anfangsbestände an offenen Rechnungen oder alles andere, das Sie in einer Tabellenkalkulation haben.

1. Wählen Sie auf dem Tab `Batch Operations` → `Batch Create`.
2. Klicken Sie auf `Copy to clipboard`. Damit kopieren Sie die **Spaltenüberschriften**, die Manager erwartet.
3. Fügen Sie sie in eine Tabellenkalkulation ein. Sie erhalten eine Überschrift pro Feld.
4. Füllen Sie eine Zeile pro Datensatz aus. Spalten, die Sie nicht brauchen, lassen Sie leer.
5. Markieren Sie die Überschriften und Ihre Zeilen, kopieren Sie sie und fügen Sie sie in das Feld in Manager ein.
6. Klicken Sie auf `Next`. Manager zeigt, was es verstanden hat.
7. Prüfen Sie es und klicken Sie dann auf `Batch Create`.

Tipps:

- Wo eine Spalte auf einen anderen Datensatz verweist, etwa auf den Kunden einer Rechnung, können Sie **Name oder Nummer** des Datensatzes eingeben.
- Sie sind nicht sicher, was eine Spalte erwartet? Legen Sie einen Datensatz von Hand an und füllen Sie alles aus, öffnen Sie dann `Batch Update` und kopieren Sie ihn heraus. Diese Zeile ist Ihr Muster.
- Lassen Sie die Überschriftenzeile genau so, wie Manager sie geliefert hat.
- Versuchen Sie es zuerst mit drei Zeilen.
- Datumsangaben und Zahlen sollten in dem Format stehen, das unter `Settings` → `Date & Number Format` eingestellt ist.

### Stapel aktualisieren

Derselbe Weg hin und zurück, ausgehend von vorhandenen Daten.

1. Wählen Sie `Batch Update`. Grenzen Sie die Liste vorher mit `Search` oder einer erweiterten Abfrage ein, wenn Sie nur einige Datensätze ändern möchten.
2. `Copy to clipboard` kopiert die Datensätze mit allen Feldern, einschließlich einer Schlüsselspalte, die jeden Datensatz eindeutig kennzeichnet.
3. Fügen Sie sie in eine Tabellenkalkulation ein und ändern Sie, was nötig ist. **Ändern oder löschen Sie die Schlüsselspalte nicht**, und behalten Sie alle anderen Spalten, auch die, die Sie nicht ändern. Zeilen, die Sie nicht ändern möchten, dürfen Sie löschen.
4. Kopieren Sie alles zurück, `Next`, prüfen, `Batch Update`.

Typische Anwendungen: neue Verkaufspreise für alle Artikel; ein Bestandskonto für viele Kunden; `Also acts as delivery note` auf jeder früheren Rechnung aktivieren.

`Batch Update` kann keine Datensätze hinzufügen, weil eine neue Zeile keinen Schlüssel hat. Verwenden Sie dafür `Batch Create`.

### Stapelkonvertierung

Setzt ein Feld bei jedem ausgewählten Datensatz auf einen Wert. Typische Anwendung: Geschäftsfälle von einem Konto auf ein anderes verschieben, wenn Sie zwei Konten zusammenlegen.

### Stapel löschen

Markieren Sie die Datensätze und bestätigen Sie. Datensätze, die durch das [Abschlussdatum](/accountants/lock-date/) geschützt sind, und Datensätze, von denen andere Datensätze abhängen, können nicht gelöscht werden.

Typische Anwendungen: einen Bankauszug entfernen, der doppelt oder in das falsche Konto importiert wurde, und Beispieldatensätze ausräumen. Verwenden Sie zuerst `Search`, damit nur die Zeilen aufgeführt sind, die Sie wirklich löschen möchten.

### Stapelansicht

Zeigt die ausgewählten Dokumente nacheinander auf einer einzigen Seite. Drucken Sie die Seite, um alle zu drucken: die Rechnungen eines Monats, die Entgeltabrechnungen eines Abrechnungslaufs, die Lieferscheine des Tages. Um alles in einem PDF zu erhalten, drucken Sie und wählen den Drucker „Als PDF speichern“ Ihres Computers.

::: example
Ein Kunde zahlt nicht mehr. Suchen Sie auf `Sales Invoices` nach seinem Namen, wählen Sie `Batch View`, markieren Sie die überfälligen Rechnungen und drucken Sie einen Satz Kopien, den Sie Ihrer Mahnung beilegen.
:::

## „Kopieren“ und „Kopieren als“

In der Ansicht eines Dokuments:

- `Clone` beginnt ein neues Dokument derselben Art mit demselben Inhalt.
- `Copy to` beginnt daraus ein Dokument einer anderen Art: Angebot zu Auftragsbestätigung, Auftragsbestätigung zu Rechnung, Rechnung zu Gutschriftsanzeige, Rechnung zu Zahlungseingang, jedes Dokument zu einem wiederkehrenden Geschäftsfall.

Keines von beiden speichert etwas, bevor Sie auf `Create` klicken. Sie können das neue Dokument also vorher ändern.

Eine Kopie übernimmt alles außer der Beleg-Nummer. Sie beginnt leer oder mit `Automatic reference`, wenn das Ihre Formular-Grundeinstellung ist. Eine Kopie wiederholt also nie die Nummer des Originals. Prüfen Sie das Datum, bevor Sie speichern.

`Copy to` führt nur Dokumentarten auf, deren Tab eingeschaltet ist. Wenn Artikel von einem Verkaufsdokument in ein Einkaufsdokument kopiert werden oder umgekehrt, prüfen Sie auf dem neuen Dokument die Preise und Konten.

Auch Berichte haben `Clone`. Kopiert werden die Einstellungen des Berichts, nicht seine Zahlen: Kopieren Sie den Bericht der letzten Periode und ändern Sie die Datumsangaben.

## Rechnen in Zahlenfeldern

Zahlenfelder in Formularen, etwa `Qty`, `Unit price` und `Amount`, nehmen statt einer Zahl auch eine Rechnung an. Geben Sie `3*12.5`, `1200/12` oder `(40+25)*2` ein, und Manager verwendet das Ergebnis. Verwenden Sie `+`, `-`, `*`, `/` und Klammern, aber kein Gleichheitszeichen.

Die Summen im Formular aktualisieren sich während der Eingabe. Ist die Rechnung unvollständig oder ungültig, wird das Feld als fehlerhaft markiert, bis Sie sie korrigieren. Gespeichert wird nur das Ergebnis: Wenn Sie den Datensatz später bearbeiten, sehen Sie die Zahl, nicht die Rechnung.

## Anhänge

In der Ansicht eines Dokuments und von Datensätzen wie Kunden, Lieferanten und Lagerartikeln können Sie Dateien anhängen: eine eingescannte Rechnung, einen unterschriebenen Vertrag, das Foto einer Quittung.

- Um eine Datei hinzuzufügen, klicken Sie unten in der Ansicht auf `New Attachment` und wählen die Datei aus, oder ziehen Sie die Datei auf diesen Bereich.
- Klicken Sie auf den Namen eines Anhangs, um ihn zu öffnen. Wenn Sie ihn vom Datensatz entfernen, bleibt die ursprüngliche Datei auf Ihrem Computer unberührt.
- `Attachments` oben rechts in der Firma führt jede angehängte Datei mit dem Datensatz auf, zu dem sie gehört. Mit `Edit` benennen Sie dort eine Datei um.
- Wenn Sie ein Dokument per [E-Mail](/customize/email/) senden, können Sie seine Anhänge mitsenden.

Angehängte Dateien werden getrennt von den übrigen Daten Ihrer Firma gespeichert. Aktivieren Sie `Attachments`, wenn Sie eine [Datensicherung](/admin/backup/) erstellen, sonst fehlen sie darin.

## Ordner

Manche Dateien gehören zu keinem einzelnen Geschäftsfall: die Steuererklärung des Jahres, ein Mietvertrag, eine Versicherungspolice. Ein Ordner ist ein Ort, an den Sie sie anhängen können.

Schalten Sie den Tab `Folders` mit `Customize` ein, klicken Sie auf `New Folder` und geben Sie eine `Description` ein, etwa „Steuerunterlagen 2025“. Öffnen Sie dann den Ordner mit `View` und hängen Sie Dateien an wie bei jedem anderen Datensatz.

Ein Ordner wirkt sich nicht auf Ihre Konten aus. Um zu jedem Ordner mehr festzuhalten, fügen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) hinzu, das bei Ordnern platziert ist, und zeigen Sie es als Spalte an.

