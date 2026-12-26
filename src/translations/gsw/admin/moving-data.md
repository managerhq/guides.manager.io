---
title: "Ein Unternehmen verschieben, und wo Ihre Daten liegen"
navTitle: "Ein Unternehmen verschieben"
description: "Wo Manager Ihre Daten speichert, wie Sie ein Unternehmen auf einen anderen Computer oder in eine andere Edition verschieben und wie Sie es mit Ihrem Treuhänder teilen."
sourceHash: "5a6219c20207"
---
## Wo Ihre Daten liegen

Jedes Unternehmen ist eine einzige Datei mit der Endung `.manager`, benannt nach dem Unternehmen. Alle Editionen verwenden dasselbe Format.

In der Desktop- und der Server-Edition liegen die Dateien in einem **Datenordner**. Standardmässig ist das ein Ordner namens `Manager.io` in Ihrem Dokumente-Ordner.

| Im Datenordner | Enthält |
|---|---|
| ``Businesses`` | Eine `.manager`-Datei pro Unternehmen |
| ``Blobs``, ``Packs`` | Die Inhalte der Anhänge |
| ``Trash`` | Unternehmen, die Sie entfernt haben |
| ``Users`` | Benutzerkonten (Server-Edition) |

Der Bildschirm `Businesses` führt bei jedem Öffnen die `.manager`-Dateien auf, die er im Ordner ``Businesses`` findet. Im Programm selbst ist nichts von Ihrer Buchhaltung gespeichert.

Installationen aus früheren Versionen bewahren ihre Daten möglicherweise stattdessen im Anwendungsdatenordner Ihres Systems auf. Manager verwendet diesen Ordner weiter, wenn es Ihre Unternehmen dort findet.

### Den Datenordner ändern (Desktop)

Verwenden Sie das Menü: `File` → `Change Data Folder...`. Wählen Sie den Ordner und starten Sie Manager neu. Mit `File` → `Reset Data Folder` kehren Sie zum Standardordner zurück.

Das Ändern des Ordners verschiebt Ihre Dateien nicht. Kopieren Sie den Inhalt des alten Ordners selbst in den neuen, während Manager geschlossen ist.

Gründe für eine Änderung: Sie möchten Ihre Daten auf einem anderen Laufwerk ablegen oder in einem Ordner, den ein Cloud-Speicherdienst synchronisiert.

::: warning Immer nur ein Computer
Wenn Sie den Datenordner synchronisieren, haben Sie eine Kopie an einem anderen Ort. Mehrbenutzerfähig wird Manager dadurch nicht. Öffnen Sie dasselbe Unternehmen nie auf zwei Computern gleichzeitig: Sie erhalten sonst widersprüchliche Kopien. Wenn mehrere Personen gleichzeitig arbeiten sollen, verwenden Sie die Server- oder die Cloud-Edition.
:::

## Ein Unternehmen auf einen anderen Computer verschieben

1. Auf dem alten Computer: Öffnen Sie das Unternehmen, klicken Sie auf `Backup`, aktivieren Sie `Attachments`, falls Sie Anhänge verwenden, und speichern Sie die Datei.
2. Bringen Sie die Datei auf den neuen Computer.
3. Auf dem neuen Computer: Installieren Sie Manager, klicken Sie dann auf `Add Business` → `Import Business` und wählen Sie die Datei.

Das funktioniert zwischen Windows, macOS und Linux.

Manager muss auf dem neuen Computer dieselbe oder eine neuere Version haben. Installieren Sie dort im Zweifelsfall zuerst die neueste Version.

## Zwischen Editionen wechseln

Mit denselben zwei Schritten verschieben Sie ein Unternehmen zwischen der Desktop-, der Server- und der Cloud-Edition, in jeder Richtung:

1. `Backup` dort, wo das Unternehmen jetzt ist.
2. `Add Business` → `Import Business` dort, wo es hin soll.

| Von → nach | Hinweise |
|---|---|
| Desktop → Cloud oder Server | Fügen Sie danach Benutzer für Ihr Team hinzu. Arbeiten Sie nicht mehr mit der Desktop-Kopie oder entfernen Sie sie, damit niemand Daten am falschen Ort erfasst |
| Cloud oder Server → Desktop | Benutzerkonten gehören nicht zur Unternehmensdatei, und die Desktop-Edition kennt keine Anmeldung |
| Server → Cloud oder von einem Server auf einen anderen | Benutzerkonten werden nicht mitgenommen: Legen Sie sie neu an. Die Berechtigungen, die für jeden Benutzernamen festgelegt wurden, sind im Unternehmen gespeichert. Sie gelten deshalb wieder, sobald einem Benutzer mit demselben Benutzernamen das Unternehmen zugewiesen wird |

## Mit Ihrem Treuhänder zusammenarbeiten

| Konstellation | Vorgehen |
|---|---|
| Sie verwenden beide die Desktop-Edition | Schicken Sie ein Backup. Ihr Treuhänder importiert es, arbeitet damit und schickt ein Backup zurück, das Sie importieren. **In dieser Zeit darf nur einer von Ihnen Daten erfassen**, denn die beiden Kopien lassen sich nicht zusammenführen |
| Sie verwenden die Cloud- oder die Server-Edition | Fügen Sie Ihren Treuhänder als Benutzer hinzu. Sie arbeiten beide im selben Unternehmen, wenn Sie wollen auch gleichzeitig |
| Ihr Treuhänder muss nur Einsicht nehmen | Schicken Sie ein Backup. Er importiert es zur Durchsicht und schickt Ihnen eine Liste der Änderungen, die Sie vornehmen sollen |

Einen Treuhänder, der Manager kennt, finden Sie im Verzeichnis auf [www.manager.io](https://www.manager.io/accountants/).

## Ein Unternehmen kopieren

Um etwas Riskantes auszuprobieren oder ein neues Unternehmen mit denselben Einstellungen wie ein bestehendes zu beginnen:

1. Erstellen Sie ein Backup.
2. Importieren Sie es. Es kommt als zweites Unternehmen mit einer Nummer hinter dem Namen an.
3. Benennen Sie es um: Öffnen Sie es und klicken Sie oben neben dem Namen auf `Rename`.

Unter `Extensions` gibt es zudem ein Werkzeug, das die Einstellungen ohne Transaktionen von einem Unternehmen in ein anderes kopiert.

## Ein Unternehmen umbenennen

Öffnen Sie es und klicken Sie neben seinem Namen auf `Rename`. Auch die Datei auf der Festplatte wird umbenannt.

Damit ändert sich nur der Name in der Liste `Businesses`. Der Name, der auf Rechnungen und Berichten gedruckt wird, ist das Feld `Business Name` unter `Settings` → `Business Details`, und dort ändern Sie ihn auch. Keine der beiden Änderungen berührt Ihre Buchhaltungsdaten oder früher erstellte Backups.

## Eine Datei, die sich nicht öffnen lässt

| Meldung | Bedeutung | Was zu tun ist |
|---|---|---|
| Eine neuere Version ist erforderlich | Die Datei wurde zuletzt von einer neueren Manager-Version gespeichert als der, mit der Sie arbeiten | Aktualisieren Sie Manager |
| Die Datenbank ist beschädigt | Die Datei ist defekt, meist wegen eines Festplattenproblems oder einer unterbrochenen Synchronisierung | Stellen Sie Ihr neuestes Backup wieder her. Die Meldung erläutert zudem ein Wiederherstellungsverfahren für technisch versierte Benutzer |
