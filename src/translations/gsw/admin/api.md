---
title: "Die API und Zugriffstoken"
navTitle: "Die API"
description: "Lassen Sie andere Software Ihre Manager-Daten lesen und schreiben. Was die API kann, wie sich ein Programm anmeldet und wo die Referenz zu finden ist."
sourceHash: "71ce3c43e84a"
---
Manager hat eine Programmierschnittstelle, eine API, über die andere Software mit Ihren Daten arbeiten kann: ein Onlineshop, der Rechnungen erstellt, ein Skript, das Transaktionen importiert, ein Auswertungswerkzeug, das Saldi liest.

Sie brauchen die API nur, wenn Sie selbst oder ein Entwickler in Ihrem Auftrag Manager mit etwas anderem verbinden. Am nützlichsten ist sie in der Server- und der Cloud-Edition, die andere Software über das Netzwerk erreichen kann.

## Was sie kann

Fast alles, was auch die Formulare können:

- Listen und einzelne Datensätze **lesen**: Kunden, Rechnungen, Quittungen, Inventarartikel, Einstellungen.
- Sie **erstellen, ändern und löschen**.
- **Berichte** und Ansichten **lesen**.
- **Anhänge hochladen.**

Ein Programm, das als Benutzer angemeldet ist, kann das tun, was dieser Benutzer darf: Wer Quittungen am Bildschirm nicht löschen kann, kann sie auch über die API nicht löschen.

Beim Sperrdatum (in Manager «Daten sichern» genannt) ist es anders. Es wird von den Formularen am Bildschirm geprüft, nicht von der API, sodass ein Programm trotzdem in einen gesperrten Zeitraum schreiben kann. Bauen Sie diese Prüfung in Ihr Programm ein, wenn sie Ihnen wichtig ist.

## Wie Anfragen aussehen

Anfragen sind gewöhnliche HTTPS-Anfragen, die JSON senden und empfangen. Datensätze werden über einen Schlüssel identifiziert, und Felder, die auf andere Datensätze verweisen, etwa der Kunde auf einer Rechnung, enthalten den Schlüssel jenes Datensatzes.

In groben Zügen:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Anmeldung.** Senden Sie in der Server- und der Cloud-Edition mit jeder Anfrage Benutzername und Passwort eines Manager-Benutzers mit, und zwar per HTTP-Basic-Authentifizierung. Legen Sie für das Programm einen Benutzer an und geben Sie ihm nur den Zugriff, den es braucht. Die Desktop-Edition hat keine Benutzer und erfordert keine Anmeldung.
- **Auswahl des Unternehmens.** Geben Sie den Namen des Unternehmens im Abfrageparameter ``business`` oder im Header ``Manager-Business`` an. ``GET /api4/businesses`` listet die Unternehmen auf und braucht keine solche Angabe.

Wenn Sie Anfragen schneller senden, als der Server sie annimmt, antwortet er mit dem Status 429 und bittet Sie, es nach einer Sekunde erneut zu versuchen.

## Die Referenz

Jede Operation hat ihre eigene Spezifikation, die die Felder jedes Datensatzes aufführt, und zwar im OpenAPI-Format, das die meisten Entwicklerwerkzeuge lesen können. Die Spezifikationen sind auf [www.manager.io](https://www.manager.io/extend/) veröffentlicht.

Ihre eigene Installation stellt dieselben Spezifikationen für die Version, die Sie verwenden, unter ``/openapi/<operation>.json`` bereit. Entnehmen Sie ihnen die genauen Pfade und Feldnamen: Sie werden aus der Software selbst erzeugt und sind immer aktuell.

## Zugriffstoken

Ein Zugriffstoken ist eine ältere Art, wie sich ein Programm anmeldet: ein Geheimnis, das zu einem einzigen Unternehmen gehört und an die Stelle von Benutzername und Passwort tritt. Die aktuelle API unter ``/api4`` akzeptiert keine Zugriffstoken. Verwenden Sie für neue Entwicklungen Benutzername und Passwort.

Wenn Sie ein Programm haben, das bereits ein Token verwendet:

1. Öffnen Sie das Unternehmen und gehen Sie zu `Settings` → `Access Tokens`.
2. Klicken Sie auf `New Access Token` und geben Sie dem Token einen Namen, der sagt, wofür es gedacht ist, zum Beispiel «Webshop».
3. Öffnen Sie das Token. Der Bildschirm zeigt die Adresse, an die die Anfragen zu senden sind, und das Geheimnis. Das Geheimnis wird nur ein einziges Mal angezeigt: Kopieren Sie es jetzt und bewahren Sie es sicher auf.

Geben Sie jedem Programm ein eigenes Token, damit Sie eines zurückziehen können, ohne die anderen zu beeinträchtigen. Um den Zugriff zu entziehen, löschen Sie das Token.

::: warning Behandeln Sie ein Token wie ein Passwort
Wer das Geheimnis kennt, kann Ihre Buchhaltung lesen und verändern. Versenden Sie es nicht per E-Mail, setzen Sie es nicht in eine Webseite und legen Sie es nicht in einem Code-Repository ab. Dasselbe gilt für das Passwort eines Benutzers, den Sie für ein Programm angelegt haben.
:::

## Tipps für Entwickler

- **Entwickeln Sie gegen eine Kopie.** Importieren Sie ein Backup als zweites Unternehmen und lassen Sie Ihr Programm während der Entwicklung darauf zugreifen.
- **Sehen Sie sich zuerst einen echten Datensatz an.** Erstellen Sie einen am Bildschirm, lesen Sie ihn über die API und verwenden Sie das Ergebnis als Vorlage für das, was Sie senden.
- **Namen und Codes.** Geben Sie Kunden, Artikeln und Konten einen Wert im Feld `Code`, wenn Sie eine eigene, stabile Kennung brauchen, um sie wiederzufinden.
- **Buchen Sie keine Hauptbucheinträge.** Erstellen Sie Belege: eine Debitorenrechnung, eine Quittung. Manager leitet die Buchungen daraus ab, genau wie bei Belegen, die von Hand erfasst werden. Siehe [Was jede Transaktion bucht](/reference/postings/).
- **Stapelimporte ohne Code.** Wenn es um einen einmaligen Import geht, genügt vielleicht schon `Batch Create` aus einer Tabellenkalkulation: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Erweiterungen verwenden dieselbe API

Eine [Erweiterung](/customize/extensions/) ist eine Webseite, die innerhalb von Manager angezeigt wird und die API ``/api4`` als der angemeldete Benutzer aufruft. Wenn Sie ein Werkzeug für Leute wollen, die mit Manager arbeiten, und keine Verbindung zu einem anderen System, schreiben Sie eine Erweiterung.

## Diese Anleitungen stehen auch KI-Agenten zur Verfügung

Jede Anleitung dieser Website wird auch als reines Markdown veröffentlicht, mit einem Verzeichnis unter [/llms.txt](/llms.txt) und dem gesamten Inhalt in einer einzigen Datei unter [/llms-full.txt](/llms-full.txt). Ein KI-Assistent, der Ihnen bei Manager hilft oder eine Integration schreibt, kann diese Dateien lesen.
