---
title: "Kjøpsfakturaer"
description: "Legg inn regningene leverandørene sender deg, slik at utgiften teller på riktig dato og du vet hva du skylder."
sourceHash: "508da6b0f6c5"
---
En kjøpsfaktura (i Manager kalt «Transport faktura») er en regning fra en leverandør som du skal betale senere. Du lager den ikke selv: det gjør leverandøren. Du legger den inn i Manager slik at regnskapet ditt viser utgiften og gjelden.

::: note Betalt på stedet? Du trenger ingen kjøpsfaktura
Hvis du betaler når du kjøper, er det ingen gjeld å registrere. Legg inn en betaling i stedet, og velg utgiftskontoen eller artikkelen på linjen: se [Velge konto](/banking/receipts-and-payments/#choosing-the-account). Unntaket er et kjøp med kildeskatt, som må være en faktura selv om det betales med én gang.
:::

Slå på `Suppliers` og `Purchase Invoices` med `Customize`.

## Legg inn en kjøpsfaktura

Åpne `Purchase Invoices` og klikk på `New Purchase Invoice`.

| Felt | Hva du legger inn |
|---|---|
| `Issue date` | Datoen som står på leverandørens faktura |
| `Due date` | `Immediate`, `Net` et antall dager, eller `By` en dato |
| `Reference` | Leverandørens fakturanummer |
| `Supplier` | Hvem den er fra |
| `Purchase Quote`, `Purchase Order` | Valgfrie koblinger |
| `Description` | Valgfritt |

Linjene:

| Kolonne | Hva du legger inn |
|---|---|
| `Item` | En lagervare eller en ikke-lagerført vare, hvis du bruker dem. Ikke-lagerførte varer fungerer også for innkjøp: gi en slik vare en innkjøpskonto og en pris under `Settings` → `Non-inventory Items`, for noe du kjøper jevnlig, så fylles linjen ut når du velger den |
| `Account` | Hva kjøpet gjaldt: en utgiftskonto, eller en eiendel som `Fixed assets, at cost` |
| `Description` | Valgfrie detaljer |
| `Qty`, `Unit price` | Antall og pris per enhet |
| `Discount` | Hvis rabattkolonnen er slått på |
| `Tax Code` | Avgiften på linjen (på skjermen kalt «skatt»), hvis du kan kreve den tilbake |
| `Project`, `Division` | Hvis du bruker dem |

Valg under linjene:

| Valg | Hva det gjør |
|---|---|
| `Amounts are tax inclusive` | Prisene du skrev inn, er inklusive avgift |
| `Freight-in` | Legger frakt og lignende kostnader til kostprisen på lagervarene på fakturaen. Se [Kostnadsberegning av lager](/inventory/costing/). Hvis frakten faktureres av noen andre enn leverandøren av varene, se [Frakt som faktureres av noen andre](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Hvis du må holde tilbake skatt når du betaler denne leverandøren |
| `Also acts as goods receipt` | For lagervarer: varene kom sammen med denne fakturaen. Se [Antallene Manager holder rede på](/inventory/quantities/) |
| `Closed invoice` | Skjuler fakturaen i lister der du velger en faktura |

Klikk på `Create`.

::: warning Leverandørens nummer eller dine egne, ikke begge deler
`Reference` kan inneholde leverandørens fakturanummer, eller du kan krysse av for `Automatic reference` og la Manager nummerere fakturaene. Automatisk nummerering tar det høyeste nummeret som allerede er brukt, og legger til én. Ett enkelt fakturanummer fra en leverandør, for eksempel 884213, gjør altså at det neste automatiske nummeret blir 884214. Velg én metode og hold deg til den.
:::

For en regning som ligner på en du har lagt inn før, åpner du den tidligere fakturaen og klikker på `Clone`. Hvis du har laget en innkjøpsordre, åpner du den og bruker `Copy to` → `New Purchase Invoice`. Se [Innkjøpstilbud, innkjøpsordrer og varemottak](/purchases/purchase-orders/).

::: tip Legg ved originalen
Når du har lagret, legger du ved en skanning eller et bilde av leverandørens faktura fra visningsskjermen. Da finner du den alltid igjen, og regnskapsføreren din kan se den uten å spørre.
:::

## Hva den gjør med regnskapet

En regning på 500 for reparasjoner pluss 10 % avgift:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reperasjoner og vedlikehold | 500.00 | |
| Betalbar skatt | 50.00 | |
| Leverandørgjeld (leverandøren) | | 550.00 |

Avgiften du har betalt, reduserer det du skylder skattemyndighetene. Derfor føres den i debet på `Tax payable`.

Hvis en linje har en lagervare, går beløpet til `Inventory on hand` i stedet for til en utgiftskonto. Det blir en kostnad når varene selges.

## Hvilken konto du skal velge

| Regningen gjelder | Konto |
|---|---|
| En løpende kostnad: husleie, strøm, telefon, reparasjoner | Utgiftskontoen |
| Varer for videresalg som du fører som lagerbeholdning | Velg lagervaren på linjen |
| Utstyr, kjøretøy, møbler | `Fixed assets, at cost`, deretter anleggsmiddelet. Opprett anleggsmiddelet først, i fanen `Fixed Assets` |
| Noe du skal viderefakturere til en kunde | `Billable expenses`, deretter kunden. Se [Fakturerbar tid og fakturerbare utgifter](/sales/billable-time/) |
| En kostnad som dekker kommende måneder, for eksempel en årlig forsikring | En eiendelskonto «Forskuddsbetalte kostnader», som kostnadsføres måned for måned med en [postering](/accountants/journal-entries/) |

## Statuser

De samme som for salgsfakturaer, sett fra din side:

| Status | Betydning |
|---|---|
| `Coming due` | Ubetalt, ennå ikke forfalt |
| `Overdue` | Ubetalt, forfallsdatoen er passert |
| `Paid in full` | Ingenting igjen å betale |
| `Overpaid` | Du har betalt mer enn fakturaens totalbeløp |

Betaling er beskrevet i [Betale leverandører](/purchases/paying-suppliers/).

### En faktura som viser at den er betalt for mye

`Overpaid` på en faktura betyr at det er ført mer mot den enn totalbeløpet. Klikk på fakturaens `Balance due` for å se alle transaksjonene som er ført mot den. Årsaken er som regel en av disse:

| Årsak | Løsning |
|---|---|
| Betalingen ble lagt inn med feil beløp | Rediger betalingen |
| Betalingen ble ført mot feil faktura | Rediger betalingen og velg riktig faktura |
| Du har virkelig betalt for mye | Rediger betalingen og del den i to linjer: én for fakturaens totalbeløp med fakturaen valgt, og én for det overskytende der `Invoice` står på `Automatic`. Det overskytende går til leverandørens andre ubetalte fakturaer, den med tidligst forfallsdato først, eller blir stående som et tilgodehavende til den neste |
| En debetnota kom etter at fakturaen var betalt | Enten får du pengene tilbake og registrerer innbetalingen (i Manager kalt «Kvittering») mot fakturaen, eller så redigerer du debetnotaen og tømmer feltet `Purchase Invoice`, slik at tilgodehavendet blir stående til neste faktura |

Si fra til leverandøren om hva du ønsker: pengene tilbake, eller at tilgodehavendet blir stående på kontoen din.

## Når totalen din avviker fra leverandørens med et øre

Manager beregner rabatt og avgift linje for linje og avrunder hver linje. Noen leverandører summerer linjene først og beregner rabatten eller avgiften én gang til slutt. De to metodene kan gi et avvik på et øre eller to.

::: example
To linjer på 11.55 og 24.59 med 3 % rabatt.

- Linje for linje: 11.20 + 23.85 = **35.05**
- På totalen: 36.14 × 0.97 = 35.0558, avrundet til **35.06**
:::

Fakturaen din må stemme med leverandørens, ellers vil kontoutdraget deres og din `Accounts payable` aldri stemme overens. Ikke bruk prosentrabatt i dette tilfellet. Gjør i stedet ett av to:

- skriv de rabatterte prisene i `Unit price` og legg det manglende øret til på en av dem, eller
- sett kolonnen `Discount` til `Exact amount` og legg inn rabatter som til sammen gir leverandørens tall.

Hvilken linje som får øret, spiller ingen rolle.

Hvis avviket skyldes avgift, krysser du av for `Amounts are tax inclusive` og legger inn prisene inklusive avgift fra leverandørens faktura.

## Regninger som gjentar seg

Husleie, abonnementer og leieavtaler kan settes opp som gjentakende kjøpsfakturaer under `Settings` → `Recurring Transactions`. Se [Gjentakende transaksjoner](/customize/recurring-transactions/).

## Legge inn mange regninger raskt

Med `Batch Create` i fanen `Purchase Invoices` kan du lime inn rader fra et regneark. Se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).
