---
title: "Die API und Zugriffstoken"
navTitle: "Die API"
description: "Lassen Sie andere Software Ihre Manager-Daten lesen und schreiben. Was die API kann, wie Sie ein Zugriffstoken erhalten und wo die Referenz zu finden ist."
sourceHash: "c3dd9efe36f1"
---
Manager hat eine Programmierschnittstelle, eine API, über die andere Software mit Ihren Daten arbeiten kann: ein Onlineshop, der Rechnungen erstellt, ein Skript, das Transaktionen importiert, ein Auswertungswerkzeug, das Saldi liest.

Sie brauchen die API nur, wenn Sie selbst oder ein Entwickler in Ihrem Auftrag Manager mit etwas anderem verbinden. Am nützlichsten ist sie in der Server- und der Cloud-Edition, die andere Software über das Netzwerk erreichen kann.

## Was sie kann

Fast alles, was auch die Formulare können:

- Listen und einzelne Datensätze **lesen**: Kunden, Rechnungen, Quittungen, Inventarartikel, Einstellungen.
- Sie **erstellen, ändern und löschen**.
- **Berichte** und Ansichten **lesen**.
- **Anhänge hochladen.**

Sie folgt denselben Regeln wie die Bildschirme. Sie beachtet das Sperrdatum (in Manager «Daten sichern» genannt) und die Benutzerrechte, und ein Datensatz, der am Bildschirm abgelehnt würde, wird auch über die API abgelehnt.

## Zugriffstoken

Ein Programm weist sich mit einem Zugriffstoken aus: einem Geheimnis, das an die Stelle von Benutzername und Passwort tritt.

1. Öffnen Sie das Unternehmen und gehen Sie zu `Settings` → `Access Tokens`.
2. Klicken Sie auf `New Access Token` und geben Sie dem Token einen Namen, der sagt, wofür es gedacht ist, zum Beispiel «Webshop».
3. Öffnen Sie das Token. Der Bildschirm zeigt die Adresse, an die die Anfragen zu senden sind, und das Geheimnis. Das Geheimnis wird nur ein einziges Mal angezeigt: Kopieren Sie es jetzt und bewahren Sie es sicher auf.

Geben Sie jedem Programm ein eigenes Token, damit Sie eines zurückziehen können, ohne die anderen zu beeinträchtigen. Um den Zugriff zu entziehen, löschen Sie das Token.

::: warning Behandeln Sie ein Token wie ein Passwort
Wer das Geheimnis kennt, kann Ihre Buchhaltung lesen und verändern. Versenden Sie es nicht per E-Mail, setzen Sie es nicht in eine Webseite und legen Sie es nicht in einem Code-Repository ab.
:::

## Die Referenz

Auf dem Bildschirm `Access Tokens` öffnet die Schaltfläche `API` die Referenz für Ihre eigene Installation. Sie führt jede Operation mit den Feldern jedes Datensatzes auf, und zwar im OpenAPI-Format, das die meisten Entwicklerwerkzeuge lesen können.

Die Spezifikationen sind auch auf [www.manager.io](https://www.manager.io/extend/) veröffentlicht.

## Wie Anfragen aussehen

Anfragen sind gewöhnliche HTTPS-Anfragen, die JSON senden und empfangen. Das Geheimnis des Zugriffstokens wird mit jeder Anfrage im Header `X-API-KEY` mitgeschickt. Datensätze werden über einen Schlüssel identifiziert, und Felder, die auf andere Datensätze verweisen, etwa der Kunde auf einer Rechnung, enthalten den Schlüssel jenes Datensatzes.

In groben Zügen:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Entnehmen Sie die genauen Pfade und Feldnamen Ihrer Version der Referenz: Sie wird aus der Software selbst erzeugt und ist immer aktuell.

Wenn Sie Anfragen schneller senden, als der Server sie annimmt, antwortet er mit dem Status 429 und bittet Sie, es nach einer Sekunde erneut zu versuchen.

## Tipps für Entwickler

- **Entwickeln Sie gegen eine Kopie.** Importieren Sie ein Backup als zweites Unternehmen und lassen Sie Ihr Programm während der Entwicklung darauf zugreifen.
- **Sehen Sie sich zuerst einen echten Datensatz an.** Erstellen Sie einen am Bildschirm, lesen Sie ihn über die API und verwenden Sie das Ergebnis als Vorlage für das, was Sie senden.
- **Namen und Codes.** Geben Sie Kunden, Artikeln und Konten einen Wert im Feld `Code`, wenn Sie eine eigene, stabile Kennung brauchen, um sie wiederzufinden.
- **Buchen Sie keine Hauptbucheinträge.** Erstellen Sie Belege: eine Debitorenrechnung, eine Quittung. Manager leitet die Buchungen daraus ab, genau wie bei Belegen, die von Hand erfasst werden. Siehe [Was jede Transaktion bucht](/reference/postings/).
- **Stapelimporte ohne Code.** Wenn es um einen einmaligen Import geht, genügt vielleicht schon `Batch Create` aus einer Tabellenkalkulation: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Erweiterungen verwenden dieselbe API

Eine [Erweiterung](/customize/extensions/) ist eine Webseite, die innerhalb von Manager angezeigt wird und diese API als der angemeldete Benutzer aufruft. Wenn Sie ein Werkzeug für Leute wollen, die mit Manager arbeiten, und keine Verbindung zu einem anderen System, schreiben Sie eine Erweiterung.

## Diese Anleitungen stehen auch KI-Agenten zur Verfügung

Jede Anleitung dieser Website wird auch als reines Markdown veröffentlicht, mit einem Verzeichnis unter [/llms.txt](/llms.txt) und dem gesamten Inhalt in einer einzigen Datei unter [/llms-full.txt](/llms-full.txt). Ein KI-Assistent, der Ihnen bei Manager hilft oder eine Integration schreibt, kann diese Dateien lesen.
