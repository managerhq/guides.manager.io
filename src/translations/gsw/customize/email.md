---
title: "E-Mail"
description: "Versenden Sie Rechnungen, Kundenauszüge und Lohnabrechnungen direkt aus Manager. Den Mailserver einrichten und Vorlagen schreiben."
sourceHash: "ade6c2793dca"
---
Sobald der E-Mail-Versand eingerichtet ist, erscheint auf Dokumenten und Berichten die Schaltfläche `Email`. Ein Klick darauf öffnet eine Nachricht, der das Dokument als PDF angehängt ist und die Sie gleich senden können.

## Einrichten

Gehen Sie zu `Settings` → `Email Settings` → `SMTP server`.

Wählen Sie ein `Protocol`:

### SMTP

Sie verwenden den Postausgangsserver Ihres eigenen E-Mail-Anbieters. Die Nachrichten kommen von Ihrer eigenen Adresse.

| Feld | Was Sie eingeben |
|---|---|
| Server | Der Postausgangsserver Ihres Anbieters, zum Beispiel `smtp.gmail.com` |
| `Port` | 465, 587 oder 25, je nach Angabe Ihres Anbieters |
| `Username` | Meist Ihre vollständige E-Mail-Adresse |
| `Password` | Ihr E-Mail-Passwort oder ein App-Passwort |
| `Email address` | Nur, wenn Ihr Benutzername keine E-Mail-Adresse ist |

Auf den Hilfeseiten Ihres E-Mail-Anbieters finden Sie diese Angaben unter «SMTP-Einstellungen».

Optionen:

- `Send a copy of every email to this address`: So haben Sie einen Nachweis in Ihrem eigenen Postfach.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: nur für Ihren eigenen Mailserver mit einem selbstsignierten Zertifikat. Bei Gmail, Outlook und anderen Anbietern lassen Sie das Kästchen leer.

Ihr Anbieter beschränkt möglicherweise, wie viele Nachrichten Sie pro Tag senden können. Wenn Sie viel versenden oder Rechnungen von Ihrer privaten Post trennen möchten, verwenden Sie für Manager ein eigenes Postfach oder einen Mail-Relay-Dienst.

::: warning Gmail, Yahoo, Outlook und die zweistufige Anmeldung
Anbieter mit zweistufiger Anmeldung akzeptieren hier Ihr gewöhnliches Passwort nicht. Erstellen Sie in den Sicherheitseinstellungen Ihres E-Mail-Kontos ein **App-Passwort** und verwenden Sie dieses.
:::

### HTTP

Der Versand läuft über einen Relay-Dienst im Web statt über Ihren eigenen Mailserver. Geben Sie die Adresse des Dienstes ein und eine Adresse für `Reply-to`, damit Antworten Sie erreichen. Manager betreibt unter `email.manager.io` einen kostenlosen öffentlichen Dienst. Das ist nützlich, wenn Ihr Netzwerk SMTP blockiert oder wenn Sie kein Postfach einrichten möchten.

### Testen

Verwenden Sie `Test email settings`, bevor Sie auf `Update` klicken. Schlägt der Test fehl, nennt die Meldung meist den Grund: falsches Passwort, falscher Port oder der Anbieter lehnt die Anmeldung ab.

## Ein Dokument senden

1. Öffnen Sie das Dokument oder den Bericht mit `View`.
2. Klicken Sie auf `Email`.
3. Das Feld `To` wird aus dem Feld `Email` des Kunden, Lieferanten oder Angestellten übernommen. Um an mehrere Personen zu senden, trennen Sie die Adressen mit Kommas oder Strichpunkten.
4. Prüfen Sie `Subject` und die Nachricht. Beides können Sie für dieses eine E-Mail ändern.
5. Klicken Sie auf `Send`.

Das Dokument wird als PDF angehängt. Neben der Nachricht sehen Sie eine Vorschau des PDF, also genau das, was der Empfänger erhält.

Die Nachricht wird als formatierter Text gesendet. Zeilenumbrüche bleiben erhalten, und einfaches Markdown funktioniert: `**bold**` wird fett gesendet.

### Zusätzliche Dateien mitsenden

Dateien, die dem Datensatz angehängt sind, können im selben E-Mail mitgehen. Hängen Sie sie zuerst in der Ansicht des Dokuments an: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/). Im E-Mail-Fenster steht dann neben dem PDF jede Datei mit einem Kontrollkästchen. Aktivieren Sie jene, die mitgesendet werden sollen.

::: example
Sie senden eine Offerte für eine Beleuchtungsinstallation per E-Mail. Die Zeichnung und die Vertragsbedingungen sind der Offerte angehängt. Sie aktivieren beide, und der Kunde erhält drei Dateien: die Offerte, die Zeichnung und die Bedingungen.
:::

## Vorlagen

Damit Sie nicht jedes Mal dieselbe Nachricht tippen, legen Sie für jede Dokumentart einen Standardbetreff und eine Standardnachricht fest.

Gehen Sie zu `Settings` → `Email Settings` → `Email Templates`. Es gibt eine Vorlage für Offerten, Verkaufsaufträge und Debitorenrechnungen, Gutschriften, Lieferscheine, Kundenauszüge, Kaufangebote, Kaufaufträge und Kreditorenrechnungen, Belastungsanzeigen, Quittungen, Zahlungen und Lohnabrechnungen. Jede wird aufgeführt, sobald ihr Reiter eingeschaltet ist.

Jede Vorlage hat einen `Subject` und eine `Message body`. Beides können Sie bei jedem E-Mail noch ändern, bevor Sie es senden.

Ein Platzhalter wird beim Erstellen des E-Mails ersetzt: `{{reference}}`, die Referenznummer des Dokuments. Schreiben Sie ihn genau so, ohne Leerzeichen innerhalb der Klammern. Er funktioniert im Betreff und in der Nachricht.

::: example Eine Vorlage für Debitorenrechnungen
**Betreff:** Rechnung {{reference}} von Northwind Traders

**Nachricht:**
Sehr geehrte Kundin, sehr geehrter Kunde

Im Anhang finden Sie Ihre Rechnung. Die Zahlungsangaben stehen unten auf der Rechnung.

Vielen Dank für Ihren Auftrag.
:::

Für den Namen des Kunden oder den Betrag gibt es keine Platzhalter. Formulieren Sie allgemein, oder fügen Sie den Namen vor dem Senden von Hand ein.

Alles, was keine Vorlage hat, etwa ein Finanzbericht, beginnt mit seinem Titel als Betreff und einer leeren Nachricht.

## Das Protokoll der gesendeten E-Mails

Jede gesendete Nachricht wird aufgezeichnet. Öffnen Sie oben rechts im Unternehmen `Emails`, um zu sehen, was wann an wen gesendet wurde. Wenn mehrere Benutzer E-Mails senden, filtert eine Auswahlliste die Liste nach Benutzer. `View` zeigt die Nachricht so, wie sie gesendet wurde. Gesendete E-Mails können nicht bearbeitet werden.

Das Protokoll zeigt, dass Manager die Nachricht dem Mailserver übergeben hat. Ob der Empfänger sie geöffnet hat, sagt es Ihnen nicht.

## Viele auf einmal senden

Für Rechnungen gibt es keine Schaltfläche, die «alle per E-Mail senden» würde. Um Kundenauszüge an alle Kunden zu senden, öffnen Sie jeden Auszug und senden ihn. Für den Sammeldruck zeigt `Batch View` viele Dokumente auf einer Seite: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Wenn E-Mails nicht ankommen

| Symptom | Prüfen Sie |
|---|---|
| Der Test schlägt mit einem Anmeldefehler fehl | Benutzername, Passwort, App-Passwort |
| Der Test schlägt mit einem Verbindungsfehler fehl | Servername und Port. Ihr Netzwerk oder Ihr Internetanbieter blockiert möglicherweise den Port: Versuchen Sie 587 |
| Gesendet, aber die Kunden erhalten es nicht | Deren Spam-Ordner. Am zuverlässigsten kommen E-Mails an, wenn Sie von einer Adresse Ihrer eigenen Domain über Ihren eigenen Anbieter senden |
| Keine Schaltfläche `Email` | Die E-Mail-Einstellungen wurden noch nicht gespeichert |
