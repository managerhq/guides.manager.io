---
title: "Verlauf, Updates und Wartung"
navTitle: "Verlauf und Updates"
description: "Sehen Sie, wer was wann geändert hat, halten Sie Manager aktuell und verstehen Sie die Versionsnummern."
sourceHash: "0a3f02673854"
---
## Verlauf

Manager zeichnet jede Änderung auf, die in einem Unternehmen vorgenommen wird: jeden Datensatz, der erstellt, geändert oder gelöscht wird.

Öffnen Sie das Unternehmen und klicken Sie oben rechts auf `History`. Sie brauchen dafür Vollzugriff auf das Unternehmen.

| Spalte | Zeigt |
|---|---|
| `Timestamp` | Wann |
| `User` | Wer. In der Desktop-Edition gibt es nur einen Benutzer |
| `Description` | Welcher Datensatz |
| `Action` | Erstellt, aktualisiert oder gelöscht |

Filtern Sie nach Benutzer, nach Art des Datensatzes oder nach Aktion. Klicken Sie in einer Zeile auf `View`, um die Werte des Datensatzes vorher und nachher zu sehen; die alten Werte sind durchgestrichen.

Um nur den Verlauf eines einzelnen Datensatzes zu sehen, öffnen Sie den Datensatz mit `View` und klicken Sie auf die kleine Schaltfläche `History` am unteren Bildschirmrand. Sie beantwortet die Frage «Wann wurde diese Rechnung erstellt, und wer hat sie seither geändert?», ohne dass Sie suchen müssen.

Der Versand einer E-Mail ist keine Änderung an Ihrer Buchhaltung und steht deshalb nicht in `History`. Gesendete E-Mails haben eine eigene Liste: siehe unten.

Wozu das dient:

- **Etwas hat sich geändert, und Sie wissen nicht, warum.** Suchen Sie den Datensatz in `History` und sehen Sie nach, wer ihn geändert hat und wie er vorher aussah.
- **Etwas wurde gelöscht.** `History` zeigt, was der Datensatz enthielt, sodass Sie ihn neu erfassen können.
- **Eine Änderung muss zurückgenommen werden.** Die Schaltfläche `Undo` unten auf einer Verlaufsseite setzt die dort gezeigten Änderungen auf die vorherigen Werte zurück. Hat eine Aktion mehrere Datensätze geändert, werden sie gemeinsam zurückgesetzt. Was Sie auf diese Weise rückgängig machen, lässt sich selbst nicht mehr rückgängig machen. Lesen Sie deshalb zuerst, was die Seite aufführt.
- **Durchsicht.** Ein Inhaber oder Treuhänder kann überfliegen, was seit seinem letzten Blick erfasst wurde.

::: warning Bevor Sie etwas rückgängig machen
- `Undo` ist nicht auf die letzte Änderung beschränkt. Sie können jeden Eintrag der Liste rückgängig machen, in beliebiger Reihenfolge.
- Es funktioniert nur, wenn der Datensatz noch so ist, wie ihn diese Änderung hinterlassen hat. Wurde der Datensatz seither erneut geändert, geschieht nichts: Machen Sie zuerst die spätere Änderung rückgängig oder bearbeiten Sie den Datensatz von Hand.
- Ein Eintrag, den Sie rückgängig machen, verschwindet aus `History`.
- Datensätze verweisen aufeinander. Wenn Sie zum Beispiel die Erstellung eines Anlageguts (in Manager «Anlagevermögen») rückgängig machen, betrifft das auch die Kreditorenrechnung, mit der sie gekauft wurde. Hängen andere Datensätze von dem ab, den Sie zurücksetzen, erstellen Sie zuerst ein [Backup](/admin/backup/).
:::

Der Verlauf ist Teil der Unternehmensdatei und reist deshalb mit den Backups mit.

## E-Mails und Anhänge

Neben `History`:

- `Emails` führt jede E-Mail auf, die aus dem Unternehmen gesendet wurde, samt ihrem Status.
- `Attachments` führt jede Datei auf, die an irgendeinen Datensatz angehängt ist, sobald es mindestens eine gibt.

## Manager aktualisieren

Manager wird laufend verbessert, und neue Versionen erscheinen häufig. Sie brauchen nicht jede. Aktualisieren Sie, wenn eine Version etwas enthält, das Sie möchten, oder alle ein bis zwei Monate, um auf dem aktuellen Stand zu bleiben.

### Versionsnummern

Eine Versionsnummer besteht aus einem Datum und einer Build-Nummer: `26.5.15.3605` ist die Version, die am 15. Mai 2026 veröffentlicht wurde. Die Liste der Versionen mit den jeweiligen Änderungen finden Sie auf [www.manager.io/releases](https://www.manager.io/releases/).

Die Version, mit der Sie arbeiten, steht in grauer Schrift am unteren Rand jedes Bildschirms. In der Desktop-Edition finden Sie sie zudem unter `Help` → `About`. Geben Sie sie an, wenn Sie um Hilfe bitten.

### Desktop-Edition

1. Erstellen Sie von jedem Unternehmen ein [Backup](/admin/backup/).
2. Laden Sie die aktuelle Version von [www.manager.io/download](https://www.manager.io/download/) herunter.
3. Installieren Sie sie über die alte. Deinstallieren Sie vorher nichts. Unter macOS ziehen Sie das neue Manager in den Ordner «Programme» und lassen es die alte Kopie ersetzen.

Ihre Daten werden von der Installation nicht berührt. Jedes Unternehmen wird automatisch auf den neuesten Stand gebracht, wenn Sie es zum ersten Mal öffnen.

### Server-Edition

Siehe [Server-Edition](/admin/server-edition/).

### Cloud-Edition

Läuft immer mit der neuesten Version. Sie müssen nichts tun.

::: warning Es gibt kein Zurück
Sobald eine neuere Version ein Unternehmen geöffnet hat, öffnet eine ältere Version es nicht mehr. Das spielt eine Rolle, wenn zwei Computer beteiligt sind: Wenn Ihr Treuhänder aktualisiert und Ihnen Ihr Unternehmen zurückschickt, müssen auch Sie aktualisieren, bevor Sie es importieren können. Die Cloud-Edition läuft immer mit der neuesten Version. Aktualisieren Sie deshalb Ihre Desktop-Edition, bevor Sie ein Backup aus der Cloud importieren.

Sollten Sie je zu einer älteren Version zurückkehren müssen, bleibt nur ein Weg: ein Backup wiederherzustellen, das vor dem Update erstellt wurde.
:::

## Sprache und Erscheinungsbild

- Der Sprachumschalter in der oberen Leiste ändert für Sie die Sprache der Bildschirme von Manager. Er ändert weder Ihre Daten noch das, was in Ihren eigenen Worten gedruckt wird. Manager gibt es in rund siebzig Sprachen.
- Der Schalter für den Dunkelmodus befindet sich gleich daneben.

### Was ein Sprachwechsel übersetzt und was nicht

Manager übersetzt seine eigenen Wörter: Namen der Reiter, Feldbezeichnungen, Schaltflächen, Berichtstitel und die Namen der integrierten Konten. Es übersetzt nichts, was Sie selbst eingegeben haben: die Konten und Gruppen, die Sie angelegt haben, Artikelnamen, Beschreibungen, Namen benutzerdefinierter Felder, Fusszeilen.

Die integrierten Bezeichnungen auf gedruckten Belegen folgen der Sprache, in der Sie in diesem Moment arbeiten. Um für einen Kunden eine Rechnung auf Französisch zu erstellen, wechseln Sie zu Französisch, öffnen Sie die Rechnung, drucken Sie sie oder senden Sie sie per E-Mail und wechseln Sie dann zurück.

Wenn Sie in zwei Sprachen arbeiten:

- Benennen Sie Ihre eigenen Konten in beiden Sprachen, zum Beispiel «Donaciones | Donations». Integrierte Konten werden für Sie übersetzt.
- Schreiben Sie Beschreibungen, Zahlungsbedingungen und Fusszeilen in der Sprache der Person, die den Beleg lesen wird.
- Wechseln Sie hin und her und sehen Sie sich Ihre Belege in jeder Sprache an, bevor Sie einen versenden.

Bei Arabisch, Dhivehi, Hebräisch, Kurdisch, Paschtu, Persisch oder Urdu laufen der ganze Bildschirm und Ihre Belege von rechts nach links.

## Speicherplatz zurückgewinnen

Auf dem Bildschirm `Businesses` steht bei jedem Unternehmen die Grösse seiner Datei. Klicken Sie auf die Grösse, um zu `Vacuum` zu gelangen. Diese Funktion baut die Datei neu auf und gibt den Platz frei, den gelöschte Datensätze hinterlassen haben. Sie wird selten gebraucht.

## Sperrdatum

Wie Sie verhindern, dass abgeschlossene Perioden geändert werden, lesen Sie unter [Sperrdatum](/accountants/lock-date/).
