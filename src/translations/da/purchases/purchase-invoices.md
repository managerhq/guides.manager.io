---
title: "Købsfakturaer"
description: "Indtast de regninger, leverandørerne sender dig, så udgiften tæller på den rigtige dato, og du ved, hvad du skylder."
sourceHash: "508da6b0f6c5"
---
En købsfaktura er en regning fra en leverandør, som du betaler senere. Du opretter den ikke selv: Det gør leverandøren. Du indtaster den i Manager, så dit regnskab viser udgiften og gælden.

::: note Betalt på stedet? Du behøver ikke en købsfaktura
Hvis du betaler, når du køber, er der ingen gæld at registrere. Indtast i stedet en betaling, og vælg udgiftskontoen eller varen på dens linje: se [Valg af konto](/banking/receipts-and-payments/#choosing-the-account). Undtagelsen er et køb med tilbageholdt skat, som skal være en faktura, selv om det betales med det samme.
:::

Slå `Suppliers` og `Purchase Invoices` til under `Customize`.

## Indtast en købsfaktura

Åbn `Purchase Invoices`, og klik på `New Purchase Invoice`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Issue date` | Den dato, der står på leverandørens faktura |
| `Due date` | `Immediate`, `Net` et antal dage eller `By` en dato |
| `Reference` | Leverandørens fakturanummer |
| `Supplier` | Hvem den er fra |
| `Purchase Quote`, `Purchase Order` | Valgfrie henvisninger |
| `Description` | Valgfrit |

Linjerne:

| Kolonne | Hvad du skal indtaste |
|---|---|
| `Item` | En lagervare eller en ikke lagerført vare, hvis du bruger dem. Ikke lagerførte varer kan også bruges til køb: Giv en af dem en købskonto og en pris under `Settings` → `Non-inventory Items`, hvis det er noget, du køber jævnligt, så udfyldes linjen, når du vælger varen |
| `Account` | Hvad købet var: en udgiftskonto eller et aktiv som `Fixed assets, at cost` |
| `Description` | Valgfri uddybning |
| `Qty`, `Unit price` | Antal og stykpris |
| `Discount` | Hvis rabatkolonnen er slået til |
| `Tax Code` | Momsen på linjen, hvis du kan få den tilbage |
| `Project`, `Division` | Hvis du bruger dem |

Valgmuligheder under linjerne:

| Valgmulighed | Hvad den gør |
|---|---|
| `Amounts are tax inclusive` | De priser, du har skrevet, er inklusive moms |
| `Freight-in` | Lægger fragt og lignende omkostninger til kostprisen for lagervarerne på fakturaen. Se [Kostprisberegning for lager](/inventory/costing/). Hvis fragten faktureres af en anden end leverandøren af varerne, så se [Fragt, som en anden fakturerer](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Hvis du skal tilbageholde skat, når du betaler denne leverandør |
| `Also acts as goods receipt` | For lagervarer: Varerne kom sammen med denne faktura. Se [De antal, Manager holder styr på](/inventory/quantities/) |
| `Closed invoice` | Skjuler fakturaen på lister, hvor du vælger en faktura |

Klik på `Create`.

::: warning Leverandørens numre eller dine egne, ikke begge
`Reference` kan indeholde leverandørens fakturanummer, eller du kan sætte flueben i `Automatic reference` og lade Manager nummerere fakturaerne. Den automatiske nummerering tager det højeste nummer, der allerede er brugt, og lægger én til, så et enkelt leverandørfakturanummer som 884213 gør det næste automatiske nummer til 884214. Vælg én metode, og hold dig til den.
:::

Ligner regningen en, du har indtastet før, så åbn den tidligere faktura, og klik på `Clone`. Hvis du har lavet en indkøbsordre, så åbn den, og brug `Copy to` → `New Purchase Invoice`. Se [Indkøbstilbud, indkøbsordrer og varemodtagelser](/purchases/purchase-orders/).

::: tip Vedhæft originalen
Når du har gemt, så vedhæft en scanning eller et foto af leverandørens faktura fra visningsskærmen. Så kan du altid finde den, og din revisor kan se den uden at spørge.
:::

## Hvad den gør ved dine konti

En regning på 500 for reparationer plus 10 % moms:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reparationer og vedligehold | 500.00 | |
| Skyldig moms | 50.00 | |
| Skyldige poster (kreditorer) (leverandøren) | | 550.00 |

Den moms, du har betalt, nedsætter det, du skylder skattemyndighederne, og derfor debiteres den på `Tax payable`.

Hvis en linje har en lagervare, går beløbet til `Inventory on hand` i stedet for til en udgift. Det bliver til en udgift, når varerne sælges.

## Hvilken konto du skal vælge

| Regningen gælder | Konto |
|---|---|
| En løbende omkostning: husleje, el, telefon, reparationer | Udgiftskontoen |
| Varer til videresalg, som du lagerfører | Vælg lagervaren på linjen |
| Udstyr, køretøjer, inventar | `Fixed assets, at cost` og derefter aktivet. Opret først aktivet på fanen `Fixed Assets` |
| Noget, du viderefakturerer til en kunde | `Billable expenses` og derefter kunden. Se [Fakturerbar tid og fakturerbare udgifter](/sales/billable-time/) |
| En omkostning, der dækker kommende måneder, for eksempel en årlig forsikring | En aktivkonto »Forudbetalte omkostninger«, som udgiftsføres måned for måned med en [postering](/accountants/journal-entries/) |

## Statusser

De samme som for salgsfakturaer, set fra din side:

| Status | Betydning |
|---|---|
| `Coming due` | Ubetalt, endnu ikke forfalden |
| `Overdue` | Ubetalt, forfaldsdatoen er overskredet |
| `Paid in full` | Der er ikke mere at betale |
| `Overpaid` | Du har betalt mere end fakturaens total |

Betaling er beskrevet i [Betaling af leverandører](/purchases/paying-suppliers/).

### En faktura, der viser, at der er betalt for meget

`Overpaid` på en faktura betyder, at der er udlignet mere mod den end dens total. Klik på fakturaens `Balance due` for at se alle transaktioner, der er udlignet mod den. Årsagen er som regel en af disse:

| Årsag | Løsning |
|---|---|
| Betalingen blev indtastet med et forkert beløb | Redigér betalingen |
| Betalingen blev udlignet mod den forkerte faktura | Redigér betalingen, og vælg den rigtige faktura |
| Du har faktisk betalt for meget | Redigér betalingen, og del den i to linjer: en med fakturaens total, hvor fakturaen er valgt, og en med det overskydende beløb, hvor `Invoice` står på `Automatic`. Det overskydende beløb går til leverandørens andre ubetalte fakturaer, ældste forfaldsdato først, eller står som et tilgodehavende til den næste |
| En debetnota kom, efter at fakturaen var betalt | Få enten pengene tilbage, og registrér indbetalingen (i Manager: »Kvittering«) mod fakturaen, eller redigér debetnotaen, og tøm feltet `Purchase Invoice`, så tilgodehavendet gemmes til den næste faktura |

Fortæl leverandøren, hvad du ønsker: pengene tilbage, eller at tilgodehavendet bliver stående på din konto.

## Når din total afviger fra leverandørens med en cent

Manager beregner rabat og moms linje for linje og afrunder hver linje. Nogle leverandører lægger først linjerne sammen og beregner derefter rabatten eller momsen én gang. De to metoder kan afvige med en cent eller to.

::: example
To linjer på 11.55 og 24.59 med 3 % rabat.

- Linje for linje: 11.20 + 23.85 = **35.05**
- På totalen: 36.14 × 0.97 = 35.0558, afrundet til **35.06**
:::

Din faktura skal stemme med leverandørens, ellers kommer leverandørens kontoudtog og din `Accounts payable` aldrig til at stemme. Brug ikke en procentrabat i dette tilfælde. Gør i stedet et af følgende:

- skriv priserne efter rabat i `Unit price`, og læg den manglende cent til en af dem, eller
- skift kolonnen `Discount` til `Exact amount`, og indtast rabatter, der tilsammen giver leverandørens tal.

Det er ligegyldigt, hvilken linje der får centen.

Hvis forskellen skyldes moms, så sæt flueben i `Amounts are tax inclusive`, og indtast priserne inklusive moms fra leverandørens faktura.

## Regninger, der gentager sig

Husleje, abonnementer og leasing kan sættes op som gentagne købsfakturaer under `Settings` → `Recurring Transactions`. Se [Gentagne transaktioner](/customize/recurring-transactions/).

## Indtast mange regninger hurtigt

Med `Batch Create` på fanen `Purchase Invoices` kan du indsætte rækker fra et regneark. Se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).
