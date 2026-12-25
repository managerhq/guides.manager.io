---
title: "Serverudgaven"
description: "Kør Manager på din egen computer, så hele dit team kan bruge det fra deres browsere. Installation, indstillinger og vedligeholdelse."
sourceHash: "6dc7d03bb100"
---
Serverudgaven er Manager som et privat websted på en computer, du selv råder over. Alle i dit team åbner det i en webbrowser og arbejder i de samme virksomheder på samme tid.

Vil du helst ikke selv drive en server, er [cloududgaven](https://www.manager.cloud) det samme, blot hostet for dig.

## Det skal du bruge

- En computer, der er tændt, så længe folk har brug for adgang: Windows, macOS eller Linux.
- En webbrowser på hver persons enhed.

Der kræves ingen database eller anden software.

## Installér og start

1. Hent serverudgaven til dit system på [www.manager.io](https://www.manager.io/server-edition/), og pak den ud.
2. Start den:
   - Windows: dobbeltklik på `ManagerServer.exe`.
   - macOS eller Linux: kør `./ManagerServer` i en terminal.
3. Et vindue viser, at serveren kører. Lad det stå åbent. Lukker du det, stopper serveren.
4. Åbn en browser på den samme computer, og gå til `http://localhost:5000`.

Første gang er brugernavnet `administrator` udfyldt, og du vælger dets adgangskode.

## Giv andre adgang

Andre på dit netværk åbner `http://` efterfulgt af servercomputerens navn eller adresse og `:5000`, for eksempel `http://office-pc:5000`.

- Tillad indgående forbindelser til den port i servercomputerens firewall.
- Opret en bruger til hver person: se [Brugere og rettigheder](/admin/users-and-permissions/).

## Indstillinger

Start serveren med indstillinger for at ændre, hvordan den kører.

| Indstilling | Gør | Eksempel |
|---|---|---|
| `--urls` | Angiver den adresse og port, der lyttes på | `--urls http://*:8080` |
| `--path` | Angiver datamappen | `--path /srv/manager-data` |
| `--smtp` | Lader brugerne nulstille glemte adgangskoder via e-mail | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Der findes et containerimage.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dataene ligger i `/data` inde i containeren: læg dem på et volume som ovenfor, så de overlever opdateringer. Inde i containeren lytter serveren på port 8080.

## Adgang uden for kontoret

Manager krypterer ikke selv forbindelsen. Før du gør det tilgængeligt fra internettet, skal du sætte det bag en reverse proxy, der leverer HTTPS, eller nå det gennem en VPN. Hvis den sætning ikke siger dig noget, så brug cloududgaven i stedet: gør du det forkert, er dit regnskab blotlagt.

Slå også multifaktorautentifikation til for alle brugere.

## Hvor dataene ligger

I datamappen, som serveren udskriver, når den starter. Som standard er det `Manager.io` i mappen Dokumenter for den konto, der kører serveren. Se [Flyt en virksomhed](/admin/moving-data/) for at se, hvad den indeholder.

## Tag backup

Tag regelmæssigt backup af **hele datamappen**: virksomheder, vedhæftede filer og brugere. Kopiér den til en anden maskine eller til cloudlager. Du kan også tage backup af enkelte virksomheder fra browseren med `Backup`. Se [Backup og gendannelse](/admin/backup/).

## Opdatér

1. Tag backup af datamappen.
2. Stop serveren.
3. Erstat programfilerne med den nye version. Med Docker henter du det nye image og opretter containeren igen.
4. Start serveren.

Din datamappe er adskilt fra programmet og bliver ikke rørt. Virksomhederne opgraderes, første gang de åbnes. Du kan ikke gå tilbage til en ældre version bagefter, og derfor tager du backup først.

## Glemt administratoradgangskode

1. Stop serveren.
2. Åbn mappen ``Users`` i datamappen, og slet filen med navnet `administrator`.
3. Start serveren. Du bliver bedt om at oprette en ny adgangskode til administratoren.

Serveren udskriver denne fremgangsmåde, hver gang den starter.

## Flyt fra desktop til server

For hver virksomhed: `Backup` på desktop, derefter `Add Business` → `Import Business` på serveren. Se [Flyt en virksomhed](/admin/moving-data/).
