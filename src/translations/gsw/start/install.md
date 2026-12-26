---
title: "Manager installieren und ein Unternehmen anlegen"
navTitle: "Installieren und Unternehmen anlegen"
description: "Laden Sie die Desktop-Edition herunter, installieren Sie sie, legen Sie Ihr erstes Unternehmen an und erfassen Sie seine Angaben."
sourceHash: "33e4dbfb909d"
---
Diese Anleitung verwendet die kostenlose Desktop-Edition. Wenn Sie die Cloud- oder die Server-Edition nutzen, springen Sie zu [Ein Unternehmen anlegen](#create-a-business): Von dort an ist alles gleich.

## Herunterladen und installieren

1. Gehen Sie zu [www.manager.io/download](https://www.manager.io/download/).
2. Laden Sie die Datei für Ihren Computer herunter und öffnen Sie sie.

| System | Voraussetzung | Datei |
|---|---|---|
| Windows | Windows 10 (64-Bit) oder neuer | `Manager-x64.appx` |
| macOS | macOS 12 oder neuer | `Manager-arm64.dmg` für Apple Silicon, `Manager-x64.dmg` für Intel |
| Linux | Ubuntu 20.04, Fedora 38 oder neuer (64-Bit) | `Manager-x86_64.AppImage` |

Für die Nutzung brauchen Sie weder ein Benutzerkonto noch einen Lizenzschlüssel noch eine Internetverbindung.

## Ein Unternehmen anlegen

Wenn Manager startet, sehen Sie den Bildschirm `Businesses`. Er listet alle Unternehmen auf, die Sie in Manager führen. Beim ersten Mal ist er leer.

1. Klicken Sie auf `Add Business` und dann auf `Create New Business`.
2. Geben Sie den Namen im Feld `Business Name` ein.
3. Klicken Sie auf `Create New Business`.

Manager öffnet das neue Unternehmen. Es hat links vier Reiter untereinander: `Summary`, `Journal Entries`, `Reports` und `Settings`.

::: tip Ein Unternehmen oder mehrere?
Ein «Unternehmen» ist in Manager eine Buchhaltung. Wenn Sie zwei getrennte juristische Einheiten führen, legen Sie zwei Unternehmen an. Wenn Sie eine Einheit mit mehreren Filialen oder Tätigkeiten führen, legen Sie ein Unternehmen an und verwenden Sie [Abteilungen](/accountants/divisions-and-projects/).
:::

## Die Angaben zu Ihrem Unternehmen erfassen

1. Gehen Sie zum Reiter `Settings`.
2. Klicken Sie auf `Business Details`.
3. Geben Sie Name und Adresse ein. Sie werden oben auf Ihre Rechnungen und anderen Dokumente gedruckt.
4. Ein Logo fügen Sie über das Feld `Image` hinzu.
5. Klicken Sie auf `Update`.

`Address` ist ein einziges Feld, das so gedruckt wird, wie Sie es ausfüllen. Tragen Sie dort alles ein, was Kunden von Ihnen brauchen: Postadresse, Telefonnummer, E-Mail-Adresse. Auch eine Steuer- oder Handelsregisternummer kann dort stehen, oder in einem [benutzerdefinierten Feld](/customize/custom-fields/), das unter `Business Details` platziert ist.

::: note Zwei Namen
Ein Unternehmen hat zwei Namen. Der Name, den Sie beim Anlegen eingegeben haben, ist der Name seiner Datei und der Name, den der Bildschirm `Businesses` zeigt. `Business Name` unter `Business Details` ist der Name, der auf Rechnungen und Berichte gedruckt wird. Die beiden dürfen sich unterscheiden: ein kurzer Name in der Liste, der vollständige Firmenname auf den Dokumenten. Wenn Sie `Business Name` leer lassen, zeigen die Dokumente den ersten Namen.
:::

## Währung und Formate festlegen

Weiterhin unter `Settings`:

- `Currencies` → `Base Currency`: Geben Sie den Code (zum Beispiel USD), den Namen und das Symbol ein. Die Basiswährung ist die Währung, in der Ihre Berichte geführt werden. Legen Sie sie fest, bevor Sie Buchungen erfassen.
- `Date & Number Format`: Wählen Sie, wie Datum, Uhrzeit und Zahlen angezeigt werden und mit welchem Tag die Woche im Kalender beginnt, aus dem Sie ein Datum auswählen. Diese Formate gehören zu diesem Unternehmen. Ein anderes Unternehmen kann andere verwenden.

Wenn Sie mit mehr als einer Währung arbeiten, lesen Sie später [Mehrere Währungen](/currencies/how-it-works/). Vorerst brauchen Sie das nicht.

## Ihre Daten werden während der Arbeit gespeichert

Es gibt keine Schaltfläche zum Speichern des ganzen Unternehmens. Jedes Mal, wenn Sie in einem Formular auf `Create` oder `Update` klicken, wird die Änderung auf die Festplatte geschrieben.

Jedes Unternehmen ist eine Datei, die nach dem Unternehmen benannt ist und die Endung `.manager` trägt. In der Desktop-Edition liegen diese Dateien in einem Ordner namens `Manager.io` in Ihrem Dokumentenordner. Um sie zu schützen, erstellen Sie Backups: siehe [Sichern und wiederherstellen](/admin/backup/).

## Wie es weitergeht

- [Sich zurechtfinden](/start/tour/)
- [Ihre Reiter auswählen](/start/tabs/)
- [Ihre ersten Buchungen](/start/first-transactions/)
- [In einem Testunternehmen üben](/start/practice-business/)
