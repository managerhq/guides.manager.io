---
title: "Erweiterungen"
description: "Zusätze, die die Steuern Ihres Landes einrichten, einen Kontenplan aufbauen, Gestaltungen für Dokumente liefern und mehr."
sourceHash: "388f8d754fd8"
---
Erweiterungen ergänzen Manager um Dinge, die nicht für alle fest eingebaut sind: länderspezifische Steuereinrichtungen und Steuerabrechnungen, fertige Kontenpläne, Dokumentdesigns und Werkzeuge für bestimmte Aufgaben.

## Eine Erweiterung finden und öffnen

Klicken Sie in der oberen Leiste auf `Extensions`. Das Verzeichnis führt auf, was verfügbar ist, nach Region gruppiert und auf Ihre Sprache abgestimmt.

Sie finden dort unter anderem:

| Art | Beispiele |
|---|---|
| Einrichtungswerkzeuge | Ein Werkzeug zum Aufbau eines Kontenplans; ein Werkzeug, das die Einrichtung von einem Unternehmen in ein anderes kopiert |
| Erscheinungsbild | Gestaltungen für Dokumente |
| Länderpakete | Steuerkennzeichen, Steuerabrechnungen und Hilfen für die Lohnbuchhaltung für bestimmte Länder, darunter Australien, das Vereinigte Königreich, Irland, Neuseeland, die Niederlande, Südafrika, die Vereinigten Arabischen Emirate, Saudi-Arabien, Bahrain, Oman und Ghana |
| Community | Erweiterungen, die andere Benutzer geschrieben haben |

Klicken Sie auf eine Erweiterung, um sie zu öffnen. Sie öffnet sich in einem Bereich neben Ihrer Arbeit.

::: tip Beginnen Sie beim Einrichten hier
Wenn es für Ihr Land ein Paket gibt, führen Sie es aus, bevor Sie Steuerkennzeichen von Hand erstellen. Das spart Zeit, und die Berichtskategorien stimmen.
:::

## Was eine Erweiterung tun kann

Eine Erweiterung ist eine kleine Webseite, die über die Programmierschnittstelle von Manager mit den Daten Ihres Unternehmens arbeitet. Sie handelt als **Sie**: Sie kann nur sehen und ändern, was Ihr eigener Benutzer darf. Mehr Zugriff kann sie sich nicht verschaffen.

Das heisst auch, dass eine Erweiterung Ihre Daten ändern kann. Erstellen Sie ein [Backup](/admin/backup/), bevor Sie eine Erweiterung ausführen, die Änderungen vornimmt.

## Benutzerdefinierte Schaltflächen

Eine benutzerdefinierte Schaltfläche setzt eine Erweiterung auf einen bestimmten Bildschirm, sodass sie dort, wo Sie sie brauchen, nur einen Klick entfernt ist.

Gehen Sie zu `Settings` → `Custom Buttons` und klicken Sie auf `New Custom Button`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Die Beschriftung der Schaltfläche |
| Quelle | Entweder eine externe Webadresse, die mit https beginnt, oder das HTML der Seite selbst |
| `Placement` | Der Bildschirm, auf dem die Schaltfläche erscheint, zum Beispiel die Ansicht der Debitorenrechnung |

## Eine eigene Erweiterung schreiben

Wenn Sie eine Webseite schreiben können, können Sie auch eine Erweiterung schreiben. Sie kommuniziert mit Manager über dieselbe Schnittstelle, die in [Die API](/admin/api/) beschrieben ist. Die Dokumentation für Entwickler finden Sie auf [www.manager.io](https://www.manager.io/extend/).

## Ältere Skript-Erweiterungen

Unternehmen, die die frühere Art von Erweiterungen verwendet haben, finden diese unter `Settings` → `Obsolete Features`. Sie bleiben erhalten, damit alte Dateien weiterhin funktionieren, und sollten für nichts Neues verwendet werden.
