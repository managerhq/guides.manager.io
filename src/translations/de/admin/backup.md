---
title: "Sichern und wiederherstellen"
description: "Erstellen Sie eine Kopie einer Firma, die Sie nach einem Fehler, einem defekten Computer oder einem Diebstahl wiederherstellen können. Wie oft, wo Sie sie aufbewahren und wie Sie sie zurückholen."
sourceHash: "2274e2bbb696"
---
Eine Datensicherung ist eine Kopie einer Firma in einer einzigen Datei. Mit ihr bekommen Sie Ihre Buchhaltung zurück: nach einem Festplattenausfall, einem gestohlenen Laptop oder einem Fehler, der sich nicht rückgängig machen lässt. Ohne sie können Sie alles verlieren.

In der Desktop- und der Server-Edition sind Sie **selbst für Datensicherungen verantwortlich**. Nichts erstellt sie für Sie.

## Eine Datensicherung erstellen

1. Öffnen Sie die Firma.
2. Klicken Sie oben rechts auf `Backup`.
3. Wählen Sie die Optionen:

| Option | Wirkung |
|---|---|
| `Timestamp` | Hängt das heutige Datum an den Dateinamen an, zum Beispiel `Northwind (2026-03-31).manager`. Aktivieren Sie die Option, damit Datensicherungen einander nicht überschreiben |
| `Attachments` | Nimmt die Dateien mit auf, die Sie an Datensätze angehängt haben. Die Datensicherung ist dann eine `.tar`-Datei, die die Firma und ihre Anhänge enthält |

4. Speichern Sie die Datei.

Eine Datensicherung enthält eine Firma. Wenn Sie mehrere Firmen führen, sichern Sie jede einzeln.

::: warning Anhänge werden getrennt gespeichert
Die `.manager`-Datei enthält alle Ihre Buchhaltungsdaten: Geschäftsfälle, Einstellungen, den Verlauf und das Protokoll der gesendeten E-Mails. Sie enthält **keine** angehängten Dateien wie eingescannte Rechnungen. Wenn Sie Anhänge verwenden, aktivieren Sie `Attachments`, sonst fehlen sie in Ihrer Datensicherung.
:::

## Wo Sie Datensicherungen aufbewahren

Eine Datensicherung auf derselben Festplatte wie das Original schützt Sie vor Fehlern, aber nicht vor dem Verlust des Computers. Bewahren Sie Kopien an einem anderen Ort auf:

- auf einem externen Laufwerk, das Sie danach abziehen,
- bei einem Cloud-Speicherdienst,
- auf einem anderen Computer.

Bewahren Sie mehr als eine auf. Wenn vor drei Wochen etwas schiefgegangen ist und Sie es erst heute bemerken, hat die Datensicherung von gestern dasselbe Problem.

## Wie oft

Die Probe ist einfach: Sichern Sie so oft, dass Sie bereit und in der Lage wären, alles noch einmal zu erfassen, was seit der letzten Datensicherung eingegeben wurde.

| Tätigkeit | Sichern |
|---|---|
| Tägliche Nutzung | An jedem Tag, an dem Sie Daten erfassen, mindestens aber wöchentlich |
| Vor einer Stapelverarbeitung oder einem Bankimport | Jedes Mal |
| Vor einer Aktualisierung von Manager | Jedes Mal |
| Nach Abschluss eines Monats oder eines Jahres | Bewahren Sie diese Datensicherung dauerhaft auf |

Eine einfache Routine: Aktivieren Sie `Timestamp` und sichern Sie am Ende jedes Arbeitstages in einen Ordner, den Ihr Cloud-Speicherdienst synchronisiert.

## Eine Datensicherung wiederherstellen

Wiederherstellen heißt, die Datensicherung als Firma zu importieren.

1. Gehen Sie zum Bildschirm `Businesses`.
2. Klicken Sie auf `Add Business` → `Import Business`.
3. Wählen Sie die Sicherungsdatei: eine `.manager`-Datei oder eine `.tar`-Datei, wenn sie Anhänge enthält.
4. Klicken Sie auf `Import Business`.

Der Import **überschreibt niemals** eine vorhandene Firma. Gibt es bereits eine Firma mit demselben Namen, wird die importierte mit einer Zahl hinter dem Namen hinzugefügt, zum Beispiel „Northwind(1)“. Prüfen Sie, ob es die gewünschte ist, löschen Sie dann die alte und benennen Sie die neue um.

Die importierte Firma erhält den Namen der Datei. Eine mit `Timestamp` erstellte Datensicherung kommt deshalb mit dem Datum im Namen an, zum Beispiel „Northwind (2026-03-31)“. Daran erkennen Sie, welche Kopie Sie vor sich haben. Um das Datum loszuwerden, benennen Sie die Datei vor dem Import um oder verwenden Sie danach `Rename`. Der Name, der auf Ihren Belegen gedruckt wird, ist davon nicht betroffen: Das ist das Feld `Business Name` unter `Settings` → `Business Details`.

Öffnen Sie die importierte Firma und sehen Sie sich `Summary` an, bevor Sie sich auf sie verlassen. Sorgen Sie dann dafür, dass nur eine Kopie in Gebrauch ist. Zwei Firmen mit fast gleichem Namen führen leicht zu Eingaben in der falschen.

Üben Sie eine Wiederherstellung einmal, bevor Sie sie brauchen.

Eine Datensicherung aus einer neueren Version von Manager lässt sich mit einer älteren Version nicht öffnen. Aktualisieren Sie zuerst Manager.

## Rückgängig machen ohne Datensicherung

Für einen einzelnen Fehler brauchen Sie vielleicht gar keine Datensicherung:

- **Bearbeiten oder löschen** Sie den falschen Geschäftsfall. Die Berichte korrigieren sich von selbst.
- **Der Verlauf**, oben rechts in der Firma, führt jede Änderung auf, mit dem Benutzer und dem Zeitpunkt, und zeigt, wie ein Datensatz vorher aussah. Siehe [Verlauf, Aktualisierungen und Wartung](/admin/history-and-updates/).
- **Eine gelöschte Firma** ist nicht endgültig gelöscht. Sie kommt in einen Papierkorb, aus dem Sie sie wiederherstellen können.

## Eine Firma löschen

Klicken Sie auf dem Bildschirm `Businesses` auf `Remove Business`, wählen Sie die Firma und bestätigen Sie. Sie wird in den Papierkorb verschoben.

Klicken Sie auf das Papierkorbsymbol, um die gelöschten Firmen zu sehen. Dort können Sie `Restore Business` wählen. Endgültig löschen lässt sich eine Firma erst, wenn sie länger als 30 Tage im Papierkorb liegt.

## Die Cloud-Edition

In der Cloud-Edition bewahrt der Dienst Datensicherungen für Sie auf. Mit `Backup` können Sie trotzdem eigene herunterladen, und es ist ratsam, das zu jedem Jahresabschluss zu tun.

## Desktop: eine automatische Kopie außer Haus

Die Desktop-Edition bewahrt alle Firmen in einem Datenordner auf. Wenn Sie diesen Ordner in einen Ordner verschieben, den ein Cloud-Speicherdienst synchronisiert, wird jede Änderung automatisch von Ihrem Computer weg kopiert: siehe [Eine Firma umziehen](/admin/moving-data/). Das ist eine nützliche Ergänzung, aber kein Ersatz für datierte Datensicherungen, denn auch ein Fehler wird synchronisiert.
