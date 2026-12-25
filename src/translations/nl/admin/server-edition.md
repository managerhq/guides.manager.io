---
title: "Servereditie"
description: "Draai Manager op je eigen computer, zodat je hele team het vanuit de browser kan gebruiken. Installatie, opties en onderhoud."
sourceHash: "6dc7d03bb100"
---
De servereditie is Manager als besloten website op een computer die jij beheert. Iedereen in je team opent het programma in een webbrowser en werkt tegelijkertijd in dezelfde bedrijven.

Wil je liever niet zelf een server draaien, dan is de [cloudeditie](https://www.manager.cloud) hetzelfde, maar dan voor je gehost.

## Wat je nodig hebt

- Een computer die aan blijft staan zolang mensen toegang nodig hebben: Windows, macOS of Linux.
- Een webbrowser op het apparaat van elke gebruiker.

Een database of andere software is niet nodig.

## Installeren en starten

1. Download de servereditie voor jouw systeem van [www.manager.io](https://www.manager.io/server-edition/) en pak haar uit.
2. Start haar:
   - Windows: dubbelklik op `ManagerServer.exe`.
   - macOS of Linux: voer `./ManagerServer` uit in een terminal.
3. Een venster laat zien dat de server draait. Laat het open staan. Als je het sluit, stopt de server.
4. Open op dezelfde computer een browser en ga naar `http://localhost:5000`.

De eerste keer is de gebruikersnaam `administrator` al ingevuld en kies je het wachtwoord daarvoor.

## Anderen laten verbinden

Andere mensen in je netwerk openen `http://`, gevolgd door de naam of het adres van de servercomputer en `:5000`, bijvoorbeeld `http://office-pc:5000`.

- Sta in de firewall van de servercomputer inkomende verbindingen naar die poort toe.
- Maak voor iedereen een gebruiker aan: zie [Gebruikers en rechten](/admin/users-and-permissions/).

## Opties

Start de server met opties om te wijzigen hoe hij draait.

| Optie | Doet | Voorbeeld |
|---|---|---|
| `--urls` | Stelt het adres en de poort in waarop de server luistert | `--urls http://*:8080` |
| `--path` | Stelt de gegevensmap in | `--path /srv/manager-data` |
| `--smtp` | Laat gebruikers een vergeten wachtwoord per e-mail opnieuw instellen | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Er is een containerimage.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

De gegevens staan in `/data` in de container: bewaar ze op een volume, zoals hierboven, zodat ze updates overleven. In de container luistert de server op poort 8080.

## Toegang van buiten je kantoor

Manager versleutelt de verbinding niet zelf. Zet het programma achter een reverse proxy die voor HTTPS zorgt, of benader het via een VPN, voordat je het vanaf internet bereikbaar maakt. Zegt die zin je niets, gebruik dan de cloudeditie: als je dit verkeerd doet, ligt je boekhouding op straat.

Zet ook multifactorauthenticatie aan voor elke gebruiker.

## Waar de gegevens staan

In de gegevensmap, die de server bij het starten toont. Standaard is dat `Manager.io` in de map Documenten van het account waaronder de server draait. Zie [Een bedrijf verplaatsen](/admin/moving-data/) voor wat erin zit.

## Back-ups maken

Maak regelmatig een back-up van de **hele gegevensmap**: bedrijven, bijlagen en gebruikers. Kopieer haar naar een andere computer of naar cloudopslag. Van afzonderlijke bedrijven kun je ook vanuit de browser een back-up maken met `Backup`. Zie [Back-up maken en terugzetten](/admin/backup/).

## Bijwerken

1. Maak een back-up van de gegevensmap.
2. Stop de server.
3. Vervang de programmabestanden door de nieuwe versie. Haal bij Docker de nieuwe image op en maak de container opnieuw aan.
4. Start de server.

Je gegevensmap staat los van het programma en blijft onaangeroerd. Bedrijven worden bijgewerkt wanneer ze voor het eerst worden geopend. Daarna kun je niet meer terug naar een oudere versie, en daarom maak je eerst een back-up.

## Beheerderswachtwoord vergeten

1. Stop de server.
2. Open in de gegevensmap de map ``Users`` en verwijder het bestand met de naam `administrator`.
3. Start de server. Je wordt gevraagd een nieuw beheerderswachtwoord aan te maken.

De server toont deze procedure bij elke start.

## Overstappen van desktop naar server

Voor elk bedrijf: `Backup` op de desktop, daarna `Add Business` → `Import Business` op de server. Zie [Een bedrijf verplaatsen](/admin/moving-data/).
