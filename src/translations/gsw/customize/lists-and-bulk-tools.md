---
title: "Listen und Stapelwerkzeuge"
description: "Spalten wählen, Vorgaben für neue Datensätze festlegen, in eine Tabellenkalkulation exportieren und viele Datensätze auf einmal erstellen, ändern oder löschen."
sourceHash: "38eaa623057d"
---
Vier kleine Schaltflächen unten rechts in jeder Liste leisten viel: `Edit columns`, `Form Defaults`, `Batch Operations` und `Copy to clipboard`.

## Spalten ändern

Jede Liste kann viel mehr Spalten zeigen als am Anfang.

1. Klicken Sie auf `Edit columns`.
2. Aktivieren Sie die Spalten, die angezeigt werden sollen. Ziehen Sie sie, um die Reihenfolge zu ändern.
3. Klicken Sie auf `Update`.

Benutzerdefinierte Felder werden als Spalten angeboten. Ebenso eine Spalte `Timestamp`, die zeigt, wann jeder Datensatz zuletzt geändert wurde.

Die Auswahl wird für diesen Reiter gespeichert.

## Suche

Das Feld `Search` blendet Zeilen aus, die Ihre Eingabe nicht enthalten. Es durchsucht den Text jeder angezeigten Spalte: Namen, Referenzen, Beschreibungen, Beträge. Eine Zeile unter der Liste sagt Ihnen, wie viele Zeilen ausgeblendet sind, mit einem Link, der die Suche aufhebt.

So wird gesucht:

- Geben Sie mehrere Wörter ein, um das Ergebnis einzugrenzen. Eine Zeile muss alle enthalten, in beliebiger Reihenfolge: «bob ware» und «ware bob» finden beide «Bob's Hardware».
- Wortteile genügen, und Gross- und Kleinschreibung spielt keine Rolle.
- Zahlen und Daten werden als Text verglichen. «55» findet die Rechnung 55, aber auch einen Saldo von 1,550.00.
- Anführungszeichen haben keine besondere Bedeutung. Lassen Sie sie weg.
- Durchsucht wird die ganze Liste, nicht nur die Seite, auf der Sie sich befinden.
- Durchsucht werden nur angezeigte Spalten. Um nach etwas anderem zu suchen, fügen Sie die Spalte zuerst mit `Edit columns` hinzu.
- Die Spaltentotale unten wechseln auf das Total der gefundenen Zeilen.

::: example
Ein Kunde fragt nach etwas, das er Anfang 2015 gekauft hat. Suchen Sie unter `Sales Invoices` nach seinem Namen und «2015» zusammen, um nur diese Rechnungen zu sehen.
:::

## Sortieren

Klicken Sie auf eine Spaltenüberschrift, um die Liste nach dieser Spalte zu sortieren. Klicken Sie nochmals darauf, um die Reihenfolge umzukehren.

Sortieren und Suchen wirken zusammen: Sortieren Sie zuerst und suchen Sie dann, oder umgekehrt, beides bleibt wirksam. `Copy to clipboard` und die Stapelverarbeitungen verwenden die Liste so, wie Sie sie eingegrenzt haben.

## Durch Datensätze blättern

Wenn Sie aus einer Liste einen Datensatz mit `View` öffnen, führen Pfeile oben rechts in der Ansicht zum ersten, vorherigen, nächsten und letzten Datensatz dieser Liste, ohne dass Sie zu ihr zurückkehren müssen. Zwischen den Pfeilen sehen Sie, wo Sie sind, zum Beispiel 5 / 51.

Die Pfeile folgen der Liste so, wie sie war, als Sie sie verlassen haben, mitsamt Ihrer Suche und Sortierung. Suchen Sie unter `Sales Invoices` nach einem Kunden, öffnen Sie die erste Rechnung und blättern Sie nur durch die Rechnungen dieses Kunden.

Für genauere Filter verwenden Sie eine [erweiterte Abfrage](/reports/custom-reports/).

## Formularvorgaben

`Form Defaults` legt fest, womit ein neuer Datensatz in diesem Reiter beginnt. Klicken Sie darauf, füllen Sie das Formular so aus, wie ein neuer Datensatz aussehen soll, und klicken Sie auf `Update`. `Reset` löscht die Vorgaben.

Die nützlichsten Vorgaben:

| Reiter | Vorgabe |
|---|---|
| `Sales Invoices` | `Automatic reference` aktiviert; Ihre übliche Zahlungsfrist unter `Due date`; eine Fusszeile mit Zahlungsangaben; `Also acts as delivery note`, wenn Sie keine Lieferscheine verwenden |
| `Purchase Invoices` | `Also acts as goods receipt`, wenn Sie keine Wareneingänge verwenden |
| `Sales Quotes` | `Automatic reference`; `Valid for` in Tagen |
| `Receipts`, `Payments` | Ihr Hauptbankkonto |
| Jedes Dokument | Ein `Custom theme`; Werte für benutzerdefinierte Felder |

Vorgaben wirken nur auf neue Datensätze. Um bestehende zu ändern, verwenden Sie `Batch Update`.

Gut zu wissen:

- `Form Defaults` gibt es nicht nur in Listen von Dokumenten, sondern auch in Listen von Datensätzen: `Customers`, `Suppliers`, `Inventory Items` und so weiter.
- Ein Datum kann keine Vorgabe sein. Neue Datensätze beginnen mit dem heutigen Datum.
- `Clone` und `Copy to` übernehmen den Inhalt des ursprünglichen Dokuments, der dann an die Stelle der Vorgaben tritt.

### Referenznummern

Das Feld `Reference` auf einem Dokument nimmt beliebigen Text auf: Ihre eigene Nummer, eine Checknummer, die Rechnungsnummer des Lieferanten. Aktivieren Sie stattdessen `Automatic reference`, und Manager trägt die Nummer ein, wenn Sie auf `Create` klicken.

Die automatische Nummer ist um eins höher als die höchste Nummer, die auf dieser Dokumentart bereits verwendet wurde. Um die höchste zu finden, beachtet Manager in jeder bestehenden Referenz nur die Ziffern und ignoriert Buchstaben und Satzzeichen.

::: warning Präfixe und automatische Nummern vertragen sich nicht
Wenn Ihre letzte Rechnung als «INV2018-45» eingetippt wurde, liest Manager das als 201845, und die nächste automatische Nummer ist 201846. Verwenden Sie reine Zahlen auf jeder Dokumentart, die Sie automatisch nummerieren.
:::

Jede Dokumentart hat ihre eigene Nummernfolge. Sie können Debitorenrechnungen automatisch nummerieren und auf Kreditorenrechnungen trotzdem die Nummern der Lieferanten eintippen.

Um eine Nummernfolge bei einer bestimmten Nummer zu beginnen, tippen Sie diese Nummer auf dem ersten Dokument ein und aktivieren Sie `Automatic reference` ab dem zweiten.

## Kopieren in die Zwischenablage

`Copy to clipboard` kopiert die Liste so, wie sie angezeigt wird, mit Ihren Spalten, Ihrer Suche und Ihrer Sortierung, damit Sie sie in eine Tabellenkalkulation einfügen können. So exportieren Sie aus Manager. Es funktioniert in jeder Liste und in jedem Bericht.

## Stapelverarbeitungen

Die Auswahlliste `Batch Operations` bietet:

| Vorgang | Bewirkt |
|---|---|
| `Batch Create` | Erstellt viele Datensätze aus Zeilen einer Tabellenkalkulation |
| `Batch Update` | Ändert viele bestehende Datensätze aus Zeilen einer Tabellenkalkulation |
| `Batch Recode` | Setzt ein Feld bei vielen Datensätzen auf denselben Wert. Um Zeilen von Quittungen und Zahlungen auf ein anderes Konto zu verschieben, siehe `Find & recode` in [Quittungen und Zahlungen](/banking/receipts-and-payments/) |
| `Batch Delete` | Löscht die Datensätze, die Sie aktivieren |
| `Batch View` | Zeigt viele Dokumente auf einer Seite, zum Drucken |

::: warning Zuerst sichern
Stapelverarbeitungen ändern vieles auf einmal, und sie lassen sich nicht mit einem einzigen Schritt rückgängig machen. Erstellen Sie vor einem grossen Stapel ein [Backup](/admin/backup/).
:::

### Stapel-Erstellen

Verwenden Sie es, um Kunden, Lieferanten, Inventarartikel, offene Rechnungen aus der Eröffnung oder irgendetwas anderes zu importieren, das Sie in einer Tabellenkalkulation haben.

1. Wählen Sie im Reiter `Batch Operations` → `Batch Create`.
2. Klicken Sie auf `Copy to clipboard`. Das kopiert die **Spaltenüberschriften**, die Manager erwartet.
3. Fügen Sie sie in eine Tabellenkalkulation ein. Sie erhalten eine Überschrift pro Feld.
4. Füllen Sie pro Datensatz eine Zeile aus. Lassen Sie Spalten, die Sie nicht brauchen, leer.
5. Markieren Sie die Überschriften und Ihre Zeilen, kopieren Sie sie und fügen Sie sie in das Feld in Manager ein.
6. Klicken Sie auf `Next`. Manager zeigt, was es verstanden hat.
7. Prüfen Sie es und klicken Sie dann auf `Batch Create`.

Tipps:

- Wo eine Spalte auf einen anderen Datensatz verweist, etwa auf den Kunden einer Rechnung, können Sie den **Namen oder das Kennzeichen** des Datensatzes eintippen.
- Nicht sicher, was eine Spalte erwartet? Erstellen Sie einen Datensatz von Hand und füllen Sie alles aus, öffnen Sie dann `Batch Update` und kopieren Sie ihn heraus. Diese Zeile ist Ihr Muster.
- Lassen Sie die Überschriftenzeile genau so, wie Manager sie geliefert hat.
- Versuchen Sie es zuerst mit drei Zeilen.
- Daten und Zahlen sollten das Format haben, das unter `Settings` → `Date & Number Format` eingestellt ist.

### Stapel-Update

Derselbe Hin- und Rückweg, ausgehend von bestehenden Daten.

1. Wählen Sie `Batch Update`. Grenzen Sie die Liste zuerst mit `Search` oder einer erweiterten Abfrage ein, wenn Sie nur einige Datensätze ändern möchten.
2. `Copy to clipboard` kopiert die Datensätze mit all ihren Feldern, einschliesslich einer Schlüsselspalte, die jeden Datensatz identifiziert.
3. Fügen Sie sie in eine Tabellenkalkulation ein und ändern Sie, was nötig ist. **Ändern oder löschen Sie die Schlüsselspalte nicht**, und behalten Sie alle anderen Spalten, auch jene, die Sie nicht ändern. Zeilen, die Sie nicht ändern möchten, dürfen Sie löschen.
4. Kopieren Sie alles zurück, dann `Next`, prüfen, `Batch Update`.

Typische Anwendungen: neue Verkaufspreise für alle Artikel; ein Kontrollkonto für viele Kunden; `Also acts as delivery note` auf jeder früheren Rechnung aktivieren.

`Batch Update` kann keine Datensätze hinzufügen, weil eine neue Zeile keinen Schlüssel hat. Verwenden Sie dafür `Batch Create`.

### Batch Neu Kodieren

Setzt ein Feld bei jedem ausgewählten Datensatz auf einen Wert. Typische Anwendung: Transaktionen von einem Konto auf ein anderes verschieben, wenn Sie zwei Konten zusammenlegen.

### Stapel-Löschen

Aktivieren Sie die Datensätze und bestätigen Sie. Datensätze, die durch das [Sperrdatum](/accountants/lock-date/) geschützt sind, und Datensätze, von denen andere Datensätze abhängen, können nicht gelöscht werden.

Typische Anwendungen: einen Bankauszug entfernen, der doppelt oder ins falsche Konto importiert wurde, und Beispieldatensätze aufräumen. Verwenden Sie zuerst `Search`, damit nur die Zeilen aufgeführt sind, die Sie löschen wollen.

### Stapelansicht

Zeigt die ausgewählten Dokumente nacheinander auf einer einzigen Seite. Drucken Sie die Seite, um alle zu drucken: die Rechnungen eines Monats, die Lohnabrechnungen eines Lohnlaufs, die Lieferscheine des Tages. Um alles in einem PDF zu erhalten, drucken Sie und wählen Sie den Drucker «Als PDF speichern» Ihres Computers.

::: example
Ein Kunde zahlt nicht mehr. Suchen Sie unter `Sales Invoices` nach seinem Namen, wählen Sie `Batch View`, aktivieren Sie die überfälligen Rechnungen und drucken Sie einen Satz Kopien, den Sie Ihrer Mahnung beilegen.
:::

## Duplizieren und Kopieren nach

In der Ansicht eines Dokuments:

- `Clone` beginnt ein neues Dokument derselben Art mit demselben Inhalt.
- `Copy to` beginnt daraus ein Dokument einer anderen Art: Offerte zu Auftrag, Auftrag zu Rechnung, Rechnung zu Gutschrift, Rechnung zu Quittung, jedes Dokument zu einer wiederkehrenden Transaktion.

Keines von beiden speichert etwas, bevor Sie auf `Create` klicken. Sie können das neue Dokument also zuerst ändern.

Ein Duplikat übernimmt alles ausser der Referenz. Die Referenz ist zunächst leer, oder auf `Automatic reference` gesetzt, wenn das Ihre Formularvorgabe ist. Ein Duplikat wiederholt also nie die Nummer des Originals. Prüfen Sie das Datum, bevor Sie speichern.

`Copy to` führt nur Dokumentarten auf, deren Reiter eingeschaltet ist. Wenn Artikel von einem Verkaufsdokument in ein Einkaufsdokument kopiert werden oder umgekehrt, prüfen Sie auf dem neuen Dokument die Preise und Konten.

Auch Berichte haben `Clone`. Kopiert werden die Einstellungen des Berichts, nicht seine Zahlen: Duplizieren Sie den Bericht der letzten Periode und ändern Sie die Daten.

## Rechnen in Zahlenfeldern

Zahlenfelder in Formularen, etwa `Qty`, `Unit price` und `Amount`, nehmen anstelle einer Zahl eine Rechnung an. Tippen Sie `3*12.5`, `1200/12` oder `(40+25)*2`, und Manager verwendet das Ergebnis. Verwenden Sie `+`, `-`, `*`, `/` und Klammern, aber kein Gleichheitszeichen.

Die Totale im Formular werden beim Tippen nachgeführt. Ist die Rechnung unvollständig oder ungültig, wird das Feld als Fehler markiert, bis Sie sie korrigieren. Gespeichert wird nur das Ergebnis: Wenn Sie den Datensatz später bearbeiten, sehen Sie die Zahl, nicht die Rechnung.

## Anhänge

In der Ansicht eines Dokuments und von Datensätzen wie Kunden, Lieferanten und Inventarartikeln können Sie Dateien anhängen: eine gescannte Rechnung, einen unterzeichneten Vertrag, das Foto eines Kassenzettels.

- Um eine Datei hinzuzufügen, klicken Sie unten in der Ansicht auf `New Attachment` und wählen Sie die Datei, oder ziehen Sie die Datei auf diesen Bereich.
- Klicken Sie auf den Namen eines Anhangs, um ihn zu öffnen. Wenn Sie ihn vom Datensatz entfernen, bleibt die Originaldatei auf Ihrem Computer unberührt.
- `Attachments` oben rechts im Unternehmen führt jede angehängte Datei mit dem Datensatz auf, zu dem sie gehört. Mit `Edit` benennen Sie dort eine Datei um.
- Wenn Sie ein Dokument [per E-Mail senden](/customize/email/), können Sie seine Anhänge mitsenden.

Angehängte Dateien werden getrennt von den übrigen Daten Ihres Unternehmens gespeichert. Aktivieren Sie `Attachments`, wenn Sie ein [Backup](/admin/backup/) erstellen, sonst fehlen sie darin.

## Ordner

Manche Dateien gehören zu keiner einzelnen Transaktion: die Steuererklärung des Jahres, ein Mietvertrag, eine Versicherungspolice. Ein Ordner ist ein Ort, an dem Sie sie anhängen können.

Schalten Sie den Reiter `Folders` mit `Customize` ein, klicken Sie auf `New Folder` und geben Sie ihm eine `Description`, etwa «Steuerunterlagen 2025». Öffnen Sie dann den Ordner mit `View` und hängen Sie Dateien an wie bei jedem anderen Datensatz.

Ein Ordner hat keine Auswirkung auf Ihre Konten. Um zu jedem Ordner mehr festzuhalten, fügen Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) hinzu, das bei Ordnern platziert ist, und zeigen Sie es als Spalte an.
