---
title: "Flyt en virksomhed, og hvor dine data ligger"
navTitle: "Flyt en virksomhed"
description: "Hvor Manager gemmer dine data, hvordan du flytter en virksomhed til en anden computer eller en anden udgave, og hvordan du deler den med din revisor."
sourceHash: "5a6219c20207"
---
## Hvor dine data ligger

Hver virksomhed er én fil med filendelsen `.manager`, som har navn efter virksomheden. Alle udgaver bruger samme format.

I desktop- og serverudgaven ligger filerne i en **datamappe**. Som standard er det en mappe ved navn `Manager.io` i din mappe Dokumenter.

| I datamappen | Indeholder |
|---|---|
| ``Businesses`` | Én `.manager`-fil pr. virksomhed |
| ``Blobs``, ``Packs`` | Indholdet af vedhæftede filer |
| ``Trash`` | Virksomheder, du har fjernet |
| ``Users`` | Brugerkonti (serverudgaven) |

Skærmen `Businesses` viser de `.manager`-filer, den finder i mappen ``Businesses``, hver gang den åbnes. Intet om dit regnskab er gemt i selve programmet.

Installationer fra tidligere versioner kan i stedet have deres data liggende i systemets mappe til programdata. Manager bliver ved med at bruge den mappe, hvis den finder dine virksomheder dér.

### Skift datamappe (desktop)

Brug menuen: `File` → `Change Data Folder...`. Vælg mappen, og genstart Manager. `File` → `Reset Data Folder` går tilbage til standardmappen.

Når du skifter mappe, flyttes dine filer ikke. Kopiér selv indholdet af den gamle mappe til den nye, mens Manager er lukket.

Grunde til at skifte: du vil lægge dine data på et andet drev eller i en mappe, der synkroniseres af en cloudlagertjeneste.

::: warning Én computer ad gangen
Når du synkroniserer datamappen, får du en kopi et andet sted. Det gør ikke Manager til et flerbrugersystem. Åbn aldrig den samme virksomhed på to computere samtidig: du får kopier, der er i konflikt med hinanden. Skal flere arbejde på samme tid, så brug server- eller cloududgaven.
:::

## Flyt en virksomhed til en anden computer

1. På den gamle computer: åbn virksomheden, klik på `Backup`, sæt flueben ved `Attachments`, hvis du bruger vedhæftede filer, og gem filen.
2. Få filen over på den nye computer.
3. På den nye computer: installér Manager, vælg derefter `Add Business` → `Import Business`, og vælg filen.

Det virker mellem Windows, macOS og Linux.

Manager på den nye computer skal være samme version eller nyere. Er du i tvivl, så installér først den nyeste version dér.

## Flyt mellem udgaver

De samme to trin flytter en virksomhed mellem desktop-, server- og cloududgaven i enhver retning:

1. `Backup` dér, hvor virksomheden er nu.
2. `Add Business` → `Import Business` dér, hvor den skal hen.

| Fra → til | Bemærkninger |
|---|---|
| Desktop → Cloud eller Server | Tilføj bagefter brugere til dit team. Hold op med at bruge desktopkopien, eller fjern den, så ingen indtaster data det forkerte sted |
| Cloud eller Server → Desktop | Brugerkonti er ikke en del af en virksomhedsfil, og desktopudgaven har ingen logins |
| Server → Cloud, eller én server → en anden | Brugerkonti følger ikke med: opret dem igen. De rettigheder, der er angivet for hvert brugernavn, er gemt i virksomheden, så de gælder igen, så snart en bruger med samme brugernavn får virksomheden tildelt |

## Samarbejd med din revisor

| Ordning | Hvordan |
|---|---|
| I bruger begge desktopudgaven | Send en backup. Din revisor importerer den, arbejder og sender en backup tilbage, som du importerer. **Kun én af jer må indtaste data i den periode**, fordi de to kopier ikke kan flettes sammen |
| Du bruger cloud eller server | Tilføj din revisor som bruger. I arbejder begge i den samme virksomhed, på samme tid, hvis I vil |
| Din revisor skal kun kigge | Send en backup. Revisoren importerer den for at gennemgå den og sender dig en liste over ændringer, du skal foretage |

Vil du finde en revisor, der kender Manager, så se oversigten på [www.manager.io](https://www.manager.io/accountants/).

## Kopiér en virksomhed

Hvis du vil prøve noget risikabelt eller starte en ny virksomhed med samme opsætning som en eksisterende:

1. Lav en backup.
2. Importér den. Den kommer ind som en ekstra virksomhed med et tal efter navnet.
3. Omdøb den: åbn den, og klik på `Rename` ved siden af navnet øverst.

Under `Extensions` findes der også et værktøj til at kopiere opsætningen, uden transaktioner, fra én virksomhed til en anden.

## Omdøb en virksomhed

Åbn den, og klik på `Rename` ved siden af dens navn. Filen på disken omdøbes også.

Det ændrer kun navnet på listen `Businesses`. Det navn, der trykkes på fakturaer og rapporter, er `Business Name` under `Settings` → `Business Details`, og det ændrer du dér. Ingen af de to ændringer rører dine regnskabsdata eller backups, du har lavet tidligere.

## En fil, der ikke vil åbne

| Meddelelse | Betydning | Hvad du skal gøre |
|---|---|---|
| Der kræves en nyere version | Filen er sidst gemt af en nyere Manager end den, du kører | Opdatér Manager |
| Databasen er beskadiget | Filen er beskadiget, som regel på grund af et diskproblem eller en afbrudt synkronisering | Gendan din seneste backup. Meddelelsen forklarer også en gendannelsesprocedure for teknisk kyndige brugere |
