---
title: "Verlauf, Aktualisierungen und Wartung"
navTitle: "Verlauf und Aktualisierungen"
description: "Sehen Sie, wer was wann geändert hat, halten Sie Manager auf dem neuesten Stand und verstehen Sie die Versionsnummern."
sourceHash: "0a3f02673854"
---
## Verlauf

Manager zeichnet jede Änderung in einer Firma auf: jeden Datensatz, der angelegt, geändert oder gelöscht wurde.

Öffnen Sie die Firma und klicken Sie oben rechts auf `History`. Sie brauchen dafür Vollzugriff auf die Firma.

| Spalte | Zeigt |
|---|---|
| `Timestamp` | Wann |
| `User` | Wer. In der Desktop-Edition gibt es nur einen Benutzer |
| `Description` | Welcher Datensatz |
| `Action` | Angelegt, geändert oder gelöscht |

Filtern Sie nach Benutzer, nach Art des Datensatzes oder nach Aktion. Klicken Sie in einer Zeile auf `View`, um die Werte des Datensatzes vorher und nachher zu sehen. Die alten Werte sind durchgestrichen.

Um nur den Verlauf eines einzelnen Datensatzes zu sehen, öffnen Sie den Datensatz mit `View` und klicken Sie unten auf dem Bildschirm auf die kleine Schaltfläche `History`. Sie beantwortet die Frage „Wann wurde diese Rechnung angelegt, und wer hat sie seitdem geändert?“, ohne dass Sie suchen müssen.

Das Senden einer E-Mail ist keine Änderung Ihrer Buchhaltung und steht deshalb nicht unter `History`. Gesendete E-Mails haben eine eigene Liste: siehe unten.

Wozu der Verlauf dient:

- **Etwas hat sich geändert, und Sie wissen nicht, warum.** Suchen Sie den Datensatz unter `History` und sehen Sie nach, wer ihn geändert hat und wie er vorher aussah.
- **Etwas wurde gelöscht.** `History` zeigt, was es enthielt, sodass Sie es erneut erfassen können.
- **Eine Änderung muss zurückgenommen werden.** Die Schaltfläche `Undo` unten auf einer Verlaufsseite setzt die dort gezeigten Änderungen auf die vorherigen Werte zurück. Hat eine Aktion mehrere Datensätze geändert, werden sie gemeinsam zurückgesetzt. Ein Rückgängigmachen lässt sich selbst nicht rückgängig machen. Lesen Sie also zuerst, was die Seite aufführt.
- **Kontrolle.** Ein Inhaber oder Buchhalter kann durchsehen, was seit dem letzten Blick erfasst wurde.

::: warning Bevor Sie etwas rückgängig machen
- `Undo` ist nicht auf die letzte Änderung beschränkt. Sie können jeden Eintrag der Liste rückgängig machen, in beliebiger Reihenfolge.
- Es funktioniert nur, wenn der Datensatz noch so ist, wie diese Änderung ihn hinterlassen hat. Wurde der Datensatz seitdem erneut geändert, geschieht nichts: Machen Sie zuerst die spätere Änderung rückgängig oder bearbeiten Sie den Datensatz von Hand.
- Ein Eintrag, den Sie rückgängig machen, verschwindet aus `History`.
- Datensätze verweisen aufeinander. Wenn Sie zum Beispiel das Anlegen einer Sachanlage rückgängig machen, wirkt sich das auf die Eingangsrechnung aus, mit der sie gekauft wurde. Hängen andere Datensätze von dem ab, den Sie zurücksetzen, erstellen Sie zuerst eine [Datensicherung](/admin/backup/).
:::

Der Verlauf ist Teil der Firmendatei und wandert daher mit den Datensicherungen mit.

## E-Mails und Anhänge

Neben `History`:

- `Emails` führt jede E-Mail auf, die aus der Firma gesendet wurde, mit ihrem Status.
- `Attachments` führt jede Datei auf, die an irgendeinen Datensatz angehängt ist, sobald es mindestens eine gibt.

## Manager aktualisieren

Manager wird laufend verbessert, und neue Versionen erscheinen häufig. Sie brauchen nicht jede davon. Aktualisieren Sie, wenn eine Version etwas enthält, das Sie haben möchten, oder alle ein bis zwei Monate, um auf dem neuesten Stand zu bleiben.

### Versionsnummern

Eine Versionsnummer besteht aus einem Datum und einer Build-Nummer: `26.5.15.3605` ist die Version, die am 15. Mai 2026 erschienen ist. Die Liste der Versionen mit den jeweiligen Änderungen finden Sie auf [www.manager.io/releases](https://www.manager.io/releases/).

Die Version, mit der Sie arbeiten, steht in grauer Schrift am unteren Rand jedes Bildschirms. In der Desktop-Edition finden Sie sie außerdem unter `Help` → `About`. Geben Sie sie an, wenn Sie um Hilfe bitten.

### Desktop-Edition

1. Erstellen Sie eine [Datensicherung](/admin/backup/) jeder Firma.
2. Laden Sie die aktuelle Version von [www.manager.io/download](https://www.manager.io/download/) herunter.
3. Installieren Sie sie über die alte. Deinstallieren Sie vorher nichts. Ziehen Sie unter macOS den neuen Manager in den Ordner „Programme“ und lassen Sie ihn die alte Kopie ersetzen.

Die Installation rührt Ihre Daten nicht an. Jede Firma wird automatisch auf den neuesten Stand gebracht, wenn Sie sie zum ersten Mal öffnen.

### Server-Edition

Siehe [Server-Edition](/admin/server-edition/).

### Cloud-Edition

Läuft immer mit der neuesten Version. Sie müssen nichts tun.

::: warning Es gibt kein Zurück
Hat eine neuere Version eine Firma einmal geöffnet, lässt sie sich mit einer älteren Version nicht mehr öffnen. Das ist wichtig, wenn zwei Computer beteiligt sind: Wenn Ihr Buchhalter aktualisiert und Ihnen Ihre Firma zurückschickt, müssen auch Sie aktualisieren, bevor Sie sie importieren können. Die Cloud-Edition hat immer die neueste Version. Aktualisieren Sie deshalb Ihre Desktop-Edition, bevor Sie eine Datensicherung aus der Cloud importieren.

Wenn Sie jemals zu einer älteren Version zurückkehren müssen, geht das nur, indem Sie eine Datensicherung wiederherstellen, die vor der Aktualisierung erstellt wurde.
:::

## Sprache und Darstellung

- Der Sprachumschalter in der oberen Leiste ändert die Sprache der Bildschirme von Manager für Sie. Er ändert weder Ihre Daten noch das, was in Ihren eigenen Worten gedruckt wird. Manager gibt es in rund siebzig Sprachen.
- Der Schalter für den Dunkelmodus befindet sich daneben.

### Was ein Sprachwechsel übersetzt und was nicht

Manager übersetzt seine eigenen Wörter: Namen der Tabs, Feldbezeichnungen, Schaltflächen, Berichtstitel und die Namen der eingebauten Konten. Nicht übersetzt wird, was Sie selbst eingegeben haben: die Konten und Gruppen, die Sie angelegt haben, Artikelnamen, Beschreibungen, Namen benutzerdefinierter Felder, Fußzeilen.

Die eingebauten Bezeichnungen auf gedruckten Belegen richten sich nach der Sprache, in der Sie in diesem Moment arbeiten. Um für einen Kunden eine Rechnung auf Französisch zu erstellen, wechseln Sie zu Französisch, öffnen Sie die Rechnung, drucken oder mailen Sie sie und wechseln Sie dann zurück.

Wenn Sie in zwei Sprachen arbeiten:

- Benennen Sie Ihre eigenen Konten in beiden Sprachen, zum Beispiel „Donaciones | Donations“. Eingebaute Konten werden für Sie übersetzt.
- Schreiben Sie Beschreibungen, Zahlungsbedingungen und Fußzeilen in der Sprache der Person, die den Beleg lesen wird.
- Wechseln Sie hin und her und sehen Sie sich Ihre Belege in jeder Sprache an, bevor Sie einen versenden.

Bei Arabisch, Dhivehi, Hebräisch, Kurdisch, Paschtu, Persisch oder Urdu verlaufen der gesamte Bildschirm und Ihre Belege von rechts nach links.

## Speicherplatz zurückgewinnen

Auf dem Bildschirm `Businesses` wird bei jeder Firma die Größe ihrer Datei angezeigt. Klicken Sie auf die Größe, um zu `Vacuum` zu gelangen. Diese Funktion baut die Datei neu auf und gibt den Platz frei, den gelöschte Datensätze hinterlassen haben. Sie wird selten gebraucht.

## Abschlussdatum

Wie Sie verhindern, dass abgeschlossene Zeiträume geändert werden, lesen Sie unter [Abschlussdatum](/accountants/lock-date/).
