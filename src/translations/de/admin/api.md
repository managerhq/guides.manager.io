---
title: "Die API und Zugriffstoken"
navTitle: "Die API"
description: "Lassen Sie andere Software Ihre Manager-Daten lesen und schreiben. Was die API kann, wie Sie ein Zugriffstoken erhalten und wo die Referenz zu finden ist."
sourceHash: "c3dd9efe36f1"
---
Manager hat eine Programmierschnittstelle, eine API, über die andere Software mit Ihren Daten arbeiten kann: ein Onlineshop, der Rechnungen anlegt, ein Skript, das Geschäftsfälle importiert, ein Berichtswerkzeug, das Salden ausliest.

Sie brauchen die API nur, wenn Sie selbst oder ein Entwickler in Ihrem Auftrag Manager mit etwas anderem verbinden. Am nützlichsten ist sie in der Server- und der Cloud-Edition, weil andere Software diese über das Netzwerk erreichen kann.

## Was sie kann

Fast alles, was auch die Formulare können:

- Listen und einzelne Datensätze **lesen**: Kunden, Rechnungen, Zahlungseingänge, Lagerartikel, Einstellungen.
- Datensätze **anlegen, ändern und löschen**.
- **Berichte** und Ansichten **lesen**.
- **Anhänge hochladen.**

Für die API gelten dieselben Regeln wie für die Bildschirme. Sie beachtet das Abschlussdatum und die Benutzerrechte, und ein Datensatz, der am Bildschirm abgelehnt würde, wird auch über die API abgelehnt.

## Zugriffstoken

Ein Programm weist sich mit einem Zugriffstoken aus: einem geheimen Schlüssel, der an die Stelle von Benutzername und Kennwort tritt.

1. Öffnen Sie die Firma und gehen Sie zu `Settings` → `Access Tokens`.
2. Klicken Sie auf `New Access Token` und geben Sie dem Token einen Namen, der seinen Zweck nennt, zum Beispiel „Webshop“.
3. Öffnen Sie das Token. Der Bildschirm zeigt die Adresse, an die Anfragen zu senden sind, und den geheimen Schlüssel. Der Schlüssel wird nur ein einziges Mal angezeigt: Kopieren Sie ihn jetzt und bewahren Sie ihn sicher auf.

Geben Sie jedem Programm ein eigenes Token. So können Sie eines zurückziehen, ohne dass die anderen betroffen sind. Um den Zugriff zu entziehen, löschen Sie das Token.

::: warning Behandeln Sie ein Token wie ein Kennwort
Wer den geheimen Schlüssel hat, kann Ihre Buchhaltung lesen und ändern. Versenden Sie ihn nicht per E-Mail, schreiben Sie ihn nicht in eine Webseite und legen Sie ihn nicht in einem Code-Repository ab.
:::

## Die Referenz

Auf dem Bildschirm `Access Tokens` öffnet die Schaltfläche `API` die Referenz Ihrer eigenen Installation. Sie führt jede Operation auf, mit den Feldern jedes Datensatzes, im OpenAPI-Format, das die meisten Entwicklerwerkzeuge lesen können.

Die Spezifikationen sind außerdem auf [www.manager.io](https://www.manager.io/extend/) veröffentlicht.

## Wie Anfragen aussehen

Anfragen sind gewöhnliche HTTPS-Anfragen, die JSON senden und empfangen. Der geheime Schlüssel des Zugriffstokens wird bei jeder Anfrage im Header `X-API-KEY` mitgesendet. Datensätze werden über einen Schlüssel identifiziert, und Felder, die auf andere Datensätze verweisen, etwa der Kunde in einer Rechnung, enthalten den Schlüssel des betreffenden Datensatzes.

Im Grundsatz:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Entnehmen Sie die genauen Pfade und Feldnamen Ihrer Version der Referenz: Sie wird aus der Software selbst erzeugt und ist immer aktuell.

Wenn Sie Anfragen schneller senden, als der Server sie annimmt, antwortet er mit dem Status 429 und bittet Sie, es nach einer Sekunde erneut zu versuchen.

## Tipps für Entwickler

- **Entwickeln Sie gegen eine Kopie.** Importieren Sie eine Datensicherung als zweite Firma und lassen Sie Ihr Programm während der Entwicklung mit dieser arbeiten.
- **Sehen Sie sich zuerst einen echten Datensatz an.** Legen Sie einen am Bildschirm an, lesen Sie ihn über die API aus und nehmen Sie das Ergebnis als Vorlage für das, was Sie senden.
- **Namen und Nummern.** Füllen Sie bei Kunden, Artikeln und Konten das Feld `Code` aus, wenn Sie eine eigene, stabile Kennung brauchen, über die Sie sie wiederfinden.
- **Buchen Sie nicht direkt ins Hauptbuch.** Legen Sie Belege an: eine Ausgangsrechnung, einen Zahlungseingang. Manager leitet die Buchungen daraus ab, genau wie bei von Hand erfassten Belegen. Siehe [Was jeder Geschäftsfall bucht](/reference/postings/).
- **Stapelimport ohne Code.** Für einen einmaligen Import genügt vielleicht schon `Batch Create` aus einer Tabellenkalkulation: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Erweiterungen nutzen dieselbe API

Eine [Erweiterung](/customize/extensions/) ist eine Webseite, die innerhalb von Manager angezeigt wird und diese API als der angemeldete Benutzer aufruft. Wenn Sie ein Werkzeug für die Menschen wollen, die mit Manager arbeiten, und keine Verbindung zu einem anderen System, schreiben Sie eine Erweiterung.

## Diese Anleitungen stehen auch KI-Agenten zur Verfügung

Jede Anleitung dieser Website wird auch als reines Markdown veröffentlicht, mit einem Verzeichnis unter [/llms.txt](/llms.txt) und dem gesamten Inhalt in einer Datei unter [/llms-full.txt](/llms-full.txt). Ein KI-Assistent, der Ihnen bei Manager hilft oder eine Integration schreibt, kann diese Dateien lesen.
