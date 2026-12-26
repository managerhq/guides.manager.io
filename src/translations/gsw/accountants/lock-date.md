---
title: "Sperrdatum"
description: "Verhindern Sie, dass in einer abgeschlossenen Periode Transaktionen hinzugefügt, geändert oder gelöscht werden."
sourceHash: "39a4e0c0ca23"
---
Weil Manager seine Berichte aus Ihren Dokumenten berechnet, ändert ein geändertes altes Dokument auch alte Berichte. Das ist hilfreich, solange eine Periode offen ist, und gefährlich, sobald über sie berichtet wurde. Das Sperrdatum schützt abgeschlossene Perioden.

## Das Sperrdatum festlegen

1. Gehen Sie zu `Settings` → `Lock Date` (so heisst das Sperrdatum auf dem Bildschirm).
2. Setzen Sie das Häkchen bei `Lock accounting periods`.
3. Geben Sie in `Until` den letzten Tag der Periode ein, die Sie schützen möchten.
4. Klicken Sie auf `Update`.

Solange ein Sperrdatum gesetzt ist, erscheint oben im Unternehmen ein Schloss. Fahren Sie mit der Maus darüber, um das Datum zu sehen. Klicken Sie darauf, um direkt zum Formular `Lock Date` zu gelangen.

## Was es verhindert

Transaktionen, die **auf das Sperrdatum oder früher** datiert sind, können nicht:

- angelegt,
- gelöscht oder
- so bearbeitet werden, dass sich die Konten ändern würden.

Dinge, die die Zahlen nicht berühren, etwa eine Beschreibung, können Sie in einer gesperrten Transaktion weiterhin korrigieren.

Ausserdem verhindert es:

- Wechselkurse und Stückkosten des Inventars mit Datum in der gesperrten Periode,
- `Batch Delete` von gesperrten Transaktionen,
- importierte Bankauszugszeilen, die auf das Sperrdatum oder früher datiert sind; sie werden übersprungen.

`Inventory Cost Correction` rechnet nur Daten nach dem Sperrdatum neu.

## Wann Sie es verschieben

| Wann | Setzen Sie das Sperrdatum auf |
|---|---|
| Sie haben für eine Periode eine Steuererklärung eingereicht | Den letzten Tag dieser Periode |
| Ihr Treuhänder hat den Jahresabschluss fertiggestellt | Den Abschlussstichtag |
| Sie haben einen Monat abgeschlossen und geprüft | Den letzten Tag dieses Monats, wenn Sie Monat für Monat kontrollieren möchten |

## Eine gesperrte Periode ändern

Wenn Sie in einer gesperrten Periode etwas korrigieren müssen:

1. Gehen Sie zu `Settings` → `Lock Date` und setzen Sie das Datum zurück oder entfernen Sie das Häkchen.
2. Nehmen Sie die Änderung vor.
3. Setzen Sie das Sperrdatum wieder.

Solange die Sperre ausgeschaltet ist, wird das Schloss offen angezeigt, als Erinnerung daran, sie wieder einzuschalten.

Das Sperrdatum schützt vor Versehen, es ist keine Sicherheitsschranke: Wer die Einstellung `Lock Date` öffnen kann, kann sie ändern. Geben Sie diese Berechtigung in der Server- und der Cloud-Edition nur den Personen, die sie haben sollen. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

::: warning Überlegen Sie, bevor Sie entsperren
Wenn Zahlen für die Periode bereits an eine Steuerbehörde, eine Bank oder die Aktionäre gegangen sind, bedeutet eine Änderung, dass die Bücher nicht mehr mit dem übereinstimmen, was gemeldet wurde. Oft ist es besser, die Korrektur in der laufenden Periode vorzunehmen und den Grund festzuhalten.
:::
