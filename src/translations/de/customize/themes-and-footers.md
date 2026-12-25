---
title: "Vorlagen und Fußzeilen"
description: "Ändern Sie das Aussehen von Rechnungen und anderen Dokumenten, und ergänzen Sie am unteren Rand Texte wie Bankverbindung und Zahlungsbedingungen."
sourceHash: "6bffc3093548"
---
Drei Dinge bestimmen, wie ein gedrucktes Dokument aussieht:

| Was | Bestimmt | Aufwand |
|---|---|---|
| Firmen-Details | Ihren Namen, Ihre Adresse und Ihr Logo im Kopf | Eine Minute |
| Fußzeilen | Text am unteren Rand: Zahlungsangaben, Bedingungen, Hinweise | Ein paar Minuten |
| Vorlagen | Das gesamte Layout | Mehr. Erfordert HTML oder Hilfe |

Die meisten Firmen brauchen nur die ersten beiden.

## Firmen-Details

`Settings` → `Business Details`. Geben Sie Ihren Namen und Ihre Adresse ein, und fügen Sie unter `Image` Ihr Logo hinzu. Sie erscheinen auf jedem Dokument.

## Fußzeilen

Eine Fußzeile ist ein Textblock, der am unteren Rand eines Dokuments gedruckt wird. Typische Fußzeilen:

- Bankverbindung für die Zahlung
- Zahlungsbedingungen und Regelung zu Verzugszuschlägen
- Ein Dankeschön
- Rechtliche Angaben, die Ihr Land auf Rechnungen vorschreibt

### Eine Fußzeile anlegen

1. Gehen Sie zu `Settings` → `Footers`.
2. Wählen Sie die Art des Dokuments: Ausgangsrechnungen, Angebote, Bestellungen, Entgeltabrechnungen und so weiter. Jede Art hat ihre eigene Liste.
3. Klicken Sie auf `New Footer`.
4. Geben Sie einen `Name` für Ihre eigene Orientierung und den `Content` ein.

`Content` kann einfacher Text oder HTML sein. Das Formular führt Platzhalter auf, die Sie einfügen können. Sie werden beim Drucken durch Werte aus dem Dokument ersetzt.

Einfacher Text behält seine Zeilenumbrüche. Mit HTML bestimmen Sie das Aussehen:

| Sie möchten | Inhalt |
|---|---|
| Bedingungen in kleiner grauer Schrift | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Ein leeres Feld für eine Unterschrift | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Verwenden Sie eine Fußzeile für Text, der auf jedem Dokument gleich ist, etwa Bankverbindung und Bedingungen. Verwenden Sie ein [benutzerdefiniertes Feld](/customize/custom-fields/) für etwas, das sich von Dokument zu Dokument ändert. Formatierten Text setzen Sie in eine Fußzeile, nicht in eine Beschreibung oder ein benutzerdefiniertes Textfeld: Diese werden so gedruckt, wie sie eingegeben wurden, HTML erscheint dort also als Code.

### Eine Fußzeile verwenden

Wählen Sie sie auf einem Dokument im Feld `Footers` aus. Sie können mehrere wählen: Sie werden nacheinander gedruckt.


Soll eine Fußzeile auf jedem neuen Dokument dieser Art stehen, legen Sie sie in `Form Defaults` auf dem Tab fest: Öffnen Sie `Sales Invoices`, klicken Sie auf `Form Defaults`, wählen Sie die Fußzeile und klicken Sie auf `Update`.

### Bilder in Fußzeilen

Ein Bild, etwa eine Unterschrift oder ein QR-Code für die Zahlung, muss als Base64-Tag `<img>` in das HTML der Fußzeile eingebettet werden.

## Überschriften

Jede Dokumentart hat ein Kontrollkästchen `Custom title`. Aktivieren Sie es, um die Standardüberschrift zu ersetzen: „Steuerrechnung“ statt „Rechnung“, „Proforma“ für ein Angebot.

## Vorlagen

Eine Vorlage ersetzt das Standardlayout der Dokumente durch Ihr eigenes Design.

### Eine fertige Vorlage holen

Öffnen Sie `Extensions` in der oberen Leiste und suchen Sie die Erweiterung für Vorlagen. Sie bietet Designs, die Sie installieren können, ohne etwas zu schreiben. Siehe [Erweiterungen](/customize/extensions/).

### Eine eigene Vorlage erstellen

1. Gehen Sie zu `Settings` → `Themes` und klicken Sie auf `New Theme`.
2. Geben Sie ihr einen `Name`.
3. `Template` enthält das Design. Eine neue Vorlage beginnt mit einem funktionierenden Grundgerüst.

Eine Vorlage ist eine vollständige HTML-Seite mit eigenen Stilen und eigenem Skript. Wenn ein Dokument angezeigt wird, lädt die Seite die Daten des Dokuments und ordnet sie an. Die Kommentare im Grundgerüst beschreiben die Daten und schlagen vor, das Grundgerüst zusammen mit einer Beschreibung des gewünschten Designs einem KI-Assistenten zu übergeben. Das ist ein praktischer Weg zu einer Vorlage, ohne HTML zu lernen.

Vorlagen aus älteren Versionen, die in der Vorlagensprache Liquid geschrieben sind (erkennbar an Tags wie `{{ business.name }}`), funktionieren weiterhin. Neue Vorlagen sollten aber das aktuelle Format verwenden.

### Eine Vorlage anwenden

- Auf einem einzelnen Dokument: Aktivieren Sie `Custom theme` und wählen Sie die Vorlage aus.
- Auf jedem neuen Dokument einer Art: Legen Sie sie in `Form Defaults` auf dem jeweiligen Tab fest.

Eine Vorlage hat keine eigene Vorschau. Lassen Sie ein Dokument, das die Vorlage verwendet, in einem zweiten Browser-Tab geöffnet, und laden Sie es nach jeder Änderung neu.

## Was auf dem Dokument erscheint

Vieles auf einem gedruckten Dokument wird über Kontrollkästchen auf dem Dokument selbst gesteuert, nicht über die Vorlage:

| Kontrollkästchen | Wirkung |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zeigt diese Spalten an |
| `Show tax amount column` | Zeigt die Steuer je Position |
| `Show item images` | Zeigt in jeder Position das Bild des Artikels |
| `Hide` → `Due date`, `Balance due` | Lässt diese Angaben weg |
| `Total amount in base currency` | Ergänzt auf Rechnungen in Fremdwährung einen Gesamtbetrag in Ihrer eigenen Währung |
| `Hide item name on printed documents` (beim Artikel) | Druckt nur die Artikelnummer |

Was Sie immer wünschen, legen Sie in `Form Defaults` fest.

Datums- und Zahlenformate stammen aus `Settings` → `Date & Number Format`.
