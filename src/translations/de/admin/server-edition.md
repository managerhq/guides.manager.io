---
title: "Server-Edition"
description: "Betreiben Sie Manager auf Ihrem eigenen Computer, damit Ihr ganzes Team es im Browser nutzen kann. Installation, Optionen und Pflege."
sourceHash: "6dc7d03bb100"
---
Die Server-Edition ist Manager als private Website auf einem Computer, den Sie selbst kontrollieren. Alle in Ihrem Team öffnen sie im Webbrowser und arbeiten gleichzeitig in denselben Firmen.

Wenn Sie lieber keinen eigenen Server betreiben möchten: Die [Cloud-Edition](https://www.manager.cloud) ist dasselbe, nur für Sie gehostet.

## Was Sie brauchen

- Einen Computer, der eingeschaltet bleibt, solange jemand Zugriff braucht: Windows, macOS oder Linux.
- Einen Webbrowser auf dem Gerät jeder Person.

Eine Datenbank oder andere Software ist nicht erforderlich.

## Installieren und starten

1. Laden Sie die Server-Edition für Ihr System von [www.manager.io](https://www.manager.io/server-edition/) herunter und entpacken Sie sie.
2. Starten Sie sie:
   - Windows: Doppelklicken Sie auf `ManagerServer.exe`.
   - macOS oder Linux: Führen Sie in einem Terminal `./ManagerServer` aus.
3. Ein Fenster zeigt, dass der Server läuft. Lassen Sie es geöffnet. Wenn Sie es schließen, wird der Server beendet.
4. Öffnen Sie auf demselben Computer einen Browser und rufen Sie `http://localhost:5000` auf.

Beim ersten Mal ist der Benutzername `administrator` bereits eingetragen, und Sie legen das Kennwort dafür fest.

## Anderen den Zugang ermöglichen

Andere Personen in Ihrem Netzwerk öffnen `http://`, gefolgt vom Namen oder der Adresse des Server-Computers und `:5000`, zum Beispiel `http://office-pc:5000`.

- Lassen Sie in der Firewall des Server-Computers eingehende Verbindungen zu diesem Port zu.
- Legen Sie für jede Person einen Benutzer an: siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

## Optionen

Starten Sie den Server mit Optionen, um sein Verhalten zu ändern.

| Option | Wirkung | Beispiel |
|---|---|---|
| `--urls` | Legt die Adresse und den Port fest, auf denen der Server lauscht | `--urls http://*:8080` |
| `--path` | Legt den Datenordner fest | `--path /srv/manager-data` |
| `--smtp` | Lässt Benutzer vergessene Kennwörter per E-Mail zurücksetzen | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Es gibt ein Container-Image.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Die Daten liegen im Container unter `/data`: Legen Sie sie wie oben auf ein Volume, damit sie Aktualisierungen überstehen. Im Container lauscht der Server auf Port 8080.

## Zugriff von außerhalb Ihres Büros

Manager verschlüsselt die Verbindung nicht selbst. Bevor Sie den Server aus dem Internet erreichbar machen, schalten Sie einen Reverse-Proxy davor, der HTTPS bereitstellt, oder greifen Sie über ein VPN darauf zu. Wenn Ihnen dieser Satz nichts sagt, verwenden Sie stattdessen die Cloud-Edition: Ein Fehler an dieser Stelle legt Ihre Buchhaltung offen.

Schalten Sie außerdem für jeden Benutzer die Multi-Faktor-Authentifizierung ein.

## Wo die Daten liegen

Im Datenordner, den der Server beim Start ausgibt. Standardmäßig ist das `Manager.io` im Dokumente-Ordner des Kontos, unter dem der Server läuft. Was darin liegt, lesen Sie unter [Eine Firma umziehen](/admin/moving-data/).

## Sichern

Sichern Sie regelmäßig den **gesamten Datenordner**: Firmen, Anhänge und Benutzer. Kopieren Sie ihn auf einen anderen Rechner oder in einen Cloud-Speicher. Einzelne Firmen lassen sich auch im Browser mit `Backup` sichern. Siehe [Sichern und wiederherstellen](/admin/backup/).

## Aktualisieren

1. Sichern Sie den Datenordner.
2. Beenden Sie den Server.
3. Ersetzen Sie die Programmdateien durch die neue Version. Mit Docker laden Sie das neue Image und erstellen den Container neu.
4. Starten Sie den Server.

Ihr Datenordner ist vom Programm getrennt und wird nicht angerührt. Firmen werden beim ersten Öffnen auf den neuen Stand gebracht. Danach können Sie nicht mehr zu einer älteren Version zurück. Deshalb sichern Sie vorher.

## Administratorkennwort vergessen

1. Beenden Sie den Server.
2. Öffnen Sie im Datenordner den Ordner ``Users`` und löschen Sie die Datei mit dem Namen `administrator`.
3. Starten Sie den Server. Sie werden aufgefordert, ein neues Administratorkennwort festzulegen.

Der Server gibt dieses Verfahren bei jedem Start aus.

## Vom Desktop auf den Server umziehen

Für jede Firma: `Backup` auf dem Desktop, dann `Add Business` → `Import Business` auf dem Server. Siehe [Eine Firma umziehen](/admin/moving-data/).
