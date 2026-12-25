---
title: "Serverversionen"
description: "Kör Manager på din egen dator så att hela ditt team kan använda det från sina webbläsare. Installation, alternativ och skötsel."
sourceHash: "6dc7d03bb100"
---
Serverversionen är Manager som en privat webbplats på en dator som du själv har kontroll över. Alla i ditt team öppnar den i en webbläsare och arbetar i samma företag samtidigt.

Om du helst inte vill driva en server själv är [molnversionen](https://www.manager.cloud) samma sak, men driften sköts åt dig.

## Vad du behöver

- En dator som är påslagen när någon behöver åtkomst: Windows, macOS eller Linux.
- En webbläsare på varje persons enhet.

Ingen databas eller annan programvara behövs.

## Installera och starta

1. Ladda ner serverversionen för ditt system från [www.manager.io](https://www.manager.io/server-edition/) och packa upp den.
2. Starta den:
   - Windows: dubbelklicka på `ManagerServer.exe`.
   - macOS eller Linux: kör `./ManagerServer` i en terminal.
3. Ett fönster visar att servern körs. Låt det vara öppet. Om du stänger det stoppas servern.
4. Öppna en webbläsare på samma dator och gå till `http://localhost:5000`.

Första gången är användarnamnet `administrator` ifyllt, och du väljer dess lösenord.

## Låt andra ansluta

Andra i ditt nätverk öppnar `http://` följt av serverdatorns namn eller adress och `:5000`, till exempel `http://office-pc:5000`.

- Tillåt inkommande anslutningar till den porten i serverdatorns brandvägg.
- Skapa en användare för varje person: se [Användare och behörigheter](/admin/users-and-permissions/).

## Alternativ

Starta servern med alternativ för att ändra hur den körs.

| Alternativ | Gör | Exempel |
|---|---|---|
| `--urls` | Anger adressen och porten som servern lyssnar på | `--urls http://*:8080` |
| `--path` | Anger datamappen | `--path /srv/manager-data` |
| `--smtp` | Låter användare återställa glömda lösenord via e-post | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Det finns en containeravbild.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dina data ligger i `/data` i containern: lägg dem på en volym, som ovan, så att de överlever uppdateringar. Inuti containern lyssnar servern på port 8080.

## Åtkomst utanför kontoret

Manager krypterar inte anslutningen självt. Innan du gör servern nåbar från internet ska du lägga den bakom en omvänd proxy som tillhandahåller HTTPS, eller nå den via ett VPN. Om den meningen inte säger dig något ska du använda molnversionen i stället: blir det fel här ligger din bokföring öppen för andra.

Slå också på flerfaktorautentisering för alla användare.

## Var dina data finns

I datamappen, som servern skriver ut när den startar. Som standard är det `Manager.io` i dokumentmappen för det konto som kör servern. Se [Flytta ett företag](/admin/moving-data/) för vad den innehåller.

## Säkerhetskopiera

Säkerhetskopiera **hela datamappen** regelbundet: företag, bifogade filer och användare. Kopiera den till en annan dator eller till molnlagring. Enskilda företag kan också säkerhetskopieras från webbläsaren med `Backup`. Se [Säkerhetskopiera och återställa](/admin/backup/).

## Uppdatera

1. Säkerhetskopiera datamappen.
2. Stoppa servern.
3. Ersätt programfilerna med den nya versionen. Med Docker hämtar du den nya avbilden och skapar om containern.
4. Starta servern.

Din datamapp är skild från programmet och berörs inte. Företagen uppgraderas när de öppnas första gången. Efteråt kan du inte gå tillbaka till en äldre version, och det är därför du säkerhetskopierar först.

## Glömt administratörslösenord

1. Stoppa servern.
2. Öppna mappen ``Users`` i datamappen och radera filen som heter `administrator`.
3. Starta servern. Du blir ombedd att skapa ett nytt administratörslösenord.

Servern skriver ut den här proceduren varje gång den startar.

## Flytta från skrivbord till server

För varje företag: `Backup` i skrivbordsversionen, sedan `Add Business` → `Import Business` på servern. Se [Flytta ett företag](/admin/moving-data/).
