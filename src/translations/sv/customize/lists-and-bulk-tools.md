---
title: "Listor och massverktyg"
description: "Välj kolumner, ange standardvärden för nya poster, exportera till ett kalkylblad och skapa, ändra eller radera många poster på en gång."
sourceHash: "38eaa623057d"
---
Fyra små knappar längst ned till höger i varje lista gör stor nytta: `Edit columns`, `Form Defaults`, `Batch Operations` och `Copy to clipboard`.

## Redigera kolumner

Varje lista kan visa betydligt fler kolumner än den gör från början.

1. Klicka på `Edit columns`.
2. Kryssa i de kolumner som ska visas. Dra för att ändra ordningen.
3. Klicka på `Update`.

Anpassade fält kan väljas som kolumner. Det kan också kolumnen `Timestamp`, som visar när varje post senast ändrades.

Valet sparas för den fliken.

## Sök

Rutan `Search` döljer de rader som inte innehåller det du skriver. Den söker i texten i alla kolumner som visas: namn, referenser, beskrivningar, belopp. En rad under listan talar om hur många rader som är dolda, med en länk som rensar sökningen.

Så här matchar sökningen:

- Skriv flera ord för att begränsa resultatet. En rad måste innehålla alla orden, i valfri ordning: både ”bob ware” och ”ware bob” hittar ”Bob's Hardware”.
- Delar av ord ger träff, och stora och små bokstäver spelar ingen roll.
- Tal och datum matchas som text. ”55” hittar faktura 55, men också ett saldo på 1,550.00.
- Citattecken har ingen särskild betydelse. Utelämna dem.
- Sökningen görs i hela listan, inte bara på den sida du är på.
- Bara kolumner som visas genomsöks. Om du vill söka på något annat lägger du först till dess kolumn med `Edit columns`.
- Kolumnsummorna längst ned ändras till summan av de rader som hittades.

::: example
En kund frågar om något som köptes i början av 2015. På `Sales Invoices` söker du på kundens namn och ”2015” tillsammans för att bara se de fakturorna.
:::

## Sortera

Klicka på en kolumnrubrik för att sortera listan efter den kolumnen. Klicka en gång till för att vända på ordningen.

Sortering och sökning fungerar ihop: sortera först och sök sedan, eller tvärtom, så gäller båda. `Copy to clipboard` och satsoperationerna använder listan så som du har begränsat den.

## Bläddra mellan poster

När du öppnar en post med `View` från en lista finns det pilar uppe till höger på visningsskärmen som tar dig till den första, föregående, nästa och sista posten i listan, utan att du behöver gå tillbaka till den. Mellan pilarna ser du var du är, till exempel 5 / 51.

Pilarna följer listan så som den såg ut när du lämnade den, med din sökning och sortering. Sök på en kund på `Sales Invoices`, öppna den första fakturan och bläddra igenom bara den kundens fakturor.

För mer exakta filter använder du en [avancerad fråga](/reports/custom-reports/).

## Standardvärden för formulär

`Form Defaults` bestämmer vad en ny post på fliken börjar med. Klicka på knappen, fyll i formuläret så som en ny post ska se ut och klicka på `Update`. `Reset` tar bort standardvärdena.

De mest användbara standardvärdena:

| Flik | Standardvärde |
|---|---|
| `Sales Invoices` | `Automatic reference` ikryssad; dina vanliga villkor för `Due date`; en sidfot med betalningsuppgifter; `Also acts as delivery note` om du inte använder följesedlar |
| `Purchase Invoices` | `Also acts as goods receipt` om du inte använder godsmottagningar |
| `Sales Quotes` | `Automatic reference`; antal dagar i `Valid for` |
| `Receipts`, `Payments` | Ditt huvudsakliga bankkonto |
| Alla dokument | Ett `Custom theme`; värden för anpassade fält |

Standardvärden påverkar bara nya poster. Befintliga poster ändrar du med `Batch Update`.

Bra att veta:

- `Form Defaults` finns både på listor över poster och på dokument: `Customers`, `Suppliers`, `Inventory Items` och så vidare.
- Ett datum kan inte vara ett standardvärde. Nya poster börjar med dagens datum.
- `Clone` och `Copy to` för över innehållet i originaldokumentet, och det ersätter då standardvärdena.

### Referensnummer

Fältet `Reference` på ett dokument tar emot vilken text som helst: ditt eget nummer, ett checknummer, leverantörens fakturanummer. Kryssa i stället i `Automatic reference`, så fyller Manager i numret när du klickar på `Create`.

Det automatiska numret är ett högre än det högsta nummer som redan har använts på den typen av dokument. För att hitta det högsta tittar Manager bara på siffrorna i varje befintlig referens och bortser från bokstäver och skiljetecken.

::: warning Prefix och automatiska nummer går inte ihop
Om din senaste faktura skrevs in som ”INV2018-45” läser Manager det som 201845, och nästa automatiska nummer blir 201846. Använd rena nummer på alla typer av dokument som du numrerar automatiskt.
:::

Varje typ av dokument har sin egen nummerserie. Du kan numrera försäljningsfakturor automatiskt och ändå skriva in leverantörernas egna nummer på inköpsfakturor.

Om du vill att en serie ska börja på ett visst nummer skriver du det numret på det första dokumentet och kryssar i `Automatic reference` från och med det andra.

## Kopiera till urklipp

`Copy to clipboard` kopierar listan så som den visas, med dina kolumner, din sökning och din sortering, så att du kan klistra in den i ett kalkylblad. Det är så du exporterar från Manager. Det fungerar i alla listor och alla rapporter.

## Satsoperationer

Rullistan `Batch Operations` innehåller:

| Operation | Gör |
|---|---|
| `Batch Create` | Skapar många poster från rader i ett kalkylblad |
| `Batch Update` | Ändrar många befintliga poster från rader i ett kalkylblad |
| `Batch Recode` | Ändrar ett fält till samma värde på många poster. Om du vill flytta rader i inbetalningar och betalningar till ett annat konto, se `Find & recode` i [Inbetalningar och betalningar](/banking/receipts-and-payments/) |
| `Batch Delete` | Raderar de poster du kryssar i |
| `Batch View` | Visar många dokument på en sida, för utskrift |

::: warning Säkerhetskopiera först
Satsoperationer ändrar mycket på en gång, och det går inte att ångra allt i ett steg. Gör en [säkerhetskopia](/admin/backup/) före en stor sats.
:::

### Skapa i sats

Använd funktionen för att importera kunder, leverantörer, lagerartiklar, ingående fakturor eller vad du än har i ett kalkylblad.

1. Välj `Batch Operations` → `Batch Create` på fliken.
2. Klicka på `Copy to clipboard`. Då kopieras de **kolumnrubriker** som Manager förväntar sig.
3. Klistra in i ett kalkylblad. Du får en rubrik per fält.
4. Fyll i en rad per post. Lämna de kolumner du inte behöver tomma.
5. Markera rubrikerna och dina rader, kopiera dem och klistra in dem i rutan i Manager.
6. Klicka på `Next`. Manager visar vad programmet har uppfattat.
7. Kontrollera det och klicka sedan på `Batch Create`.

Tips:

- Där en kolumn hänvisar till en annan post, till exempel kunden på en faktura, kan du skriva postens **namn eller kod**.
- Osäker på vad en kolumn förväntar sig? Skapa en post för hand med allt ifyllt, öppna sedan `Batch Update` och kopiera ut den. Den raden är din förlaga.
- Behåll rubrikraden exakt så som Manager gav dig den.
- Prova med tre rader först.
- Datum och tal ska ha det format som är inställt under `Settings` → `Date & Number Format`.

### Uppdatera i sats

Samma tur och retur, men med befintliga data som utgångspunkt.

1. Välj `Batch Update`. Begränsa först listan med `Search` eller en avancerad fråga om du bara vill ha med vissa poster.
2. `Copy to clipboard` kopierar posterna med alla deras fält, inklusive en nyckelkolumn som identifierar varje post.
3. Klistra in i ett kalkylblad och ändra det du behöver. **Ändra eller radera inte nyckelkolumnen**, och behåll alla andra kolumner, även dem du inte ändrar. Du får radera de rader som du inte vill ändra.
4. Kopiera tillbaka allt, `Next`, granska, `Batch Update`.

Vanliga användningar: nya försäljningspriser för alla artiklar; ett kontrollkonto för många kunder; att kryssa i `Also acts as delivery note` på alla tidigare fakturor.

`Batch Update` kan inte lägga till poster, eftersom en ny rad saknar nyckel. Använd `Batch Create` för dem.

### Koda om i sats

Sätter ett fält till ett och samma värde på alla poster du väljer. Vanlig användning: att flytta transaktioner från ett konto till ett annat när du slår ihop två konton.

### Radera i sats

Kryssa i posterna och bekräfta. Poster som skyddas av [låsdatumet](/accountants/lock-date/), och poster som andra poster är beroende av, kan inte raderas.

Vanliga användningar: att ta bort ett kontoutdrag som importerades två gånger eller till fel konto, och att rensa bort exempelposter. Använd `Search` först, så att bara de rader du tänker radera visas.

### Batchvy

Visar de valda dokumenten efter varandra på en enda sida. Skriv ut sidan för att skriva ut alla: en månads fakturor, lönespecifikationerna från en lönekörning, dagens följesedlar. Om du vill ha allt i en enda PDF skriver du ut och väljer datorns skrivare ”Spara som PDF”.

::: example
En kund har slutat betala. På `Sales Invoices` söker du på kundens namn, väljer `Batch View`, kryssar i de förfallna fakturorna och skriver ut en omgång kopior som du skickar med din påminnelse.
:::

## Klona och Kopiera till

På ett dokuments visningsskärm:

- `Clone` påbörjar ett nytt dokument av samma typ med samma innehåll.
- `Copy to` påbörjar ett dokument av en annan typ utifrån det: offert till order, order till faktura, faktura till kreditnota, faktura till inbetalning, vilket dokument som helst till en återkommande transaktion.

Ingen av dem sparar något förrän du klickar på `Create`, så du kan ändra det nya dokumentet först.

En klon kopierar allt utom referensen. Referensen börjar tom, eller som `Automatic reference` om det är ditt standardvärde för formuläret, så en klon upprepar aldrig originalets nummer. Kontrollera datumet innan du sparar.

`Copy to` visar bara de typer av dokument vars flik är aktiverad. När artiklar kopieras från ett försäljningsdokument till ett inköpsdokument, eller tvärtom, kontrollerar du priserna och kontona på det nya dokumentet.

Rapporter har också `Clone`. Den kopierar rapportens inställningar, inte dess siffror: klona förra periodens rapport och ändra datumen.

## Räkna i talfält

Talfält i formulär, till exempel `Qty`, `Unit price` och `Amount`, tar emot en beräkning i stället för ett tal. Skriv `3*12.5`, `1200/12` eller `(40+25)*2`, så använder Manager resultatet. Använd `+`, `-`, `*`, `/` och parenteser, och inget likhetstecken.

Summorna i formuläret uppdateras medan du skriver. Om beräkningen inte är fullständig eller inte är giltig markeras fältet som fel tills du rättar det. Bara resultatet sparas: när du redigerar posten senare ser du talet, inte beräkningen.

## Bifogade filer

På visningsskärmen för ett dokument, och för poster som kunder, leverantörer och lagerartiklar, kan du bifoga filer: en inskannad inköpsfaktura, ett undertecknat avtal, ett foto av ett kvitto.

- Lägg till en fil genom att klicka på `New Attachment` längst ned på visningsskärmen och välja filen, eller genom att dra filen till det området.
- Klicka på en bilagas namn för att öppna den. Om du tar bort den från posten påverkas inte originalfilen på din dator.
- `Attachments` uppe till höger i företaget visar alla bifogade filer tillsammans med den post de hör till. Använd `Edit` där för att byta namn på en fil.
- När du skickar ett dokument med [e-post](/customize/email/) kan du skicka med dess bilagor.

Bifogade filer lagras åtskilda från företagets övriga data. Kryssa i `Attachments` när du gör en [säkerhetskopia](/admin/backup/), annars kommer de inte med.

## Mappar

Vissa filer hör inte till någon enskild transaktion: årets deklaration, ett hyresavtal, ett försäkringsbrev. En mapp är en plats där du kan bifoga dem.

Aktivera fliken `Folders` med `Customize`, klicka på `New Folder` och ge den en `Description`, till exempel ”Skattehandlingar 2025”. Öppna sedan mappen med `View` och bifoga filer som på vilken annan post som helst.

En mapp påverkar inte din bokföring. Om du vill registrera mer om varje mapp lägger du till ett [anpassat fält](/customize/custom-fields/) som placeras på mappar och visar det som en kolumn.
