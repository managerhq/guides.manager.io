---
title: "Salgsfakturaer"
description: "Opprett en faktura, forstå alle valgene i skjemaet, og les fakturastatusene."
sourceHash: "dc61139d94e2"
---
En salgsfaktura forteller en kunde hva kunden skylder deg, og innen når. I regnskapet ditt gjør den to ting på fakturadatoen: den registrerer inntekten, og den registrerer at kunden skylder deg penger.

::: note Betalt på stedet? Du trenger ingen faktura
En faktura er for en kunde som betaler senere. Hvis kunden betaler når salget skjer, registrerer du en innbetaling i stedet og velger salgskontoen din eller artikkelen på linjen: se [Et kontantsalg](/banking/receipts-and-payments/#a-cash-sale). Unntaket er et salg med kildeskatt, som må være en faktura selv om det betales med én gang.
:::

Slå på `Customers` og `Sales Invoices` med `Customize`.

## Opprett en faktura

Åpne `Sales Invoices` og klikk på `New Sales Invoice`.

### Øverst i skjemaet

| Felt | Hva du skriver inn |
|---|---|
| `Issue date` | Fakturaens dato. Inntekten regnes fra denne datoen |
| `Due date` | `Immediate`, `Net` et antall dager etter fakturadatoen, eller `By` en fast dato |
| `Reference` | Fakturanummeret. Kryss av for `Automatic reference`, så bruker Manager det neste nummeret etter det høyeste som allerede er brukt. Bare sifrene i eksisterende referanser leses, så unngå prefikser som INV- ved automatisk nummerering: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Hvem du fakturerer. Kundens betalingsbetingelser og fakturaadresse fylles ut |
| `Sales Quote`, `Sales Order` | Valgfrie koblinger til tilbudet eller ordren denne fakturaen kom fra. Vises etter at du har valgt en kunde |
| `Billing address` | Fra kunden. Du kan endre den for denne fakturaen |
| `Exchange rate` | Bare for kunder i utenlandsk valuta |
| `Description` | Valgfri overskrift for hele fakturaen |

### Linjene

| Kolonne | Hva du skriver inn |
|---|---|
| `Item` | En lagervare, en ikke-lagerført vare eller et varesett. Når du velger en, fylles beskrivelse, pris, konto og skattekode ut |
| `Account` | Inntektskontoen for linjen. Fylles ut hvis du valgte en artikkel |
| `Description` | Hva du tar betalt for |
| `Qty` | Antall |
| `Unit price` | Pris per enhet |
| `Discount` | Vises hvis du slår på rabattkolonnen. En prosentsats eller et beløp |
| `Tax Code` | Vises når du har skattekoder |
| `Project`, `Division` | Vises hvis du bruker dem |

Linjesum = `Qty` × `Unit price` − `Discount`. Klikk på `Add line` for flere linjer.

En rabatt som legges inn i kolonnen `Discount`, bokføres ikke på en egen konto. Den gjør linjen mindre, så det registreres mindre inntekt, akkurat som om du hadde skrevet inn en lavere pris. Hvis du vil se gitte rabatter som et eget tall i regnskapet, legger du til en egen linje i stedet: velg en konto som «Gitte rabatter», beskriv rabatten og skriv den inn som en negativ `Unit price`.

Du trenger ikke artikler. I en enkel bedrift skriver du en beskrivelse, velger salgskontoen din og skriver inn en pris. Artikler sparer deg for skriving når du selger de samme tingene gang på gang: se [Ikke-lagerførte varer](#non-inventory-items) nedenfor.

### Valgene

Under linjene er det en liste med avkrysningsbokser. Hver av dem slår på en funksjon for denne fakturaen.

| Valg | Hva det gjør |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Viser disse kolonnene |
| `Amounts are tax inclusive` | Prisene du skrev inn, inkluderer allerede avgift (på skjermen kalt «skatt»). Uten kryss legges avgiften på i tillegg |
| `Rounding` | Runder av fakturaens totalbeløp. Differansen går til `Rounding expense` |
| `Withholding tax` | For kunder som må holde tilbake skatt når de betaler deg. Se [Kildeskatt](/tax/withholding-tax/) |
| `Early payment discount` | Tilbyr rabatt ved betaling innen et antall dager |
| `Late payment fees` | Belaster en månedlig prosentsats ved for sen betaling. Se [Forsinkelsesgebyrer og rabatt for tidlig betaling](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | For fakturaer i utenlandsk valuta: skriver også ut totalbeløpet i din egen valuta |
| `Custom title` | Erstatter ordet «Faktura» øverst, for eksempel med «Avgiftsfaktura» |
| `Custom theme` | Bruker et annet oppsett. Se [Temaer og bunntekster](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Utelater disse fra den utskrevne fakturaen |
| `Show item images`, `Show tax amount column` | Legger dem til på den utskrevne fakturaen |
| `Also acts as delivery note` | For fakturaer med lagervarer: varene går ut av lageret ditt med denne fakturaen. Se [Antallene Manager holder rede på](/inventory/quantities/) |
| `Footers` | Tekst nederst, for eksempel bankopplysninger |
| `Closed invoice` | På eksisterende fakturaer. Skjuler fakturaen i lister der du velger en faktura |

Klikk på `Create`. Du ser den ferdige fakturaen.

::: tip Sett det én gang
Hvis du krysser av for de samme valgene på hver faktura, setter du dem som standard. Klikk på `Form Defaults` i listen `Sales Invoices`, fyll ut skjemaet slik en ny faktura skal starte, og klikk på `Update`. Automatisk nummerering, betalingsbetingelser og bunntekster er de vanligste. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).
:::

## Start fra et eksisterende dokument

Du trenger sjelden å skrive en faktura fra bunnen av.

| Utgangspunkt | Hvordan |
|---|---|
| En tidligere faktura for det samme | Åpne den og klikk på `Clone` |
| Et tilbud, en ordre eller en pakkseddel | Åpne dokumentet, `Copy to` → `New Sales Invoice`. Se [Tilbud og ordrer](/sales/quotes-and-orders/) |
| En kjøpsfaktura for varer du selger videre | Åpne den, `Copy to` → `New Sales Invoice`. Linjene kommer over med salgsprisene dine. Velg kunden |
| Fakturerbar tid og utgifter | Fra kolonnen `Uninvoiced` på fanen `Customers`. Se [Fakturerbar tid og utgifter](/sales/billable-time/) |

::: tip Oppdater en gammel pris
En klonet eller kopiert faktura har med seg prisene fra dokumentet den kom fra. Hvis du har endret prisen på en artikkel siden da, tømmer du feltet `Item` på linjen og velger den samme artikkelen på nytt. Manager fyller ut artikkelens gjeldende pris, sammen med den vanlige beskrivelsen, antallet og skattekoden, så kontroller dem etterpå. Dette virker i alle skjemaer som har artikler.
:::

## Send den

Fra visningsskjermen til fakturaen:

- `Print` skriver den ut.
- `PDF` laster den ned.
- `Email` sender den som PDF-vedlegg, når [e-post](/customize/email/) er satt opp.

## Hva fakturaen gjør med regnskapet ditt

En faktura på 1,000 pluss 10 % avgift:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer (kunden) | 1,100.00 | |
| Salg | | 1,000.00 |
| Betalbar skatt | | 100.00 |

Hvis linjene inneholder lagervarer, flyttes kostnaden for disse varene fra `Inventory on hand` til `Inventory - cost` på samme dato. Se [Kostnadsberegning av lager](/inventory/costing/).

## Statuser

Kolonnen `Status` forteller hvor hver faktura står.

| Status | Betydning |
|---|---|
| `Coming due` | Ubetalt, og forfallsdatoen er ikke passert |
| `Overdue` | Ubetalt, og forfallsdatoen er passert |
| `Paid in full` | Ingenting gjenstår å betale |
| `Overpaid` | Det er mottatt mer mot fakturaen enn totalbeløpet |

`Balance due` viser hva som fortsatt er ubetalt. Klikk på beløpet for å se betalingene og krediteringene som er ført mot fakturaen. `Days to Due Date` og `Days overdue` hjelper deg å sortere etter hvor mye det haster.

Registrering av betaling er beskrevet i [Få betalt](/sales/getting-paid/).

## Endre eller annullere en faktura

- **En feil, før kunden har gjort noe med fakturaen:** bruk `Edit` og rett den.
- **Kunden har allerede fått den:** la fakturaen stå og utsted en [kreditnota](/sales/credit-notes/), slik at ditt regnskap og kundens viser de samme dokumentene.
- **Opprettet ved en feil:** `Edit`, deretter `Delete`. En faktura som det er ført en betaling mot, kan ikke slettes før betalingen er endret.

Hvis fakturaen er datert i en låst periode, se [Låsedato](/accountants/lock-date/).

## Ikke-lagerførte varer

Hvis du fakturerer de samme tjenestene gang på gang, oppretter du dem én gang under `Settings` → `Non-inventory Items`. Hver av dem har et navn, en standardbeskrivelse, en salgspris, en inntektskonto og en skattekode. Når du velger artikkelen på en linje, fylles alt dette ut.

En ikke-lagerført vare har verken lagerbeholdning eller kostpris. For varer du har på lager, bruker du [lagervarer](/inventory/basics/).

## Fakturaer som gjentas

For en kunde du fakturerer det samme beløpet hver måned, setter du opp en gjentakende salgsfaktura under `Settings` → `Recurring Transactions`, eller du åpner en eksisterende faktura og bruker `Copy to` → `New Recurring Sales Invoice`. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).

## Nyttige rapporter

| Rapport | Viser |
|---|---|
| `Aged Receivables` | Ubetalte fakturaer etter alder |
| `Sales Invoice Totals by Customer` | Hvem du solgte mest til i en periode |
| `Sales Invoice Totals by Item` | Hva du solgte mest av |
| `Sales Invoice Totals by Custom Field` | Salg gruppert etter et felt du selv har laget, for eksempel selger |

De tre sumrapportene teller bare salgsfakturaer. Et salg som er registrert som en innbetaling (i Manager kalt «Kvittering») uten faktura, er ikke med i dem, så summene kan være lavere enn salgskontoene dine.

`Sales Invoice Totals by Custom Field` kan gruppere etter et egendefinert felt på fakturaen, på fakturalinjen, på kunden, på lagervaren eller på den ikke-lagerførte varen. Det dekker de fleste spørsmål: salg per selger (et felt på fakturaen), per land (et felt på kunden), per merke (et felt på varen). Salg der feltet er tomt, tas ikke med i rapporten. Se [Egendefinerte felt](/customize/custom-fields/).
