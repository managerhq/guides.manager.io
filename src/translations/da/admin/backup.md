---
title: "Backup og gendannelse"
description: "Lav en kopi af en virksomhed, som du kan gendanne efter en fejl, en ødelagt computer eller et tyveri. Hvor ofte, hvor du skal opbevare den, og hvordan du får den tilbage."
sourceHash: "2274e2bbb696"
---
En backup er en kopi af én virksomhed i en enkelt fil. Med den kan du få dit regnskab tilbage efter en diskfejl, en stjålet bærbar eller en fejl, du ikke kan fortryde. Uden den risikerer du at miste alt.

I desktop- og serverudgaven er **backup dit eget ansvar**. Ingen laver dem for dig.

## Lav en backup

1. Åbn virksomheden.
2. Klik på `Backup` øverst til højre.
3. Vælg indstillingerne:

| Indstilling | Hvad den gør |
|---|---|
| `Timestamp` | Føjer dags dato til filnavnet, for eksempel `Northwind (2026-03-31).manager`. Sæt flueben her, så dine backups ikke overskriver hinanden |
| `Attachments` | Tager de filer med, som du har vedhæftet poster. Backuppen bliver så en `.tar`-fil, der indeholder virksomheden og dens vedhæftede filer |

4. Gem filen.

En backup indeholder én virksomhed. Har du flere virksomheder, skal du tage backup af hver enkelt.

::: warning Vedhæftede filer ligger for sig
`.manager`-filen indeholder alle dine regnskabsdata: transaktioner, indstillinger, historik og loggen over sendte e-mails. Den indeholder **ikke** vedhæftede filer såsom scannede regninger. Bruger du vedhæftede filer, skal du sætte flueben ved `Attachments`, ellers er de ikke med i din backup.
:::

## Hvor du skal opbevare backups

En backup på samme disk som originalen beskytter dig mod fejl, men ikke mod at miste computeren. Opbevar kopier et andet sted:

- på et eksternt drev, som du kobler fra bagefter,
- i en cloudlagertjeneste,
- på en anden computer.

Gem mere end én. Hvis noget gik galt for tre uger siden, og du først opdager det i dag, har backuppen fra i går det samme problem.

## Hvor ofte

Testen er enkel: tag backup så ofte, at du ville være villig til, og i stand til, at indtaste alt det igen, der er registreret siden den seneste backup.

| Aktivitet | Tag backup |
|---|---|
| Daglig brug | Hver dag, du indtaster data, eller mindst en gang om ugen |
| Før en massehandling eller en bankimport | Hver gang |
| Før du opdaterer Manager | Hver gang |
| Når en måned eller et år er afsluttet | Gem den backup permanent |

En enkel rutine: sæt flueben ved `Timestamp`, og tag backup ved slutningen af hver arbejdsdag til en mappe, som din cloudlagertjeneste synkroniserer.

## Gendan en backup

At gendanne vil sige at importere backuppen som en virksomhed.

1. Gå til skærmen `Businesses`.
2. Klik på `Add Business` → `Import Business`.
3. Vælg backupfilen: en `.manager`-fil, eller en `.tar`-fil, hvis den indeholder vedhæftede filer.
4. Klik på `Import Business`.

Importen **overskriver aldrig** en eksisterende virksomhed. Hvis der allerede findes en virksomhed med samme navn, tilføjes den importerede med et tal efter navnet, for eksempel »Northwind(1)«. Kontrollér, at det er den, du vil have, fjern så den gamle, og omdøb den nye.

Den importerede virksomhed får navn efter filen. En backup, der er lavet med `Timestamp`, kommer derfor ind med datoen i navnet, for eksempel »Northwind (2026-03-31)«, så du kan se, hvilken kopi du har foran dig. Vil du af med datoen, kan du omdøbe filen, før du importerer den, eller bruge `Rename` bagefter. Det navn, der står på dine dokumenter, påvirkes ikke: det er `Business Name` under `Settings` → `Business Details`.

Åbn den importerede virksomhed, og se på `Summary`, før du stoler på den. Sørg derefter for, at kun én kopi er i brug. To virksomheder med næsten samme navn indbyder til, at der bliver bogført i den forkerte.

Øv dig i at gendanne én gang, før du får brug for det.

En backup, der er lavet af en nyere version af Manager, kan ikke åbnes af en ældre version. Opdatér Manager først.

## Fortryd uden backup

Ved en enkelt fejl har du måske slet ikke brug for en backup:

- **Ret eller slet** den forkerte transaktion. Rapporterne retter sig selv.
- **Historik**, øverst til højre i virksomheden, viser hver ændring med hvem der foretog den og hvornår, og viser, hvordan en post så ud før. Se [Historik, opdateringer og vedligeholdelse](/admin/history-and-updates/).
- **En fjernet virksomhed** er ikke slettet. Den flyttes til en papirkurv, som du kan gendanne den fra.

## Fjern en virksomhed

Klik på `Remove Business` på skærmen `Businesses`, vælg virksomheden, og bekræft. Den flyttes til papirkurven.

Klik på papirkurvsikonet for at se de fjernede virksomheder. Derfra kan du vælge `Restore Business`. Permanent sletning er først mulig, når en virksomhed har ligget i papirkurven i mere end 30 dage.

## Cloududgaven

I cloududgaven sørger tjenesten for backup. Du kan stadig hente din egen med `Backup`, og det er klogt at gøre det ved hver årsafslutning.

## Desktop: en automatisk kopi uden for huset

Desktopudgaven opbevarer alle virksomheder i én datamappe. Hvis du flytter den mappe ind i en mappe, der synkroniseres af en cloudlagertjeneste, kopieres hver ændring automatisk væk fra din computer: se [Flyt en virksomhed](/admin/moving-data/). Det er et nyttigt supplement, men ingen erstatning for daterede backups, for en fejl bliver også synkroniseret.
