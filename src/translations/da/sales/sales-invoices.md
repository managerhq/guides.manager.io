---
title: "Salgsfakturaer"
description: "Opret en faktura, forstå alle valgmuligheder i formularen, og læs fakturaernes status."
sourceHash: "dc61139d94e2"
---
En salgsfaktura fortæller en kunde, hvad kunden skylder dig, og hvornår beløbet skal være betalt. I dit bogholderi gør den to ting på fakturadatoen: den registrerer indtægten, og den registrerer, at kunden skylder dig penge.

::: note Betalt på stedet? Du behøver ikke en faktura
En faktura er til en kunde, der betaler senere. Hvis kunden betaler på salgstidspunktet, så registrer i stedet en indbetaling, og vælg din salgskonto eller varen på dens linje: se [Et kontantsalg](/banking/receipts-and-payments/#a-cash-sale). Undtagelsen er et salg med tilbageholdt skat, som skal være en faktura, selv om det betales med det samme.
:::

Slå `Customers` og `Sales Invoices` til under `Customize`.

## Opret en faktura

Åbn `Sales Invoices`, og klik på `New Sales Invoice`.

### Formularens øverste del

| Felt | Hvad du skal indtaste |
|---|---|
| `Issue date` | Fakturaens dato. Indtægten tæller fra denne dato |
| `Due date` | `Immediate`, `Net` et antal dage efter fakturadatoen eller `By` en fast dato |
| `Reference` | Fakturanummeret. Sæt flueben ved `Automatic reference`, så bruger Manager det næste nummer efter det højeste, der allerede er brugt. Kun cifrene i de eksisterende numre læses, så undgå præfikser som INV- sammen med automatisk nummerering: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Hvem du fakturerer. Kundens betalingsbetingelser og faktureringsadresse udfyldes |
| `Sales Quote`, `Sales Order` | Valgfrie henvisninger til det tilbud eller den ordre, fakturaen stammer fra. Vises, når du har valgt en kunde |
| `Billing address` | Fra kunden. Du kan ændre den for denne faktura |
| `Exchange rate` | Kun for kunder i fremmedvaluta |
| `Description` | Valgfri overskrift for hele fakturaen |

### Linjerne

| Kolonne | Hvad du skal indtaste |
|---|---|
| `Item` | En lagervare, en ikke lagerført vare eller et varesæt. Når du vælger en, udfyldes beskrivelse, pris, konto og momskode |
| `Account` | Linjens indtægtskonto. Udfyldt, hvis du har valgt en vare |
| `Description` | Hvad du tager betaling for |
| `Qty` | Antal |
| `Unit price` | Prisen for én enhed |
| `Discount` | Vises, hvis du slår rabatkolonnen til. En procentsats eller et beløb |
| `Tax Code` | Vises, når du har momskoder |
| `Project`, `Division` | Vises, hvis du bruger dem |

Linjetotal = `Qty` × `Unit price` − `Discount`. Klik på `Add line` for at få flere.

En rabat, der indtastes i kolonnen `Discount`, bogføres ikke på en konto for sig. Den gør linjen mindre, så der registreres en mindre indtægt, præcis som hvis du havde skrevet en lavere pris. Vil du kunne se de ydede rabatter som et tal i dit regnskab, skal du i stedet tilføje en særskilt linje: vælg en konto som »Ydede rabatter«, beskriv rabatten, og indtast den som en negativ `Unit price`.

Du behøver ikke at bruge varer. I en enkel virksomhed skriver du en beskrivelse, vælger din salgskonto og indtaster en pris. Varer sparer dig for tastearbejde, når du sælger de samme ting igen og igen: se [Ikke lagerførte varer](#non-inventory-items) nedenfor.

### Valgmulighederne

Under linjerne er der en liste med afkrydsningsfelter. Hvert af dem slår en funktion til for denne faktura.

| Valgmulighed | Hvad den gør |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Viser de kolonner |
| `Amounts are tax inclusive` | De priser, du har skrevet, er allerede inklusive moms. Uden flueben lægges momsen oveni |
| `Rounding` | Afrunder fakturaens total. Forskellen går til `Rounding expense` |
| `Withholding tax` | Til kunder, der skal tilbageholde skat, når de betaler dig. Se [Tilbageholdt skat](/tax/withholding-tax/) |
| `Early payment discount` | Tilbyder en rabat ved betaling inden for et antal dage |
| `Late payment fees` | Opkræver en månedlig procentsats ved for sen betaling. Se [Rykkergebyrer og rabat for tidlig betaling](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | På fakturaer i fremmedvaluta udskrives totalen også i din egen valuta |
| `Custom title` | Erstatter ordet »Faktura« øverst, for eksempel med »Momsfaktura« |
| `Custom theme` | Bruger et andet layout. Se [Temaer og sidefødder](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Udelader dem på den udskrevne faktura |
| `Show item images`, `Show tax amount column` | Tilføjer dem på den udskrevne faktura |
| `Also acts as delivery note` | Til fakturaer med lagervarer: varerne forlader dit lager med denne faktura. Se [De antal, Manager holder styr på](/inventory/quantities/) |
| `Footers` | Tekst nederst, for eksempel bankoplysninger |
| `Closed invoice` | På eksisterende fakturaer. Skjuler fakturaen på lister, hvor du vælger en faktura |

Klik på `Create`. Du ser den færdige faktura.

::: tip Indstil det én gang
Hvis du sætter flueben ved de samme valgmuligheder på hver faktura, kan du gøre dem til standard. Klik på `Form Defaults` på listen `Sales Invoices`, udfyld formularen, sådan som en ny faktura skal starte, og klik på `Update`. Automatisk nummerering, betalingsbetingelser og sidefødder er de mest almindelige. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).
:::

## Start fra et eksisterende dokument

Du behøver sjældent at indtaste en faktura fra bunden.

| Udgangspunkt | Hvordan |
|---|---|
| En tidligere faktura for det samme | Åbn den, og klik på `Clone` |
| Et tilbud, en ordre eller en følgeseddel | Åbn dokumentet, `Copy to` → `New Sales Invoice`. Se [Tilbud og ordrer](/sales/quotes-and-orders/) |
| En købsfaktura for varer, du sælger videre | Åbn den, `Copy to` → `New Sales Invoice`. Linjerne overføres med dine salgspriser. Vælg kunden |
| Fakturerbar tid og fakturerbare udgifter | Fra kolonnen `Uninvoiced` på fanen `Customers`. Se [Fakturerbar tid og udgifter](/sales/billable-time/) |

::: tip Få en gammel pris opdateret
En klonet eller kopieret faktura har priserne fra det dokument, den stammer fra. Hvis du har ændret en vares pris siden da, skal du tømme feltet `Item` på linjen og vælge den samme vare igen. Manager udfylder varens aktuelle pris sammen med dens sædvanlige beskrivelse, antal og momskode, så kontrollér dem bagefter. Det virker i alle formularer, der har varer.
:::

## Send den

Fra fakturaens visningsside:

- `Print` udskriver den.
- `PDF` downloader den.
- `Email` sender den som en vedhæftet PDF, når [e-mail](/customize/email/) er sat op.

## Hvad fakturaen gør ved dit regnskab

En faktura på 1,000 plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender (kunden) | 1,100.00 | |
| Salg | | 1,000.00 |
| Skyldig moms | | 100.00 |

Hvis linjerne indeholder lagervarer, flyttes varernes kostpris fra `Inventory on hand` til `Inventory - cost` på samme dato. Se [Kostprisberegning for lager](/inventory/costing/).

## Statusser

Kolonnen `Status` fortæller dig, hvor hver faktura står.

| Status | Betydning |
|---|---|
| `Coming due` | Ubetalt, og forfaldsdatoen er ikke overskredet |
| `Overdue` | Ubetalt, og forfaldsdatoen er overskredet |
| `Paid in full` | Der er ikke mere at betale |
| `Overpaid` | Der er modtaget mere på fakturaen end dens total |

`Balance due` viser, hvad der stadig er ubetalt. Klik på beløbet for at se de betalinger og krediteringer, der er brugt på fakturaen. `Days to Due Date` og `Days overdue` hjælper dig med at sortere efter, hvad der haster mest.

Registrering af betaling er beskrevet i [Sådan får du dine penge](/sales/getting-paid/).

## Ret eller annullér en faktura

- **En fejl, før kunden har handlet på fakturaen:** klik på `Edit`, og ret den.
- **Kunden har allerede fået den:** lad fakturaen være, og udsted en [kreditnota](/sales/credit-notes/), så dit og kundens bogholderi viser de samme dokumenter.
- **Oprettet ved en fejl:** klik på `Edit` og derefter `Delete`. En faktura, der er registreret en betaling på, kan ikke slettes, før betalingen er ændret.

Hvis fakturaens dato ligger i en låst periode, så se [Låsedato](/accountants/lock-date/).

## Ikke lagerførte varer

Hvis du fakturerer de samme tjenesteydelser igen og igen, kan du oprette dem én gang under `Settings` → `Non-inventory Items`. Hver vare har et navn, en standardbeskrivelse, en salgspris, en indtægtskonto og en momskode. Når du vælger varen på en linje, udfyldes det hele.

En ikke lagerført vare har hverken lagerantal eller kostpris. Til varer, du har på lager, skal du bruge [lagervarer](/inventory/basics/).

## Fakturaer, der gentages

Til en kunde, du fakturerer samme beløb hver måned, kan du oprette en gentagen salgsfaktura under `Settings` → `Recurring Transactions` eller åbne en eksisterende faktura og bruge `Copy to` → `New Recurring Sales Invoice`. Se [Gentagne transaktioner](/customize/recurring-transactions/).

## Nyttige rapporter

| Rapport | Viser |
|---|---|
| `Aged Receivables` | Ubetalte fakturaer efter alder |
| `Sales Invoice Totals by Customer` | Hvem du har solgt mest til i en periode |
| `Sales Invoice Totals by Item` | Hvad du har solgt mest af |
| `Sales Invoice Totals by Custom Field` | Salg grupperet efter et felt, du selv har oprettet, for eksempel sælger |

De tre totalrapporter tæller kun salgsfakturaer. Et salg, der er registreret som en indbetaling (i Manager: »Kvittering«) uden faktura, er ikke med i dem, så deres totaler kan være lavere end dine salgskonti.

`Sales Invoice Totals by Custom Field` kan gruppere efter et tilpasset felt på fakturaen, på fakturalinjen, på kunden, på lagervaren eller på den ikke lagerførte vare. Det dækker de fleste spørgsmål: salg pr. sælger (et felt på fakturaen), pr. land (et felt på kunden), pr. mærke (et felt på varen). Salg, hvor feltet er tomt, udelades af rapporten. Se [Brugerdefinerede felter](/customize/custom-fields/).
