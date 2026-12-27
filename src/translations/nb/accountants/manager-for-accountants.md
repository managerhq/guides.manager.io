---
title: "Manager for regnskapsførere"
description: "Hva som er annerledes i Manager når du allerede kan dobbelt bokholderi, og hvorfor det er bygget slik. Hovedboken, kontrollkontoer, årsavslutning og mer."
sourceHash: "aa8c8382c328"
---
Har du brukt andre regnskapsprogrammer, vil det meste i Manager virke kjent. Noen få ting fungerer annerledes, hver av dem av en grunn. Denne siden forklarer hva de er og hva du får igjen for dem, sier rett ut hvor designet overlater arbeid til deg, og lenker til detaljene.

## Hovedboken utledes, den lagres ikke

Manager lagrer dokumenter: innbetalinger (i Manager kalt «Kvitteringer»), betalinger, fakturaer, lønnsslipper, posteringer. Programmet lagrer ingen føringer i hovedboken. Hovedboken genereres fra dokumentene hver gang det trengs et tall, så hovedboken og dokumentene kan aldri være uenige.

Dette får du igjen for det:

- **Et lagret dokument er i hovedboken.** Det finnes ingen bokføringsrunde, ingen bunker og ingen ubokført tilstand å holde rede på.
- **Du retter en feil der den ble gjort.** Rett en gammel faktura, kontoen bak en lagervare, kontrollkontoen til en kunde eller satsen på en skattekode, og alle berørte transaksjoner er riktige på sin opprinnelige dato. Det finnes ingen reverseringer og nye føringer som må forklares senere.
- **Revisjonssporet er fullstendig uten reverseringsposteringer.** Skjermbildet `History` registrerer hver opprettelse, oppdatering og sletting med verdiene før og etter.
- **Du bestemmer når en periode er endelig.** Sett [låsedatoen](/accountants/lock-date/) når en periode er rapportert, og ingenting på eller før den datoen kan endres.

## Årsavslutningen trenger ingen avslutningspostering

Resultatkontoer avsluttes aldri mot egenkapitalen, fordi det ikke er nødvendig. Hver føring på en resultatkonto regnes i samme øyeblikk med i opptjent egenkapital i balansen, som Manager kaller `Retained earnings`. En balanse på en hvilken som helst dato viser derfor opptjent egenkapital medregnet resultatet frem til den datoen, og den går alltid opp.

Et resultatregnskap summerer inntekts- og utgiftskontoene mellom to hvilke som helst datoer, så et nytt år starter på null fordi du velger nye datoer. Det finnes ingen avslutningsrutine å kjøre og ingenting å gjenåpne hvis et tall fra et tidligere år må rettes. Enhver periode kan rapporteres på samme måte: et regnskapsår, et kalenderår eller de siste tolv månedene. Se [Årsavslutning](/accountants/year-end/).

## Reskontroer er kontrollkontoer, automatisk

Kunder, leverandører, bankkontoer, ansatte, lagervarer, anleggsmidler, investeringer, kapitalkontoer og spesielle kontoer er reskontroer. Hver av dem summeres i en kontrollkonto som Manager oppretter når den første posten legges inn: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` og så videre.

- Du kan ikke føre på en kontrollkonto uten å oppgi underkontoen. En linje mot `Accounts receivable` ber om kunden. Mangler underkontoen, havner beløpet på `Suspense`.
- Reskontroen stemmer alltid med kontrollkontoen, fordi de er de samme dataene.
- Du kan opprette flere kontrollkontoer og knytte enkeltkunder, bankkontoer eller eiendeler til dem, for eksempel for å vise et kredittkort som gjeld. Se [Kontrollkontoer](/accountants/control-accounts/).

## Kontoplanen utformer du selv

Kontoplanen har nesten ingen fast struktur. Oppstillingen av resultatregnskapet bygger du selv med grupper, grupper i grupper og delsummer, så et resultatregnskap i flere trinn med bruttofortjeneste, driftsresultat og enhver annen delsum du rapporterer, er et spørsmål om oppstilling. Det finnes ikke noe felt for «kontotype»: hva slags konto det er, bestemmes av hvor du plasserer den, på balansesiden under `Assets`, `Liabilities` eller `Equity`, eller på resultatsiden i en inntekts- eller utgiftsgruppe. Kontoens type og plassen den har i oppstillingene, kan derfor ikke være i strid med hverandre.

Av samme grunn finnes det ingen malkontoplan. En ny virksomhet starter med bare noen få kontoer, og kontrollkontoer kommer til etter hvert som funksjoner tas i bruk, så kontoplanen inneholder det virksomheten trenger, i stedet for en standardliste som må ryddes. Prisen er at det første oppsettet er arbeid du gjør for hånd. Se [Kontoplan](/accountants/chart-of-accounts/).

Kontokoder er valgfrie.

## Ufullstendige registreringer lagres og merkes, de avvises ikke

Manager lagrer et ufullstendig dokument og merker det i stedet for å nekte å lagre. En linje uten konto, en postering som ikke balanserer, eller en importert banktransaksjon som ikke er kategorisert, fører det uforklarte beløpet på `Suspense`. Arbeid går aldri tapt fordi én opplysning mangler, regnskapet balanserer fortsatt, og alt som trenger oppmerksomhet, står på ett sted. `Suspense` vises bare på fanen `Summary` når den har en saldo, så et ryddig regnskap viser den ikke. Se [Kontoen Avregning](/accountants/suspense/).

## Periodisert regnskap, kontantprinsippet ved behov

Regnskapet føres alltid etter periodiseringsprinsippet. Kontantprinsippet er et rapportvalg (`Accounting method`) i regnskapsoppstillingene og avgiftsrapportene. Det beregnes fortløpende ved at hver faktura innregnes i forhold til hvor mye av den som er betalt. Ett regnskap gir begge bildene. Se [Overskudd er ikke penger](/concepts/profit-vs-cash/).

## Betalinger fordeles automatisk hvis du ikke sier noe annet

En innbetaling som føres mot `Accounts receivable` for en kunde uten at det er valgt en faktura, avregnes mot kundens fakturaer, og den med tidligst forfallsdato tas først. Det samme gjelder leverandører. Velg en faktura på linjen for å overstyre. Se [Få betalt](/sales/getting-paid/).

## Utenlandsk valuta omregnes i rapportene, aldri med en postering

Saldoer i utenlandsk valuta (bankkontoer, kunder, leverandører, ansatte, spesielle kontoer) omregnes til den siste valutakursen på eller før rapportdatoen hver gang en rapport kjøres. Differansen føres på `Foreign exchange gains (losses)`. En balanse på en hvilken som helst dato er derfor allerede omregnet: det er ingen omregningspostering å føre ved månedsslutt og ingen å reversere måneden etter.

Resultatregnskapet viser ett tall for valutadifferanser, realiserte og urealiserte samlet. Totalen er rask å beregne. Det er ikke fordelingen, fordi den krever at hver transaksjon i utenlandsk valuta i perioden gås gjennom, så den regnes ut bare når du ber om den, i en egen rapport. Det holder regnskapsoppstillingene raske, og fordelingen forblir en analyse av totalen, ikke en postering i regnskapet ditt. Se [Valutagevinster og valutatap](/currencies/gains-and-losses/).

## Lager: løpende lagerføring, og kostnader endres bare når du sier fra

Lageret føres løpende. Kjøp debiteres `Inventory on hand`. Salg fører varekostnaden på fakturadatoen ut fra en datert enhetskostnad. Enhetskostnadene oppdateres når du kjører `Inventory Cost Correction`, som beregner et glidende veid gjennomsnitt ut fra transaksjonshistorikken og viser deg hva den foreslår å endre, før noe lagres.

Dette er et bevisst trinn. Hvis kostnadene ble beregnet på nytt automatisk, ville et tilbakedatert kjøp i det stille endre varekostnaden i senere måneder, kanskje i perioder du allerede har rapportert. Mange systemer unngår det ved aldri å beregne kostnader på nytt etter en tilbakedatert føring, og da har du ingen måte å rette en reell feil på. Manager lar deg rette med tilbakevirkende kraft, men bare når du velger det, og etter at du har sett endringene. Fordi enhetskostnader er lagrede tall, flytter heller ikke regnskapet ditt seg bare fordi en ny versjon av Manager beregner kostnader annerledes.

Dette kreves av deg: kjør den jevnlig, og før du rapporterer. Inntil du gjør det, føres salg av en vare uten enhetskostnad med null i kostnad. Se [Kostnadsberegning av lager](/inventory/costing/).

Antall følges i to dimensjoner, eierskap og fysisk plassering, slik at varer som er fakturert, men ikke levert, er synlige, og det samme gjelder varer som er levert, men ikke fakturert.

Eierskapet følger fakturaen, ikke vareflyttingen. En salgsfaktura fører salget og varekostnaden. En pakkseddel fører ingenting. Varer du har levert, men ikke fakturert, blir derfor stående på `Inventory on hand`, og det føres ingen inntekt for dem ennå. På innkjøpssiden står varer du har mottatt, men ikke er fakturert for, ikke på `Inventory on hand`, og det føres ingen leverandørgjeld.

Dette er en bevisst forenkling. Ett dokument avgjør alle føringer, så en pakkseddel eller et varemottak kan legges inn, endres eller utelates uten at en kontosaldo flytter seg, og en bedrift som aldri bruker dem, har likevel et riktig regnskap.

Dette kreves av deg: hvis et salg må inntektsføres når varene går ut, daterer du fakturaen på den dagen. `Qty to invoice` og `Qty awaiting invoice` viser hva som er flyttet uten faktura, slik at du kan kontrollere det før du rapporterer. Se [Antallene Manager holder rede på](/inventory/quantities/).

## Avskrivninger føres inn, de planlegges ikke

Manager har ingen avskrivningsplan for hver eiendel og fører ikke avskrivninger på egen hånd. Du fører inn avskrivningen for hver periode, så ingenting kommer inn i regnskapet uten at du har sett det. En arbeidsarkrapport beregner beløp etter saldometoden og kan opprette posteringen for deg; for enhver annen metode regner du ut beløpet og fører det inn. Med mange eiendeler er dette mer arbeid enn en planlagt kjøring. Se [Anleggsmidler og avskrivning](/assets/fixed-assets/).

## Startsaldoer har ingen dato

Inngående saldoer legges inn under `Settings` → `Starting Balances`. De ligger foran alle daterte transaksjoner, og hver av dem motposteres på `Retained earnings`, så det er ingen åpningspostering som må balansere, og du kan legge dem inn én del om gangen, i hvilken som helst rekkefølge. Fordringer og gjeld tas inn som enkeltvise ubetalte fakturaer. Se [Startsaldoer](/accountants/starting-balances/).

## Samarbeid med klienter

- En klient som bruker skrivebordsutgaven, kan sende deg en sikkerhetskopi. Du importerer den, gjør arbeidet og sender en sikkerhetskopi tilbake. Bare én av dere bør legge inn data om gangen.
- I server- eller skyutgaven legger klienten deg til som bruker. Se [Brukere og tillatelser](/admin/users-and-permissions/).
- Masseendringer gjøres ved å kopiere en liste til et regneark, redigere og lime inn igjen. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

## Hurtigreferanse

| Du vil | Gå til |
|---|---|
| Se saldobalansen | `Reports` → `Trial Balance` |
| Se hovedboken for én konto | Klikk på saldoen på `Summary`, eller `Reports` → `General Ledger Transactions` |
| Føre en korreksjon | `Journal Entries` |
| Se hva et dokument fører | [Hva hver transaksjon bokfører](/reference/postings/) |
| Låse en periode | `Settings` → `Lock Date` |
| Se hvem som har endret hva | `History`, øverst til høyre inne i bedriften |
