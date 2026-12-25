---
title: "Manager för redovisningskonsulter"
description: "Vad som skiljer Manager från andra program om du redan kan dubbel bokföring. Huvudboken, kontrollkontona, årsskiftet och det som kommer att överraska dig."
sourceHash: "4dc3ee6ed1d7"
---
Om du har använt andra bokföringsprogram kommer du att känna igen det mesta i Manager. Några designbeslut skiljer sig ändå så mycket att de är värda att känna till innan du börjar. Den här sidan räknar upp dem och länkar till detaljerna.

## Huvudboken härleds, den lagras inte

Manager lagrar dokument: inbetalningar (Manager kallar dem ”Kvitton”), betalningar, fakturor, lönespecifikationer, journalposter. Programmet lagrar inga huvudbokstransaktioner. Huvudboken tas fram ur dokumenten varje gång en siffra behövs.

Följder:

- **Inget bokföringssteg, inga batcher, inget obokfört läge.** Ett sparat dokument finns i huvudboken.
- **Ändringar bokför om historiken.** Om du ändrar en gammal faktura, kontot bakom en lagerartikel, en kunds kontrollkonto eller satsen på en momskod ändras huvudboken för varje berörd transaktion, på de ursprungliga datumen.
- **En radering lämnar ingen rättelsepost efter sig.** Behandlingshistoriken är skärmen `History`, som registrerar allt som skapas, uppdateras och raderas med värdena före och efter, inte en kedja av rättelseposter.
- **Periodernas integritet är ditt ansvar.** Använd [låsdatumet](/accountants/lock-date/) när en period har rapporterats.

## Det finns inget årsbokslut att bokföra

Resultatkonton avslutas aldrig mot eget kapital. Varje bokföring på ett resultatkonto räknas i samma ögonblick in i `Retained earnings` i balansräkningen. En balansräkning per vilket datum som helst visar därför balanserade vinstmedel inklusive resultatet fram till det datumet, och den balanserar alltid.

En resultaträkning summerar helt enkelt intäkts- och kostnadskonton mellan två datum. Ett nytt år börjar från noll eftersom du väljer nya datum. Se [Årsskiftet](/accountants/year-end/).

## Reskontror är kontrollkonton, automatiskt

Kunder, leverantörer, bankkonton, medarbetare, lagerartiklar, anläggningstillgångar, investeringar, kapitalkonton och specialkonton är reskontror. Var och en summeras till ett kontrollkonto som Manager skapar när den första posten läggs till: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` och så vidare.

- Du kan inte bokföra på ett kontrollkonto utan att ange underkontot. En rad mot `Accounts receivable` frågar efter kunden. Om underkontot saknas hamnar beloppet på `Suspense`.
- Reskontran stämmer alltid med sitt kontrollkonto, eftersom de är samma data.
- Du kan skapa fler kontrollkonton och koppla enskilda kunder, bankkonton eller tillgångar till dem, till exempel för att visa ett kreditkort som en skuld. Se [Kontrollkonton](/accountants/control-accounts/).

## Kontoplanen är nästan tom från början

Det finns ingen mallkontoplan och inget fält för ”kontotyp”. Ett kontos karaktär bestäms av var du placerar det: på balansräkningssidan under `Assets`, `Liabilities` eller `Equity`, eller på resultaträkningssidan i en intäkts- eller kostnadsgrupp. Resultaträkningens uppställning bygger du själv med grupper och delsummor. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder är valfria.

## Avräkningskonto i stället för valideringsfel

Manager sparar hellre ett ofullständigt dokument och flaggar det än vägrar att spara. En rad utan konto, en journalpost som inte balanserar eller en okategoriserad bankimport bokför det oförklarade beloppet på `Suspense`, som visas på fliken `Summary` bara när det har ett saldo. Se [Kontot Avräkningskonto](/accountants/suspense/).

## Faktureringsmetoden, kontantmetoden vid behov

Bokföringen förs alltid enligt faktureringsmetoden. Kontantmetoden är ett rapportalternativ (`Accounting method`) i de finansiella rapporterna och momsrapporterna, och den beräknas direkt genom att varje faktura redovisas i proportion till det betalda beloppet. En och samma bokföring ger båda bilderna. Se [Vinst är inte pengar](/concepts/profit-vs-cash/).

## Betalningar fördelas automatiskt om du inte anger något annat

En inbetalning som bokförs mot `Accounts receivable` för en kund, utan att någon faktura är vald, avräknas mot kundens fakturor med början på den som förfaller tidigast. Detsamma gäller leverantörer. Välj en faktura på raden om du vill styra det själv. Se [Få betalt](/sales/getting-paid/).

## Utländsk valuta omräknas i rapporterna, aldrig genom en bokföringspost

Saldon i utländsk valuta (bankkonton, kunder, leverantörer, medarbetare, specialkonton) räknas om till den senaste valutakursen på eller före rapportdatumet varje gång en rapport tas fram. Skillnaden hamnar på `Foreign exchange gains (losses)`. Du bokför aldrig någon omräkningspost. Realiserade och orealiserade belopp skiljs inte åt i resultaträkningen; en särskild rapport visar den realiserade delen. Se [Valutakursvinster och valutakursförluster](/currencies/gains-and-losses/).

## Lager: löpande redovisning, med ett kostnadssteg som du kör själv

Lagret redovisas löpande. Inköp debiterar `Inventory on hand`. Försäljning bokför kostnad för sålda varor på fakturadatumet med en daterad styckkostnad. Styckkostnaderna underhålls inte automatiskt: du kör `Inventory Cost Correction`, som beräknar ett glidande vägt genomsnitt ur transaktionshistoriken och uppdaterar dem. Tills du gör det bokför försäljning av en artikel utan styckkostnad noll i kostnad. Se [Lagervärdering](/inventory/costing/).

Kvantiteter följs i två dimensioner, ägande och fysisk plats, så att varor som är fakturerade men inte levererade syns. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Avskrivningar registreras, de schemaläggs inte

Det finns ingen automatisk avskrivningskörning. En kalkylrapport beräknar belopp enligt degressiv avskrivning och kan skapa posten åt dig; allt annat registrerar du med belopp. Se [Anläggningstillgångar och avskrivningar](/assets/fixed-assets/).

## Ingångssaldon har inget datum

Ingångssaldon registreras under `Settings` → `Starting Balances`. De ligger före alla daterade transaktioner och vart och ett balanserar mot `Retained earnings`, så det finns ingen ingående journalpost som måste fås att balansera. Kundfordringar och leverantörsskulder läggs in som enskilda obetalda fakturor. Se [Ingångssaldon](/accountants/starting-balances/).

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
