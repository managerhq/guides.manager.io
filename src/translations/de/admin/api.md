---
title: "Die API und Zugriffstoken"
navTitle: "Die API"
description: "Lassen Sie andere Software Ihre Manager-Daten lesen und schreiben. Was die API kann, wie sich ein Programm anmeldet und wo die Referenz zu finden ist."
sourceHash: "71ce3c43e84a"
---
Manager hat eine Programmierschnittstelle, eine API, über die andere Software mit Ihren Daten arbeiten kann: ein Onlineshop, der Rechnungen anlegt, ein Skript, das Geschäftsfälle importiert, ein Berichtswerkzeug, das Salden ausliest.

Sie brauchen die API nur, wenn Sie selbst oder ein Entwickler in Ihrem Auftrag Manager mit etwas anderem verbinden. Am nützlichsten ist sie in der Server- und der Cloud-Edition, weil andere Software diese über das Netzwerk erreichen kann.

## Was sie kann

Fast alles, was auch die Formulare können:

- Listen und einzelne Datensätze **lesen**: Kunden, Rechnungen, Zahlungseingänge, Lagerartikel, Einstellungen.
- Datensätze **anlegen, ändern und löschen**.
- **Berichte** und Ansichten **lesen**.
- **Anhänge hochladen.**

Ein Programm, das als Benutzer angemeldet ist, kann das tun, was dieser Benutzer darf: Wer Zahlungseingänge am Bildschirm nicht löschen kann, kann sie auch über die API nicht löschen.

Beim Abschlussdatum ist es anders. Es wird von den Formularen am Bildschirm geprüft, nicht von der API, sodass ein Programm trotzdem in einen gesperrten Zeitraum schreiben kann. Bauen Sie diese Prüfung in Ihr Programm ein, wenn sie Ihnen wichtig ist.

## Wie Anfragen aussehen

Anfragen sind gewöhnliche HTTPS-Anfragen, die JSON senden und empfangen. Datensätze werden über einen Schlüssel identifiziert, und Felder, die auf andere Datensätze verweisen, etwa der Kunde in einer Rechnung, enthalten den Schlüssel des betreffenden Datensatzes.

Im Grundsatz:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Anmeldung.** Senden Sie in der Server- und der Cloud-Edition bei jeder Anfrage Benutzername und Kennwort eines Manager-Benutzers mit, und zwar per HTTP-Basic-Authentifizierung. Legen Sie für das Programm einen Benutzer an und geben Sie ihm nur den Zugriff, den es braucht. Die Desktop-Edition hat keine Benutzer und erfordert keine Anmeldung.
- **Auswahl der Firma.** Geben Sie den Namen der Firma im Abfrageparameter ``business`` oder im Header ``Manager-Business`` an. ``GET /api4/businesses`` listet die Firmen auf und braucht keine solche Angabe.

Wenn Sie Anfragen schneller senden, als der Server sie annimmt, antwortet er mit dem Status 429 und bittet Sie, es nach einer Sekunde erneut zu versuchen.

## Die Referenz

Jede Operation hat ihre eigene Spezifikation, die die Felder jedes Datensatzes aufführt, im OpenAPI-Format, das die meisten Entwicklerwerkzeuge lesen können. Die Spezifikationen sind auf [www.manager.io](https://www.manager.io/extend/) veröffentlicht.

Ihre eigene Installation stellt dieselben Spezifikationen für die von Ihnen verwendete Version unter ``/openapi/<operation>.json`` bereit. Entnehmen Sie ihnen die genauen Pfade und Feldnamen: Sie werden aus der Software selbst erzeugt und sind immer aktuell.

## Zugriffstoken

Ein Zugriffstoken ist eine ältere Art, wie sich ein Programm anmeldet: ein geheimer Schlüssel, der zu einer einzigen Firma gehört und an die Stelle von Benutzername und Kennwort tritt. Die aktuelle API unter ``/api4`` akzeptiert keine Zugriffstoken. Verwenden Sie für neue Entwicklungen Benutzername und Kennwort.

Wenn Sie ein Programm haben, das bereits ein Token verwendet:

1. Öffnen Sie die Firma und gehen Sie zu `Settings` → `Access Tokens`.
2. Klicken Sie auf `New Access Token` und geben Sie dem Token einen Namen, der seinen Zweck nennt, zum Beispiel „Webshop“.
3. Öffnen Sie das Token. Der Bildschirm zeigt die Adresse, an die Anfragen zu senden sind, und den geheimen Schlüssel. Der Schlüssel wird nur ein einziges Mal angezeigt: Kopieren Sie ihn jetzt und bewahren Sie ihn sicher auf.

Geben Sie jedem Programm ein eigenes Token. So können Sie eines zurückziehen, ohne dass die anderen betroffen sind. Um den Zugriff zu entziehen, löschen Sie das Token.

::: warning Behandeln Sie ein Token wie ein Kennwort
Wer den geheimen Schlüssel hat, kann Ihre Buchhaltung lesen und ändern. Versenden Sie ihn nicht per E-Mail, schreiben Sie ihn nicht in eine Webseite und legen Sie ihn nicht in einem Code-Repository ab. Dasselbe gilt für das Kennwort eines Benutzers, den Sie für ein Programm angelegt haben.
:::

## Tipps für Entwickler

- **Entwickeln Sie gegen eine Kopie.** Importieren Sie eine Datensicherung als zweite Firma und lassen Sie Ihr Programm während der Entwicklung mit dieser arbeiten.
- **Sehen Sie sich zuerst einen echten Datensatz an.** Legen Sie einen am Bildschirm an, lesen Sie ihn über die API aus und nehmen Sie das Ergebnis als Vorlage für das, was Sie senden.
- **Namen und Nummern.** Füllen Sie bei Kunden, Artikeln und Konten das Feld `Code` aus, wenn Sie eine eigene, stabile Kennung brauchen, über die Sie sie wiederfinden.
- **Buchen Sie nicht direkt ins Hauptbuch.** Legen Sie Belege an: eine Ausgangsrechnung, einen Zahlungseingang. Manager leitet die Buchungen daraus ab, genau wie bei von Hand erfassten Belegen. Siehe [Was jeder Geschäftsfall bucht](/reference/postings/).
- **Stapelimport ohne Code.** Für einen einmaligen Import genügt vielleicht schon `Batch Create` aus einer Tabellenkalkulation: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Erweiterungen nutzen dieselbe API

Eine [Erweiterung](/customize/extensions/) ist eine Webseite, die innerhalb von Manager angezeigt wird und die API ``/api4`` als der angemeldete Benutzer aufruft. Wenn Sie ein Werkzeug für die Menschen wollen, die mit Manager arbeiten, und keine Verbindung zu einem anderen System, schreiben Sie eine Erweiterung.

## Diese Anleitungen stehen auch KI-Agenten zur Verfügung

Jede Anleitung dieser Website wird auch als reines Markdown veröffentlicht, mit einem Verzeichnis unter [/llms.txt](/llms.txt) und dem gesamten Inhalt in einer Datei unter [/llms-full.txt](/llms-full.txt). Ein KI-Assistent, der Ihnen bei Manager hilft oder eine Integration schreibt, kann diese Dateien lesen.
