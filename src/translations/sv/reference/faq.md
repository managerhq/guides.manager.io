---
title: "Vanliga frågor och problem"
navTitle: "Vanliga frågor"
description: "Korta svar på de frågor som ställs oftast, vart och ett med en länk till den fullständiga guiden."
sourceHash: "2faf14128f93"
---
## Komma igång

**Är skrivbordsversionen verkligen gratis?** Ja. Den har alla funktioner, utan tidsgräns och utan registrering. Se [Vad är Manager?](/start/what-is-manager/).

**Var finns mina data?** I en fil per företag, i mappen `Manager.io` i din dokumentmapp. Se [Flytta ett företag](/admin/moving-data/).

**Var finns knappen Spara?** Det finns ingen för företaget. Varje formulär sparas när du klickar på `Create` eller `Update`.

**Jag ser bara fyra flikar.** Klicka på `Customize` under flikarna och kryssa i dem du behöver. Se [Välj dina flikar](/start/tabs/).

**Jag hittar inte ett fält som en guide nämner.** Fält visas när de kan användas. `Tax Code` kräver att det finns en momskod, `Currency` kräver en utländsk valuta, `Division` kräver en avdelning och `Control account` kräver ett eget kontrollkonto. Andra ligger bakom en kryssruta i formuläret.

**Kan två personer använda skrivbordsversionen samtidigt?** Nej. Använd server- eller molnversionen. Se [Användare och behörigheter](/admin/users-and-permissions/).

## Fliken Sammanfattning

**Det finns ett konto som heter Avräkningskonto.** Något är ofullständigt. Klicka på saldot och rätta varje transaktion. Se [Kontot Avräkningskonto](/accountants/suspense/).

**Vinsten ser alldeles för hög ut.** Kontrollera i tur och ordning: perioden på Sammanfattning omfattar mer än ett år ([Fliken Sammanfattning](/reports/summary/)); lån eller ägarens pengar har bokförts som intäkt ([Varken intäkt eller kostnad](/concepts/not-income-not-expense/)); kundbetalningar har bokförts som försäljning utöver fakturan ([Få betalt](/sales/getting-paid/)); lagerartiklar saknar styckkostnad ([Lagervärdering](/inventory/costing/)).

**Vinsten ser alldeles för låg ut.** Utrustning eller lager har bokförts som kostnad; leverantörsbetalningar har bokförts som kostnad utöver inköpsfakturan; löneutbetalningar har bokförts som kostnad utöver lönespecifikationen.

**Mitt banksaldo stämmer, men vinsten är inte det jag har på banken.** Det är olika saker. Se [Vinst är inte pengar](/concepts/profit-vs-cash/).

**Hur börjar jag ett nytt räkenskapsår?** Ändra datumet `From` på fliken `Summary`. Mer än så behövs inte. Se [Årsskiftet](/accountants/year-end/).

**Balanserade vinstmedel ändras varje dag.** Kontot innehåller resultatet hittills. Så fungerar Manager. Se [Årsskiftet](/accountants/year-end/).

**Det finns ett saldo på Inbördes kontoöverföringar.** Ena sidan av en överföring saknas. Se [Överföringar mellan konton](/banking/transfers/).

## Bank

**Saldot i Manager stämmer inte med banken.** Jämför `Cleared balance`, inte `Actual balance`, med kontoutdraget och stäm sedan av. Se [Bankavstämning](/banking/reconciliation/).

**Jag importerade ett kontoutdrag två gånger.** Rader med samma datum och belopp som befintliga bokade transaktioner hoppas över, så oftast dubbleras ingenting. Se [Importera kontoutdrag](/banking/import-bank-statements/).

**Hur bokför jag ett kreditkort?** Som ett bankkonto på ett kontrollkonto bland skulderna. Se [Bank- och kontantkonton](/banking/bank-accounts/).

**Hur bokför jag ett lån?** Pengarna du får in går till ett skuldkonto, inte till intäkter. Se [Specialkonton](/assets/special-accounts/).

## Försäljning och inköp

**En faktura visas fortfarande som obetald fast jag har registrerat betalningen.** Inbetalningen bokades förmodligen på ett intäktskonto. Den ska gå till `Accounts receivable` → kunden. Se [Få betalt](/sales/getting-paid/).

**En kund betalade i förskott.** Registrera inbetalningen på `Accounts receivable` → kunden. Den räknas av mot kundens nästa faktura. Se [Få betalt](/sales/getting-paid/).

**Hur betalar jag tillbaka pengar till en kund?** För en fakturerad försäljning: en kreditnota, sedan en betalning till `Accounts receivable`. För en kontantförsäljning som registrerats som en inbetalning: en negativ inbetalning. Se [Kreditnotor och återbetalningar](/sales/credit-notes/).

**Hur får jag automatiska fakturanummer?** Kryssa i `Automatic reference`, och ställ in det i `Form Defaults` så att det alltid är på. Se [Fakturor](/sales/sales-invoices/).

**Det automatiska fakturanumret hoppade till ett jättestort tal.** En tidigare faktura har en referens med bokstäver eller skiljetecken, till exempel ”INV2018-45”. Manager läser bara siffrorna, så den räknas som 201845. Ändra den referensen till ett rent tal. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

**Hur får jag med mina bankuppgifter på fakturorna?** Med en sidfot. Se [Teman och sidfötter](/customize/themes-and-footers/).

**Kan jag skicka med andra filer när jag e-postar en faktura?** Ja. Bifoga dem först till fakturan och kryssa sedan i dem på e-postskärmen. Se [E-post](/customize/email/).

**Kan jag se om kunden har öppnat mitt e-postmeddelande?** Nej. `Emails` visar vad som har skickats, till vem och när.

**Kan jag lägga in kundens namn i en e-postmall?** Nej. Den enda platshållaren är `{{reference}}`, dokumentets nummer. Se [E-post](/customize/email/).

**Hur skriver jag av en kundförlust?** Se [Journalposter](/accountants/journal-entries/).

**Hur bokför jag en rabatt?** Slå på rabattkolumnen på fakturan. Efter faktureringen utfärdar du en kreditnota.

## Lager

**Antal på lager ändras aldrig.** Kryssa i `Also acts as delivery note` på fakturor och `Also acts as goods receipt` på inköpsfakturor, eller använd följesedlar och godsmottagningar. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

**Kostnad för sålda varor är noll.** Kör `Inventory Cost Correction`. Se [Lagervärdering](/inventory/costing/).

**Det finns ett saldo på Negativ lageravveckling.** Se [Lagerproblem](/inventory/troubleshooting/).

**Vad är skillnaden mellan Antal på lager och Antal ägda?** På lager är det som fysiskt finns hos dig. Ägda är det som tillhör dig. Se [De kvantiteter Manager håller reda på](/inventory/quantities/).

## Moms

**Moms läggs på fast mina priser redan inkluderar den.** Kryssa i `Amounts are tax inclusive` på fakturan. Se [Moms på transaktioner](/tax/tax-on-transactions/).

**Hur bokför jag att jag betalar min moms?** En betalning till `Tax payable`, utan momskod. Se [Momsrapporter](/tax/tax-reports/).

**Skattesatsen har ändrats.** Skapa en ny momskod. Ändra inte den gamla. Se [Momskoder](/tax/tax-codes/).

**En del av en kostnad är privat.** Dela upp den på två rader: företagets andel med momskoden och den privata andelen utan, bokad på ägaren. Se [Moms på transaktioner](/tax/tax-on-transactions/).

**Jag köper från utlandet och måste redovisa momsen själv.** Använd en momskod där `Reverse charged` är ikryssat. Se [Momskoder](/tax/tax-codes/).

**En kund betalade mindre eftersom den höll inne skatt.** Registrera källskatten på fakturan, inte på inbetalningen. Se [Källskatt](/tax/withholding-tax/).

## Löner

**Medarbetares avräkningskonto bara växer.** Löneutbetalningarna går förmodligen till ett kostnadskonto. De ska gå till `Employee clearing account` → medarbetaren. Se [Lönespecifikationer](/payroll/payslips/).

**Räknar Manager ut skatt på löner?** Nej. Du anger beloppen. Se [Lönespecifikationer](/payroll/payslips/).

## Valuta

**Ett saldo i utländsk valuta visar en enorm vinst eller förlust.** En valutakurs saknas eller är angiven åt fel håll. Se [Valutakursvinster och valutakursförluster](/currencies/gains-and-losses/).

**Hur fakturerar jag i en annan valuta?** Ange kundens `Currency`. Se [Ställ in valutor](/currencies/setup/).

## Data

**Hur säkerhetskopierar jag?** `Backup`, längst upp till höger i företaget. Se [Säkerhetskopiera och återställa](/admin/backup/).

**Jag raderade något av misstag.** Titta i `History`. Se [Historik och uppdateringar](/admin/history-and-updates/).

**Hur skickar jag min bokföring till min redovisningskonsult?** En säkerhetskopia, eller lägg till redovisningskonsulten som användare. Se [Flytta ett företag](/admin/moving-data/).

**Kan jag importera data från ett kalkylblad?** Ja, med `Batch Create`. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

**Kan jag exportera till ett kalkylblad?** Ja: `Copy to clipboard` på vilken lista eller rapport som helst.

**Kan jag skriva en uträkning i ett beloppsfält?** Ja. Skriv `1200/12` eller `(40+25)*2` så använder Manager resultatet. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

**Sökningen hittar ingenting, men jag vet att posten finns.** Sökningen letar bara i de kolumner som visas. Lägg till kolumnen med `Edit columns`. Se [Listor och massverktyg](/customize/lists-and-bulk-tools/).


**Manager säger att en nyare version krävs.** Filen har sparats av en nyare version. Uppdatera. Se [Historik och uppdateringar](/admin/history-and-updates/).

## Sitter du fortfarande fast?

Sök i guiderna med rutan högst upp på sidan, eller fråga i [forumet](https://forum.manager.io).
