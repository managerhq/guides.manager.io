---
title: "Sichern und wiederherstellen"
description: "Erstellen Sie eine Kopie eines Unternehmens, die Sie nach einem Fehler, einem defekten Computer oder einem Diebstahl wiederherstellen können. Wie oft, wo Sie sie aufbewahren und wie Sie sie zurückholen."
sourceHash: "2274e2bbb696"
---
Ein Backup ist eine Kopie eines Unternehmens in einer einzigen Datei. Damit holen Sie Ihre Buchhaltung zurück: nach einem Festplattenausfall, einem gestohlenen Laptop oder einem Fehler, der sich nicht rückgängig machen lässt. Ohne Backup können Sie alles verlieren.

In der Desktop- und der Server-Edition sind Sie **selbst für die Backups verantwortlich**. Niemand erstellt sie für Sie.

## Ein Backup erstellen

1. Öffnen Sie das Unternehmen.
2. Klicken Sie oben rechts auf `Backup`.
3. Wählen Sie die Optionen:

| Option | Wirkung |
|---|---|
| `Timestamp` | Hängt das heutige Datum an den Dateinamen an, zum Beispiel `Northwind (2026-03-31).manager`. Aktivieren Sie die Option, damit Backups einander nicht überschreiben |
| `Attachments` | Nimmt die Dateien mit, die Sie an Datensätze angehängt haben. Das Backup ist dann eine `.tar`-Datei, die das Unternehmen und seine Anhänge enthält |

4. Speichern Sie die Datei.

Ein Backup enthält ein einziges Unternehmen. Wenn Sie mehrere Unternehmen führen, sichern Sie jedes einzeln.

::: warning Anhänge sind getrennt
Die `.manager`-Datei enthält alle Ihre Buchhaltungsdaten: Transaktionen, Einstellungen, den Verlauf und das Protokoll der gesendeten E-Mails. Sie enthält **keine** angehängten Dateien wie eingescannte Rechnungen. Wenn Sie Anhänge verwenden, aktivieren Sie `Attachments`, sonst fehlen sie in Ihrem Backup.
:::

## Wo Sie Backups aufbewahren

Ein Backup auf derselben Festplatte wie das Original schützt Sie vor Fehlern, aber nicht vor dem Verlust des Computers. Bewahren Sie Kopien an einem anderen Ort auf:

- auf einem externen Laufwerk, das Sie danach wieder abziehen,
- bei einem Cloud-Speicherdienst,
- auf einem anderen Computer.

Bewahren Sie mehr als eines auf. Wenn vor drei Wochen etwas schiefgegangen ist und Sie es erst heute bemerken, hat das Backup von gestern dasselbe Problem.

## Wie oft

Die Faustregel ist einfach: Sichern Sie so oft, dass Sie bereit und in der Lage wären, alles noch einmal zu erfassen, was seit dem letzten Backup dazugekommen ist.

| Tätigkeit | Sichern |
|---|---|
| Tägliche Arbeit | An jedem Tag, an dem Sie Daten erfassen, mindestens aber wöchentlich |
| Vor einer Stapelverarbeitung oder einem Bankimport | Jedes Mal |
| Vor einem Update von Manager | Jedes Mal |
| Nach Abschluss eines Monats oder eines Jahres | Bewahren Sie dieses Backup dauerhaft auf |

Eine einfache Routine: Aktivieren Sie `Timestamp` und sichern Sie am Ende jedes Arbeitstags in einen Ordner, den Ihr Cloud-Speicherdienst synchronisiert.

## Ein Backup wiederherstellen

Wiederherstellen heisst, das Backup als Unternehmen zu importieren.

1. Gehen Sie zum Bildschirm `Businesses`.
2. Klicken Sie auf `Add Business` → `Import Business`.
3. Wählen Sie die Backup-Datei: eine `.manager`-Datei oder, wenn sie Anhänge enthält, eine `.tar`-Datei.
4. Klicken Sie auf `Import Business`.

Der Import **überschreibt nie** ein bestehendes Unternehmen. Gibt es bereits ein Unternehmen mit demselben Namen, wird das importierte mit einer Nummer hinter dem Namen hinzugefügt, etwa «Northwind(1)». Prüfen Sie, ob es das gewünschte ist, entfernen Sie dann das alte und benennen Sie das neue um.

Das importierte Unternehmen erhält den Namen der Datei. Ein Backup, das mit `Timestamp` erstellt wurde, kommt deshalb mit dem Datum im Namen an, etwa «Northwind (2026-03-31)». So sehen Sie, welche Kopie Sie vor sich haben. Um das Datum loszuwerden, benennen Sie die Datei vor dem Import um oder verwenden Sie danach `Rename`. Der Name, der auf Ihren Belegen gedruckt wird, ist davon nicht betroffen: Das ist das Feld `Business Name` unter `Settings` → `Business Details`.

Öffnen Sie das importierte Unternehmen und sehen Sie sich `Summary` an, bevor Sie sich darauf verlassen. Sorgen Sie dann dafür, dass nur eine Kopie in Gebrauch ist. Zwei Unternehmen mit fast gleichem Namen laden dazu ein, im falschen zu buchen.

Üben Sie eine Wiederherstellung einmal, bevor Sie sie brauchen.

Ein Backup aus einer neueren Version von Manager lässt sich mit einer älteren Version nicht öffnen. Aktualisieren Sie zuerst Manager.

## Rückgängig machen ohne Backup

Für einen einzelnen Fehler brauchen Sie vielleicht gar kein Backup:

- **Bearbeiten oder löschen** Sie die falsche Transaktion. Die Berichte korrigieren sich von selbst.
- **Verlauf**, oben rechts im Unternehmen, führt jede Änderung auf, mit Angabe, wer sie wann vorgenommen hat, und zeigt, wie ein Datensatz vorher aussah. Siehe [Verlauf, Updates und Wartung](/admin/history-and-updates/).
- **Ein entferntes Unternehmen** ist nicht gelöscht. Es kommt in einen Papierkorb, aus dem Sie es wiederherstellen können.

## Ein Unternehmen entfernen

Klicken Sie auf dem Bildschirm `Businesses` auf `Remove Business`, wählen Sie das Unternehmen und bestätigen Sie. Es wandert in den Papierkorb.

Klicken Sie auf das Papierkorbsymbol, um die entfernten Unternehmen zu sehen. Dort steht Ihnen `Restore Business` zur Verfügung. Endgültig löschen lässt sich ein Unternehmen erst, wenn es länger als 30 Tage im Papierkorb gelegen hat.

## Die Cloud-Edition

In der Cloud-Edition erstellt der Dienst die Backups für Sie. Mit `Backup` können Sie trotzdem ein eigenes herunterladen, und es ist klug, das bei jedem Jahresabschluss zu tun.

## Desktop: eine automatische Kopie ausser Haus

Die Desktop-Edition bewahrt alle Unternehmen in einem einzigen Datenordner auf. Wenn Sie diesen Ordner in einen Ordner verschieben, den ein Cloud-Speicherdienst synchronisiert, wird jede Änderung automatisch von Ihrem Computer wegkopiert: siehe [Ein Unternehmen verschieben](/admin/moving-data/). Das ist eine nützliche Ergänzung, aber kein Ersatz für datierte Backups, denn auch ein Fehler wird synchronisiert.
