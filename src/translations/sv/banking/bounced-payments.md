---
title: "Avvisade och återförda betalningar"
navTitle: "Avvisade betalningar"
description: "Vad du gör när en kunds check kommer tillbaka obetald eller när banken tar tillbaka en insättning som du redan har registrerat."
sourceHash: "15e4fd83a520"
---
Du har registrerat en inbetalning (Manager kallar den ”Kvitto”) från en kund. Sedan kommer checken tillbaka obetald, eller så återför banken insättningen. Kunden är fortfarande skyldig dig pengar, och det måste din bokföring visa.

Vilken av tre lösningar du ska använda beror på en enda fråga: **syntes pengarna någonsin på ditt kontoutdrag?**

| Vad som hände hos banken | Vad du gör i Manager |
|---|---|
| Ingenting än. Checken kommer att lösas in på nytt | Låt inbetalningen stå som väntande |
| Ingenting. Checken är värdelös och kom aldrig med på ditt kontoutdrag | Radera inbetalningen |
| Insättningen syntes på kontoutdraget och togs sedan tillbaka | Registrera återföringen som en betalning |

## Låt det stå som väntande

Använd det här när problemet är tillfälligt och banken kommer att ta emot checken igen.

Redigera inbetalningen, sätt `Cleared` till `On a later date` och lämna datumet tomt. Inbetalningen har nu statusen `Pending`. När checken till slut går igenom anger du datumet.

Det här fungerar bara för ett bankkonto där `Can have pending transactions` är ikryssat. Se [Bank- och kontantkonton](/banking/bank-accounts/).

## Radera inbetalningen

En check som aldrig löstes in är detsamma som ingen betalning alls. Om den aldrig syntes på ditt kontoutdrag raderar du inbetalningen. Fakturan blir obetald igen.

::: warning Inte för en kontantförsäljning
Om inbetalningen gällde en kontantförsäljning, utan någon försäljningsfaktura bakom, är inbetalningen den enda uppgiften om försäljningen och om de varor som lämnade lagret. Raderar du den raderar du försäljningen. Återför den i stället, så som beskrivs nedan.
:::

## Registrera återföringen

Om banken bokförde insättningen och sedan tog tillbaka den visar ditt kontoutdrag två rader: pengar in och pengar ut. Din bokföring behöver båda, annars går kontot inte att [stämma av](/banking/reconciliation/).

Behåll den ursprungliga inbetalningen. Registrera en betalning för pengarna som försvann:

| Fält | Vad du anger |
|---|---|
| `Date` | Det datum då banken återförde insättningen |
| `Paid from` | Bankkontot |
| `Payee` | `Customer`, och välj kunden |
| `Account` | `Accounts receivable`, sedan kunden, sedan samma faktura som inbetalningen räknades av mot |
| Belopp | Checkens belopp |
| `Description` | Till exempel ”Check 1234 åter obetald” |

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundfordringar (kunden) | 550.00 | |
| Kontantkonto och motsvarande (bankkontot) | | 550.00 |

Fakturan är obetald igen och visas som förfallen om förfallodatumet har passerat.

Om du importerar kontoutdrag kommer återföringen in av sig själv som en okategoriserad betalning. Kategorisera den på samma sätt.

### Om det inte fanns någon faktura

Vid en kontantförsäljning finns det ingen faktura att öppna på nytt och kanske ingen kundpost. Skapa kunden och registrera sedan betalningen mot `Accounts receivable` och kunden, utan faktura. Försäljningen och lagerrörelsen står kvar som de var, och kunden är nu skyldig dig pengarna.

När kunden betalar på riktigt registrerar du en inbetalning mot `Accounts receivable` och kunden. Om det aldrig sker skriver du av saldot som en kundförlust: se [Journalposter](/accountants/journal-entries/#write-off-a-bad-debt).

## Bankens avgift

En avgift som banken tar ut av dig för den obetalda checken är en separat betalning: `Payee` är banken, och kontot är ditt kostnadskonto för bankavgifter.

Om du för avgiften vidare till kunden utfärdar du en separat försäljningsfaktura för den. Lägg inte till den i återföringen.
