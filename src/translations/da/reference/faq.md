---
title: "Almindelige spørgsmål og problemer"
navTitle: "Almindelige spørgsmål"
description: "Korte svar på de spørgsmål, folk oftest stiller, hvert med et link til den fulde vejledning."
sourceHash: "2faf14128f93"
---
## Kom godt i gang

**Er desktopudgaven virkelig gratis?** Ja. Den har alle funktioner, uden tidsbegrænsning og uden registrering. Se [Hvad er Manager?](/start/what-is-manager/).

**Hvor ligger mine data?** I én fil pr. virksomhed, i mappen `Manager.io` i din mappe Dokumenter. Se [Flyt en virksomhed](/admin/moving-data/).

**Hvor er knappen Gem?** Der er ingen for virksomheden. Hver formular gemmes, når du klikker på `Create` eller `Update`.

**Jeg ser kun fire faner.** Klik på `Customize` under fanerne, og sæt flueben ved dem, du har brug for. Se [Vælg dine faner](/start/tabs/).

**Jeg kan ikke finde et felt, som en vejledning nævner.** Felter dukker op, når de kan bruges. `Tax Code` kræver, at der findes en momskode; `Currency` kræver en fremmedvaluta; `Division` kræver en afdeling; `Control account` kræver en tilpasset samlekonto. Andre ligger bag et afkrydsningsfelt på formularen.

**Kan to personer bruge desktopudgaven samtidig?** Nej. Brug server- eller cloududgaven. Se [Brugere og rettigheder](/admin/users-and-permissions/).

## Fanen Sum

**Der er en konto, der hedder Til kontrolkonto.** Noget er ufuldstændigt. Klik på saldoen, og ret hver transaktion. Se [Kontoen »Til kontrolkonto«](/accountants/suspense/).

**Overskuddet ser alt for højt ud.** Tjek i denne rækkefølge: perioden på fanen Sum dækker mere end ét år ([Fanen Sum](/reports/summary/)); lån eller ejerens penge er registreret som indtægt ([Hverken indtægt eller udgift](/concepts/not-income-not-expense/)); kundebetalinger er registreret som salg ud over fakturaen ([Sådan får du dine penge](/sales/getting-paid/)); lagervarer uden enhedsomkostning ([Kostprisberegning for lager](/inventory/costing/)).

**Overskuddet ser alt for lavt ud.** Udstyr eller varelager er registreret som en udgift; betalinger til leverandører er registreret som udgifter ud over købsfakturaen; lønudbetalinger er registreret som en udgift ud over lønsedlen.

**Min banksaldo er rigtig, men overskuddet svarer ikke til det, jeg har i banken.** Det er to forskellige ting. Se [Overskud er ikke penge](/concepts/profit-vs-cash/).

**Hvordan starter jeg et nyt regnskabsår?** Ret datoen `From` på fanen `Summary`. Mere skal der ikke til. Se [Årsafslutning](/accountants/year-end/).

**Overført resultat ændrer sig hver dag.** Det indeholder overskuddet til dato. Sådan fungerer Manager. Se [Årsafslutning](/accountants/year-end/).

**Der står en saldo på Interne konto overførsler.** Den ene side af en overførsel mangler. Se [Overførsler mellem konti](/banking/transfers/).

## Bank

**Saldoen i Manager stemmer ikke med min bank.** Sammenlign `Cleared balance`, ikke `Actual balance`, med kontoudtoget, og afstem derefter. Se [Bankafstemning](/banking/reconciliation/).

**Jeg har importeret et kontoudtog to gange.** Linjer med samme dato og beløb som eksisterende afstemte transaktioner springes over, så som regel bliver intet dobbelt. Se [Importér kontoudtog](/banking/import-bank-statements/).

**Hvordan registrerer jeg et kreditkort?** Som en bankkonto på en samlekonto under forpligtelser. Se [Bank- og kontantkonti](/banking/bank-accounts/).

**Hvordan registrerer jeg et lån?** De modtagne penge bogføres på en gældskonto, ikke som indtægt. Se [Særlige konti](/assets/special-accounts/).

## Salg og køb

**En faktura står stadig som ubetalt, efter at jeg har registreret betalingen.** Indbetalingen (i Manager: »Kvittering«) er sandsynligvis bogført på en indtægtskonto. Den skal bogføres på `Accounts receivable` → kunden. Se [Sådan får du dine penge](/sales/getting-paid/).

**En kunde har betalt forud.** Bogfør indbetalingen på `Accounts receivable` → kunden. Den modregnes i kundens næste faktura. Se [Sådan får du dine penge](/sales/getting-paid/).

**Hvordan betaler jeg penge tilbage til en kunde?** Ved et faktureret salg: en kreditnota og derefter en betaling på `Accounts receivable`. Ved et kontantsalg registreret som en indbetaling: en negativ indbetaling. Se [Kreditnotaer og tilbagebetalinger](/sales/credit-notes/).

**Hvordan får jeg automatiske fakturanumre?** Sæt flueben i `Automatic reference`, og slå det til i `Form Defaults`, så det altid er slået til. Se [Salgsfakturaer](/sales/sales-invoices/).

**Det automatiske fakturanummer er sprunget til et kæmpestort tal.** En tidligere faktura har en reference med bogstaver eller tegnsætning, for eksempel »INV2018-45«. Manager læser kun cifrene, så den tæller som 201845. Ret den reference til et rent tal. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

**Hvordan får jeg mine bankoplysninger på fakturaerne?** Med en sidefod. Se [Temaer og sidefødder](/customize/themes-and-footers/).

**Kan jeg sende andre filer med en faktura, jeg sender pr. e-mail?** Ja. Vedhæft dem først til fakturaen, og sæt derefter flueben ved dem på e-mailskærmen. Se [E-mail](/customize/email/).

**Kan jeg se, om kunden har åbnet min e-mail?** Nej. `Emails` viser, hvad der er sendt, til hvem og hvornår.

**Kan jeg sætte kundens navn ind i en e-mailskabelon?** Nej. Den eneste pladsholder er `{{reference}}`, dokumentets nummer. Se [E-mail](/customize/email/).

**Hvordan afskriver jeg et tab på en debitor?** Se [Posteringer](/accountants/journal-entries/).

**Hvordan registrerer jeg en rabat?** Slå rabatkolonnen til på fakturaen. Efter faktureringen udsteder du en kreditnota.

## Lager

**Antal til rådighed ændrer sig aldrig.** Sæt flueben i `Also acts as delivery note` på salgsfakturaer og `Also acts as goods receipt` på købsfakturaer, eller brug følgesedler og varemodtagelser. Se [De antal, Manager holder styr på](/inventory/quantities/).

**Vareforbruget er nul.** Kør `Inventory Cost Correction`. Se [Kostprisberegning for lager](/inventory/costing/).

**Der står en saldo på Negativ lagerrydning.** Se [Lagerproblemer](/inventory/troubleshooting/).

**Hvad er forskellen på Antal til rådighed og Antal i besiddelse?** Til rådighed er det, du fysisk har hos dig. I besiddelse er det, der tilhører dig. Se [De antal, Manager holder styr på](/inventory/quantities/).

## Moms

**Der lægges moms til, selv om mine priser allerede er inklusive moms.** Sæt flueben i `Amounts are tax inclusive` på fakturaen. Se [Moms på transaktioner](/tax/tax-on-transactions/).

**Hvordan registrerer jeg, at jeg har betalt min moms?** En betaling på `Tax payable`, uden momskode. Se [Momsrapporter](/tax/tax-reports/).

**Momssatsen er ændret.** Opret en ny momskode. Ret ikke i den gamle. Se [Momskoder](/tax/tax-codes/).

**En del af en udgift er privat.** Del den i to linjer: virksomhedens andel med momskoden og den private andel uden, bogført på ejeren. Se [Moms på transaktioner](/tax/tax-on-transactions/).

**Jeg køber i udlandet og skal selv beregne momsen.** Brug en momskode, hvor der er sat flueben i `Reverse charged`. Se [Momskoder](/tax/tax-codes/).

**En kunde har betalt mindre, fordi kunden har tilbageholdt skat.** Registrér tilbageholdelsen på salgsfakturaen, ikke på indbetalingen. Se [Tilbageholdt skat](/tax/withholding-tax/).

## Løn

**Saldoen på Medarbejderkonto bliver ved med at vokse.** Lønudbetalingerne bogføres sandsynligvis på en udgiftskonto. De skal bogføres på `Employee clearing account` → medarbejderen. Se [Lønsedler](/payroll/payslips/).

**Beregner Manager skat af lønnen?** Nej. Du indtaster beløbene. Se [Lønsedler](/payroll/payslips/).

## Valuta

**En saldo i fremmedvaluta viser en kæmpestor gevinst eller et kæmpestort tab.** En valutakurs mangler eller vender forkert. Se [Kursgevinster og kurstab](/currencies/gains-and-losses/).

**Hvordan fakturerer jeg i en anden valuta?** Angiv kundens `Currency`. Se [Opsætning af valutaer](/currencies/setup/).

## Data

**Hvordan tager jeg en backup?** `Backup`, øverst til højre i virksomheden. Se [Backup og gendannelse](/admin/backup/).

**Jeg er kommet til at slette noget.** Kig i `History`. Se [Historik og opdateringer](/admin/history-and-updates/).

**Hvordan sender jeg mit regnskab til min revisor?** Send en backupfil, eller tilføj revisoren som bruger. Se [Flyt en virksomhed](/admin/moving-data/).

**Kan jeg importere data fra et regneark?** Ja, med `Batch Create`. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

**Kan jeg eksportere til et regneark?** Ja: `Copy to clipboard` på enhver liste eller rapport.

**Kan jeg skrive et regnestykke i et beløbsfelt?** Ja. Skriv `1200/12` eller `(40+25)*2`, så bruger Manager resultatet. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

**Søgningen finder intet, men jeg ved, at posten findes.** Søgningen kigger kun i de viste kolonner. Tilføj kolonnen med `Edit columns`. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).


**Manager siger, at der kræves en nyere version.** Filen er gemt med en nyere version. Opdatér. Se [Historik og opdateringer](/admin/history-and-updates/).

## Sidder du stadig fast?

Søg i disse vejledninger med feltet øverst på siden, eller spørg i [forummet](https://forum.manager.io).
