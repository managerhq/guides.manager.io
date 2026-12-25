---
title: "Vanlige spørsmål og problemer"
navTitle: "Vanlige spørsmål"
description: "Korte svar på spørsmålene folk oftest stiller, hvert med en lenke til den fullstendige veiledningen."
sourceHash: "2faf14128f93"
---
## Komme i gang

**Er skrivebordsutgaven virkelig gratis?** Ja. Den har alle funksjoner, uten tidsbegrensning og uten registrering. Se [Hva er Manager?](/start/what-is-manager/).

**Hvor ligger dataene mine?** I én fil per bedrift, i mappen `Manager.io` i Dokumenter-mappen din. Se [Flytt en bedrift](/admin/moving-data/).

**Hvor er Lagre-knappen?** Det finnes ingen for bedriften. Hvert skjema lagres når du klikker på `Create` eller `Update`.

**Jeg ser bare fire faner.** Klikk på `Customize` under fanene og kryss av for dem du trenger. Se [Velg fanene dine](/start/tabs/).

**Jeg finner ikke et felt som en veiledning nevner.** Felt dukker opp når de kan brukes. `Tax Code` krever at det finnes en skattekode, `Currency` krever en utenlandsk valuta, `Division` krever en avdeling, og `Control account` krever en egendefinert kontrollkonto. Andre ligger bak en avkrysningsboks i skjemaet.

**Kan to personer bruke skrivebordsutgaven samtidig?** Nei. Bruk server- eller skyutgaven. Se [Brukere og tillatelser](/admin/users-and-permissions/).

## Fanen Sammendrag

**Det finnes en konto som heter Avregning.** Noe er ufullstendig. Klikk på saldoen og rett opp hver transaksjon. Se [Kontoen Avregning](/accountants/suspense/).

**Overskuddet ser altfor høyt ut.** Sjekk i denne rekkefølgen: perioden i Sammendrag dekker mer enn ett år ([Fanen Sammendrag](/reports/summary/)); lån eller eierens penger er ført som inntekt ([Verken inntekt eller utgift](/concepts/not-income-not-expense/)); kundeinnbetalinger er ført som salg i tillegg til fakturaen ([Få betalt](/sales/getting-paid/)); lagervarer mangler enhetskostnad ([Kostnadsberegning av lager](/inventory/costing/)).

**Overskuddet ser altfor lavt ut.** Utstyr eller varer er ført som kostnad; betalinger til leverandører er ført som kostnad i tillegg til kjøpsfakturaen; lønnsutbetalinger er ført som kostnad i tillegg til lønnsslippen.

**Banksaldoen min stemmer, men overskuddet er ikke det jeg har i banken.** Det er to forskjellige ting. Se [Overskudd er ikke penger](/concepts/profit-vs-cash/).

**Hvordan starter jeg et nytt regnskapsår?** Endre datoen i `From` på fanen `Summary`. Mer skal ikke til. Se [Årsavslutning](/accountants/year-end/).

**Kontoen Overskudd endrer seg hver dag.** Den inneholder overskuddet til nå. Det er slik Manager fungerer. Se [Årsavslutning](/accountants/year-end/).

**Det står en saldo på Interne kontotransaksjoner.** Den ene siden av en overføring mangler. Se [Overføringer mellom kontoer](/banking/transfers/).

## Bank

**Saldoen i Manager stemmer ikke med banken.** Sammenlign `Cleared balance`, ikke `Actual balance`, med kontoutskriften, og avstem deretter. Se [Bankavstemming](/banking/reconciliation/).

**Jeg importerte en kontoutskrift to ganger.** Linjer med samme dato og beløp som eksisterende klarerte transaksjoner hoppes over, så som regel blir ingenting duplisert. Se [Importer kontoutskrifter](/banking/import-bank-statements/).

**Hvordan registrerer jeg et kredittkort?** Som en bankkonto på en kontrollkonto for gjeld. Se [Bank- og kontantkontoer](/banking/bank-accounts/).

**Hvordan registrerer jeg et lån?** Pengene du mottar, føres på en gjeldskonto, ikke som inntekt. Se [Spesielle kontoer](/assets/special-accounts/).

## Salg og kjøp

**En faktura vises fortsatt som ubetalt etter at jeg registrerte betalingen.** Innbetalingen (i Manager kalt «Kvittering») ble sannsynligvis ført på en inntektskonto. Den skal føres på `Accounts receivable` → kunden. Se [Få betalt](/sales/getting-paid/).

**En kunde betalte på forskudd.** Før innbetalingen på `Accounts receivable` → kunden. Den avregnes mot kundens neste faktura. Se [Få betalt](/sales/getting-paid/).

**Hvordan refunderer jeg en kunde?** For et fakturert salg: en kreditnota, deretter en betaling ført på `Accounts receivable`. For et kontantsalg som er registrert som en innbetaling: en negativ innbetaling. Se [Kreditnotaer og tilbakebetalinger](/sales/credit-notes/).

**Hvordan får jeg automatiske fakturanumre?** Kryss av for `Automatic reference`, og angi det i `Form Defaults` slik at det alltid er på. Se [Salgsfakturaer](/sales/sales-invoices/).

**Det automatiske fakturanummeret hoppet til et enormt tall.** En tidligere faktura har en referanse med bokstaver eller skilletegn i, for eksempel «INV2018-45». Manager leser bare sifrene, så den teller som 201845. Endre den referansen til et rent tall. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

**Hvordan får jeg bankopplysningene mine på fakturaene?** Med en bunntekst. Se [Temaer og bunntekster](/customize/themes-and-footers/).

**Kan jeg sende andre filer sammen med en faktura på e-post?** Ja. Legg dem først ved fakturaen, og kryss deretter av for dem på e-postskjermen. Se [E-post](/customize/email/).

**Kan jeg se om kunden har åpnet e-posten min?** Nei. `Emails` viser hva som ble sendt, til hvem og når.

**Kan jeg sette inn kundens navn i en e-postmal?** Nei. Den eneste plassholderen er `{{reference}}`, dokumentets nummer. Se [E-post](/customize/email/).

**Hvordan tapsfører jeg en fordring?** Se [Posteringer](/accountants/journal-entries/).

**Hvordan registrerer jeg en rabatt?** På fakturaen slår du på rabattkolonnen. Etter fakturering utsteder du en kreditnota.

## Lager

**Tilgjengelig antall endrer seg aldri.** Kryss av for `Also acts as delivery note` på salgsfakturaer og `Also acts as goods receipt` på kjøpsfakturaer, eller bruk pakksedler og varemottak. Se [Antallene Manager holder rede på](/inventory/quantities/).

**Varekostnaden er null.** Kjør `Inventory Cost Correction`. Se [Kostnadsberegning av lager](/inventory/costing/).

**Det står en saldo på Negativ varelageravstemming.** Se [Lagerproblemer](/inventory/troubleshooting/).

**Hva er forskjellen på Tilgjengelig antall og Eid mengde?** Tilgjengelig antall er det du fysisk har hos deg. Eid mengde er det som tilhører deg. Se [Antallene Manager holder rede på](/inventory/quantities/).

## Avgift

**Det legges til avgift selv om prisene mine allerede inkluderer den.** Kryss av for `Amounts are tax inclusive` på fakturaen. På skjermen kaller Manager avgiften «skatt». Se [Avgift på transaksjoner](/tax/tax-on-transactions/).

**Hvordan registrerer jeg at jeg betaler avgiften jeg skylder?** En betaling ført på `Tax payable`, uten skattekode. Se [Avgiftsrapporter](/tax/tax-reports/).

**Avgiftssatsen er endret.** Opprett en ny skattekode. Ikke rediger den gamle. Se [Skattekoder](/tax/tax-codes/).

**En del av en kostnad er privat.** Del den i to linjer: bedriftens andel med skattekoden, den private andelen uten, ført på eieren. Se [Avgift på transaksjoner](/tax/tax-on-transactions/).

**Jeg kjøper fra utlandet og må selv beregne og innberette avgiften.** Bruk en skattekode der det er krysset av for `Reverse charged`. Se [Skattekoder](/tax/tax-codes/).

**En kunde betalte mindre fordi kunden holdt tilbake skatt.** Registrer kildeskatten på salgsfakturaen, ikke på innbetalingen. Se [Kildeskatt](/tax/withholding-tax/).

## Lønn

**Kontoen Ansatt Lønnings Utbetaling bare vokser.** Lønnsutbetalingene føres sannsynligvis på en utgiftskonto. De skal føres på `Employee clearing account` → den ansatte. Se [Lønnsslipper](/payroll/payslips/).

**Beregner Manager skatt og avgifter på lønn?** Nei. Du legger inn beløpene selv. Se [Lønnsslipper](/payroll/payslips/).

## Valuta

**En saldo i utenlandsk valuta viser en enorm gevinst eller et enormt tap.** En valutakurs mangler eller er lagt inn feil vei. Se [Valutagevinster og valutatap](/currencies/gains-and-losses/).

**Hvordan fakturerer jeg i en annen valuta?** Angi `Currency` på kunden. Se [Sett opp valutaer](/currencies/setup/).

## Data

**Hvordan tar jeg sikkerhetskopi?** `Backup`, øverst til høyre i bedriften. Se [Sikkerhetskopiering og gjenoppretting](/admin/backup/).

**Jeg slettet noe ved en feil.** Se i `History`. Se [Historikk og oppdateringer](/admin/history-and-updates/).

**Hvordan sender jeg regnskapet til regnskapsføreren min?** Med en sikkerhetskopifil, eller legg regnskapsføreren til som bruker. Se [Flytt en bedrift](/admin/moving-data/).

**Kan jeg importere data fra et regneark?** Ja, med `Batch Create`. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

**Kan jeg eksportere til et regneark?** Ja: `Copy to clipboard` på en hvilken som helst liste eller rapport.

**Kan jeg skrive et regnestykke i et beløpsfelt?** Ja. Skriv `1200/12` eller `(40+25)*2`, så bruker Manager resultatet. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

**Søket finner ingenting, men jeg vet at posten finnes.** Søket leter bare i kolonnene som vises. Legg til kolonnen med `Edit columns`. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).


**Manager sier at en nyere versjon kreves.** Filen er lagret med en nyere versjon. Oppdater. Se [Historikk og oppdateringer](/admin/history-and-updates/).

## Står du fortsatt fast?

Søk i disse veiledningene med feltet øverst på siden, eller spør på [forumet](https://forum.manager.io).
