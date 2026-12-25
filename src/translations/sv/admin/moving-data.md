---
title: "Flytta ett företag, och var dina data finns"
navTitle: "Flytta ett företag"
description: "Var Manager lagrar dina data, hur du flyttar ett företag till en annan dator eller en annan version och hur du delar det med din redovisningskonsult."
sourceHash: "5a6219c20207"
---
## Var dina data finns

Varje företag är en fil med filändelsen `.manager`, med samma namn som företaget. Alla versioner använder samma format.

I skrivbords- och serverversionerna ligger filerna i en **datamapp**. Som standard är det en mapp som heter `Manager.io` i din dokumentmapp.

| I datamappen | Innehåller |
|---|---|
| ``Businesses`` | En `.manager`-fil per företag |
| ``Blobs``, ``Packs`` | Innehållet i bifogade filer |
| ``Trash`` | Företag som du har tagit bort |
| ``Users`` | Användarkonton (serverversionen) |

Skärmen `Businesses` listar de `.manager`-filer som den hittar i mappen ``Businesses`` varje gång den öppnas. Ingenting om din bokföring lagras i själva programmet.

Installationer från tidigare versioner kan i stället ha sina data i systemets mapp för programdata. Manager fortsätter att använda den mappen om dina företag finns där.

### Byta datamapp (skrivbord)

Använd menyn: `File` → `Change Data Folder...`. Välj mappen och starta om Manager. `File` → `Reset Data Folder` går tillbaka till standardmappen.

Att byta mapp flyttar inte dina filer. Kopiera själv innehållet i den gamla mappen till den nya, med Manager stängt.

Skäl att byta: för att lägga dina data på en annan disk, eller i en mapp som synkroniseras av en molnlagringstjänst.

::: warning En dator i taget
Att synkronisera datamappen ger dig en kopia på en annan plats. Det gör inte Manager till ett fleranvändarsystem. Öppna aldrig samma företag på två datorer samtidigt: du får kopior som står i konflikt med varandra. Om flera personer ska arbeta samtidigt använder du server- eller molnversionen.
:::

## Flytta ett företag till en annan dator

1. På den gamla datorn: öppna företaget, klicka på `Backup`, kryssa i `Attachments` om du använder bifogade filer och spara filen.
2. För över filen till den nya datorn.
3. På den nya datorn: installera Manager, välj sedan `Add Business` → `Import Business` och välj filen.

Det fungerar mellan Windows, macOS och Linux.

Manager på den nya datorn måste ha samma version eller en nyare. Om du är osäker installerar du den senaste versionen där först.

## Flytta mellan versionerna

Samma två steg flyttar ett företag mellan skrivbords-, server- och molnversionerna, åt vilket håll som helst:

1. `Backup` där företaget finns nu.
2. `Add Business` → `Import Business` där det ska hamna.

| Från → till | Kommentar |
|---|---|
| Skrivbord → moln eller server | Lägg sedan till användare för ditt team. Sluta använda skrivbordskopian, eller ta bort den, så att ingen registrerar på fel ställe |
| Moln eller server → skrivbord | Användarkonton ingår inte i en företagsfil, och skrivbordsversionen har ingen inloggning |
| Server → moln, eller en server → en annan | Användarkonton följer inte med: skapa dem på nytt. Behörigheterna som har angetts för varje användarnamn lagras i företaget, så de gäller igen så snart en användare med samma användarnamn tilldelas företaget |

## Arbeta med din redovisningskonsult

| Upplägg | Hur |
|---|---|
| Ni använder båda skrivbordsversionen | Skicka en säkerhetskopia. Din redovisningskonsult importerar den, arbetar och skickar tillbaka en säkerhetskopia, som du importerar. **Bara en av er får registrera under den tiden**, eftersom de två kopiorna inte kan slås ihop |
| Du använder moln eller server | Lägg till din redovisningskonsult som användare. Ni arbetar båda i samma företag, samtidigt om ni vill |
| Din redovisningskonsult behöver bara titta | Skicka en säkerhetskopia. Konsulten importerar den för att granska och skickar dig en lista över ändringar att göra |

Om du vill hitta en redovisningskonsult som kan Manager finns en förteckning på [www.manager.io](https://www.manager.io/accountants/).

## Kopiera ett företag

För att prova något riskabelt, eller för att starta ett nytt företag med samma inställningar som ett befintligt:

1. Gör en säkerhetskopia.
2. Importera den. Den kommer in som ett andra företag med en siffra efter namnet.
3. Byt namn på det: öppna det och klicka på `Rename` bredvid namnet högst upp.

Under `Extensions` finns också ett verktyg som kopierar inställningar, utan transaktioner, från ett företag till ett annat.

## Byta namn på ett företag

Öppna det och klicka på `Rename` bredvid namnet. Filen på disken byter också namn.

Det ändrar bara namnet i listan `Businesses`. Namnet som skrivs ut på fakturor och rapporter är `Business Name` under `Settings` → `Business Details`, och det ändrar du där. Ingen av ändringarna berör dina bokföringsdata eller säkerhetskopior som du har gjort tidigare.

## En fil som inte går att öppna

| Meddelande | Betydelse | Vad du ska göra |
|---|---|---|
| En nyare version krävs | Filen sparades senast av en nyare version av Manager än den du kör | Uppdatera Manager |
| Databasen är skadad | Filen är skadad, oftast på grund av ett diskfel eller en avbruten synkronisering | Återställ din senaste säkerhetskopia. Meddelandet beskriver också en återställningsmetod för tekniskt kunniga användare |
