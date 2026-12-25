---
title: "E-Mail"
description: "Versenden Sie Rechnungen, Kundenauswertungen und Entgeltabrechnungen direkt aus Manager. Mailserver einrichten und Vorlagen schreiben."
sourceHash: "ade6c2793dca"
---
Sobald E-Mail eingerichtet ist, erscheint auf Dokumenten und Berichten die Schaltfläche `Email`. Ein Klick darauf öffnet eine Nachricht, an die das Dokument als PDF angehängt ist, fertig zum Senden.

## Einrichten

Gehen Sie zu `Settings` → `Email Settings` → `SMTP server`.

Wählen Sie ein `Protocol`:

### SMTP

Verwenden Sie den Postausgangsserver Ihres eigenen E-Mail-Anbieters. Die Nachrichten kommen von Ihrer eigenen Adresse.

| Feld | Was Sie eingeben |
|---|---|
| Server | Der Postausgangsserver Ihres Anbieters, zum Beispiel `smtp.gmail.com` |
| `Port` | 465, 587 oder 25, je nach Vorgabe Ihres Anbieters |
| `Username` | Meist Ihre vollständige E-Mail-Adresse |
| `Password` | Ihr E-Mail-Kennwort oder ein App-Kennwort |
| `Email address` | Nur, wenn Ihr Benutzername keine E-Mail-Adresse ist |

Auf den Hilfeseiten Ihres E-Mail-Anbieters finden Sie diese Angaben unter „SMTP-Einstellungen“.

Optionen:

- `Send a copy of every email to this address`: So haben Sie einen Nachweis in Ihrem eigenen Postfach.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: nur für Ihren eigenen Mailserver mit selbstsigniertem Zertifikat. Bei Gmail, Outlook und anderen Anbietern lassen Sie die Option deaktiviert.

Ihr Anbieter begrenzt möglicherweise, wie viele Nachrichten Sie pro Tag senden können. Wenn Sie viel versenden oder Rechnungen von Ihrer persönlichen Post trennen möchten, verwenden Sie für Manager ein eigenes Postfach oder einen Mail-Relay-Dienst.

::: warning Gmail, Yahoo, Outlook und zweistufige Anmeldung
Anbieter mit zweistufiger Anmeldung akzeptieren hier Ihr normales Kennwort nicht. Erstellen Sie in den Sicherheitseinstellungen Ihres E-Mail-Kontos ein **App-Kennwort** und verwenden Sie dieses.
:::

### HTTP

Sendet über einen Relay-Dienst im Web statt über Ihren eigenen Mailserver. Geben Sie die Adresse des Dienstes ein und eine Adresse unter `Reply-to`, damit Antworten Sie erreichen. Manager betreibt unter `email.manager.io` einen kostenlosen öffentlichen Dienst. Das ist nützlich, wenn Ihr Netzwerk SMTP blockiert oder wenn Sie kein Postfach einrichten möchten.

### Testen

Verwenden Sie `Test email settings`, bevor Sie auf `Update` klicken. Schlägt der Test fehl, nennt die Meldung meist den Grund: falsches Kennwort, falscher Port, oder der Anbieter lehnt die Anmeldung ab.

## Ein Dokument senden

1. Öffnen Sie das Dokument oder den Bericht mit `View`.
2. Klicken Sie auf `Email`.
3. `To` wird aus dem Feld `Email` des Kunden, Lieferanten oder Mitarbeiters übernommen. Um an mehrere Personen zu senden, trennen Sie die Adressen mit Kommas oder Semikolons.
4. Prüfen Sie den `Subject` und die Nachricht. Beides können Sie für diese eine E-Mail ändern.
5. Klicken Sie auf `Send`.

Das Dokument wird als PDF angehängt. Neben der Nachricht sehen Sie eine Vorschau des PDF, also genau das, was der Empfänger erhält.

Die Nachricht wird als formatierter Text gesendet. Zeilenumbrüche bleiben erhalten, und einfaches Markdown funktioniert: `**bold**` wird fett gesendet.

### Begleitende Dateien mitsenden

Dateien, die an den Datensatz angehängt sind, können in derselben E-Mail mitgehen. Hängen Sie sie zuerst an, in der Ansicht des Dokuments: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/). Der E-Mail-Bildschirm führt dann neben dem PDF jede Datei mit einem Kontrollkästchen auf. Aktivieren Sie die Dateien, die mitgesendet werden sollen.

::: example
Sie senden ein Angebot für eine Beleuchtungsanlage per E-Mail. Die Zeichnung und die Vertragsbedingungen sind an das Angebot angehängt. Sie aktivieren also beide, und der Kunde erhält drei Dateien: das Angebot, die Zeichnung und die Bedingungen.
:::

## Vorlagen

Damit Sie nicht jedes Mal dieselbe Nachricht tippen, legen Sie für jede Art von Dokument einen Standardbetreff und eine Standardnachricht fest.

Gehen Sie zu `Settings` → `Email Settings` → `Email Templates`. Es gibt eine Vorlage für Angebote, Auftragsbestätigungen und Ausgangsrechnungen, Gutschriftsanzeigen, Lieferscheine, Kundenauswertungen, Anfragen, Bestellungen und Eingangsrechnungen, Belastungsanzeigen, Zahlungseingänge, Zahlungsausgänge und Entgeltabrechnungen. Jede wird aufgeführt, sobald ihr Tab eingeschaltet ist.

Jede Vorlage hat einen `Subject` und ein Feld `Message body`. Beides können Sie weiterhin bei jeder E-Mail ändern, bevor Sie sie senden.

Ein Platzhalter wird beim Erstellen der E-Mail ersetzt: `{{reference}}`, die Beleg-Nr. des Dokuments. Geben Sie ihn genau so ein, ohne Leerzeichen innerhalb der Klammern. Er funktioniert im Betreff und in der Nachricht.

::: example Eine Vorlage für Ausgangsrechnungen
**Betreff:** Rechnung {{reference}} von Northwind Traders

**Nachricht:**
Sehr geehrte Kundin, sehr geehrter Kunde,

anbei erhalten Sie Ihre Rechnung. Die Zahlungsangaben finden Sie am Ende der Rechnung.

Vielen Dank für Ihren Auftrag.
:::

Für den Namen des Kunden oder den Betrag gibt es keine Platzhalter. Halten Sie den Wortlaut allgemein, oder ergänzen Sie den Namen von Hand, bevor Sie senden.

Alles ohne Vorlage, etwa ein Finanzbericht, beginnt mit seinem Titel als Betreff und einer leeren Nachricht.

## Das Protokoll der gesendeten E-Mails

Jede gesendete Nachricht wird aufgezeichnet. Öffnen Sie `Emails` oben rechts in der Firma, um zu sehen, was wann an wen gesendet wurde. Wenn mehrere Benutzer E-Mails senden, filtert eine Auswahlliste die Liste nach Benutzer. `View` zeigt die Nachricht so, wie sie gesendet wurde. Gesendete E-Mails können nicht bearbeitet werden.

Das Protokoll zeigt, dass Manager die Nachricht an den Mailserver übergeben hat. Es sagt Ihnen nicht, ob der Empfänger sie geöffnet hat.

## Viele auf einmal senden

Für Rechnungen gibt es keine Schaltfläche „alle per E-Mail senden“. Um Kundenauswertungen an alle Kunden zu senden, öffnen Sie jede Auswertung und senden sie. Für den Druck in großer Zahl zeigt `Batch View` viele Dokumente auf einer Seite: siehe [Listen und Stapelwerkzeuge](/customize/lists-and-bulk-tools/).

## Wenn E-Mails nicht ankommen

| Symptom | Prüfen Sie |
|---|---|
| Der Test schlägt mit einem Anmeldefehler fehl | Benutzername, Kennwort, App-Kennwort |
| Der Test schlägt mit einem Verbindungsfehler fehl | Servername und Port. Ihr Netzwerk oder Ihr Internetanbieter blockiert möglicherweise den Port: Versuchen Sie 587 |
| Gesendet, aber Kunden erhalten nichts | Deren Spam-Ordner. Am zuverlässigsten kommen E-Mails an, wenn Sie von einer Adresse Ihrer eigenen Domain über Ihren eigenen Anbieter senden |
| Keine Schaltfläche `Email` | Die E-Mail-Einstellungen wurden noch nicht gespeichert |
