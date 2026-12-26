---
title: "Benutzerdefinierte Felder"
description: "Ergänzen Sie Formulare um eigene Felder: eine Bestellnummer auf Rechnungen, eine Steuernummer bei Kunden, eine Seriennummer auf einzelnen Zeilen."
sourceHash: "5227818c96b7"
---
Die Formulare von Manager enthalten die Felder, die jedes Unternehmen braucht. Mit benutzerdefinierten Feldern fügen Sie jene hinzu, die nur Ihr Unternehmen braucht.

Beispiele:

- Eine «Bestellnummer» auf Debitorenrechnungen
- Eine «Steuernummer» bei Kunden und Lieferanten
- Eine Auswahlliste «Verkäufer» auf Debitorenrechnungen, um die Verkäufe pro Person auszuwerten
- Eine «Seriennummer» auf jeder Zeile einer Rechnung
- Ein Datum «Garantieablauf» beim Anlagevermögen
- Ein Produktfoto bei Inventarartikeln

## Ein benutzerdefiniertes Feld erstellen

Gehen Sie zu `Settings` → `Custom Fields`. Die Felder sind nach Art geordnet:

| Art | Enthält | Beispiel |
|---|---|---|
| `Text Custom Fields` | Eine einzelne Zeile, einen Absatz oder eine Auswahl aus einer Auswahlliste | Bestellnummer, Notizen, Verkäufer |
| `Number Custom Fields` | Eine Zahl | Gewicht, Stunden |
| `Date Custom Fields` | Ein Datum | Garantieablauf |
| `Checkbox Custom Fields` | Ja oder Nein | «Unterzeichneter Vertrag erhalten» |
| `Multiple Value Custom Fields` | Mehrere Auswahlen aus einer Liste | Schlagwörter |
| `Image Custom Fields` | Ein Bild | Produktfoto, Unterschrift |

Öffnen Sie die gewünschte Art und klicken Sie auf `New Custom Field`.

| Einstellung | Was sie bewirkt |
|---|---|
| `Name` | Die Beschriftung im Formular |
| `Placement` | Auf welchen Formularen das Feld erscheint. Ein Feld kann auf mehreren platziert werden: ein Feld «Steuernummer» bei Kunden und bei Lieferanten |
| `Position` | Eine Zahl. Felder mit tieferen Zahlen stehen weiter oben |
| `Description` | Hilfetext, der unter dem Feld angezeigt wird |
| `Show custom field on printed documents` | Druckt das Feld auf dem Dokument |
| `Show at the top of printed documents` | Druckt es oben statt unten auf dem Dokument |
| `Exclude from copying or cloning` | Der Wert wird nicht übernommen, wenn ein Dokument dupliziert oder in eine andere Dokumentart kopiert wird |
| `Inactive` | Blendet das Feld aus, ohne dass die bereits erfassten Werte verloren gehen |

Bei Textfeldern wählen Sie zudem den Typ (einzelne Zeile, Absatz, Auswahlliste) und bei einer Auswahlliste die Optionen, eine pro Zeile.

## Wo Felder platziert werden können

Bei den Angaben zum Unternehmen; bei Bankkonten, Kunden, Lieferanten, Angestellten, Inventarartikeln, nicht inventarisierten Artikeln, Anlagegütern und immateriellen Anlagen, Kapitalkonten und Spezialkonten, Steuerkennzeichen und Ordnern; und auf fast jeder Art von Dokument.

Bei Offerten, Verkaufsaufträgen, Debitorenrechnungen, Gutschriften, Lieferscheinen, Belastungsanzeigen, Wareneingängen und Bestandsumlagerungen können Sie ein Feld entweder auf dem Dokument als Ganzes oder auf **jeder Zeile** platzieren.

## Was Sie mit einem benutzerdefinierten Feld tun können

| Verwendung | Wie |
|---|---|
| Als Spalte in einer Liste anzeigen | `Edit columns` im Reiter |
| Danach suchen | Das Feld `Search` durchsucht es |
| Danach filtern und summieren | Eine [erweiterte Abfrage](/reports/custom-reports/) |
| Auf Dokumenten drucken | `Show custom field on printed documents`, oder Sie setzen es in eine [Fusszeile oder Gestaltung](/customize/themes-and-footers/) |
| Einen Vorgabewert festlegen | `Form Defaults` im Reiter |
| Die Verkäufe danach auswerten | `Reports` → `Sales Invoice Totals by Custom Field` |
| Für viele Datensätze auf einmal ausfüllen | `Batch Update`: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/) |

## Benutzerdefinierte Felder von Kunden gelangen auf deren Dokumente

Ein Feld beim Kunden, etwa seine Steuernummer, kann über eine Fusszeile oder eine Gestaltung auf seinen Rechnungen gedruckt werden. So erfassen Sie es nur einmal.

## Zahlenfelder auf Zeilen

Ein benutzerdefiniertes Zahlenfeld, das auf Zeilen platziert ist, zeigt auf dem gedruckten Dokument unten in der Spalte ein Total. Aktivieren Sie beim Feld `Hide total amount`, wenn ein Total keinen Sinn ergibt, etwa bei einem Feld «Breite».

## Benutzerdefiniertes Feld, Projekt, Abteilung oder Konto?

| Sie möchten | Verwenden Sie |
|---|---|
| Zusätzliche Angaben erfassen und vielleicht danach filtern | Ein benutzerdefiniertes Feld |
| Den Gewinn eines Auftrags sehen | Ein [Projekt](/accountants/divisions-and-projects/) |
| Eine Erfolgsrechnung und eine Bilanz für eine Filiale sehen | Eine [Abteilung](/accountants/divisions-and-projects/) |
| Ein Total in den Finanzberichten sehen | Ein Konto |

## Ältere Unternehmen

Bei Unternehmen, die vor langer Zeit angelegt wurden, können die Felder unter `Settings` → `Obsolete Features` → `Classic Custom Fields` liegen. Neue Felder sollten unter `Custom Fields` erstellt werden.
