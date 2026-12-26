---
title: "Server-Edition"
description: "Betreiben Sie Manager auf Ihrem eigenen Computer, damit Ihr ganzes Team es im Browser nutzen kann. Installation, Optionen und Unterhalt."
sourceHash: "6dc7d03bb100"
---
Die Server-Edition ist Manager als private Website auf einem Computer, über den Sie selbst bestimmen. Alle in Ihrem Team öffnen sie in einem Webbrowser und arbeiten gleichzeitig in denselben Unternehmen.

Wenn Sie lieber keinen eigenen Server betreiben möchten: Die [Cloud-Edition](https://www.manager.cloud) ist dasselbe, nur wird sie für Sie gehostet.

## Was Sie brauchen

- Einen Computer, der eingeschaltet bleibt, solange jemand Zugriff braucht: Windows, macOS oder Linux.
- Einen Webbrowser auf dem Gerät jeder Person.

Eine Datenbank oder andere Software ist nicht nötig.

## Installieren und starten

1. Laden Sie die Server-Edition für Ihr System von [www.manager.io](https://www.manager.io/server-edition/) herunter und entpacken Sie sie.
2. Starten Sie sie:
   - Windows: Doppelklicken Sie auf `ManagerServer.exe`.
   - macOS oder Linux: Führen Sie `./ManagerServer` in einem Terminal aus.
3. Ein Fenster zeigt an, dass der Server läuft. Lassen Sie es offen. Wenn Sie es schliessen, wird der Server beendet.
4. Öffnen Sie auf demselben Computer einen Browser und gehen Sie zu `http://localhost:5000`.

Beim ersten Mal ist der Benutzername `administrator` bereits eingetragen, und Sie wählen das Passwort dazu.

## Andere verbinden lassen

Andere Personen in Ihrem Netzwerk öffnen `http://`, gefolgt vom Namen oder der Adresse des Server-Computers und `:5000`, zum Beispiel `http://office-pc:5000`.

- Lassen Sie in der Firewall des Server-Computers eingehende Verbindungen zu diesem Port zu.
- Legen Sie für jede Person einen Benutzer an: siehe [Benutzer und Berechtigungen](/admin/users-and-permissions/).

## Optionen

Starten Sie den Server mit Optionen, um sein Verhalten zu ändern.

| Option | Wirkung | Beispiel |
|---|---|---|
| `--urls` | Legt die Adresse und den Port fest, auf denen der Server lauscht | `--urls http://*:8080` |
| `--path` | Legt den Datenordner fest | `--path /srv/manager-data` |
| `--smtp` | Erlaubt Benutzern, ein vergessenes Passwort per E-Mail zurückzusetzen | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Es gibt ein Container-Image.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Die Daten liegen im Container unter `/data`: Legen Sie sie wie oben auf ein Volume, damit sie Updates überstehen. Im Container lauscht der Server auf Port 8080.

## Zugriff von ausserhalb Ihres Büros

Manager verschlüsselt die Verbindung nicht selbst. Bevor Sie es aus dem Internet erreichbar machen, stellen Sie es hinter einen Reverse-Proxy, der HTTPS bereitstellt, oder greifen Sie über ein VPN darauf zu. Wenn Ihnen dieser Satz nichts sagt, verwenden Sie stattdessen die Cloud-Edition: Ein Fehler an dieser Stelle legt Ihre Buchhaltung offen.

Schalten Sie ausserdem für jeden Benutzer die Multi-Faktor-Authentifizierung ein.

## Wo die Daten liegen

Im Datenordner, den der Server beim Start ausgibt. Standardmässig ist das `Manager.io` im Dokumente-Ordner des Kontos, unter dem der Server läuft. Was darin liegt, erfahren Sie unter [Ein Unternehmen verschieben](/admin/moving-data/).

## Sichern

Sichern Sie regelmässig den **ganzen Datenordner**: Unternehmen, Anhänge und Benutzer. Kopieren Sie ihn auf einen anderen Rechner oder in einen Cloud-Speicher. Einzelne Unternehmen lassen sich auch im Browser mit `Backup` sichern. Siehe [Sichern und wiederherstellen](/admin/backup/).

## Aktualisieren

1. Sichern Sie den Datenordner.
2. Beenden Sie den Server.
3. Ersetzen Sie die Programmdateien durch die neue Version. Mit Docker laden Sie das neue Image und erstellen den Container neu.
4. Starten Sie den Server.

Ihr Datenordner ist vom Programm getrennt und wird nicht berührt. Die Unternehmen werden beim ersten Öffnen auf den neuen Stand gebracht. Danach können Sie nicht mehr zu einer älteren Version zurück, und genau deshalb sichern Sie zuerst.

## Administratorpasswort vergessen

1. Beenden Sie den Server.
2. Öffnen Sie im Datenordner den Ordner ``Users`` und löschen Sie die Datei mit dem Namen `administrator`.
3. Starten Sie den Server. Sie werden aufgefordert, ein neues Administratorpasswort festzulegen.

Der Server gibt dieses Vorgehen bei jedem Start aus.

## Vom Desktop auf den Server umziehen

Für jedes Unternehmen: `Backup` auf dem Desktop, dann `Add Business` → `Import Business` auf dem Server. Siehe [Ein Unternehmen verschieben](/admin/moving-data/).
