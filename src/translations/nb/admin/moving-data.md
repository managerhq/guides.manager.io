---
title: "Flytt en bedrift, og hvor dataene dine ligger"
navTitle: "Flytt en bedrift"
description: "Hvor Manager lagrer dataene dine, hvordan du flytter en bedrift til en annen datamaskin eller en annen utgave, og hvordan du deler den med regnskapsføreren din."
sourceHash: "5a6219c20207"
---
## Hvor dataene dine er

Hver bedrift er én fil med filendelsen `.manager`, med navn etter bedriften. Alle utgaver bruker det samme formatet.

I skrivebords- og serverutgaven ligger filene i en **datamappe**. Som standard er det en mappe som heter `Manager.io`, i Dokumenter-mappen din.

| I datamappen | Inneholder |
|---|---|
| ``Businesses`` | Én `.manager`-fil per bedrift |
| ``Blobs``, ``Packs`` | Innholdet i vedleggene |
| ``Trash`` | Bedrifter du har fjernet |
| ``Users`` | Brukerkontoer (serverutgaven) |

Skjermbildet `Businesses` lister opp `.manager`-filene det finner i mappen ``Businesses``, hver gang det åpnes. Ingenting om regnskapet ditt er lagret i selve programmet.

Installasjoner fra tidligere versjoner kan ha dataene sine i systemets mappe for programdata i stedet. Manager fortsetter å bruke den mappen hvis det finner bedriftene dine der.

### Endre datamappen (skrivebord)

Bruk menyen: `File` → `Change Data Folder...`. Velg mappen og start Manager på nytt. `File` → `Reset Data Folder` går tilbake til standardmappen.

Å endre mappen flytter ikke filene dine. Kopier innholdet i den gamle mappen til den nye selv, mens Manager er lukket.

Grunner til å endre den: for å legge dataene på en annen disk, eller i en mappe som synkroniseres av en skylagringstjeneste.

::: warning Én datamaskin om gangen
Å synkronisere datamappen gir deg en kopi et annet sted. Det gjør ikke Manager til et flerbrukersystem. Åpne aldri den samme bedriften på to datamaskiner samtidig: du får kopier som er i konflikt med hverandre. Skal flere arbeide samtidig, bruker du server- eller skyutgaven.
:::

## Flytt en bedrift til en annen datamaskin

1. På den gamle datamaskinen: åpne bedriften, klikk på `Backup`, kryss av for `Attachments` hvis du bruker vedlegg, og lagre filen.
2. Få filen over til den nye datamaskinen.
3. På den nye datamaskinen: installer Manager, velg deretter `Add Business` → `Import Business`, og velg filen.

Det virker mellom Windows, macOS og Linux.

Manager på den nye datamaskinen må være samme versjon eller nyere. Er du i tvil, installerer du den nyeste versjonen der først.

## Flytt mellom utgaver

De samme to trinnene flytter en bedrift mellom skrivebords-, server- og skyutgaven i hvilken som helst retning:

1. `Backup` der bedriften er nå.
2. `Add Business` → `Import Business` der den skal være.

| Fra → til | Merknader |
|---|---|
| Skrivebord → sky eller server | Legg til brukere for teamet ditt etterpå. Slutt å bruke skrivebordskopien, eller fjern den, slik at ingen registrerer data på feil sted |
| Sky eller server → skrivebord | Brukerkontoer er ikke en del av en bedriftsfil, og skrivebordsutgaven har ingen innlogging |
| Server → sky, eller én server → en annen | Brukerkontoer følger ikke med: opprett dem på nytt. Tillatelsene som er satt for hvert brukernavn, er lagret i bedriften, så de gjelder igjen når en bruker med samme brukernavn får tildelt bedriften |

## Samarbeid med regnskapsføreren din

| Ordning | Hvordan |
|---|---|
| Dere bruker begge skrivebordsutgaven | Send en sikkerhetskopi. Regnskapsføreren importerer den, gjør arbeidet sitt og sender en sikkerhetskopi tilbake, som du importerer. **Bare én av dere kan registrere data i den perioden**, fordi de to kopiene ikke kan slås sammen |
| Du bruker sky eller server | Legg til regnskapsføreren som bruker. Dere arbeider begge i den samme bedriften, samtidig hvis dere vil |
| Regnskapsføreren trenger bare å se | Send en sikkerhetskopi. Regnskapsføreren importerer den for å gå gjennom den, og sender deg en liste over endringer du skal gjøre |

For å finne en regnskapsfører som kjenner Manager, se oversikten på [www.manager.io](https://www.manager.io/accountants/).

## Kopier en bedrift

For å prøve noe risikabelt, eller for å starte en ny bedrift med samme oppsett som en eksisterende:

1. Ta en sikkerhetskopi.
2. Importer den. Den kommer inn som en ekstra bedrift med et tall etter navnet.
3. Gi den et nytt navn: åpne den og klikk på `Rename` ved siden av navnet øverst.

Under `Extensions` finnes det også et verktøy for å kopiere oppsett, uten transaksjoner, fra én bedrift til en annen.

## Gi en bedrift nytt navn

Åpne den og klikk på `Rename` ved siden av navnet. Filen på disken får også nytt navn.

Dette endrer bare navnet i listen `Businesses`. Navnet som skrives ut på fakturaer og rapporter, er `Business Name` under `Settings` → `Business Details`, og du endrer det der. Ingen av endringene berører regnskapsdataene dine eller sikkerhetskopier du har laget tidligere.

## En fil som ikke lar seg åpne

| Melding | Betydning | Hva du gjør |
|---|---|---|
| En nyere versjon kreves | Filen ble sist lagret av en nyere Manager enn den du kjører | Oppdater Manager |
| Databasen er korrupt | Filen er skadet, som regel av et diskproblem eller en avbrutt synkronisering | Gjenopprett den nyeste sikkerhetskopien din. Meldingen forklarer også en gjenopprettingsprosedyre for teknisk kyndige brukere |
