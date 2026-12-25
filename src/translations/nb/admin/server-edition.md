---
title: "Serverutgaven"
description: "Kjør Manager på din egen datamaskin, slik at hele teamet kan bruke det fra nettleseren. Installasjon, alternativer og vedlikehold."
sourceHash: "6dc7d03bb100"
---
Serverutgaven er Manager som et privat nettsted på en datamaskin du selv har kontroll over. Alle i teamet åpner det i en nettleser og arbeider i de samme bedriftene samtidig.

Hvis du helst ikke vil drifte en server selv, er [skyutgaven](https://www.manager.cloud) det samme, driftet for deg.

## Hva du trenger

- En datamaskin som står på så lenge folk trenger tilgang: Windows, macOS eller Linux.
- En nettleser på enheten til hver person.

Det kreves ingen database eller annen programvare.

## Installer og start

1. Last ned serverutgaven for systemet ditt fra [www.manager.io](https://www.manager.io/server-edition/) og pakk den ut.
2. Start den:
   - Windows: dobbeltklikk på `ManagerServer.exe`.
   - macOS eller Linux: kjør `./ManagerServer` i en terminal.
3. Et vindu viser at serveren kjører. La det stå åpent. Lukker du det, stopper serveren.
4. Åpne en nettleser på den samme datamaskinen og gå til `http://localhost:5000`.

Første gang er brukernavnet `administrator` fylt ut, og du velger passordet.

## La andre koble seg til

Andre i nettverket ditt åpner `http://` etterfulgt av navnet eller adressen til serverdatamaskinen og `:5000`, for eksempel `http://office-pc:5000`.

- Tillat innkommende tilkoblinger til den porten i brannmuren på serverdatamaskinen.
- Opprett en bruker for hver person: se [Brukere og tillatelser](/admin/users-and-permissions/).

## Alternativer

Start serveren med alternativer for å endre hvordan den kjører.

| Alternativ | Gjør | Eksempel |
|---|---|---|
| `--urls` | Angir adressen og porten serveren lytter på | `--urls http://*:8080` |
| `--path` | Angir datamappen | `--path /srv/manager-data` |
| `--smtp` | Lar brukere tilbakestille glemte passord via e-post | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Det finnes et containerbilde.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dataene ligger i `/data` inne i containeren: legg dem på et volum, som ovenfor, slik at de overlever oppdateringer. Inne i containeren lytter serveren på port 8080.

## Tilgang utenfra kontoret

Manager krypterer ikke forbindelsen selv. Før du gjør serveren tilgjengelig fra internett, må du sette den bak en omvendt proxy som sørger for HTTPS, eller nå den gjennom en VPN. Hvis den setningen ikke sier deg noe, bruker du skyutgaven i stedet: gjør du dette feil, blir regnskapet ditt eksponert.

Slå også på flerfaktorautentisering for alle brukere.

## Hvor dataene er

I datamappen, som serveren skriver ut når den starter. Som standard er det `Manager.io` i Dokumenter-mappen til kontoen som kjører serveren. Se [Flytt en bedrift](/admin/moving-data/) for hva den inneholder.

## Sikkerhetskopier

Ta sikkerhetskopi av **hele datamappen** regelmessig: bedrifter, vedlegg og brukere. Kopier den til en annen maskin eller til skylagring. Enkeltbedrifter kan også sikkerhetskopieres fra nettleseren med `Backup`. Se [Sikkerhetskopiering og gjenoppretting](/admin/backup/).

## Oppdater

1. Ta sikkerhetskopi av datamappen.
2. Stopp serveren.
3. Erstatt programfilene med den nye versjonen. Med Docker henter du det nye bildet og oppretter containeren på nytt.
4. Start serveren.

Datamappen er atskilt fra programmet og berøres ikke. Bedriftene oppgraderes første gang de åpnes. Du kan ikke gå tilbake til en eldre versjon etterpå, og det er derfor du tar sikkerhetskopi først.

## Glemt administratorpassord

1. Stopp serveren.
2. Åpne mappen ``Users`` i datamappen og slett filen som heter `administrator`.
3. Start serveren. Du blir bedt om å opprette et nytt administratorpassord.

Serveren skriver ut denne fremgangsmåten hver gang den starter.

## Flytte fra skrivebord til server

For hver bedrift: `Backup` på skrivebordet, deretter `Add Business` → `Import Business` på serveren. Se [Flytt en bedrift](/admin/moving-data/).
