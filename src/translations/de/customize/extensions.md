---
title: "Erweiterungen"
description: "Zusatzmodule, die die Steuern Ihres Landes einrichten, einen Kontenplan aufbauen, Dokumentvorlagen liefern und mehr."
sourceHash: "388f8d754fd8"
---
Erweiterungen ergänzen Manager um Dinge, die nicht für alle fest eingebaut sind: länderspezifische Steuereinrichtungen und Steuererklärungen, fertige Kontenpläne, Dokumentdesigns und Werkzeuge für bestimmte Aufgaben.

## Eine Erweiterung finden und öffnen

Klicken Sie in der oberen Leiste auf `Extensions`. Das Verzeichnis zeigt, was verfügbar ist, nach Region gruppiert und auf Ihre Sprache abgestimmt.

Sie finden dort unter anderem:

| Art | Beispiele |
|---|---|
| Einrichtungswerkzeuge | Ein Werkzeug zum Aufbau eines Kontenplans; ein Werkzeug, das die Einrichtung von einer Firma in eine andere kopiert |
| Erscheinungsbild | Dokumentvorlagen |
| Länderpakete | Steuersätze, Steuererklärungen und Hilfen für die Entgeltabrechnung für bestimmte Länder, darunter Australien, das Vereinigte Königreich, Irland, Neuseeland, die Niederlande, Südafrika, die Vereinigten Arabischen Emirate, Saudi-Arabien, Bahrain, Oman und Ghana |
| Community | Erweiterungen, die andere Anwender geschrieben haben |

Klicken Sie auf eine Erweiterung, um sie zu öffnen. Sie öffnet sich in einem Bereich neben Ihrer Arbeit.

::: tip Beginnen Sie bei der Einrichtung hier
Wenn es ein Paket für Ihr Land gibt, führen Sie es aus, bevor Sie Steuersätze von Hand anlegen. Das spart Zeit, und die Zuordnung für die Steuerberichte stimmt von Anfang an.
:::

## Was eine Erweiterung tun kann

Eine Erweiterung ist eine kleine Webseite, die über die Programmierschnittstelle von Manager mit den Daten Ihrer Firma arbeitet. Sie handelt als **Sie**: Sie kann nur sehen und ändern, was Ihr eigener Benutzer darf. Mehr Zugriff kann sie sich nicht verschaffen.

Das heißt auch: Eine Erweiterung kann Ihre Daten ändern. Erstellen Sie eine [Datensicherung](/admin/backup/), bevor Sie eine Erweiterung ausführen, die Änderungen vornimmt.

## Benutzerdefinierte Schaltflächen

Eine benutzerdefinierte Schaltfläche legt eine Erweiterung auf einen bestimmten Bildschirm. So ist sie dort, wo Sie sie brauchen, nur einen Klick entfernt.

Gehen Sie zu `Settings` → `Custom Buttons` und klicken Sie auf `New Custom Button`.

| Feld | Was Sie eingeben |
|---|---|
| `Name` | Die Beschriftung der Schaltfläche |
| Quelle | Entweder eine externe Webadresse, die mit https beginnt, oder das HTML der Seite selbst |
| `Placement` | Der Bildschirm, auf dem die Schaltfläche erscheint, zum Beispiel die Ansicht einer Ausgangsrechnung |

## Eine eigene Erweiterung schreiben

Wenn Sie eine Webseite schreiben können, können Sie auch eine Erweiterung schreiben. Sie spricht mit Manager über dieselbe Schnittstelle, die unter [Die API](/admin/api/) beschrieben ist. Die Dokumentation für Entwickler finden Sie auf [www.manager.io](https://www.manager.io/extend/).

## Ältere Skript-Erweiterungen

Firmen, die die frühere Art von Erweiterungen verwendet haben, finden diese unter `Settings` → `Obsolete Features`. Sie bleiben erhalten, damit alte Dateien weiter funktionieren, und sollten für nichts Neues verwendet werden.
