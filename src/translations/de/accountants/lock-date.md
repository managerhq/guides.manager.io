---
title: "Abschlussdatum"
description: "Verhindern Sie, dass Geschäftsfälle in einer abgeschlossenen Periode hinzugefügt, geändert oder gelöscht werden."
sourceHash: "39a4e0c0ca23"
---
Weil Manager seine Berichte aus Ihren Belegen ermittelt, ändert die Änderung eines alten Belegs auch alte Berichte. Das ist hilfreich, solange eine Periode offen ist, und gefährlich, sobald über sie berichtet wurde. Das Abschlussdatum schützt abgeschlossene Perioden.

## Abschlussdatum festlegen

1. Gehen Sie zu `Settings` → `Lock Date`.
2. Setzen Sie das Häkchen bei `Lock accounting periods`.
3. Tragen Sie in das Feld `Until` den letzten Tag der Periode ein, die Sie schützen wollen.
4. Klicken Sie auf `Update`.

Solange ein Abschlussdatum gesetzt ist, erscheint oben in der Firma ein Vorhängeschloss. Fahren Sie mit der Maus darüber, um das Datum zu sehen. Klicken Sie darauf, um direkt zum Formular `Lock Date` zu gelangen.

## Was es verhindert

Geschäftsfälle mit einem Datum **am oder vor** dem Abschlussdatum können nicht:

- angelegt,
- gelöscht oder
- so bearbeitet werden, dass sich die Konten ändern würden.

Dinge, die die Zahlen nicht berühren, etwa eine Beschreibung, können Sie in einem gesperrten Geschäftsfall weiterhin berichtigen.

Außerdem verhindert es:

- Wechselkurse und Lagerartikel-Stückkosten mit einem Datum in der gesperrten Periode,
- `Batch Delete` für gesperrte Geschäftsfälle,
- importierte Kontoauszugszeilen mit einem Datum am oder vor dem Abschlussdatum; sie werden übersprungen.

Die Funktion `Inventory Cost Correction` berechnet nur Daten nach dem Abschlussdatum neu.

## Wann Sie es verschieben

| Wann | Setzen Sie das Abschlussdatum auf |
|---|---|
| Sie haben eine Steuererklärung für eine Periode eingereicht | Den letzten Tag dieser Periode |
| Ihr Steuerberater hat den Jahresabschluss fertiggestellt | Den Bilanzstichtag |
| Sie haben einen Monat fertiggestellt und geprüft | Den letzten Tag dieses Monats, wenn Sie Monat für Monat kontrollieren wollen |

## Eine gesperrte Periode ändern

Wenn Sie in einer gesperrten Periode etwas berichtigen müssen:

1. Gehen Sie zu `Settings` → `Lock Date` und setzen Sie das Datum zurück oder entfernen Sie das Häkchen.
2. Nehmen Sie die Änderung vor.
3. Setzen Sie das Abschlussdatum wieder.

Solange die Sperre ausgeschaltet ist, wird das Vorhängeschloss geöffnet angezeigt, als Erinnerung daran, sie wieder einzuschalten.

Das Abschlussdatum ist ein Schutz vor Versehen, keine Sicherheitsschranke: Jeder, der die Einstellung `Lock Date` öffnen kann, kann es ändern. Geben Sie diese Berechtigung in der Server- und der Cloud-Edition nur den Personen, die sie haben sollen. Siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

::: warning Überlegen Sie, bevor Sie entsperren
Wenn Zahlen für die Periode bereits an eine Finanzbehörde, eine Bank oder Gesellschafter gegangen sind, bedeutet eine Änderung, dass die Bücher nicht mehr mit dem Gemeldeten übereinstimmen. Oft ist es besser, die Berichtigung in der laufenden Periode vorzunehmen und den Grund zu vermerken.
:::
