---
title: "Benutzerdefinierte Felder"
description: "Ergänzen Sie Formulare um eigene Felder: eine Bestellnummer auf Rechnungen, eine Steuernummer bei Kunden, eine Seriennummer in den Positionen."
sourceHash: "5227818c96b7"
---
Die Formulare in Manager enthalten die Felder, die jede Firma braucht. Mit benutzerdefinierten Feldern ergänzen Sie die Felder, die nur Ihre Firma braucht.

Beispiele:

- Eine „Bestellnummer“ auf Ausgangsrechnungen
- Eine „Steuernummer“ bei Kunden und Lieferanten
- Eine Auswahlliste „Verkäufer“ auf Ausgangsrechnungen, um Verkäufe nach Person auszuwerten
- Eine „Seriennummer“ in jeder Position einer Rechnung
- Ein Datum „Garantieende“ bei Sachanlagen
- Ein Produktfoto bei Lagerartikeln

## Ein benutzerdefiniertes Feld anlegen

Gehen Sie zu `Settings` → `Custom Fields`. Die Felder sind nach Art geordnet:

| Art | Enthält | Beispiel |
|---|---|---|
| `Text Custom Fields` | Eine einzelne Zeile, einen Absatz oder eine Auswahl aus einer Auswahlliste | Bestellnummer, Notizen, Verkäufer |
| `Number Custom Fields` | Eine Zahl | Gewicht, Stunden |
| `Date Custom Fields` | Ein Datum | Garantieende |
| `Checkbox Custom Fields` | Ja oder Nein | „Unterschriebener Vertrag liegt vor“ |
| `Multiple Value Custom Fields` | Mehrere Einträge aus einer Liste | Schlagwörter |
| `Image Custom Fields` | Ein Bild | Produktfoto, Unterschrift |

Öffnen Sie die gewünschte Art und klicken Sie auf `New Custom Field`.

| Einstellung | Wirkung |
|---|---|
| `Name` | Die Beschriftung des Feldes im Formular |
| `Placement` | Auf welchen Formularen das Feld erscheint. Ein Feld kann auf mehreren platziert werden: ein Feld „Steuernummer“ bei Kunden und bei Lieferanten |
| `Position` | Eine Zahl. Felder mit niedrigeren Zahlen stehen weiter vorn |
| `Description` | Hilfetext, der unter dem Feld angezeigt wird |
| `Show custom field on printed documents` | Druckt das Feld auf dem Dokument |
| `Show at the top of printed documents` | Druckt es im oberen Bereich statt unten |
| `Exclude from copying or cloning` | Der Wert wird nicht übernommen, wenn ein Dokument kopiert oder in eine andere Dokumentart übernommen wird |
| `Inactive` | Blendet das Feld aus, ohne dass bereits eingegebene Werte verloren gehen |

Bei Textfeldern wählen Sie außerdem den Typ (einzeiliger Text, Absatztext, Auswahlliste) und bei einer Auswahlliste die Optionen, eine pro Zeile.

## Wo Felder platziert werden können

In den Firmen-Details; bei Bankkonten, Kunden, Lieferanten, Mitarbeitern, Lagerartikeln, Waren ohne Lagerbestand, Sachanlagen und immateriellen Vermögensgegenständen, Kapital- und Sonderkonten, Steuersätzen und Ordnern; und auf fast jeder Art von Dokument.

Bei Angeboten, Auftragsbestätigungen, Ausgangsrechnungen, Gutschriftsanzeigen, Lieferscheinen, Belastungsanzeigen, Wareneingängen und Warenumlagerungen können Sie ein Feld entweder auf dem Dokument als Ganzem oder in **jeder Position** platzieren.

## Was Sie mit einem benutzerdefinierten Feld tun können

| Verwendung | So geht es |
|---|---|
| Als Spalte in einer Liste anzeigen | `Edit columns` auf dem Tab |
| Danach suchen | Das Feld `Search` durchsucht es mit |
| Danach filtern und summieren | Eine [erweiterte Abfrage](/reports/custom-reports/) |
| Auf Dokumenten drucken | `Show custom field on printed documents`, oder Sie setzen es in eine [Fußzeile oder Vorlage](/customize/themes-and-footers/) ein |
| Einen Standardwert vorgeben | `Form Defaults` auf dem Tab |
| Verkäufe danach auswerten | `Reports` → `Sales Invoice Totals by Custom Field` |
| Für viele Datensätze auf einmal ausfüllen | `Batch Update`: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) |

## Benutzerdefinierte Felder des Kunden gelangen auf seine Dokumente

Ein Feld beim Kunden, etwa seine Steuernummer, kann über eine Fußzeile oder Vorlage auf seinen Rechnungen gedruckt werden. So geben Sie es nur einmal ein.

## Zahlenfelder in Positionen

Ein benutzerdefiniertes Zahlenfeld, das in Positionen platziert ist, zeigt auf dem gedruckten Dokument unten in der Spalte eine Summe. Aktivieren Sie beim Feld `Hide total amount`, wenn eine Summe keinen Sinn ergibt, etwa bei einem Feld „Breite“.

## Benutzerdefiniertes Feld, Projekt, Abteilung oder Konto?

| Sie möchten | Verwenden Sie |
|---|---|
| Zusätzliche Informationen erfassen und vielleicht danach filtern | Ein benutzerdefiniertes Feld |
| Den Gewinn eines Auftrags sehen | Ein [Projekt](/accountants/divisions-and-projects/) |
| Eine Gewinn- und Verlustrechnung und eine Bilanz für eine Niederlassung sehen | Eine [Abteilung](/accountants/divisions-and-projects/) |
| Eine Summe in den Geschäftsberichten sehen | Ein Konto |

## Ältere Firmen

Bei Firmen, die vor langer Zeit angelegt wurden, liegen die Felder möglicherweise unter `Settings` → `Obsolete Features` → `Classic Custom Fields`. Neue Felder sollten Sie unter `Custom Fields` anlegen.
