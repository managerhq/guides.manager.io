---
title: "Sikkerhetskopiering og gjenoppretting"
description: "Lag en kopi av en bedrift som du kan gjenopprette etter en feil, en ødelagt datamaskin eller et tyveri. Hvor ofte, hvor du bør oppbevare den, og hvordan du får den tilbake."
sourceHash: "2274e2bbb696"
---
En sikkerhetskopi er en kopi av én bedrift i en enkelt fil. Med den kan du få regnskapet tilbake etter en diskfeil, en stjålet bærbar PC eller en feil du ikke kan angre. Uten den kan du miste alt.

I skrivebords- og serverutgaven er **sikkerhetskopiene ditt ansvar**. Ingenting lager dem for deg.

## Lag en sikkerhetskopi

1. Åpne bedriften.
2. Klikk på `Backup` øverst til høyre.
3. Velg alternativene:

| Alternativ | Hva det gjør |
|---|---|
| `Timestamp` | Legger til dagens dato i filnavnet, for eksempel `Northwind (2026-03-31).manager`. Kryss av for det, slik at sikkerhetskopiene ikke overskriver hverandre |
| `Attachments` | Tar med filene du har lagt ved postene. Sikkerhetskopien blir da en `.tar`-fil som inneholder bedriften og vedleggene |

4. Lagre filen.

En sikkerhetskopi inneholder én bedrift. Har du flere bedrifter, sikkerhetskopierer du hver av dem.

::: warning Vedlegg ligger for seg
`.manager`-filen inneholder alle regnskapsdataene dine: transaksjoner, innstillinger, historikk og loggen over sendt e-post. Den inneholder **ikke** vedlagte filer, for eksempel skannede regninger. Hvis du bruker vedlegg, krysser du av for `Attachments`, ellers er de ikke med i sikkerhetskopien.
:::

## Hvor du bør oppbevare sikkerhetskopiene

En sikkerhetskopi på samme disk som originalen beskytter deg mot feil, men ikke mot å miste datamaskinen. Oppbevar kopier et annet sted:

- en ekstern disk som du kobler fra etterpå,
- en skylagringstjeneste,
- en annen datamaskin.

Ta vare på mer enn én. Hvis noe gikk galt for tre uker siden og du først oppdaget det i dag, har gårsdagens sikkerhetskopi det samme problemet.

## Hvor ofte

Testen er enkel: ta sikkerhetskopi så ofte at du ville vært villig til, og i stand til, å registrere på nytt alt som er ført siden forrige sikkerhetskopi.

| Aktivitet | Ta sikkerhetskopi |
|---|---|
| Daglig bruk | Hver dag du registrerer data, eller minst hver uke |
| Før en masseoperasjon eller en bankimport | Hver gang |
| Før du oppdaterer Manager | Hver gang |
| Etter at en måned eller et år er avsluttet | Behold den sikkerhetskopien for alltid |

En enkel rutine: kryss av for `Timestamp`, og ta sikkerhetskopi ved slutten av hver arbeidsdag til en mappe som skylagringstjenesten din synkroniserer.

## Gjenopprett en sikkerhetskopi

Å gjenopprette betyr å importere sikkerhetskopien som en bedrift.

1. Gå til skjermbildet `Businesses`.
2. Klikk på `Add Business` → `Import Business`.
3. Velg sikkerhetskopifilen: en `.manager`-fil, eller en `.tar`-fil hvis den inneholder vedlegg.
4. Klikk på `Import Business`.

Importen **overskriver aldri** en eksisterende bedrift. Hvis det finnes en bedrift med samme navn, legges den importerte til med et tall etter navnet, for eksempel «Northwind(1)». Kontroller at det er den du vil ha, fjern deretter den gamle og gi den nye et nytt navn.

Den importerte bedriften får navn etter filen. En sikkerhetskopi laget med `Timestamp` kommer derfor inn med datoen i navnet, for eksempel «Northwind (2026-03-31)», og det forteller deg hvilken kopi du ser på. Vil du bli kvitt datoen, gir du filen nytt navn før du importerer den, eller bruker `Rename` etterpå. Navnet som skrives ut på dokumentene dine, påvirkes ikke: det er `Business Name` under `Settings` → `Business Details`.

Åpne den importerte bedriften og se på `Summary` før du stoler på den. Sørg deretter for at bare én kopi er i bruk. To bedrifter med nesten samme navn gjør det lett å føre i feil bedrift.

Øv på en gjenoppretting én gang, før du trenger det.

En sikkerhetskopi laget av en nyere versjon av Manager kan ikke åpnes av en eldre versjon. Oppdater Manager først.

## Angre uten sikkerhetskopi

For en enkelt feil trenger du kanskje ikke sikkerhetskopi i det hele tatt:

- **Rediger eller slett** den feilaktige transaksjonen. Rapportene retter seg selv.
- **Historie**, øverst til høyre i bedriften, lister opp hver endring med hvem som gjorde den og når, og viser hvordan en post så ut før. Se [Historikk, oppdateringer og vedlikehold](/admin/history-and-updates/).
- **En fjernet bedrift** er ikke slettet. Den havner i en papirkurv, og derfra kan du gjenopprette den.

## Fjerne en bedrift

I skjermbildet `Businesses` klikker du på `Remove Business`, velger bedriften og bekrefter. Den flyttes til papirkurven.

Klikk på papirkurvikonet for å se fjernede bedrifter. Derfra kan du velge `Restore Business`. Permanent sletting er mulig først når en bedrift har ligget i papirkurven i mer enn 30 dager.

## Skyutgaven

I skyutgaven tar tjenesten sikkerhetskopier for deg. Du kan likevel laste ned din egen med `Backup`, og det er lurt å gjøre det ved hver årsavslutning.

## Skrivebord: en automatisk kopi utenfor huset

Skrivebordsutgaven oppbevarer alle bedrifter i én datamappe. Hvis du flytter den mappen inn i en mappe som synkroniseres av en skylagringstjeneste, kopieres hver endring automatisk bort fra datamaskinen din: se [Flytt en bedrift](/admin/moving-data/). Dette er et nyttig tillegg, ikke en erstatning for daterte sikkerhetskopier, for også en feil blir synkronisert.
