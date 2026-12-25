---
title: "Säkerhetskopiera och återställa"
description: "Gör en kopia av ett företag som du kan återställa efter ett misstag, en trasig dator eller en stöld. Hur ofta, var du förvarar den och hur du får tillbaka den."
sourceHash: "2274e2bbb696"
---
En säkerhetskopia är en kopia av ett företag i en enda fil. Med den kan du få tillbaka din bokföring efter ett diskhaveri, en stulen bärbar dator eller ett misstag som inte går att ångra. Utan den kan du förlora allt.

I skrivbords- och serverversionerna är **säkerhetskopiorna ditt ansvar**. Ingenting gör dem åt dig.

## Gör en säkerhetskopia

1. Öppna företaget.
2. Klicka på `Backup` uppe till höger.
3. Välj alternativ:

| Alternativ | Vad det gör |
|---|---|
| `Timestamp` | Lägger till dagens datum i filnamnet, till exempel `Northwind (2026-03-31).manager`. Kryssa i det, så att säkerhetskopiorna inte skriver över varandra |
| `Attachments` | Tar med filerna som du har bifogat till poster. Säkerhetskopian blir då en `.tar`-fil som innehåller företaget och dess bifogade filer |

4. Spara filen.

En säkerhetskopia innehåller ett företag. Om du har flera företag säkerhetskopierar du vart och ett.

::: warning Bifogade filer ligger för sig
Filen `.manager` innehåller alla dina bokföringsdata: transaktioner, inställningar, historik och loggen över skickad e-post. Den innehåller **inte** bifogade filer, till exempel inskannade inköpsfakturor. Om du använder bifogade filer kryssar du i `Attachments`, annars finns de inte med i säkerhetskopian.
:::

## Var du förvarar säkerhetskopior

En säkerhetskopia på samma disk som originalet skyddar dig mot misstag men inte mot att datorn går förlorad. Förvara kopior någon annanstans:

- på en extern disk som du kopplar ur efteråt,
- i en molnlagringstjänst,
- på en annan dator.

Behåll fler än en. Om något gick fel för tre veckor sedan och du märker det först i dag har gårdagens säkerhetskopia samma fel.

## Hur ofta

Testet är enkelt: säkerhetskopiera så ofta att du skulle vara villig, och ha möjlighet, att registrera om allt som har bokförts sedan den senaste säkerhetskopian.

| Aktivitet | Säkerhetskopiera |
|---|---|
| Daglig användning | Varje dag du registrerar något, eller minst varje vecka |
| Före en batchåtgärd eller en bankimport | Varje gång |
| Före en uppdatering av Manager | Varje gång |
| Efter en avslutad månad eller ett avslutat år | Spara den säkerhetskopian för alltid |

En enkel rutin: kryssa i `Timestamp` och säkerhetskopiera i slutet av varje arbetsdag till en mapp som din molnlagringstjänst synkroniserar.

## Återställ en säkerhetskopia

Att återställa innebär att importera säkerhetskopian som ett företag.

1. Gå till skärmen `Businesses`.
2. Klicka på `Add Business` → `Import Business`.
3. Välj säkerhetskopian: en `.manager`-fil, eller en `.tar`-fil om den innehåller bifogade filer.
4. Klicka på `Import Business`.

Importen **skriver aldrig över** ett befintligt företag. Om det redan finns ett företag med samma namn läggs det importerade till med en siffra efter namnet, till exempel ”Northwind(1)”. Kontrollera att det är det du vill ha, ta sedan bort det gamla och byt namn på det nya.

Det importerade företaget får sitt namn efter filen. En säkerhetskopia som gjorts med `Timestamp` kommer därför in med datumet i namnet, till exempel ”Northwind (2026-03-31)”, vilket visar vilken kopia du tittar på. Vill du slippa datumet byter du namn på filen innan du importerar den, eller använder `Rename` efteråt. Namnet som skrivs ut på dina dokument påverkas inte: det är `Business Name` under `Settings` → `Business Details`.

Öppna det importerade företaget och titta på `Summary` innan du förlitar dig på det. Se sedan till att bara en kopia används. Två företag med nästan samma namn gör det lätt att registrera i fel företag.

Öva på en återställning en gång, innan du behöver den.

En säkerhetskopia som gjorts med en nyare version av Manager kan inte öppnas med en äldre version. Uppdatera Manager först.

## Ångra utan säkerhetskopia

För ett enstaka misstag behöver du kanske ingen säkerhetskopia alls:

- **Redigera eller radera** den felaktiga transaktionen. Rapporterna rättar sig själva.
- **Historik**, uppe till höger i företaget, listar varje ändring med vem som gjorde den och när, och visar hur en post såg ut innan. Se [Historik, uppdateringar och underhåll](/admin/history-and-updates/).
- **Ett borttaget företag** raderas inte. Det hamnar i en papperskorg, som du kan återställa det från.

## Ta bort ett företag

Klicka på `Remove Business` på skärmen `Businesses`, välj företaget och bekräfta. Det flyttas till papperskorgen.

Klicka på papperskorgsikonen för att se borttagna företag. Därifrån kan du välja `Restore Business`. Ett företag kan raderas permanent först när det har legat i papperskorgen i mer än 30 dagar.

## Molnversionen

I molnversionen sköter tjänsten säkerhetskopiorna åt dig. Du kan ändå ladda ner en egen med `Backup`, och det är klokt att göra det vid varje årsbokslut.

## Skrivbord: en automatisk kopia på annan plats

Skrivbordsversionen har alla företag i en enda datamapp. Om du flyttar den mappen till en mapp som synkroniseras av en molnlagringstjänst kopieras varje ändring automatiskt bort från din dator: se [Flytta ett företag](/admin/moving-data/). Det är ett bra komplement, men ingen ersättning för daterade säkerhetskopior, eftersom även ett misstag synkroniseras.
