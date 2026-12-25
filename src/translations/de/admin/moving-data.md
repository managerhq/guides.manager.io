---
title: "Eine Firma umziehen, und wo Ihre Daten liegen"
navTitle: "Eine Firma umziehen"
description: "Wo Manager Ihre Daten speichert, wie Sie eine Firma auf einen anderen Computer oder in eine andere Edition umziehen und wie Sie sie mit Ihrem Buchhalter teilen."
sourceHash: "5a6219c20207"
---
## Wo Ihre Daten liegen

Jede Firma ist eine Datei mit der Endung `.manager`, benannt nach der Firma. Alle Editionen verwenden dasselbe Format.

In der Desktop- und der Server-Edition liegen die Dateien in einem **Datenordner**. Standardmäßig ist das ein Ordner namens `Manager.io` in Ihrem Dokumente-Ordner.

| Im Datenordner | Enthält |
|---|---|
| ``Businesses`` | Eine `.manager`-Datei je Firma |
| ``Blobs``, ``Packs`` | Die Inhalte der Anhänge |
| ``Trash`` | Firmen, die Sie gelöscht haben |
| ``Users`` | Benutzerkonten (Server-Edition) |

Der Bildschirm `Businesses` führt bei jedem Öffnen die `.manager`-Dateien auf, die er im Ordner ``Businesses`` findet. Im Programm selbst wird nichts von Ihrer Buchhaltung gespeichert.

Installationen aus früheren Versionen bewahren ihre Daten möglicherweise stattdessen im Anwendungsdatenordner Ihres Systems auf. Manager verwendet diesen Ordner weiter, wenn es Ihre Firmen dort findet.

### Den Datenordner ändern (Desktop)

Verwenden Sie das Menü: `File` → `Change Data Folder...`. Wählen Sie den Ordner und starten Sie Manager neu. Mit `File` → `Reset Data Folder` kehren Sie zum Standardordner zurück.

Das Ändern des Ordners verschiebt Ihre Dateien nicht. Kopieren Sie den Inhalt des alten Ordners selbst in den neuen, während Manager geschlossen ist.

Gründe für eine Änderung: Sie möchten Ihre Daten auf ein anderes Laufwerk legen oder in einen Ordner, den ein Cloud-Speicherdienst synchronisiert.

::: warning Immer nur ein Computer
Wenn Sie den Datenordner synchronisieren, haben Sie eine Kopie an einem anderen Ort. Mehrbenutzerfähig wird Manager dadurch nicht. Öffnen Sie dieselbe Firma niemals auf zwei Computern gleichzeitig: Es entstehen widersprüchliche Kopien. Wenn mehrere Personen gleichzeitig arbeiten sollen, verwenden Sie die Server- oder die Cloud-Edition.
:::

## Eine Firma auf einen anderen Computer umziehen

1. Auf dem alten Computer: Öffnen Sie die Firma, klicken Sie auf `Backup`, aktivieren Sie `Attachments`, falls Sie Anhänge verwenden, und speichern Sie die Datei.
2. Bringen Sie die Datei auf den neuen Computer.
3. Auf dem neuen Computer: Installieren Sie Manager, wählen Sie dann `Add Business` → `Import Business` und wählen Sie die Datei aus.

Das funktioniert zwischen Windows, macOS und Linux.

Manager muss auf dem neuen Computer dieselbe oder eine neuere Version haben. Installieren Sie dort im Zweifel zuerst die neueste Version.

## Zwischen Editionen umziehen

Mit denselben zwei Schritten ziehen Sie eine Firma zwischen der Desktop-, der Server- und der Cloud-Edition um, in jede Richtung:

1. `Backup` dort, wo die Firma jetzt ist.
2. `Add Business` → `Import Business` dort, wo sie hin soll.

| Von → nach | Hinweise |
|---|---|
| Desktop → Cloud oder Server | Legen Sie danach Benutzer für Ihr Team an. Verwenden Sie die Desktop-Kopie nicht mehr oder löschen Sie sie, damit niemand Daten am falschen Ort erfasst |
| Cloud oder Server → Desktop | Benutzerkonten gehören nicht zur Firmendatei, und die Desktop-Edition kennt keine Anmeldung |
| Server → Cloud oder von einem Server auf einen anderen | Benutzerkonten ziehen nicht mit um: Legen Sie sie neu an. Die für jeden Benutzernamen festgelegten Berechtigungen sind in der Firma gespeichert. Sie gelten also wieder, sobald einem Benutzer mit demselben Benutzernamen die Firma zugewiesen wird |

## Mit Ihrem Buchhalter zusammenarbeiten

| Konstellation | So geht es |
|---|---|
| Sie verwenden beide die Desktop-Edition | Senden Sie eine Datensicherung. Ihr Buchhalter importiert sie, arbeitet darin und sendet eine Datensicherung zurück, die Sie importieren. **In dieser Zeit darf nur einer von Ihnen Daten erfassen**, weil sich die beiden Kopien nicht zusammenführen lassen |
| Sie verwenden Cloud oder Server | Legen Sie Ihren Buchhalter als Benutzer an. Sie arbeiten beide in derselben Firma, auf Wunsch auch gleichzeitig |
| Ihr Buchhalter muss nur hineinsehen | Senden Sie eine Datensicherung. Er importiert sie zur Durchsicht und sendet Ihnen eine Liste der vorzunehmenden Änderungen |

Einen Buchhalter, der Manager kennt, finden Sie im Verzeichnis auf [www.manager.io](https://www.manager.io/accountants/).

## Eine Firma kopieren

Um etwas Riskantes auszuprobieren oder eine neue Firma mit denselben Einstellungen wie eine bestehende zu beginnen:

1. Erstellen Sie eine Datensicherung.
2. Importieren Sie sie. Sie kommt als zweite Firma mit einer Zahl hinter dem Namen an.
3. Benennen Sie sie um: Öffnen Sie sie und klicken Sie oben neben dem Namen auf `Rename`.

Unter `Extensions` gibt es außerdem ein Werkzeug, das die Einstellungen ohne Geschäftsfälle von einer Firma in eine andere kopiert.

## Eine Firma umbenennen

Öffnen Sie sie und klicken Sie neben ihrem Namen auf `Rename`. Auch die Datei auf der Festplatte wird umbenannt.

Das ändert nur den Namen in der Liste `Businesses`. Der Name, der auf Rechnungen und Berichten gedruckt wird, ist das Feld `Business Name` unter `Settings` → `Business Details`, und dort ändern Sie ihn. Keine der beiden Änderungen berührt Ihre Buchhaltungsdaten oder früher erstellte Datensicherungen.

## Eine Datei, die sich nicht öffnen lässt

| Meldung | Bedeutung | Was zu tun ist |
|---|---|---|
| Eine neuere Version ist erforderlich | Die Datei wurde zuletzt mit einer neueren Version von Manager gespeichert als der, mit der Sie arbeiten | Aktualisieren Sie Manager |
| Die Datenbank ist beschädigt | Die Datei ist defekt, meist durch ein Festplattenproblem oder eine unterbrochene Synchronisation | Stellen Sie Ihre letzte Datensicherung wieder her. Die Meldung erklärt außerdem ein Wiederherstellungsverfahren für technisch versierte Benutzer |
