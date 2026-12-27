---
title: "Manager för redovisningskonsulter"
description: "Vad som skiljer Manager från andra program om du redan kan dubbel bokföring, och varför det är byggt så. Huvudboken, kontrollkontona, årsskiftet och mer."
sourceHash: "aa8c8382c328"
---
Om du har använt andra bokföringsprogram kommer du att känna igen det mesta i Manager. Några saker fungerar annorlunda, var och en av ett skäl. Den här sidan förklarar vilka de är och vad du vinner på dem, säger rakt ut var utformningen lämnar arbete åt dig och länkar till detaljerna.

## Huvudboken härleds, den lagras inte

Manager lagrar dokument: inbetalningar (Manager kallar dem ”Kvitton”), betalningar, fakturor, lönespecifikationer, journalposter. Programmet lagrar inga huvudbokstransaktioner. Huvudboken tas fram ur dokumenten varje gång en siffra behövs, så huvudboken och dokumenten kan aldrig säga olika saker.

Det här ger det dig:

- **Ett sparat dokument finns i huvudboken.** Det finns inget bokföringssteg, inga batcher och inget obokfört läge att jaga.
- **Du rättar ett fel där det uppstod.** Rätta en gammal faktura, kontot bakom en lagerartikel, en kunds kontrollkonto eller satsen på en momskod, så blir varje berörd transaktion rätt på sitt ursprungliga datum. Det finns inga rättelseposter och ombokningar att förklara senare.
- **Behandlingshistoriken är fullständig utan rättelseposter.** Skärmen `History` registrerar allt som skapas, uppdateras och raderas med värdena före och efter.
- **Du bestämmer när en period är slutgiltig.** Sätt [låsdatumet](/accountants/lock-date/) när en period har rapporterats, så kan ingenting på eller före det datumet ändras.

## Årsskiftet kräver ingen bokslutspost

Resultatkonton avslutas aldrig mot eget kapital, eftersom det inte behövs. Varje bokföring på ett resultatkonto räknas i samma ögonblick in i `Retained earnings` i balansräkningen. En balansräkning per vilket datum som helst visar därför balanserade vinstmedel inklusive resultatet fram till det datumet, och den balanserar alltid.

En resultaträkning summerar intäkts- och kostnadskonton mellan vilka två datum som helst, så ett nytt år börjar från noll eftersom du väljer nya datum. Det finns ingen bokslutsrutin att köra och ingenting att öppna igen om en siffra från ett tidigare år behöver rättas. Vilken period som helst kan rapporteras på samma sätt: ett räkenskapsår, ett kalenderår eller de senaste tolv månaderna. Se [Årsskiftet](/accountants/year-end/).

## Reskontror är kontrollkonton, automatiskt

Kunder, leverantörer, bankkonton, medarbetare, lagerartiklar, anläggningstillgångar, investeringar, kapitalkonton och specialkonton är reskontror. Var och en summeras till ett kontrollkonto som Manager skapar när den första posten läggs till: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` och så vidare.

- Du kan inte bokföra på ett kontrollkonto utan att ange underkontot. En rad mot `Accounts receivable` frågar efter kunden. Om underkontot saknas hamnar beloppet på `Suspense`.
- Reskontran stämmer alltid med sitt kontrollkonto, eftersom de är samma data.
- Du kan skapa fler kontrollkonton och koppla enskilda kunder, bankkonton eller tillgångar till dem, till exempel för att visa ett kreditkort som en skuld. Se [Kontrollkonton](/accountants/control-accounts/).

## Kontoplanen utformar du själv

Kontoplanen har nästan ingen fast struktur. Resultaträkningens uppställning bygger du själv med grupper, grupper i grupper och delsummor, så en resultaträkning i flera steg med bruttoresultat, rörelseresultat och alla andra delsummor du redovisar är en fråga om uppställning. Det finns inget fält för ”kontotyp”: ett kontos karaktär bestäms av var du placerar det, på balansräkningssidan under `Assets`, `Liabilities` eller `Equity`, eller på resultaträkningssidan i en intäkts- eller kostnadsgrupp. Ett kontos typ och dess plats i rapporterna kan därför inte säga emot varandra.

Av samma skäl finns det ingen mallkontoplan. Ett nytt företag börjar med bara några få konton, och kontrollkonton tillkommer när funktioner tas i bruk, så kontoplanen innehåller det företaget behöver i stället för en standardlista att rensa i. Priset är att den första uppläggningen är arbete du gör för hand. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder är valfria.

## Ofullständiga poster sparas och flaggas, de avvisas inte

Manager sparar ett ofullständigt dokument och flaggar det i stället för att vägra spara. En rad utan konto, en journalpost som inte balanserar eller en okategoriserad bankimport bokför det oförklarade beloppet på `Suspense`. Inget arbete går förlorat för att en enda uppgift saknas, bokföringen balanserar ändå och allt som behöver åtgärdas finns på ett ställe. `Suspense` visas på fliken `Summary` bara när det har ett saldo, så en bokföring i ordning visar det inte. Se [Kontot Avräkningskonto](/accountants/suspense/).

## Faktureringsmetoden, kontantmetoden vid behov

Bokföringen förs alltid enligt faktureringsmetoden. Kontantmetoden är ett rapportalternativ (`Accounting method`) i de finansiella rapporterna och momsrapporterna, och den beräknas direkt genom att varje faktura redovisas i proportion till det betalda beloppet. En och samma bokföring ger båda bilderna. Se [Vinst är inte pengar](/concepts/profit-vs-cash/).

## Betalningar fördelas automatiskt om du inte anger något annat

En inbetalning som bokförs mot `Accounts receivable` för en kund, utan att någon faktura är vald, avräknas mot kundens fakturor med början på den som förfaller tidigast. Detsamma gäller leverantörer. Välj en faktura på raden om du vill styra det själv. Se [Få betalt](/sales/getting-paid/).

## Utländsk valuta omräknas i rapporterna, aldrig genom en bokföringspost

Saldon i utländsk valuta (bankkonton, kunder, leverantörer, medarbetare, specialkonton) räknas om till den senaste valutakursen på eller före rapportdatumet varje gång en rapport tas fram. Skillnaden hamnar på `Foreign exchange gains (losses)`. En balansräkning per vilket datum som helst är därför redan omräknad: det finns ingen omräkningspost att bokföra vid månadens slut och ingen att återföra månaden därpå.

Resultaträkningen visar en enda siffra för kursdifferenser, realiserade och orealiserade tillsammans. Summan går snabbt att beräkna. Det gör inte uppdelningen, eftersom den kräver att varje transaktion i utländsk valuta under perioden gås igenom, så den räknas fram bara när du ber om den, i en särskild rapport. Det håller de finansiella rapporterna snabba, och uppdelningen förblir en analys av summan, inte en post i din bokföring. Se [Valutakursvinster och valutakursförluster](/currencies/gains-and-losses/).

## Lager: löpande redovisning, och kostnader ändras bara när du säger till

Lagret redovisas löpande. Inköp debiterar `Inventory on hand`. Försäljning bokför kostnad för sålda varor på fakturadatumet med en daterad styckkostnad. Styckkostnaderna uppdateras när du kör `Inventory Cost Correction`, som beräknar ett glidande vägt genomsnitt ur transaktionshistoriken och visar vad den föreslår att ändra innan något sparas.

Det här är ett medvetet steg. Om kostnaderna räknades om automatiskt skulle ett bakåtdaterat inköp i tysthet ändra kostnad för sålda varor i senare månader, kanske i perioder som du redan har rapporterat. Många system undviker det genom att aldrig räkna om kostnader efter en bakåtdaterad post, och då har du inget sätt att rätta ett verkligt fel. Manager låter dig rätta bakåt i tiden, men bara när du väljer det och efter att du har sett ändringarna. Eftersom styckkostnader är lagrade siffror rör sig din bokföring inte heller bara för att en ny version av Manager beräknar kostnaden på ett annat sätt.

Det här kräver det av dig: kör den regelbundet, och före rapportering. Tills du gör det bokför försäljning av en artikel utan styckkostnad noll i kostnad. Se [Lagervärdering](/inventory/costing/).

Kvantiteter följs i två dimensioner, ägande och fysisk plats, så att varor som är fakturerade men inte levererade syns, och likaså varor som är levererade men inte fakturerade.

Ägandet följer fakturan, inte varornas förflyttning. En försäljningsfaktura bokför försäljningen och kostnaden för sålda varor. En följesedel bokför ingenting. Varor som du har levererat men inte fakturerat ligger därför kvar på `Inventory on hand`, och ingen intäkt redovisas för dem ännu. På inköpssidan ingår varor som du har tagit emot men inte fått någon faktura för inte i `Inventory on hand`, och ingen skuld redovisas.

Det här är en medveten förenkling. Ett enda dokument avgör varje bokning, så en följesedel eller godsmottagning kan registreras, ändras eller utelämnas utan att något kontosaldo rör sig, och ett företag som aldrig använder dem har ändå en korrekt bokföring.

Det här kräver det av dig: om en försäljning måste redovisas när varorna lämnar lagret daterar du fakturan den dagen. `Qty to invoice` och `Qty awaiting invoice` visar vad som har flyttats utan faktura, så att du kan kontrollera det innan du rapporterar. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Avskrivningar registreras, de schemaläggs inte

Manager har ingen avskrivningsplan för varje tillgång och bokför inte avskrivningar på egen hand. Du registrerar varje periods avskrivning, så ingenting hamnar i bokföringen som du inte har sett. En kalkylrapport beräknar belopp enligt degressiv avskrivning och kan skapa posten åt dig; för alla andra metoder räknar du ut beloppet och registrerar det. Med många tillgångar är det mer arbete än en schemalagd körning. Se [Anläggningstillgångar och avskrivningar](/assets/fixed-assets/).

## Ingångssaldon har inget datum

Ingångssaldon registreras under `Settings` → `Starting Balances`. De ligger före alla daterade transaktioner och vart och ett balanserar mot `Retained earnings`, så det finns ingen ingående journalpost som måste fås att balansera och du kan registrera dem ett avsnitt i taget, i vilken ordning som helst. Kundfordringar och leverantörsskulder läggs in som enskilda obetalda fakturor. Se [Ingångssaldon](/accountants/starting-balances/).

## Arbeta med klienter

- En klient med skrivbordsversionen kan skicka en säkerhetskopia till dig. Du importerar den, arbetar och skickar tillbaka en säkerhetskopia. Bara en av er bör registrera uppgifter åt gången.
- I server- eller molnversionen lägger klienten till dig som användare. Se [Användare och behörigheter](/admin/users-and-permissions/).
- Massändringar gör du genom att kopiera en lista till ett kalkylblad, redigera den och klistra in den igen. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

## Snabbreferens

| Du vill | Gå till |
|---|---|
| Se råbalansen | `Reports` → `Trial Balance` |
| Se huvudboken för ett konto | Klicka på kontots saldo på `Summary`, eller `Reports` → `General Ledger Transactions` |
| Bokföra en justering | `Journal Entries` |
| Se vad ett dokument bokför | [Vad varje transaktion bokför](/reference/postings/) |
| Låsa en period | `Settings` → `Lock Date` |
| Se vem som har ändrat vad | `History`, uppe till höger inne i företaget |
