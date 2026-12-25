---
title: "Importér kontoudtog"
description: "Download en kontoudtogsfil fra din bank, importér den, og gør linjerne til kategoriserede indbetalinger og betalinger."
sourceHash: "620e975c6a2b"
---
I stedet for at indtaste hver indbetaling (i Manager: »Kvittering«) og betaling kan du downloade en fil fra din bank og lade Manager oprette dem. Bagefter fortæller du Manager, hvad hver enkelt vedrørte.

## 1. Download en fil fra din bank

Find »eksport« eller »download transaktioner« i din netbank. Vælg et af disse formater, hvis det tilbydes:

| Format | Filendelse | Bemærkninger |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Pålideligt |
| QIF | `.qif` | Pålideligt |
| MT940 | `.sta`, `.swi`, `.940` | Pålideligt |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Pålideligt |
| IIF | `.iif` | Pålideligt |
| CSV | `.csv` | Virker, hvis filen har en overskriftsrække. Se nedenfor |

Kontoudtog i PDF-format kan ikke importeres.

### Hvis du bruger CSV

En CSV-fil er en simpel tabel, og bankerne stiller deres op på hver sin måde. Manager har brug for:

- En første række med kolonneoverskrifter.
- En datokolonne med overskriften for eksempel ``Date`` eller ``Transaction Date``.
- En beløbskolonne med overskriften for eksempel ``Amount``. Eller to kolonner, ``Debit`` og ``Credit``.
- Eventuelt ``Description``, ``Payee`` og ``Reference``.

Hvis filen fra din bank har andre overskrifter, skal du åbne den i et regneark, omdøbe overskrifterne og gemme den som CSV igen.

En CSV-fil fortæller ikke, om 03/04 er den 3. april eller den 4. marts. Manager regner det ud ved at se på alle datoerne i filen. En fil, der kun dækker de første tolv dage af en måned, giver Manager intet at gå ud fra, så kontrollér datoerne, når du har importeret sådan en. Brug kun CSV, hvis din bank ikke tilbyder nogen af de andre formater.

## 2. Importér

1. Åbn `Bank and Cash Accounts`.
2. Klik på `Import bank statement`.
3. Vælg bankkontoen og filen. Klik på `Next`.
4. Manager viser en oversigt: saldoen før og efter, hvor mange transaktioner der bliver importeret, og hvor mange der blev genkendt som allerede importeret.
5. Klik på `Import`.

Du kan også begynde inde fra en konto: klik på dens `Cleared balance` og derefter på `Import bank statement`. Så er kontoen allerede valgt.

Penge ind bliver til en indbetaling. Penge ud bliver til en betaling. Hver af dem oprettes uden konto og er derfor **ikke-kategoriseret**.

Hver af dem får datoen, beskrivelsen og referencen fra kontoudtoget og er gennemført på sin egen dato. Hvem der betalte, eller hvem der blev betalt, står tomt, fordi et kontoudtog ikke fortæller, om et navn er en kunde, en leverandør eller ingen af delene. Udfyld `Paid by` eller `Payee` med en bankregel eller ved at redigere transaktionen.

### Overlappende kontoudtog er ufarlige

Hvis en linje i filen har samme dato og beløb som en gennemført transaktion, der allerede findes på bankkontoen, betragter Manager den som allerede importeret og springer den over. Du kan altså downloade »de seneste 30 dage« hver uge uden at få dubletter.

Den samme test kan i sjældne tilfælde springe en linje over, som ikke er en dublet. Hvis to forskellige transaktioner på samme beløb blev gennemført samme dag, og du allerede havde indtastet den ene manuelt, kan Manager ikke afgøre, hvilken af de to linjerne i filen svarer til. Kontrollér antallet af transaktioner, der er genkendt som allerede importeret, før du klikker på `Import`, og sammenlign bagefter `Cleared balance` med kontoudtoget.

### Låsedato

Linjer, der er dateret på eller før [låsedatoen](/accountants/lock-date/), springes over.

## 3. Kategorisér

Efter en import viser fanen `Bank and Cash Accounts` antal under `Uncategorized Receipts` og `Uncategorized Payments`. Indtil du har behandlet dem, står deres beløb på kontoen `Suspense`.

Klik på et antal. Manager viser de ikke-kategoriserede transaktioner på den pågældende konto.

For hver linje er der tre muligheder:

| Situation | Hvad du gør |
|---|---|
| En bankregel passer | Manager viser den konto, reglen foreslår. Sæt flueben ved rækken |
| Ingen regel passer, og den slags transaktion kommer igen | Opret en regel fra rækken. Den er på forhånd udfyldt med linjens beskrivelse. Se [Bankregler](/banking/bank-rules/) |
| En engangspost | Åbn transaktionen med `Edit`, og vælg kontoen |

Når du har sat flueben ved de rækker, hvor forslaget er rigtigt, klikker du på `Batch Update`. Manager sætter de foreslåede konti på dem alle på én gang.

Gentag for betalinger.

## 4. Behandl særlige linjer

Nogle linjer er ikke almindelige indtægter eller udgifter.

| Linje på kontoudtoget | Sådan kategoriserer du den |
|---|---|
| En kunde betaler en faktura | `Accounts receivable` → kunden. Lad fakturaen stå på automatisk, eller vælg den |
| Du betaler en leverandørs faktura | `Accounts payable` → leverandøren |
| En overførsel til eller fra en anden af dine konti | `Inter Account Transfers`. Se [Overførsler mellem konti](/banking/transfers/) |
| Udbetalt løn | `Employee clearing account` → medarbejderen |
| Ejerens hævninger eller indskud | `Capital Accounts` → ejeren |
| Én indbetaling, der dækker flere fakturaer | Redigér indbetalingen, og tilføj en linje pr. faktura |

::: warning Registrér det ikke to gange
Hvis du allerede har indtastet en indbetaling manuelt for en kundebetaling, og den samme betaling derefter kommer med i en import med en anden dato, har du den to gange. For en given konto skal du enten indtaste betalinger manuelt eller forlade dig på import. Gør du begge dele, skal du sørge for, at gennemførelsesdatoen og beløbet på den manuelt indtastede stemmer med kontoudtoget, så Manager genkender linjen som allerede importeret.
:::

::: tip Import sparer indtastning, ikke kontrol
Læs igennem, hvad der blev importeret, og hvordan det blev kategoriseret. En regel kan passe på en transaktion, som du ikke havde i tankerne, da du skrev den.
:::

## 5. Kontrollér saldoen

Når du har kategoriseret, sammenligner du `Cleared balance` for kontoen med slutsaldoen på dit kontoudtog. De skal være ens. Dokumentér det derefter formelt med en [bankafstemning](/banking/reconciliation/).

## Fortryd en import

Hvis du har importeret den forkerte fil eller importeret til den forkerte konto, skal du åbne `History` øverst til højre i virksomheden og fortryde importen derfra. Eller brug `Batch Delete` på fanerne `Receipts` og `Payments` til at fjerne de transaktioner, importen oprettede.
