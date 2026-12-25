---
title: "Manager installieren und eine Firma anlegen"
navTitle: "Installieren und Firma anlegen"
description: "Laden Sie die Desktop-Edition herunter, installieren Sie sie, legen Sie Ihre erste Firma an und tragen Sie deren Daten ein."
sourceHash: "33e4dbfb909d"
---
Diese Anleitung verwendet die kostenlose Desktop-Edition. Wenn Sie die Cloud- oder die Server-Edition nutzen, springen Sie zu [Eine Firma anlegen](#create-a-business): Ab dort ist alles gleich.

## Herunterladen und installieren

1. Rufen Sie [www.manager.io/download](https://www.manager.io/download/) auf.
2. Laden Sie die Datei für Ihren Computer herunter und öffnen Sie sie.

| System | Voraussetzung | Datei |
|---|---|---|
| Windows | Windows 10 (64 Bit) oder neuer | `Manager-x64.appx` |
| macOS | macOS 12 oder neuer | `Manager-arm64.dmg` für Apple Silicon, `Manager-x64.dmg` für Intel |
| Linux | Ubuntu 20.04, Fedora 38 oder neuer (64 Bit) | `Manager-x86_64.AppImage` |

Sie brauchen dafür weder ein Benutzerkonto noch einen Lizenzschlüssel noch eine Internetverbindung.

## Eine Firma anlegen

Wenn Manager startet, sehen Sie den Bildschirm `Businesses`. Er führt alle Firmen auf, die Sie in Manager verwalten. Beim ersten Mal ist er leer.

1. Klicken Sie auf `Add Business` und dann auf `Create New Business`.
2. Geben Sie den Namen im Feld `Business Name` ein.
3. Klicken Sie auf `Create New Business`.

Manager öffnet die neue Firma. Links untereinander stehen vier Tabs: `Summary`, `Journal Entries`, `Reports` und `Settings`.

::: tip Eine Firma oder mehrere?
Eine „Firma“ ist in Manager eine eigenständige Buchhaltung. Wenn Sie zwei rechtlich getrennte Unternehmen führen, legen Sie zwei Firmen an. Wenn Sie ein Unternehmen mit mehreren Filialen oder Geschäftsbereichen führen, legen Sie eine Firma an und verwenden [Abteilungen](/accountants/divisions-and-projects/).
:::

## Ihre Firmendaten eintragen

1. Öffnen Sie den Tab `Settings`.
2. Klicken Sie auf `Business Details`.
3. Tragen Sie Namen und Adresse ein. Sie stehen oben auf Ihren Rechnungen und anderen Belegen.
4. Ein Logo fügen Sie über das Feld `Image` hinzu.
5. Klicken Sie auf `Update`.

`Address` ist ein einziges Textfeld, das genau so gedruckt wird, wie Sie es ausfüllen. Tragen Sie dort alles ein, was Kunden von Ihnen brauchen: Postanschrift, Telefonnummer, E-Mail-Adresse. Auch eine Steuernummer oder Handelsregisternummer kann dort stehen, oder in einem [benutzerdefinierten Feld](/customize/custom-fields/), das Sie unter `Business Details` einrichten.

::: note Zwei Namen
Eine Firma hat zwei Namen. Der Name, den Sie beim Anlegen eingegeben haben, ist der Name ihrer Datei und steht auf dem Bildschirm `Businesses`. Das Feld `Business Name` unter `Business Details` enthält den Namen, der auf Rechnungen und Berichten gedruckt wird. Die beiden dürfen sich unterscheiden: ein kurzer Name in der Liste, der vollständige Firmenname auf den Belegen. Wenn Sie `Business Name` leer lassen, zeigen die Belege den ersten Namen.
:::

## Währung und Formate festlegen

Ebenfalls unter `Settings`:

- `Currencies` → `Base Currency`: Geben Sie den Code (zum Beispiel USD), den Namen und das Symbol ein. Die Basiswährung ist die Währung, in der Ihre Berichte erstellt werden. Legen Sie sie fest, bevor Sie Transaktionen erfassen.
- `Date & Number Format`: Wählen Sie, wie Datum, Uhrzeit und Zahlen angezeigt werden und mit welchem Tag die Woche in dem Kalender beginnt, aus dem Sie ein Datum auswählen. Diese Formate gehören zu dieser Firma. Eine andere Firma kann andere verwenden.

Wenn Sie mit mehr als einer Währung arbeiten, lesen Sie später [Mehrere Währungen](/currencies/how-it-works/). Im Moment brauchen Sie das noch nicht.

## Ihre Daten werden beim Arbeiten gespeichert

Für die Firma als Ganzes gibt es keine Schaltfläche zum Speichern. Jedes Mal, wenn Sie in einem Formular auf `Create` oder `Update` klicken, wird die Änderung auf die Festplatte geschrieben.

Jede Firma ist eine einzige Datei. Sie trägt den Namen der Firma und die Endung `.manager`. In der Desktop-Edition liegen diese Dateien im Ordner `Manager.io` in Ihrem Dokumente-Ordner. Damit sie nicht verloren gehen, erstellen Sie Datensicherungen: siehe [Sichern und wiederherstellen](/admin/backup/).

## Wie es weitergeht

- [Sich zurechtfinden](/start/tour/)
- [Tabs auswählen](/start/tabs/)
- [Ihre ersten Transaktionen](/start/first-transactions/)
- [In einer Testfirma üben](/start/practice-business/)
