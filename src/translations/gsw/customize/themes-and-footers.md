---
title: "Gestaltungen und Fusszeilen"
description: "Ändern Sie das Aussehen von Rechnungen und anderen Dokumenten, und ergänzen Sie unten Text wie Bankverbindung und Bedingungen."
sourceHash: "6bffc3093548"
---
Drei Dinge bestimmen, wie ein gedrucktes Dokument aussieht:

| Was | Bestimmt | Aufwand |
|---|---|---|
| Angaben zum Unternehmen | Ihren Namen, Ihre Adresse und Ihr Logo oben | Eine Minute |
| Fusszeilen | Text unten: Zahlungsangaben, Bedingungen, Hinweise | Einige Minuten |
| Gestaltungen | Das gesamte Layout | Mehr. Erfordert HTML oder Hilfe |

Die meisten Unternehmen brauchen nur die ersten beiden.

## Angaben zum Unternehmen

`Settings` → `Business Details`. Geben Sie Ihren Namen und Ihre Adresse ein, und fügen Sie unter `Image` Ihr Logo hinzu. Sie erscheinen auf jedem Dokument.

## Fusszeilen

Eine Fusszeile ist ein Textblock, der unten auf einem Dokument gedruckt wird. Typische Fusszeilen:

- Die Bankverbindung für die Zahlung
- Zahlungsbedingungen und Regelung der Verzugsgebühren
- Ein Dankeswort
- Rechtliche Angaben, die Ihr Land auf Rechnungen verlangt

### Eine Fusszeile erstellen

1. Gehen Sie zu `Settings` → `Footers`.
2. Wählen Sie die Dokumentart: Debitorenrechnungen, Offerten, Kaufaufträge, Lohnabrechnungen und so weiter. Jede Art hat ihre eigene Liste.
3. Klicken Sie auf `New Footer`.
4. Geben Sie einen `Name` für Ihre eigene Übersicht und den `Content` ein.

`Content` kann reiner Text oder HTML sein. Das Formular führt Seriendruckfelder auf, die Sie einfügen können: Platzhalter, die beim Drucken durch Werte aus dem Dokument ersetzt werden.

Reiner Text behält seine Zeilenumbrüche. Mit HTML bestimmen Sie das Aussehen:

| Sie möchten | Inhalt |
|---|---|
| Bedingungen in kleiner grauer Schrift | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Ein leeres Feld für eine Unterschrift | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Verwenden Sie eine Fusszeile für Text, der auf jedem Dokument gleich ist, etwa Bankverbindung und Bedingungen. Verwenden Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) für etwas, das sich von Dokument zu Dokument ändert. Setzen Sie formatierten Text in eine Fusszeile, nicht in eine Beschreibung oder ein benutzerdefiniertes Textfeld: Diese werden so gedruckt, wie sie eingetippt wurden, HTML erscheint dort also als Code.

### Eine Fusszeile verwenden

Wählen Sie sie auf einem Dokument im Feld `Footers`. Sie können mehr als eine wählen: Sie werden nacheinander gedruckt.


Damit eine Fusszeile auf jedem neuen Dokument dieser Art steht, legen Sie sie im Reiter unter `Form Defaults` fest: Öffnen Sie `Sales Invoices`, klicken Sie auf `Form Defaults`, wählen Sie die Fusszeile und klicken Sie auf `Update`.

### Bilder in Fusszeilen

Um ein Bild einzufügen, etwa eine Unterschrift oder einen QR-Code für die Zahlung, muss es als Base64-kodiertes `<img>`-Tag in das HTML der Fusszeile eingebettet werden.

## Titel

Jede Dokumentart hat ein Kontrollkästchen `Custom title`. Aktivieren Sie es, um die Standardüberschrift zu ersetzen: «Steuerrechnung» statt «Rechnung», «Pro forma» für eine Offerte.

## Gestaltungen

Eine Gestaltung ersetzt das Standardlayout der Dokumente durch Ihr eigenes Design.

### Eine fertige Gestaltung holen

Öffnen Sie in der oberen Leiste `Extensions` und suchen Sie die Erweiterung für Gestaltungen. Sie bietet Designs, die Sie installieren können, ohne etwas zu schreiben. Siehe [Erweiterungen](/customize/extensions/).

### Eine eigene erstellen

1. Gehen Sie zu `Settings` → `Themes` und klicken Sie auf `New Theme`.
2. Geben Sie ihr einen `Name`.
3. `Template` enthält das Design. Eine neue Gestaltung beginnt mit einem funktionierenden Grundgerüst.

Eine Gestaltung ist eine vollständige HTML-Seite mit eigenen Stilen und eigenem Skript. Wird ein Dokument angezeigt, lädt die Seite die Daten des Dokuments und ordnet sie an. Die Kommentare im Grundgerüst beschreiben die Daten und schlagen vor, das Grundgerüst zusammen mit einer Beschreibung des gewünschten Designs einem KI-Assistenten zu übergeben. Das ist ein praktischer Weg, zu einer Gestaltung zu kommen, ohne HTML zu lernen.

Gestaltungen aus älteren Versionen, die in der Vorlagensprache Liquid geschrieben sind (erkennbar an Tags wie `{{ business.name }}`), funktionieren weiterhin, aber neue Gestaltungen sollten das aktuelle Format verwenden.

### Eine Gestaltung anwenden

- Auf einem Dokument: Aktivieren Sie `Custom theme` und wählen Sie sie.
- Auf jedem neuen Dokument einer Art: Legen Sie sie in diesem Reiter unter `Form Defaults` fest.

Eine Gestaltung hat keine eigene Vorschau. Lassen Sie ein Dokument, das die Gestaltung verwendet, in einem zweiten Browser-Tab geöffnet und laden Sie es nach jeder Änderung neu.

## Was auf dem Dokument erscheint

Vieles auf einem gedruckten Dokument wird nicht von der Gestaltung bestimmt, sondern von Kontrollkästchen auf dem Dokument selbst:

| Kontrollkästchen | Wirkung |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zeigt diese Spalten |
| `Show tax amount column` | Zeigt die Steuer pro Zeile |
| `Show item images` | Zeigt auf jeder Zeile das Bild des Artikels |
| `Hide` → `Due date`, `Balance due` | Lässt diese weg |
| `Total amount in base currency` | Ergänzt auf Fremdwährungsrechnungen ein Total in Ihrer eigenen Währung |
| `Hide item name on printed documents` (beim Artikel) | Druckt nur das Kennzeichen des Artikels |

Legen Sie jene, die Sie immer wünschen, unter `Form Defaults` fest.

Datums- und Zahlenformate kommen aus `Settings` → `Date & Number Format`.
